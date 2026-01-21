import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon,
  IonBadge,
  IonSpinner
} from '@ionic/react';
import { star, checkmarkCircle, close, sparkles } from 'ionicons/icons';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import { purchasePlan, restorePurchases } from '../../services/revenuecat';
import { useApp } from '../../contexts/AppContext';
import { haptics } from '../../utils/haptics';
import { springConfig, celebrationVariants } from '../../utils/animations';
import './Profile.css';

const Profile: React.FC = () => {
  const history = useHistory();
  const { isPremium, isLoadingSubscription, refreshSubscription } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  // Refresh subscription status when page loads
  useEffect(() => {
    refreshSubscription();
  }, [refreshSubscription]);

  const features = [
    {
      icon: '💡',
      title: 'Unlimited Tips',
      description: 'Access all money-saving tips and strategies.'
    },
    {
      icon: '🔄',
      title: 'Full Swap Database',
      description: '50+ product swaps to save on groceries.'
    },
    {
      icon: '👨‍🍳',
      title: 'Premium Meal Plans',
      description: 'Exclusive batch cooking recipes for families.'
    },
    {
      icon: '📈',
      title: 'Investment Basics',
      description: 'Complete beginner\'s guide to investing.'
    }
  ];

  const handleUpgrade = async () => {
    if (isPurchasing) return;
    await haptics.medium();
    setIsPurchasing(true);
    try {
      const success = await purchasePlan(selectedPlan);
      if (success) {
        await haptics.success();
        await refreshSubscription();
        setPurchaseSuccess(true);
      } else {
        // Double-check subscription status in case it succeeded
        const isNowPremium = await refreshSubscription();
        if (isNowPremium) {
          await haptics.success();
          setPurchaseSuccess(true);
        } else {
          await haptics.error();
          alert('Purchase did not complete. Please try again.');
        }
      }
    } catch (error: any) {
      // Check if user cancelled
      if (error?.code === '1' || error?.message?.includes('cancel')) {
        // User cancelled, do nothing
      } else {
        // Check subscription anyway - purchase might have succeeded
        const isNowPremium = await refreshSubscription();
        if (isNowPremium) {
          await haptics.success();
          setPurchaseSuccess(true);
        } else {
          await haptics.error();
          const message = error?.message || 'Unable to complete purchase. Please try again.';
          alert(message);
        }
      }
    } finally {
      setIsPurchasing(false);
    }
  };

  const handleRestore = async () => {
    if (isRestoring) return;
    setIsRestoring(true);
    try {
      const restored = await restorePurchases();
      if (restored) {
        await refreshSubscription();
        setPurchaseSuccess(true);
      } else {
        alert('No previous purchases found.');
      }
    } catch (error: any) {
      alert('Unable to restore purchases. Please try again.');
    } finally {
      setIsRestoring(false);
    }
  };

  // Show loading while checking subscription
  if (isLoadingSubscription) {
    return (
      <IonPage>
        <IonContent fullscreen className="profile-content">
          <div className="loading-container">
            <IonSpinner name="crescent" />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  // Show success screen after purchase or if already premium
  if (isPremium || purchaseSuccess) {
    return (
      <IonPage>
        <IonContent fullscreen className="profile-content">
          <MotionPage>
            <div className="premium-success">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={springConfig.smooth}
              >
                <IonButton
                  fill="clear"
                  className="close-button"
                  onClick={async () => {
                    await haptics.light();
                    history.push('/');
                  }}
                >
                  <IonIcon icon={close} />
                </IonButton>
              </motion.div>
              <motion.div
                className="success-icon-wrapper"
                variants={celebrationVariants}
                initial="initial"
                animate="animate"
              >
                <IonIcon icon={sparkles} className="success-icon" />
              </motion.div>
              <motion.h1
                className="success-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springConfig.smooth, delay: 0.2 }}
              >
                You're Premium!
              </motion.h1>
              <motion.p
                className="success-subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springConfig.smooth, delay: 0.3 }}
              >
                Thank you for subscribing. All premium features are now unlocked.
              </motion.p>
              <div className="success-features">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="success-feature-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...springConfig.smooth, delay: 0.4 + index * 0.1 }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ ...springConfig.bouncy, delay: 0.5 + index * 0.1 }}
                    >
                      <IonIcon icon={checkmarkCircle} className="success-check" />
                    </motion.div>
                    <span>{feature.title}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...springConfig.smooth, delay: 0.8 }}
                whileTap={{ scale: 0.96 }}
              >
                <IonButton
                  expand="block"
                  className="explore-button"
                  onClick={async () => {
                    await haptics.light();
                    history.push('/');
                  }}
                >
                  Start Exploring
                </IonButton>
              </motion.div>
            </div>
          </MotionPage>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen className="profile-content">
        <MotionPage>
        {/* Header */}
        <motion.div
          className="premium-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={springConfig.smooth}
        >
          <motion.div whileTap={{ scale: 0.9 }}>
            <IonButton
              fill="clear"
              className="close-button"
              onClick={async () => {
                await haptics.light();
                history.goBack();
              }}
            >
              <IonIcon icon={close} />
            </IonButton>
          </motion.div>
          <motion.div
            className="premium-icon-wrapper"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ ...springConfig.bouncy, delay: 0.1 }}
          >
            <IonIcon icon={star} className="premium-header-icon" />
          </motion.div>
          <motion.h1
            className="premium-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springConfig.smooth, delay: 0.15 }}
          >
            Unlock SavvyMum Premium
          </motion.h1>
          <motion.p
            className="premium-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springConfig.smooth, delay: 0.2 }}
          >
            Everything you need to master your family finances.
          </motion.p>
        </motion.div>

        {/* Pricing Options */}
        <motion.div
          className="pricing-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig.smooth, delay: 0.25 }}
        >
          <div className="pricing-options">
            <motion.button
              type="button"
              className={`pricing-option ${selectedPlan === 'monthly' ? 'selected' : ''}`}
              onClick={async () => {
                await haptics.selection();
                setSelectedPlan('monthly');
              }}
              whileTap={{ scale: 0.96 }}
              animate={{
                borderColor: selectedPlan === 'monthly' ? '#F97316' : '#E5E7EB',
                backgroundColor: selectedPlan === 'monthly' ? '#FFF7ED' : '#FFFFFF',
              }}
              transition={springConfig.snappy}
            >
              <div className="pricing-header">
                <span className="pricing-label">Monthly</span>
              </div>
              <div className="pricing-amount">£4.99</div>
              <div className="pricing-period">/month</div>
            </motion.button>
            <motion.button
              type="button"
              className={`pricing-option ${selectedPlan === 'yearly' ? 'selected' : ''}`}
              onClick={async () => {
                await haptics.selection();
                setSelectedPlan('yearly');
              }}
              whileTap={{ scale: 0.96 }}
              animate={{
                borderColor: selectedPlan === 'yearly' ? '#F97316' : '#E5E7EB',
                backgroundColor: selectedPlan === 'yearly' ? '#FFF7ED' : '#FFFFFF',
              }}
              transition={springConfig.snappy}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              >
                <IonBadge color="warning" className="savings-badge">SAVE 33%</IonBadge>
              </motion.div>
              <div className="pricing-header">
                <span className="pricing-label">Yearly</span>
              </div>
              <div className="pricing-amount">£39.99</div>
              <div className="pricing-period">/year</div>
            </motion.button>
          </div>
        </motion.div>

        {/* Features List */}
        <motion.div
          className="features-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig.smooth, delay: 0.3 }}
        >
          <h3 className="features-title">What's Included</h3>
          <div className="features-list">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...springConfig.smooth, delay: 0.35 + index * 0.08 }}
              >
                <motion.div
                  className="feature-icon"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...springConfig.bouncy, delay: 0.4 + index * 0.08 }}
                >
                  {feature.icon}
                </motion.div>
                <div className="feature-content">
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...springConfig.bouncy, delay: 0.45 + index * 0.08 }}
                >
                  <IonIcon icon={checkmarkCircle} className="check-icon" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="cta-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig.smooth, delay: 0.6 }}
        >
          <motion.div
            whileTap={{ scale: 0.96 }}
            transition={springConfig.snappy}
          >
            <IonButton
              expand="block"
              className="upgrade-button"
              onClick={handleUpgrade}
              disabled={isPurchasing || isRestoring}
            >
              {isPurchasing ? (
                <>
                  <IonSpinner name="crescent" className="button-spinner" />
                  <span style={{ marginLeft: '8px' }}>Processing…</span>
                </>
              ) : (
                `Start ${selectedPlan === 'yearly' ? 'Yearly' : 'Monthly'} Plan`
              )}
            </IonButton>
          </motion.div>
          <motion.p
            className="cta-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Cancel anytime. Subscriptions auto-renew.
          </motion.p>

          {/* Restore Purchases */}
          <motion.button
            type="button"
            className="restore-button"
            onClick={handleRestore}
            disabled={isPurchasing || isRestoring}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {isRestoring ? 'Restoring...' : 'Restore Purchases'}
          </motion.button>
        </motion.div>
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
