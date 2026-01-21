import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/react';
import {
  bulb,
  swapHorizontal,
  restaurant,
  star,
  arrowUp,
  bookmarkOutline,
  bookmark,
  chevronForward,
  checkmarkCircle
} from 'ionicons/icons';
import { motion } from 'framer-motion';
import { useHistory } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import MotionPage from '../components/MotionPage';
import AnimatedCounter from '../components/AnimatedCounter';
import AnimatedProgress from '../components/AnimatedProgress';
import { StaggeredList, StaggeredItem } from '../components/StaggeredList';
import { haptics } from '../utils/haptics';
import { springConfig } from '../utils/animations';
import './Home.css';

const Home: React.FC = () => {
  const history = useHistory();
  const {
    formatAmount,
    getSavedCount,
    getThisWeeksReflection,
    setWeeklyReflection,
    isPremium
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const features = [
    { icon: bulb, label: 'Tips', path: '/tips', color: '#F59E0B' },
    { icon: swapHorizontal, label: 'Swaps', path: '/shopping-swaps', color: '#10B981' },
    { icon: restaurant, label: 'Cooking', path: '/batch-cooking', color: '#F97316' },
    { icon: star, label: 'Premium', path: '/profile', color: '#8B5CF6' }
  ];

  // Amounts in GBP (will be converted based on location)
  const savingsBreakdown = [
    { category: 'Groceries', amountGBP: 52.30, color: '#EF4444', percentage: 40 },
    { category: 'Bills', amountGBP: 35.00, color: '#10B981', percentage: 27 },
    { category: 'Lifestyle', amountGBP: 25.20, color: '#F59E0B', percentage: 19 },
    { category: 'Other', amountGBP: 15.00, color: '#3B82F6', percentage: 14 }
  ];

  const totalSavedGBP = 127.50;
  const weeklyIncreaseGBP = 23.50;
  const weeklyGoalGBP = 50;

  const savedItemsCount = getSavedCount();
  const weeklyReflection = getThisWeeksReflection();

  const handleReflection = async (response: 'yes' | 'not_yet') => {
    await haptics.success();
    setWeeklyReflection(response);
  };

  return (
    <IonPage>
      <IonContent fullscreen className="home-content">
        <MotionPage>
          {/* Orange Header Section */}
          <div className="home-header">
            <div className="header-content">
              <p className="greeting">{getGreeting()}</p>
              <h1 className="app-title">SavvyMum</h1>
            </div>
          </div>

          {/* Total Saved Card */}
          <motion.div
            className="savings-card-container"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...springConfig.smooth, delay: 0.1 }}
          >
            <IonCard className="savings-card">
              <IonCardContent>
              <div className="savings-card-content">
                <div className="savings-left">
                  <motion.div
                    className="savings-icon-wrapper"
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ ...springConfig.bouncy, delay: 0.3 }}
                  >
                    <img
                      src="https://em-content.zobj.net/source/apple/391/money-bag_1f4b0.png"
                      alt="Money"
                      className="savings-emoji"
                    />
                  </motion.div>
                  <div className="savings-info">
                    <p className="savings-label">Total Saved</p>
                    <h2 className="savings-amount">
                      <AnimatedCounter
                        value={totalSavedGBP}
                        prefix="£"
                        decimals={2}
                        duration={1.5}
                      />
                    </h2>
                  </div>
                </div>
                <motion.div
                  className="savings-right"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="savings-trend">
                    <motion.div
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <IonIcon icon={arrowUp} className="trend-icon" />
                    </motion.div>
                    <span>+{formatAmount(weeklyIncreaseGBP)}</span>
                  </div>
                  <span className="trend-period">this week</span>
                </motion.div>
              </div>

              {/* Weekly Goal */}
              <div className="weekly-goal">
                <div className="goal-header">
                  <span className="goal-label">Weekly Goal</span>
                  <span className="goal-amount">{formatAmount(weeklyIncreaseGBP)} / {formatAmount(weeklyGoalGBP)}</span>
                </div>
                <AnimatedProgress
                  value={weeklyIncreaseGBP}
                  max={weeklyGoalGBP}
                  height={8}
                  color="#F97316"
                  delay={0.7}
                />
              </div>
            </IonCardContent>
            </IonCard>
          </motion.div>

        {/* Weekly Reflection - Gentle Check-in */}
        {!weeklyReflection?.completed && (
          <div className="reflection-section">
            <IonCard className="reflection-card">
              <IonCardContent>
                <div className="reflection-content">
                  <p className="reflection-question">Did you try any money-saving tips this week?</p>
                  <div className="reflection-buttons">
                    <button
                      className="reflection-btn yes"
                      onClick={() => handleReflection('yes')}
                    >
                      Yes, I did!
                    </button>
                    <button
                      className="reflection-btn not-yet"
                      onClick={() => handleReflection('not_yet')}
                    >
                      Not yet
                    </button>
                  </div>
                  <p className="reflection-note">No pressure - just checking in</p>
                </div>
              </IonCardContent>
            </IonCard>
          </div>
        )}

        {/* Encouragement after reflection */}
        {weeklyReflection?.completed && (
          <div className="encouragement-card-section">
            <div className="encouragement-card">
              <IonIcon icon={checkmarkCircle} className="encouragement-icon" />
              <p className="encouragement-message">
                {weeklyReflection.response === 'yes'
                  ? "Nice work! Small wins add up."
                  : "No worries - every week is a fresh start."}
              </p>
            </div>
          </div>
        )}

        {/* Feature Navigation */}
        <StaggeredList className="features-nav" delay={0.2} staggerDelay={0.06}>
          {features.map((feature, index) => (
            <StaggeredItem key={index}>
              <motion.button
                type="button"
                className="feature-nav-item"
                onClick={async () => {
                  await haptics.light();
                  history.push(feature.path);
                }}
                whileTap={{ scale: 0.92 }}
                whileHover={{ scale: 1.05 }}
                transition={springConfig.snappy}
              >
                <div className="feature-nav-icon" style={{ background: `${feature.color}15`, color: feature.color }}>
                  <IonIcon icon={feature.icon} />
                </div>
                <span className="feature-nav-label">{feature.label}</span>
              </motion.button>
            </StaggeredItem>
          ))}
        </StaggeredList>

        {/* Saved Items Indicator */}
        {savedItemsCount > 0 && (
          <motion.button
            type="button"
            className="saved-items-section"
            onClick={async () => {
              await haptics.light();
              history.push('/saved');
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springConfig.smooth, delay: 0.4 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...springConfig.bouncy, delay: 0.5 }}
            >
              <IonIcon icon={bookmark} className="saved-icon" />
            </motion.div>
            <div className="saved-items-content">
              <p className="saved-items-text">
                You have {savedItemsCount} saved item{savedItemsCount !== 1 ? 's' : ''}
              </p>
              <p className="saved-items-subtext">Tap to view</p>
            </div>
            <IonIcon icon={chevronForward} className="saved-chevron" />
          </motion.button>
        )}

        {/* Today's Tip */}
        <motion.div
          className="todays-tip-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig.smooth, delay: 0.5 }}
        >
          <div className="section-header">
            <h3 className="section-title">Today's Tip</h3>
            <motion.button
              type="button"
              className="see-all-link"
              onClick={async () => {
                await haptics.light();
                history.push('/tips');
              }}
              whileTap={{ scale: 0.95 }}
            >
              See all
              <IonIcon icon={chevronForward} />
            </motion.button>
          </div>
          <motion.div
            whileTap={{ scale: 0.98 }}
            transition={springConfig.snappy}
          >
            <IonCard
              className="tip-card"
              button
              onClick={async () => {
                await haptics.light();
                history.push('/tips');
              }}
            >
              <IonCardContent>
                <div className="tip-card-content">
                  <div className="tip-image-wrapper">
                    <img
                      src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=120&h=120&fit=crop"
                      alt="Store brands"
                      className="tip-image"
                    />
                  </div>
                  <div className="tip-content">
                    <h4 className="tip-title">Switch to Store Brands</h4>
                    <p className="tip-description">
                      Most supermarket own-brands are made in the same factories. Same quality, better price.
                    </p>
                    <div className="tip-meta">
                      <span className="tip-savings">Save {formatAmount(15)}/week</span>
                    </div>
                  </div>
                  <IonIcon icon={bookmarkOutline} className="tip-bookmark" />
                </div>
              </IonCardContent>
            </IonCard>
          </motion.div>
        </motion.div>

        {/* Savings Breakdown */}
        <motion.div
          className="savings-breakdown-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springConfig.smooth, delay: 0.6 }}
        >
          <div className="section-header">
            <h3 className="section-title">Savings Breakdown</h3>
          </div>
          <IonCard className="breakdown-card">
            <IonCardContent>
              {savingsBreakdown.map((item, index) => (
                <motion.div
                  key={index}
                  className="breakdown-item"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <div className="breakdown-left">
                    <motion.div
                      className="breakdown-dot"
                      style={{ backgroundColor: item.color }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ ...springConfig.bouncy, delay: 0.8 + index * 0.1 }}
                    />
                    <span className="breakdown-category">{item.category}</span>
                  </div>
                  <div className="breakdown-right">
                    <span className="breakdown-amount">{formatAmount(item.amountGBP)}</span>
                    <AnimatedProgress
                      value={item.percentage}
                      max={100}
                      height={6}
                      color={item.color}
                      delay={0.9 + index * 0.1}
                    />
                  </div>
                </motion.div>
              ))}
            </IonCardContent>
          </IonCard>
        </motion.div>

        {/* Premium Card - Only show for non-premium users */}
        {!isPremium && (
        <motion.div
          className="premium-card-section"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...springConfig.smooth, delay: 0.8 }}
        >
          <motion.div
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            transition={springConfig.snappy}
          >
            <IonCard
              className="premium-card"
              button
              onClick={async () => {
                await haptics.medium();
                history.push('/profile');
              }}
            >
              <IonCardContent>
                <div className="premium-card-content">
                  <motion.div
                    className="premium-icon-container"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  >
                    <IonIcon icon={star} className="premium-icon" />
                  </motion.div>
                  <div className="premium-text">
                    <h3 className="premium-title">Unlock Premium</h3>
                    <p className="premium-subtitle">One less thing to worry about</p>
                  </div>
                  <IonIcon icon={chevronForward} className="premium-arrow" />
                </div>
              </IonCardContent>
            </IonCard>
          </motion.div>
        </motion.div>
        )}
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Home;
