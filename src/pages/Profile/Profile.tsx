import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon,
  IonBadge
} from '@ionic/react';
import { star, checkmarkCircle, close } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import MotionPage from '../../components/MotionPage';
import { purchasePlan } from '../../services/revenuecat';
import './Profile.css';

const Profile: React.FC = () => {
  const history = useHistory();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [isPurchasing, setIsPurchasing] = useState(false);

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
      if (!success) {
        alert('Purchase did not complete. Please try again.');
      }
    } catch (error: any) {
      const message = error?.message || 'Unable to start purchase. Check RevenueCat offerings.';
      alert(message);
    } finally {
      setIsPurchasing(false);
    }
  };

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
            <div 
              className={`pricing-option ${selectedPlan === 'monthly' ? 'selected' : ''}`}
              onClick={() => setSelectedPlan('monthly')}
            >
              <div className="pricing-header">
                <span className="pricing-label">Monthly</span>
              </div>
              <div className="pricing-amount">£4.99</div>
              <div className="pricing-period">/month</div>
            </div>
            <div 
              className={`pricing-option ${selectedPlan === 'yearly' ? 'selected' : ''}`}
              onClick={() => setSelectedPlan('yearly')}
            >
              <IonBadge color="warning" className="savings-badge">SAVE 33%</IonBadge>
              <div className="pricing-header">
                <span className="pricing-label">Yearly</span>
              </div>
              <div className="pricing-amount">£39.99</div>
              <div className="pricing-period">/year</div>
            </div>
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
            disabled={isPurchasing}
          >
            {isPurchasing ? 'Processing…' : `Start ${selectedPlan === 'yearly' ? 'Yearly' : 'Monthly'} Plan`}
          </IonButton>
          <p className="cta-note">Cancel anytime. Subscriptions auto-renew.</p>
        </div>
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
