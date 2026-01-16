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
  IonIcon,
  IonBadge,
  IonSkeletonText
} from '@ionic/react';
import { restaurant, time, people, add } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { getMealPlans } from '../../services/supabase';
import './BatchCooking.css';

const BatchCooking: React.FC = () => {
  const [mealPlans, setMealPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMealPlans();
  }, []);

  const loadMealPlans = async () => {
    try {
      const data = await getMealPlans();
      setMealPlans(data);
    } catch (error) {
      console.error('Error loading meal plans:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="cooking-header">
        <IonToolbar>
          <IonTitle>Batch Cooking</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="cooking-content">
        <div className="cooking-hero">
          <div className="cooking-hero-content">
            <IonIcon icon={restaurant} className="cooking-hero-icon" />
            <h2 className="cooking-hero-title">Meal Planning</h2>
            <p className="cooking-hero-subtitle">Save time and money with batch cooking</p>
          </div>
        </div>

        <div className="cooking-list">
          {loading ? (
            Array.from({ length: 2 }).map((_, index) => (
              <IonCard key={index} className="meal-card-skeleton">
                <IonCardContent>
                  <IonSkeletonText animated style={{ width: '60%', height: '20px' }} />
                  <IonSkeletonText animated style={{ width: '40%', height: '16px', marginTop: '12px' }} />
                  <IonSkeletonText animated style={{ width: '100%', height: '16px', marginTop: '12px' }} />
                </IonCardContent>
              </IonCard>
            ))
          ) : mealPlans.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🍳</div>
              <h3 className="empty-state-title">No meal plans yet</h3>
              <p className="empty-state-description">Check back soon for batch cooking recipes!</p>
            </div>
          ) : (
            mealPlans.map((meal) => (
              <IonCard key={meal.id} className="meal-card">
                <IonCardHeader className="meal-header">
                  <IonCardTitle className="meal-title">{meal.name}</IonCardTitle>
                  <div className="meal-meta">
                    {meal.prep_time && (
                      <IonBadge color="primary" className="meal-badge">
                        <IonIcon icon={time} style={{ fontSize: '12px', marginRight: '4px' }} />
                        {meal.prep_time}
                      </IonBadge>
                    )}
                    {meal.servings && (
                      <IonBadge color="success" className="meal-badge">
                        <IonIcon icon={people} style={{ fontSize: '12px', marginRight: '4px' }} />
                        {meal.servings} servings
                      </IonBadge>
                    )}
                  </div>
                </IonCardHeader>
                <IonCardContent className="meal-content">
                  <div className="meal-section">
                    <h4 className="meal-section-title">Ingredients</h4>
                    <ul className="meal-list">
                      {(Array.isArray(meal.ingredients) ? meal.ingredients : []).map((ing: string, idx: number) => (
                        <li key={idx} className="meal-list-item">{ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="meal-section">
                    <h4 className="meal-section-title">Instructions</h4>
                    <ol className="meal-list">
                      {(Array.isArray(meal.instructions) ? meal.instructions : []).map((step: string, idx: number) => (
                        <li key={idx} className="meal-list-item">{step}</li>
                      ))}
                    </ol>
                  </div>
                  <IonButton expand="block" className="meal-button">
                    <IonIcon icon={add} slot="start" />
                    Add to Shopping List
                  </IonButton>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default BatchCooking;
