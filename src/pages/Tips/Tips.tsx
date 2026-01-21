import {
  IonContent,
  IonPage,
  IonIcon,
  IonModal
} from '@ionic/react';
import { bookmark, bookmarkOutline, lockClosed, chevronForward, closeCircle, checkmarkCircle } from 'ionicons/icons';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';
import MotionPage from '../../components/MotionPage';
import { StaggeredList, StaggeredItem } from '../../components/StaggeredList';
import { haptics } from '../../utils/haptics';
import { springConfig } from '../../utils/animations';
import './Tips.css';

interface Tip {
  id: number;
  title: string;
  description: string;
  whyItWorks: string;
  savingsGBP: number;
  savingsLabel: string;
  category: string;
  image: string;
  isPremium: boolean;
  customSavingsText?: string;
  actionSteps: string[];
  proTip?: string;
}

const Tips: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTip, setSelectedTip] = useState<Tip | null>(null);
  const history = useHistory();
  const { formatAmount, isItemSaved, saveItem, unsaveItem, getSavedCount, isPremium } = useApp();

  const categories = ['All', 'Grocery', 'Cooking', 'Bills', 'Lifestyle'];

  // Amounts in GBP (will be converted based on location)
  const tips: Tip[] = [
    {
      id: 1,
      title: 'Switch to Store Brands',
      description: 'Most supermarket own-brands are made in the same factories as premium brands.',
      whyItWorks: 'Switching to store brands can cut grocery bills by 20-30% without changing habits.',
      savingsGBP: 15,
      savingsLabel: '/week',
      category: 'Grocery',
      image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Start with pantry staples like flour, sugar, and pasta',
        'Try store-brand cleaning products - same active ingredients',
        'Compare ingredients lists - often identical to name brands',
        'Keep a list of swaps that work for your family'
      ],
      proTip: 'Aldi and Lidl store brands are often award-winning quality at fraction of the price!'
    },
    {
      id: 2,
      title: 'Meal Prep Sundays',
      description: 'Dedicate 2 hours on Sunday to prep meals for the week. Reduces takeaway temptation.',
      whyItWorks: 'Families who meal prep save an average of 23% on food costs and waste 60% less.',
      savingsGBP: 30,
      savingsLabel: '/week',
      category: 'Cooking',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Plan 5 dinners on Saturday evening',
        'Write a shopping list based on your plan',
        'Prep vegetables and proteins on Sunday',
        'Store in labeled containers with dates'
      ],
      proTip: 'Start small - even prepping just 2-3 meals makes a difference!'
    },
    {
      id: 3,
      title: 'Energy Bill Audit',
      description: 'Switch appliances off at the wall, use LED bulbs, and wash clothes at 30°C.',
      whyItWorks: 'Small daily changes can reduce energy bills by 10-15% - that adds up over a year.',
      savingsGBP: 20,
      savingsLabel: '/month',
      category: 'Bills',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Switch all bulbs to LED - they last 25x longer',
        'Unplug phone chargers when not in use',
        'Wash clothes at 30°C - modern detergents work great',
        'Use a smart power strip for TV and gaming setup'
      ],
      proTip: 'A hot water bottle costs pennies vs electric blankets - old school wins!'
    },
    {
      id: 4,
      title: 'Freeze Bread & Milk',
      description: 'Buy reduced items near closing time and freeze immediately.',
      whyItWorks: 'Reduced section shopping can save up to 75% on staples that freeze perfectly.',
      savingsGBP: 10,
      savingsLabel: '/week',
      category: 'Grocery',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop',
      isPremium: false,
      actionSteps: [
        'Learn your local store\'s reduction times (usually 7-8pm)',
        'Freeze bread slices flat - toast straight from frozen',
        'Freeze milk in original container (leave room to expand)',
        'Batch buy and freeze reduced meat and fish'
      ],
      proTip: 'Download the Too Good To Go app for surprise bags of reduced food!'
    },
    {
      id: 5,
      title: 'Cashback Apps Strategy',
      description: 'Combine multiple cashback apps to maximize rewards on every purchase.',
      whyItWorks: 'Stacking cashback apps can return 3-8% on shopping you were already doing.',
      savingsGBP: 25,
      savingsLabel: '/month',
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop',
      isPremium: true,
      actionSteps: [],
      proTip: ''
    },
    {
      id: 6,
      title: 'Investment Basics',
      description: 'Start building wealth with as little as a small monthly amount.',
      whyItWorks: 'Starting early matters more than starting big - even small amounts compound.',
      savingsGBP: 0,
      savingsLabel: '',
      category: 'Lifestyle',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=200&h=200&fit=crop',
      isPremium: true,
      customSavingsText: 'Build Wealth',
      actionSteps: [],
      proTip: ''
    }
  ];

  const filteredTips = selectedCategory === 'All'
    ? tips
    : tips.filter(tip => tip.category === selectedCategory);

  const handleBookmark = async (e: React.MouseEvent, tipId: number) => {
    e.stopPropagation();
    if (isItemSaved(tipId, 'tip')) {
      await haptics.light();
      unsaveItem(tipId, 'tip');
    } else {
      await haptics.success();
      saveItem(tipId, 'tip');
    }
  };

  const handleTipClick = async (tip: Tip) => {
    await haptics.light();
    if (tip.isPremium && !isPremium) {
      history.push('/profile');
    } else {
      setSelectedTip(tip);
    }
  };

  const savedCount = getSavedCount();

  return (
    <IonPage>
      <IonContent fullscreen className="tips-content">
        <MotionPage>
          {/* Header */}
          <div className="tips-header-section">
            <h1 className="tips-title">Money Tips</h1>
            <p className="tips-subtitle">Small wins add up to big savings</p>
            {savedCount > 0 && (
              <p className="tips-saved-count">{savedCount} tip{savedCount !== 1 ? 's' : ''} saved</p>
            )}
          </div>

          {/* Category Filters */}
          <motion.div
            className="category-filters"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                onClick={async () => {
                  await haptics.selection();
                  setSelectedCategory(category);
                }}
                whileTap={{ scale: 0.92 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * index }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Tips List */}
          <StaggeredList className="tips-list" delay={0.15} staggerDelay={0.08}>
            {filteredTips.map((tip) => {
              const isLocked = tip.isPremium && !isPremium;
              return (
              <StaggeredItem key={tip.id}>
                <motion.button
                  type="button"
                  className={`tip-card-modern ${isLocked ? 'locked' : ''}`}
                  onClick={() => handleTipClick(tip)}
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ scale: 1.01 }}
                  transition={springConfig.snappy}
                >
              <div className="tip-image-container">
                <img src={tip.image} alt={tip.title} className="tip-image" />
                {isLocked && (
                  <div className="tip-lock-overlay">
                    <IonIcon icon={lockClosed} className="lock-icon" />
                  </div>
                )}
              </div>
              <div className="tip-content-modern">
                <div className="tip-header-modern">
                  <h3 className="tip-title-modern">{tip.title}</h3>
                  {isLocked ? (
                    <span className="premium-tag">PRO</span>
                  ) : tip.isPremium && isPremium ? (
                    <span className="premium-tag unlocked">UNLOCKED</span>
                  ) : (
                    <button
                      className={`bookmark-btn ${isItemSaved(tip.id, 'tip') ? 'saved' : ''}`}
                      onClick={(e) => handleBookmark(e, tip.id)}
                    >
                      <IonIcon icon={isItemSaved(tip.id, 'tip') ? bookmark : bookmarkOutline} />
                    </button>
                  )}
                </div>
                <p className="tip-desc-modern">{tip.description}</p>

                {/* Why it works - Micro explanation */}
                {(!tip.isPremium || isPremium) && tip.whyItWorks && (
                  <div className="tip-why-section">
                    <p className="tip-why-label">Why this works:</p>
                    <p className="tip-why-text">{tip.whyItWorks}</p>
                  </div>
                )}

                <div className="tip-footer-modern">
                  <span className="tip-savings-tag">
                    {tip.customSavingsText || `Save ${formatAmount(tip.savingsGBP)}${tip.savingsLabel}`}
                  </span>
                  <span className="tip-category-tag">{tip.category}</span>
                </div>
              </div>
                </motion.button>
              </StaggeredItem>
            );
            })}
          </StaggeredList>

        {/* Encouragement */}
        <div className="encouragement-section">
          <p className="encouragement-text">Nice work exploring these tips - small wins add up!</p>
        </div>

        {/* Premium CTA - Only show for non-premium users */}
        {!isPremium && (
        <motion.div
          className="premium-cta-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            type="button"
            className="premium-cta-card"
            onClick={async () => {
              await haptics.medium();
              history.push('/profile');
            }}
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            transition={springConfig.snappy}
          >
            <div className="premium-cta-content">
              <motion.span
                className="premium-cta-badge"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
              >
                PRO
              </motion.span>
              <div className="premium-cta-text">
                <h3>Unlock All 50+ Tips</h3>
                <p>One less thing to worry about</p>
              </div>
            </div>
            <IonIcon icon={chevronForward} className="premium-cta-arrow" />
          </motion.button>
        </motion.div>
        )}
        </MotionPage>

        {/* Tip Detail Modal */}
        <IonModal
          isOpen={selectedTip !== null}
          onDidDismiss={() => setSelectedTip(null)}
          initialBreakpoint={0.85}
          breakpoints={[0, 0.85, 1]}
          className="tip-detail-modal"
        >
          {selectedTip && (
            <div className="tip-detail-sheet">
              <div className="tip-detail-header">
                <motion.button
                  className="tip-detail-close"
                  onClick={async () => {
                    await haptics.light();
                    setSelectedTip(null);
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <IonIcon icon={closeCircle} />
                </motion.button>
              </div>

              <div className="tip-detail-hero">
                <img src={selectedTip.image} alt={selectedTip.title} className="tip-detail-image" />
                <div className="tip-detail-overlay">
                  <span className="tip-detail-category">{selectedTip.category}</span>
                  <h2 className="tip-detail-title">{selectedTip.title}</h2>
                  <div className="tip-detail-savings">
                    <span className="tip-detail-savings-amount">
                      {selectedTip.customSavingsText || `Save ${formatAmount(selectedTip.savingsGBP)}${selectedTip.savingsLabel}`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="tip-detail-content">
                <p className="tip-detail-description">{selectedTip.description}</p>

                <div className="tip-detail-why">
                  <h3>Why this works</h3>
                  <p>{selectedTip.whyItWorks}</p>
                </div>

                <div className="tip-detail-actions">
                  <h3>Action Steps</h3>
                  <ul className="tip-action-list">
                    {selectedTip.actionSteps.map((step, index) => (
                      <li key={index} className="tip-action-item">
                        <IonIcon icon={checkmarkCircle} className="tip-action-icon" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedTip.proTip && (
                  <div className="tip-detail-protip">
                    <span className="protip-label">Pro Tip</span>
                    <p>{selectedTip.proTip}</p>
                  </div>
                )}

                <motion.button
                  className={`tip-detail-save-btn ${isItemSaved(selectedTip.id, 'tip') ? 'saved' : ''}`}
                  onClick={async () => {
                    if (isItemSaved(selectedTip.id, 'tip')) {
                      await haptics.light();
                      unsaveItem(selectedTip.id, 'tip');
                    } else {
                      await haptics.success();
                      saveItem(selectedTip.id, 'tip');
                    }
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={springConfig.snappy}
                >
                  <motion.span
                    key={isItemSaved(selectedTip.id, 'tip') ? 'saved' : 'unsaved'}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={springConfig.bouncy}
                  >
                    <IonIcon icon={isItemSaved(selectedTip.id, 'tip') ? bookmark : bookmarkOutline} />
                  </motion.span>
                  {isItemSaved(selectedTip.id, 'tip') ? 'Saved' : 'Save This Tip'}
                </motion.button>
              </div>
            </div>
          )}
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Tips;
