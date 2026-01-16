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
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonButton,
  IonText
} from '@ionic/react';
import { 
  wallet, 
  cart, 
  restaurant, 
  calculator,
  school,
  trendingUp,
  sparkles
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const history = useHistory();

  const features = [
    {
      title: 'Money Tips',
      icon: wallet,
      path: '/tips',
      color: '#8B5CF6',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
      description: 'Daily money-saving tips',
      count: '50+'
    },
    {
      title: 'Shopping Swaps',
      icon: cart,
      path: '/shopping-swaps',
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
      description: 'Find cheaper alternatives',
      count: '100+'
    },
    {
      title: 'Batch Cooking',
      icon: restaurant,
      path: '/batch-cooking',
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
      description: 'Meal planning made easy',
      count: '20+'
    },
    {
      title: 'Cost Comparison',
      icon: calculator,
      path: '/cost-comparison',
      color: '#EF4444',
      gradient: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)',
      description: 'Compare prices & save',
      count: 'Save 30%'
    },
    {
      title: 'Investment Basics',
      icon: school,
      path: '/investment',
      color: '#3B82F6',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
      description: 'Learn to grow your money',
      count: '5 Lessons'
    }
  ];

  const quickStats = [
    { label: 'Tips Saved', value: '50+', icon: sparkles },
    { label: 'Avg Savings', value: '£25/wk', icon: trendingUp }
  ];

  return (
    <IonPage>
      <IonHeader className="home-header">
        <IonToolbar>
          <IonTitle>SavvyMum</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="home-content">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Money Confidence for
              <span className="gradient-text"> Busy Mums</span>
            </h1>
            <p className="hero-subtitle">
              Practical tips to save money and grow your wealth
            </p>
          </div>
          <div className="hero-stats">
            {quickStats.map((stat, index) => (
              <div key={index} className="stat-card">
                <IonIcon icon={stat.icon} className="stat-icon" />
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="features-section">
          <h2 className="section-title">Explore Features</h2>
          <IonGrid className="features-grid">
            <IonRow>
              {features.map((feature, index) => (
                <IonCol size="6" key={index}>
                  <IonCard
                    className="feature-card"
                    button
                    onClick={() => history.push(feature.path)}
                    style={{ '--background': feature.gradient }}
                  >
                    <div className="feature-card-content">
                      <div className="feature-icon-wrapper" style={{ background: feature.color + '20' }}>
                        <IonIcon icon={feature.icon} className="feature-icon" style={{ color: feature.color }} />
                      </div>
                      <IonCardHeader className="feature-header">
                        <IonCardTitle className="feature-title">{feature.title}</IonCardTitle>
                        <IonText className="feature-count">{feature.count}</IonText>
                      </IonCardHeader>
                      <IonCardContent className="feature-content">
                        <p className="feature-description">{feature.description}</p>
                      </IonCardContent>
                    </div>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <IonCard className="cta-card">
            <IonCardContent>
              <div className="cta-content">
                <h3 className="cta-title">Unlock Premium Features</h3>
                <p className="cta-description">
                  Get unlimited tips, advanced tools, and complete investment course
                </p>
                <IonButton
                  expand="block"
                  className="cta-button"
                  onClick={() => history.push('/profile')}
                >
                  Upgrade to Premium
                </IonButton>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
