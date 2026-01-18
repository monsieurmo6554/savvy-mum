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
import { useHistory } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import MotionPage from '../components/MotionPage';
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

  const handleReflection = (response: 'yes' | 'not_yet') => {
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
          <div className="savings-card-container">
            <IonCard className="savings-card">
              <IonCardContent>
              <div className="savings-card-content">
                <div className="savings-left">
                  <div className="savings-icon-wrapper">
                    <img
                      src="https://em-content.zobj.net/source/apple/391/money-bag_1f4b0.png"
                      alt="Money"
                      className="savings-emoji"
                    />
                  </div>
                  <div className="savings-info">
                    <p className="savings-label">Total Saved</p>
                    <h2 className="savings-amount">{formatAmount(totalSavedGBP)}</h2>
                  </div>
                </div>
                <div className="savings-right">
                  <div className="savings-trend">
                    <IonIcon icon={arrowUp} className="trend-icon" />
                    <span>+{formatAmount(weeklyIncreaseGBP)}</span>
                  </div>
                  <span className="trend-period">this week</span>
                </div>
              </div>

              {/* Weekly Goal */}
              <div className="weekly-goal">
                <div className="goal-header">
                  <span className="goal-label">Weekly Goal</span>
                  <span className="goal-amount">{formatAmount(weeklyIncreaseGBP)} / {formatAmount(weeklyGoalGBP)}</span>
                </div>
                <div className="goal-progress-bar">
                  <div className="goal-progress-fill" style={{ width: '47%' }}></div>
                </div>
              </div>
            </IonCardContent>
            </IonCard>
          </div>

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
        <div className="features-nav">
          {features.map((feature, index) => (
            <button
              type="button"
              key={index}
              className="feature-nav-item"
              onClick={() => history.push(feature.path)}
            >
              <div className="feature-nav-icon" style={{ background: `${feature.color}15`, color: feature.color }}>
                <IonIcon icon={feature.icon} />
              </div>
              <span className="feature-nav-label">{feature.label}</span>
            </button>
          ))}
        </div>

        {/* Saved Items Indicator */}
        {savedItemsCount > 0 && (
          <button type="button" className="saved-items-section" onClick={() => history.push('/saved')}>
            <IonIcon icon={bookmark} className="saved-icon" />
            <div className="saved-items-content">
              <p className="saved-items-text">
                You have {savedItemsCount} saved item{savedItemsCount !== 1 ? 's' : ''}
              </p>
              <p className="saved-items-subtext">Tap to view</p>
            </div>
            <IonIcon icon={chevronForward} className="saved-chevron" />
          </button>
        )}

        {/* Today's Tip */}
        <div className="todays-tip-section">
          <div className="section-header">
            <h3 className="section-title">Today's Tip</h3>
            <button type="button" className="see-all-link" onClick={() => history.push('/tips')}>
              See all
              <IonIcon icon={chevronForward} />
            </button>
          </div>
          <IonCard className="tip-card" button onClick={() => history.push('/tips')}>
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
        </div>

        {/* Savings Breakdown */}
        <div className="savings-breakdown-section">
          <div className="section-header">
            <h3 className="section-title">Savings Breakdown</h3>
          </div>
          <IonCard className="breakdown-card">
            <IonCardContent>
              {savingsBreakdown.map((item, index) => (
                <div key={index} className="breakdown-item">
                  <div className="breakdown-left">
                    <div className="breakdown-dot" style={{ backgroundColor: item.color }}></div>
                    <span className="breakdown-category">{item.category}</span>
                  </div>
                  <div className="breakdown-right">
                    <span className="breakdown-amount">{formatAmount(item.amountGBP)}</span>
                    <div className="breakdown-bar">
                      <div
                        className="breakdown-bar-fill"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </IonCardContent>
          </IonCard>
        </div>

        {/* Premium Card - Only show for non-premium users */}
        {!isPremium && (
        <div className="premium-card-section">
          <IonCard className="premium-card" button onClick={() => history.push('/profile')}>
            <IonCardContent>
              <div className="premium-card-content">
                <div className="premium-icon-container">
                  <IonIcon icon={star} className="premium-icon" />
                </div>
                <div className="premium-text">
                  <h3 className="premium-title">Unlock Premium</h3>
                  <p className="premium-subtitle">One less thing to worry about</p>
                </div>
                <IonIcon icon={chevronForward} className="premium-arrow" />
              </div>
            </IonCardContent>
          </IonCard>
        </div>
        )}
        </MotionPage>
      </IonContent>
    </IonPage>
  );
};

export default Home;
