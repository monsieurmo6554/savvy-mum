import { IonTabBar, IonTabButton, IonLabel, IonIcon } from '@ionic/react';
import { home, bulb, swapHorizontal, restaurant } from 'ionicons/icons';
import { useLocation } from 'react-router-dom';
import './BottomNav.css';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: home, label: 'Home' },
    { path: '/tips', icon: bulb, label: 'Tips' },
    { path: '/shopping-swaps', icon: swapHorizontal, label: 'Swaps' },
    { path: '/batch-cooking', icon: restaurant, label: 'Cooking' }
  ];

  return (
    <IonTabBar slot="bottom" className="bottom-nav">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <IonTabButton
            key={tab.path}
            tab={tab.path}
            href={tab.path}
            selected={isActive}
            className={`nav-tab ${isActive ? 'active' : ''}`}
          >
            <IonIcon icon={tab.icon} className="nav-icon" />
            <IonLabel className="nav-label">{tab.label}</IonLabel>
          </IonTabButton>
        );
      })}
    </IonTabBar>
  );
};

export default BottomNav;
