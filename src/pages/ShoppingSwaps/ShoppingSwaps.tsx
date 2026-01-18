import {
  IonContent,
  IonPage,
  IonSearchbar,
  IonIcon,
  IonModal
} from '@ionic/react';
import { arrowForward, chevronForward, lockClosed, bookmark, bookmarkOutline, closeCircle, checkmarkCircle, storefrontOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import MotionPage from '../../components/MotionPage';
import './ShoppingSwaps.css';

interface Swap {
  id: number;
  category: string;
  original: {
    name: string;
    priceGBP: number;
    image: string;
  };
  swap: {
    name: string;
    priceGBP: number;
    image: string;
  };
  savingsGBP: number;
  whyItWorks: string;
  isLocked?: boolean;
  whereToBuy?: string[];
  tips?: string[];
}

const ShoppingSwaps: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSwap, setSelectedSwap] = useState<Swap | null>(null);
  const history = useHistory();
  const { formatAmount, currencySymbol, isItemSaved, saveItem, unsaveItem, isPremium } = useApp();

  // Amounts in GBP (will be converted based on location)
  const swaps: Swap[] = [
    {
      id: 1,
      category: 'Tinned Goods',
      original: {
        name: 'Heinz Baked Beans',
        priceGBP: 1.20,
        image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Beans',
        priceGBP: 0.29,
        image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=100&h=100&fit=crop'
      },
      savingsGBP: 0.91,
      whyItWorks: 'Store brand beans are often made in the same factories - same quality, lower price.',
      whereToBuy: ['Walmart', 'Target', 'Kroger', 'Aldi', 'Costco'],
      tips: [
        'Check the ingredients - often identical to name brands',
        'Buy in bulk when on sale for extra savings',
        'Store brands win blind taste tests regularly'
      ]
    },
    {
      id: 2,
      category: 'Cleaning',
      original: {
        name: 'Fairy Dish Soap',
        priceGBP: 2.50,
        image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Soap',
        priceGBP: 0.85,
        image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=100&h=100&fit=crop'
      },
      savingsGBP: 1.65,
      whyItWorks: 'Cleaning products contain similar active ingredients regardless of brand.',
      whereToBuy: ['Walmart', 'Target', 'Dollar General', 'Aldi'],
      tips: [
        'Look for the same active ingredient percentages',
        'Concentrate formulas are often better value',
        'Dilute with water for even more savings'
      ]
    },
    {
      id: 3,
      category: 'Baby',
      original: {
        name: 'Pampers Diapers',
        priceGBP: 9.00,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop'
      },
      swap: {
        name: 'Store Brand Diapers',
        priceGBP: 3.50,
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop'
      },
      savingsGBP: 5.50,
      whyItWorks: 'Store brand diapers pass the same safety tests and work just as well for most babies.',
      whereToBuy: ['Walmart (Parent\'s Choice)', 'Target (Up & Up)', 'Costco (Kirkland)', 'Amazon'],
      tips: [
        'Try a small pack first to check fit',
        'Costco Kirkland brand is highly rated by parents',
        'Subscribe & Save options give extra discounts'
      ]
    },
    {
      id: 4,
      category: 'Drinks',
      original: { name: 'Premium Brand', priceGBP: 0, image: '' },
      swap: { name: 'Budget Alternative', priceGBP: 0, image: '' },
      savingsGBP: 0,
      isLocked: true,
      whyItWorks: ''
    },
    {
      id: 5,
      category: 'Dairy',
      original: { name: 'Premium Brand', priceGBP: 0, image: '' },
      swap: { name: 'Budget Alternative', priceGBP: 0, image: '' },
      savingsGBP: 0,
      isLocked: true,
      whyItWorks: ''
    }
  ];

  const unlockedSwaps = swaps.filter(s => !s.isLocked);
  const totalSavingsGBP = unlockedSwaps.reduce((sum, swap) => sum + swap.savingsGBP, 0);

  const handleBookmark = (e: React.MouseEvent, swapId: number) => {
    e.stopPropagation();
    if (isItemSaved(swapId, 'swap')) {
      unsaveItem(swapId, 'swap');
    } else {
      saveItem(swapId, 'swap');
    }
  };

  const handleSwapClick = (swap: Swap) => {
    if (swap.isLocked && !isPremium) {
      history.push('/profile');
    } else {
      setSelectedSwap(swap);
    }
  };

  const filteredSwaps = searchTerm
    ? swaps.filter(s =>
        s.original.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.swap.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : swaps;

  return (
    <IonPage>
      <IonContent fullscreen className="swaps-content">
        <MotionPage>
        {/* Header */}
        <div className="swaps-header-section">
          <h1 className="swaps-title">Smart Swaps</h1>
          <p className="swaps-subtitle">Same quality, better price</p>
        </div>

        {/* Search Bar */}
        <div className="swaps-search-container">
          <IonSearchbar
            value={searchTerm}
            onIonInput={(e) => setSearchTerm(e.detail.value!)}
            placeholder="Search products..."
            className="swaps-searchbar"
          />
        </div>

        {/* Savings Hero */}
        <div className="savings-hero">
          <div className="savings-hero-content">
            <p className="savings-hero-label">Weekly Savings Potential</p>
            <h2 className="savings-hero-amount">{formatAmount(totalSavingsGBP)}</h2>
            <p className="savings-hero-sub">from {unlockedSwaps.length} smart swaps</p>
          </div>
          <div className="savings-hero-icon">
            <img
              src="https://em-content.zobj.net/source/apple/391/money-with-wings_1f4b8.png"
              alt="Savings"
              className="savings-hero-emoji"
            />
          </div>
        </div>

        {/* Swap Cards */}
        <div className="swaps-list">
          {filteredSwaps.map((swap) => {
            const isLocked = swap.isLocked && !isPremium;
            return (
            <button
              type="button"
              key={swap.id}
              className={`swap-card-modern ${isLocked ? 'locked' : ''}`}
              onClick={() => handleSwapClick(swap)}
            >
              <div className="swap-header">
                <span className="swap-category-badge">{swap.category}</span>
                {!isLocked && (
                  <button
                    className={`swap-bookmark-btn ${isItemSaved(swap.id, 'swap') ? 'saved' : ''}`}
                    onClick={(e) => handleBookmark(e, swap.id)}
                  >
                    <IonIcon icon={isItemSaved(swap.id, 'swap') ? bookmark : bookmarkOutline} />
                  </button>
                )}
              </div>

              <div className="swap-comparison">
                {/* Original Product */}
                <div className="swap-product">
                  <div className="product-image-wrapper">
                    {swap.original.image ? (
                      <img src={swap.original.image} alt={swap.original.name} />
                    ) : (
                      <div className="product-placeholder">
                        <IonIcon icon={lockClosed} />
                      </div>
                    )}
                  </div>
                  <div className="product-details">
                    <span className="product-label">Instead of</span>
                    <span className="product-name">{swap.original.name}</span>
                    <span className="product-price original">
                      {isLocked ? `${currencySymbol}•.••` : formatAmount(swap.original.priceGBP)}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="swap-arrow-container">
                  <IonIcon icon={arrowForward} className="swap-arrow-icon" />
                </div>

                {/* Swap Product */}
                <div className="swap-product">
                  <div className="product-image-wrapper">
                    {swap.swap.image ? (
                      <img src={swap.swap.image} alt={swap.swap.name} />
                    ) : (
                      <div className="product-placeholder">
                        <IonIcon icon={lockClosed} />
                      </div>
                    )}
                  </div>
                  <div className="product-details">
                    <span className="product-label">Try this</span>
                    <span className="product-name">{swap.swap.name}</span>
                    <span className="product-price swap">
                      {isLocked ? `${currencySymbol}•.••` : formatAmount(swap.swap.priceGBP)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Why it works - Micro explanation */}
              {!isLocked && swap.whyItWorks && (
                <div className="swap-why-section">
                  <p className="swap-why-label">Why this works:</p>
                  <p className="swap-why-text">{swap.whyItWorks}</p>
                </div>
              )}

              {/* Savings Footer */}
              <div className="swap-savings-footer">
                <span className="savings-label">You save</span>
                <span className={`savings-amount ${isLocked ? 'locked' : ''}`}>
                  {isLocked ? `${currencySymbol}•.••` : formatAmount(swap.savingsGBP)}
                </span>
              </div>
            </button>
          );
          })}
        </div>

        {/* Encouragement */}
        <div className="encouragement-section">
          <p className="encouragement-text">Every swap counts - you're making smart choices!</p>
        </div>

        {/* Unlock More - Only show for non-premium users */}
        {!isPremium && (
        <div className="unlock-section">
          <button type="button" className="unlock-card" onClick={() => history.push('/profile')}>
            <div className="unlock-content">
              <span className="unlock-badge">PRO</span>
              <div className="unlock-text">
                <h3>Unlock 50+ More Swaps</h3>
                <p>One less thing to worry about</p>
              </div>
            </div>
            <IonIcon icon={chevronForward} className="unlock-arrow" />
          </button>
        </div>
        )}
        </MotionPage>

        {/* Swap Detail Modal */}
        <IonModal
          isOpen={selectedSwap !== null}
          onDidDismiss={() => setSelectedSwap(null)}
          initialBreakpoint={0.85}
          breakpoints={[0, 0.85, 1]}
          className="swap-detail-modal"
        >
          {selectedSwap && (
            <div className="swap-detail-sheet">
              <div className="swap-detail-header">
                <button className="swap-detail-close" onClick={() => setSelectedSwap(null)}>
                  <IonIcon icon={closeCircle} />
                </button>
              </div>

              <div className="swap-detail-content">
                <span className="swap-detail-category">{selectedSwap.category}</span>

                {/* Comparison Cards */}
                <div className="swap-detail-comparison">
                  <div className="swap-detail-product original">
                    <div className="swap-detail-product-image">
                      <img src={selectedSwap.original.image} alt={selectedSwap.original.name} />
                    </div>
                    <span className="swap-detail-label">Instead of</span>
                    <span className="swap-detail-name">{selectedSwap.original.name}</span>
                    <span className="swap-detail-price original">{formatAmount(selectedSwap.original.priceGBP)}</span>
                  </div>

                  <div className="swap-detail-arrow">
                    <IonIcon icon={arrowForward} />
                  </div>

                  <div className="swap-detail-product swap">
                    <div className="swap-detail-product-image">
                      <img src={selectedSwap.swap.image} alt={selectedSwap.swap.name} />
                    </div>
                    <span className="swap-detail-label">Try this</span>
                    <span className="swap-detail-name">{selectedSwap.swap.name}</span>
                    <span className="swap-detail-price swap">{formatAmount(selectedSwap.swap.priceGBP)}</span>
                  </div>
                </div>

                {/* Savings Badge */}
                <div className="swap-detail-savings">
                  <span className="swap-detail-savings-label">You Save</span>
                  <span className="swap-detail-savings-amount">{formatAmount(selectedSwap.savingsGBP)}</span>
                  <span className="swap-detail-savings-sub">per item</span>
                </div>

                {/* Why it works */}
                <div className="swap-detail-why">
                  <h3>Why this works</h3>
                  <p>{selectedSwap.whyItWorks}</p>
                </div>

                {/* Where to buy */}
                {selectedSwap.whereToBuy && (
                  <div className="swap-detail-stores">
                    <h3><IonIcon icon={storefrontOutline} /> Where to find it</h3>
                    <div className="stores-list">
                      {selectedSwap.whereToBuy.map((store, index) => (
                        <span key={index} className="store-tag">{store}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tips */}
                {selectedSwap.tips && (
                  <div className="swap-detail-tips">
                    <h3>Pro Tips</h3>
                    <ul className="tips-list">
                      {selectedSwap.tips.map((tip, index) => (
                        <li key={index} className="tip-item">
                          <IonIcon icon={checkmarkCircle} className="tip-icon" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  className={`swap-detail-save-btn ${isItemSaved(selectedSwap.id, 'swap') ? 'saved' : ''}`}
                  onClick={() => {
                    if (isItemSaved(selectedSwap.id, 'swap')) {
                      unsaveItem(selectedSwap.id, 'swap');
                    } else {
                      saveItem(selectedSwap.id, 'swap');
                    }
                  }}
                >
                  <IonIcon icon={isItemSaved(selectedSwap.id, 'swap') ? bookmark : bookmarkOutline} />
                  {isItemSaved(selectedSwap.id, 'swap') ? 'Saved' : 'Save This Swap'}
                </button>
              </div>
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default ShoppingSwaps;
