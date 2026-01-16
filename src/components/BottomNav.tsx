import { IonTabBar, IonTabButton, IonLabel, IonIcon } from '@ionic/react';
import { home, wallet, cart, restaurant, school, person } from 'ionicons/icons';
import { useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: home, label: 'Home' },
    { path: '/tips', icon: wallet, label: 'Tips' },
    { path: '/shopping-swaps', icon: cart, label: 'Swaps' },
    { path: '/batch-cooking', icon: restaurant, label: 'Cooking' },
    { path: '/investment', icon: school, label: 'Learn' },
    { path: '/profile', icon: person, label: 'Profile' }
  ];

  return (
    <IonTabBar slot="bottom" style={{ 
      '--background': '#FFFFFF',
      '--border': '1px solid #F0F0F0',
      'box-shadow': '0 -2px 10px rgba(0,0,0,0.05)'
    }}>
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <IonTabButton
            key={tab.path}
            tab={tab.path}
            href={tab.path}
            selected={isActive}
            style={{
              '--color': isActive ? '#8B5CF6' : '#9CA3AF',
              '--color-selected': '#8B5CF6'
            }}
          >
            <IonIcon icon={tab.icon} />
            <IonLabel>{tab.label}</IonLabel>
          </IonTabButton>
        );
      })}
    </IonTabBar>
  );
};

export default BottomNav;
