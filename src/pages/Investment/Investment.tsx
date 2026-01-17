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
  IonBadge,
  IonProgressBar,
  IonIcon,
  IonText,
  IonSkeletonText
} from '@ionic/react';
import { school, lockClosed, playCircle } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { checkSubscriptionStatus } from '../../services/revenuecat';
import { getInvestmentLessons } from '../../services/supabase';
import MotionPage from '../../components/MotionPage';
import './Investment.css';

const Investment: React.FC = () => {
  const [isPremium, setIsPremium] = useState(false);
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLessons();
    checkPremiumStatus();
  }, []);

  const loadLessons = async () => {
    try {
      const data = await getInvestmentLessons();
      setLessons(data);
    } catch (error) {
      console.error('Error loading lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkPremiumStatus = async () => {
    const premium = await checkSubscriptionStatus();
    setIsPremium(premium);
  };

  const completedCount = lessons.filter((l: any) => l.completed).length;
  const progress = lessons.length > 0 ? (completedCount / lessons.length) * 100 : 0;

  return (
    <IonPage>
      <IonHeader className="investment-header">
        <IonToolbar>
          <IonTitle>Investment Basics</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="investment-content">
        <MotionPage>
        <div className="investment-hero">
          <div className="investment-hero-content">
            <IonIcon icon={school} className="investment-hero-icon" />
            <h2 className="investment-hero-title">Learn to Invest</h2>
            <p className="investment-hero-subtitle">Simple, approachable investment education</p>
          </div>
        </div>

        <div className="investment-progress-section">
          <IonCard className="progress-card">
            <IonCardContent>
              <div className="progress-header">
                <h3 className="progress-title">Your Progress</h3>
                <IonText className="progress-percentage">{Math.round(progress)}%</IonText>
              </div>
              <IonProgressBar value={progress / 100} className="progress-bar" />
              <p className="progress-text">
                {completedCount} of {lessons.length} lessons completed
              </p>
            </IonCardContent>
          </IonCard>
        </div>

        <div className="investment-lessons">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <IonCard key={index} className="lesson-card-skeleton">
                <IonCardContent>
                  <IonSkeletonText animated style={{ width: '60%', height: '20px' }} />
                  <IonSkeletonText animated style={{ width: '100%', height: '16px', marginTop: '12px' }} />
                </IonCardContent>
              </IonCard>
            ))
          ) : lessons.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📚</div>
              <h3 className="empty-state-title">No lessons available</h3>
              <p className="empty-state-description">Check back soon for investment lessons!</p>
            </div>
          ) : (
            lessons.map((lesson, index) => (
              <IonCard key={lesson.id} className="lesson-card">
                <IonCardHeader className="lesson-header">
                  <div className="lesson-header-content">
                    <div className="lesson-number">{index + 1}</div>
                    <div className="lesson-title-wrapper">
                      <IonCardTitle className="lesson-title">{lesson.title}</IonCardTitle>
                      {lesson.is_premium && !isPremium && (
                        <IonBadge color="warning" className="lesson-badge">
                          <IonIcon icon={lockClosed} style={{ fontSize: '12px', marginRight: '4px' }} />
                          Premium
                        </IonBadge>
                      )}
                    </div>
                  </div>
                </IonCardHeader>
                <IonCardContent className="lesson-content">
                  <p className="lesson-description">{lesson.content}</p>
                  {lesson.is_premium && !isPremium ? (
                    <IonButton expand="block" className="lesson-button-locked" onClick={() => window.location.href = '/profile'}>
                      <IonIcon icon={lockClosed} slot="start" />
                      Unlock Premium to Access
                    </IonButton>
                  ) : (
                    <IonButton expand="block" className="lesson-button">
                      <IonIcon icon={playCircle} slot="start" />
                      {lesson.completed ? 'Review Lesson' : 'Start Lesson'}
                    </IonButton>
                  )}
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Investment;
