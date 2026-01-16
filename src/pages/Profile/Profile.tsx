import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonButton,
  IonItem,
  IonLabel,
  IonBadge,
  IonIcon,
  IonList,
  IonText
} from '@ionic/react';
import { person, checkmarkCircle, star, settings, helpCircle, documentText, logOut } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { checkSubscriptionStatus, purchaseSubscription, restorePurchases } from '../../services/revenuecat';
import './Profile.css';

const Profile: React.FC = () => {
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkPremium();
  }, []);

  const checkPremium = async () => {
    const premium = await checkSubscriptionStatus();
    setIsPremium(premium);
    setLoading(false);
  };

  const handleUpgrade = async () => {
    try {
      const success = await purchaseSubscription('premium_monthly');
      if (success) {
        setIsPremium(true);
      }
    } catch (error) {
      console.error('Error purchasing:', error);
    }
  };

  const handleRestore = async () => {
    const restored = await restorePurchases();
    setIsPremium(restored);
  };

  const menuItems = [
    { icon: settings, label: 'Settings', path: '/settings' },
    { icon: helpCircle, label: 'Help & Support', path: '/help' },
    { icon: documentText, label: 'Privacy Policy', path: '/privacy' },
    { icon: documentText, label: 'Terms of Service', path: '/terms' }
  ];

  return (
    <IonPage>
      <IonHeader className="profile-header">
        <IonToolbar>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="profile-content">
        <div className="profile-hero">
          <div className="profile-avatar">
            <IonIcon icon={person} className="avatar-icon" />
          </div>
          <h2 className="profile-name">Savvy Mum</h2>
          <p className="profile-email">savvymum@example.com</p>
        </div>

        <div className="profile-subscription-section">
          <IonCard className="subscription-card">
            <IonCardHeader>
              <IonCardTitle className="subscription-title">Subscription Status</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              {loading ? (
                <div className="loading-state">Loading...</div>
              ) : (
                <>
                  {isPremium ? (
                    <div className="premium-status">
                      <IonBadge color="success" className="premium-badge">
                        <IonIcon icon={checkmarkCircle} style={{ fontSize: '16px', marginRight: '6px' }} />
                        Premium Member
                      </IonBadge>
                      <IonText className="premium-description">
                        You have access to all premium features
                      </IonText>
                    </div>
                  ) : (
                    <div className="free-status">
                      <IonBadge color="medium" className="free-badge">
                        Free Plan
                      </IonBadge>
                      <IonText className="free-description">
                        Upgrade to unlock premium features and save even more
                      </IonText>
                      <IonButton expand="block" className="upgrade-button" onClick={handleUpgrade}>
                        <IonIcon icon={star} slot="start" />
                        Upgrade to Premium
                      </IonButton>
                    </div>
                  )}
                  <IonButton expand="block" fill="outline" className="restore-button" onClick={handleRestore}>
                    Restore Purchases
                  </IonButton>
                </>
              )}
            </IonCardContent>
          </IonCard>
        </div>

        <div className="profile-menu-section">
          <IonList className="profile-menu">
            {menuItems.map((item, index) => (
              <IonItem key={index} button className="menu-item" onClick={() => console.log(item.path)}>
                <IonIcon icon={item.icon} slot="start" className="menu-icon" />
                <IonLabel>{item.label}</IonLabel>
              </IonItem>
            ))}
            <IonItem button className="menu-item menu-item-danger" onClick={() => console.log('logout')}>
              <IonIcon icon={logOut} slot="start" className="menu-icon" />
              <IonLabel>Sign Out</IonLabel>
            </IonItem>
          </IonList>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
