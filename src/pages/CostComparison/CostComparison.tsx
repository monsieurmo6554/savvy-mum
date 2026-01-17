import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonIcon,
  IonBadge
} from '@ionic/react';
import { calculator, trendingDown, checkmarkCircle } from 'ionicons/icons';
import { useState } from 'react';
import MotionPage from '../../components/MotionPage';
import './CostComparison.css';

interface Comparison {
  item: string;
  store1: { name: string; price: number };
  store2: { name: string; price: number };
  savings: number;
}

const CostComparison: React.FC = () => {
  const [itemName, setItemName] = useState('');
  const [comparisons, setComparisons] = useState<Comparison[]>([]);

  const handleCompare = () => {
    if (!itemName.trim()) return;
    
    // Placeholder - would fetch real data
    const newComparison: Comparison = {
      item: itemName,
      store1: { name: 'Tesco', price: 2.50 },
      store2: { name: 'Asda', price: 2.20 },
      savings: 0.30
    };
    setComparisons([newComparison, ...comparisons]);
    setItemName('');
  };

  return (
    <IonPage>
      <IonHeader className="comparison-header">
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" />
          </IonButtons>
          <IonTitle>Cost Comparison</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="comparison-content">
        <MotionPage>
        <div className="comparison-hero">
          <div className="comparison-hero-content">
            <IonIcon icon={calculator} className="comparison-hero-icon" />
            <h2 className="comparison-hero-title">Compare Prices</h2>
            <p className="comparison-hero-subtitle">Find the best deals across stores</p>
          </div>
        </div>

        <div className="comparison-input-section">
          <IonCard className="input-card">
            <IonCardHeader>
              <IonCardTitle className="input-card-title">Search for an Item</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonItem className="input-item">
                <IonLabel position="stacked">Item Name</IonLabel>
                <IonInput
                  value={itemName}
                  placeholder="e.g., Milk, Bread, Chicken"
                  onIonInput={(e) => setItemName(e.detail.value!)}
                  className="comparison-input"
                />
              </IonItem>
              <IonButton 
                expand="block" 
                onClick={handleCompare} 
                className="compare-button"
                disabled={!itemName.trim()}
              >
                <IonIcon icon={trendingDown} slot="start" />
                Compare Prices
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>

        <div className="comparison-results">
          {comparisons.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3 className="empty-state-title">No comparisons yet</h3>
              <p className="empty-state-description">Search for an item to compare prices across stores</p>
            </div>
          ) : (
            comparisons.map((comp, idx) => (
              <IonCard key={idx} className="comparison-result-card">
                <IonCardHeader className="result-header">
                  <IonCardTitle className="result-item-name">{comp.item}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent className="result-content">
                  <IonList className="result-list">
                    <IonItem className="result-item">
                      <IonLabel>
                        <h3 className="store-name">{comp.store1.name}</h3>
                        <p className="store-price">£{comp.store1.price.toFixed(2)}</p>
                      </IonLabel>
                    </IonItem>
                    <IonItem className="result-item">
                      <IonLabel>
                        <h3 className="store-name">{comp.store2.name}</h3>
                        <p className="store-price best-price">£{comp.store2.price.toFixed(2)}</p>
                      </IonLabel>
                      <IonBadge color="success" className="best-badge">
                        <IonIcon icon={checkmarkCircle} style={{ fontSize: '12px', marginRight: '4px' }} />
                        Best Price
                      </IonBadge>
                    </IonItem>
                    <IonItem className="result-item savings-item">
                      <IonLabel>
                        <h3 className="savings-label">You Save</h3>
                        <p className="savings-amount">£{comp.savings.toFixed(2)} at {comp.store2.name}</p>
                      </IonLabel>
                    </IonItem>
                  </IonList>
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

export default CostComparison;
