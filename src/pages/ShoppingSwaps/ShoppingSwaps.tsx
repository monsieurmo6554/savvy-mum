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
  IonSearchbar,
  IonChip,
  IonBadge,
  IonIcon,
  IonText,
  IonSkeletonText
} from '@ionic/react';
import { trendingDown, checkmarkCircle } from 'ionicons/icons';
import { useState, useEffect } from 'react';
import { getShoppingSwaps } from '../../services/supabase';
import './ShoppingSwaps.css';

const ShoppingSwaps: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [swaps, setSwaps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSwaps();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      loadSwaps(searchTerm);
    } else {
      loadSwaps();
    }
  }, [searchTerm]);

  const loadSwaps = async (term?: string) => {
    try {
      const data = await getShoppingSwaps(term);
      setSwaps(data);
    } catch (error) {
      console.error('Error loading swaps:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader className="swaps-header">
        <IonToolbar>
          <IonTitle>Shopping Swaps</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="swaps-content">
        <div className="swaps-hero">
          <div className="swaps-hero-content">
            <IonIcon icon={trendingDown} className="swaps-hero-icon" />
            <h2 className="swaps-hero-title">Smart Alternatives</h2>
            <p className="swaps-hero-subtitle">Find cheaper alternatives without sacrificing quality</p>
          </div>
        </div>

        <div className="swaps-search">
          <IonSearchbar
            value={searchTerm}
            onIonInput={(e) => setSearchTerm(e.detail.value!)}
            placeholder="Search for products..."
            className="swaps-searchbar"
          />
        </div>

        <div className="swaps-list">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <IonCard key={index} className="swap-card-skeleton">
                <IonCardContent>
                  <IonSkeletonText animated style={{ width: '70%', height: '20px' }} />
                  <IonSkeletonText animated style={{ width: '50%', height: '16px', marginTop: '12px' }} />
                  <IonSkeletonText animated style={{ width: '100%', height: '16px', marginTop: '12px' }} />
                </IonCardContent>
              </IonCard>
            ))
          ) : swaps.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🛒</div>
              <h3 className="empty-state-title">No swaps found</h3>
              <p className="empty-state-description">
                {searchTerm ? 'Try a different search term' : 'Check back soon for new swaps!'}
              </p>
            </div>
          ) : (
            swaps.map((swap) => (
              <IonCard key={swap.id} className="swap-card">
                <IonCardHeader className="swap-header">
                  <div className="swap-header-top">
                    <IonCardTitle className="swap-original">{swap.original_item}</IonCardTitle>
                    <IonBadge color="success" className="swap-savings-badge">
                      {swap.savings_amount || swap.savings}
                    </IonBadge>
                  </div>
                  <IonChip color="success" className="swap-chip">
                    <IonIcon icon={checkmarkCircle} style={{ fontSize: '14px', marginRight: '4px' }} />
                    {swap.swap_item}
                  </IonChip>
                </IonCardHeader>
                <IonCardContent className="swap-content">
                  {swap.description && (
                    <p className="swap-description">{swap.description}</p>
                  )}
                  {swap.savings_percentage && (
                    <IonText className="swap-percentage">
                      Save {swap.savings_percentage}% on average
                    </IonText>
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

export default ShoppingSwaps;
