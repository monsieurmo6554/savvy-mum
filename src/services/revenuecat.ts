import { Capacitor } from '@capacitor/core';
import { Purchases } from '@revenuecat/purchases-capacitor';

const getRevenueCatApiKey = (): string => {
  const platform = Capacitor.getPlatform();
  const iosKey = import.meta.env.VITE_REVENUECAT_API_KEY_IOS || '';
  const androidKey = import.meta.env.VITE_REVENUECAT_API_KEY_ANDROID || '';
  const fallbackKey = import.meta.env.VITE_REVENUECAT_API_KEY || '';

  if (platform === 'ios') return iosKey || fallbackKey;
  if (platform === 'android') return androidKey || fallbackKey;
  return '';
};

// Initialize RevenueCat
export const initializeRevenueCat = async (userId?: string) => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    console.warn('RevenueCat API key not configured. Subscription features will be disabled.');
    return;
  }
  
  try {
    await Purchases.configure({ apiKey: revenueCatApiKey });
    if (userId) {
      await Purchases.logIn({ appUserID: userId });
    }
  } catch (error) {
    console.error('Error initializing RevenueCat:', error);
  }
};

// Check subscription status
export const checkSubscriptionStatus = async (): Promise<boolean> => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    // Return false if RevenueCat is not configured
    return false;
  }

  try {
    const { customerInfo } = await Purchases.getCustomerInfo();
    // Check for 'pro' entitlement first, then fall back to any active entitlement
    const hasProEntitlement = customerInfo.entitlements.active['SavvyMum Pro'] !== undefined;
    const hasAnyEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;
    return hasProEntitlement || hasAnyEntitlement;
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
};

// Purchase subscription
export const purchaseSubscription = async (packageId: string) => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    throw new Error('RevenueCat API key not configured.');
  }
  try {
    const { current } = await Purchases.getOfferings();

    if (current) {
      const packageToPurchase = current.availablePackages.find(
        pkg => pkg.identifier === packageId
      );

      if (packageToPurchase) {
        const { customerInfo } = await Purchases.purchasePackage({ aPackage: packageToPurchase });
        // Check for 'pro' entitlement first, then fall back to any active entitlement
        const hasProEntitlement = customerInfo.entitlements.active['SavvyMum Pro'] !== undefined;
        const hasAnyEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;
        return hasProEntitlement || hasAnyEntitlement;
      }
    }
    return false;
  } catch (error) {
    console.error('Error purchasing subscription:', error);
    throw error;
  }
};

type PlanType = 'monthly' | 'yearly';

const pickPackageForPlan = (packages: any[], plan: PlanType) => {
  const preferredIds =
    plan === 'monthly'
      ? ['monthly', '$rc_monthly']
      : ['annual', '$rc_annual', 'yearly', '$rc_yearly'];

  const byIdentifier = packages.find((pkg) => preferredIds.includes(pkg.identifier));
  if (byIdentifier) return byIdentifier;

  const byType =
    plan === 'monthly'
      ? packages.find((pkg) => pkg.packageType === 'MONTHLY')
      : packages.find((pkg) => pkg.packageType === 'ANNUAL');
  if (byType) return byType;

  return packages[0];
};

export const purchasePlan = async (plan: PlanType) => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    throw new Error('RevenueCat API key not configured.');
  }

  try {
    const { current } = await Purchases.getOfferings();
    if (!current || !current.availablePackages?.length) {
      throw new Error('No RevenueCat offerings available. Configure offerings in the dashboard.');
    }

    const packageToPurchase = pickPackageForPlan(current.availablePackages, plan);
    const { customerInfo } = await Purchases.purchasePackage({ aPackage: packageToPurchase });
    // Check for 'pro' entitlement first, then fall back to any active entitlement
    const hasProEntitlement = customerInfo.entitlements.active['SavvyMum Pro'] !== undefined;
    const hasAnyEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;
    return hasProEntitlement || hasAnyEntitlement;
  } catch (error) {
    console.error('Error purchasing plan:', error);
    throw error;
  }
};

// Restore purchases
export const restorePurchases = async (): Promise<boolean> => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    return false;
  }
  try {
    const { customerInfo } = await Purchases.restorePurchases();
    // Check for 'pro' entitlement first, then fall back to any active entitlement
    const hasProEntitlement = customerInfo.entitlements.active['SavvyMum Pro'] !== undefined;
    const hasAnyEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;
    return hasProEntitlement || hasAnyEntitlement;
  } catch (error) {
    console.error('Error restoring purchases:', error);
    return false;
  }
};

// Get available offerings
export const getOfferings = async () => {
  const revenueCatApiKey = getRevenueCatApiKey();
  if (!revenueCatApiKey) {
    return null;
  }
  try {
    const { current } = await Purchases.getOfferings();
    return current;
  } catch (error) {
    console.error('Error getting offerings:', error);
    return null;
  }
};
