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
  IonBadge,
  IonIcon,
  IonButton,
  IonSkeletonText,
  IonText
} from '@ionic/react';
import { checkmarkCircle, lockClosed, sparkles } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { getMoneyTips } from '../../services/supabase';
import { checkSubscriptionStatus } from '../../services/revenuecat';
import './Tips.css';

interface MoneyTip {
  id: string;
  title: string;
  content: string;
  category: string;
  is_premium: boolean;
  created_at: string;
}

const Tips: React.FC = () => {
  const [tips, setTips] = useState<MoneyTip[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTips();
    checkPremiumStatus();
  }, []);

  const loadTips = async () => {
    try {
      const data = await getMoneyTips();
      setTips(data);
    } catch (error) {
      console.error('Error loading tips:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkPremiumStatus = async () => {
    const premium = await checkSubscriptionStatus();
    setIsPremium(premium);
  };

  return (
    <IonPage>
      <IonHeader className="tips-header">
        <IonToolbar>
          <IonTitle>Money-Saving Tips</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="tips-content">
        <div className="tips-hero">
          <div className="tips-hero-content">
            <IonIcon icon={sparkles} className="tips-hero-icon" />
            <h2 className="tips-hero-title">Daily Tips</h2>
            <p className="tips-hero-subtitle">Practical strategies to save money every day</p>
          </div>
        </div>

        <div className="tips-list">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <IonCard key={index} className="tip-card-skeleton">
                <IonCardContent>
                  <IonSkeletonText animated style={{ width: '60%', height: '20px' }} />
                  <IonSkeletonText animated style={{ width: '100%', height: '16px', marginTop: '12px' }} />
                  <IonSkeletonText animated style={{ width: '80%', height: '16px', marginTop: '8px' }} />
                </IonCardContent>
              </IonCard>
            ))
          ) : tips.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💡</div>
              <h3 className="empty-state-title">No tips available</h3>
              <p className="empty-state-description">Check back later for new money-saving tips!</p>
            </div>
          ) : (
            tips.map((tip) => (
              <IonCard key={tip.id} className="tip-card">
                <IonCardHeader className="tip-header">
                  <div className="tip-header-content">
                    <IonCardTitle className="tip-title">{tip.title}</IonCardTitle>
                    {tip.is_premium && (
                      <IonBadge 
                        color={isPremium ? "success" : "warning"}
                        className="tip-badge"
                      >
                        <IonIcon 
                          icon={isPremium ? checkmarkCircle : lockClosed} 
                          style={{ fontSize: '12px', marginRight: '4px' }} 
                        />
                        Premium
                      </IonBadge>
                    )}
                  </div>
                  {tip.category && (
                    <IonText className="tip-category">{tip.category}</IonText>
                  )}
                </IonCardHeader>
                <IonCardContent className="tip-content">
                  {tip.is_premium && !isPremium ? (
                    <div className="tip-premium-lock">
                      <IonIcon icon={lockClosed} className="premium-lock-icon" />
                      <p className="premium-lock-text">
                        This tip is available for premium members
                      </p>
                      <IonButton 
                        expand="block" 
                        className="premium-unlock-button"
                        onClick={() => window.location.href = '/profile'}
                      >
                        Unlock Premium
                      </IonButton>
                    </div>
                  ) : (
                    <p className="tip-text">{tip.content}</p>
                  )}
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tips;
