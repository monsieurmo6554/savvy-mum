import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon,
  IonBadge,
  IonSpinner
} from '@ionic/react';
import { star, checkmarkCircle, close, sparkles } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import { purchasePlan, restorePurchases } from '../../services/revenuecat';
import { useApp } from '../../contexts/AppContext';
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
    setIsPurchasing(true);
    try {
      const success = await purchasePlan(selectedPlan);
      if (success) {
        await refreshSubscription();
        setPurchaseSuccess(true);
      } else {
        // Double-check subscription status in case it succeeded
        const isNowPremium = await refreshSubscription();
        if (isNowPremium) {
          setPurchaseSuccess(true);
        } else {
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
          setPurchaseSuccess(true);
        } else {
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
              <IonButton
                fill="clear"
                className="close-button"
                onClick={() => history.push('/')}
              >
                <IonIcon icon={close} />
              </IonButton>
              <div className="success-icon-wrapper">
                <IonIcon icon={sparkles} className="success-icon" />
              </div>
              <h1 className="success-title">You're Premium!</h1>
              <p className="success-subtitle">
                Thank you for subscribing. All premium features are now unlocked.
              </p>
              <div className="success-features">
                {features.map((feature, index) => (
                  <div key={index} className="success-feature-item">
                    <IonIcon icon={checkmarkCircle} className="success-check" />
                    <span>{feature.title}</span>
                  </div>
                ))}
              </div>
              <IonButton
                expand="block"
                className="explore-button"
                onClick={() => history.push('/')}
              >
                Start Exploring
              </IonButton>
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
        <div className="premium-header">
          <IonButton
            fill="clear"
            className="close-button"
            onClick={() => history.goBack()}
          >
            <IonIcon icon={close} />
          </IonButton>
          <div className="premium-icon-wrapper">
            <IonIcon icon={star} className="premium-header-icon" />
          </div>
          <h1 className="premium-title">Unlock SavvyMum Premium</h1>
          <p className="premium-subtitle">Everything you need to master your family finances.</p>
        </div>

        {/* Pricing Options */}
        <div className="pricing-section">
          <div className="pricing-options">
            <button
              type="button"
              className={`pricing-option ${selectedPlan === 'monthly' ? 'selected' : ''}`}
              onClick={() => setSelectedPlan('monthly')}
            >
              <div className="pricing-header">
                <span className="pricing-label">Monthly</span>
              </div>
              <div className="pricing-amount">£4.99</div>
              <div className="pricing-period">/month</div>
            </button>
            <button
              type="button"
              className={`pricing-option ${selectedPlan === 'yearly' ? 'selected' : ''}`}
              onClick={() => setSelectedPlan('yearly')}
            >
              <IonBadge color="warning" className="savings-badge">SAVE 33%</IonBadge>
              <div className="pricing-header">
                <span className="pricing-label">Yearly</span>
              </div>
              <div className="pricing-amount">£39.99</div>
              <div className="pricing-period">/year</div>
            </button>
          </div>
        </div>

        {/* Features List */}
        <div className="features-section">
          <h3 className="features-title">What's Included</h3>
          <div className="features-list">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-icon">{feature.icon}</div>
                <div className="feature-content">
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
                <IonIcon icon={checkmarkCircle} className="check-icon" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="cta-section">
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
          <p className="cta-note">Cancel anytime. Subscriptions auto-renew.</p>

          {/* Restore Purchases */}
          <button
            type="button"
            className="restore-button"
            onClick={handleRestore}
            disabled={isPurchasing || isRestoring}
          >
            {isRestoring ? 'Restoring...' : 'Restore Purchases'}
          </button>
        </div>
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
