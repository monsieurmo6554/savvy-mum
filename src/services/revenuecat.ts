import { Purchases } from '@revenuecat/purchases-capacitor';

const revenueCatApiKey = import.meta.env.VITE_REVENUECAT_API_KEY || '';

// Initialize RevenueCat
export const initializeRevenueCat = async (userId?: string) => {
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
  if (!revenueCatApiKey) {
    // Return false if RevenueCat is not configured
    return false;
  }
  
  try {
    const { customerInfo } = await Purchases.getCustomerInfo();
    return customerInfo.entitlements.active['premium'] !== undefined;
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
};

// Purchase subscription
export const purchaseSubscription = async (packageId: string) => {
  try {
    const { current } = await Purchases.getOfferings();
    
    if (current) {
      const packageToPurchase = current.availablePackages.find(
        pkg => pkg.identifier === packageId
      );
      
      if (packageToPurchase) {
        const { customerInfo } = await Purchases.purchasePackage({ aPackage: packageToPurchase });
        return customerInfo.entitlements.active['premium'] !== undefined;
      }
    }
    return false;
  } catch (error) {
    console.error('Error purchasing subscription:', error);
    throw error;
  }
};

// Restore purchases
export const restorePurchases = async (): Promise<boolean> => {
  try {
    const { customerInfo } = await Purchases.restorePurchases();
    return customerInfo.entitlements.active['premium'] !== undefined;
  } catch (error) {
    console.error('Error restoring purchases:', error);
    return false;
  }
};

// Get available offerings
export const getOfferings = async () => {
  try {
    const { current } = await Purchases.getOfferings();
    return current;
  } catch (error) {
    console.error('Error getting offerings:', error);
    return null;
  }
};
