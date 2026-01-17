import { IonApp, IonRouterOutlet, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Home from './pages/Home';
import Tips from './pages/Tips/Tips';
import ShoppingSwaps from './pages/ShoppingSwaps/ShoppingSwaps';
import BatchCooking from './pages/BatchCooking/BatchCooking';
import Saved from './pages/Saved/Saved';
import CostComparison from './pages/CostComparison/CostComparison';
import Investment from './pages/Investment/Investment';
import Profile from './pages/Profile/Profile';
import Onboarding from './pages/Onboarding/Onboarding';
import BottomNav from './components/BottomNav';
import { AppProvider } from './contexts/AppContext';
import { initializeRevenueCat } from './services/revenuecat';
import './App.css';

setupIonicReact();

function App() {
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    initializeRevenueCat();
    const checkOnboarding = () => {
      const completed = localStorage.getItem('onboarding_completed');
      setShowOnboarding(completed !== 'true');
    };
    
    checkOnboarding();
    
    // Listen for storage changes (when onboarding completes)
    const handleStorageChange = () => {
      checkOnboarding();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also check periodically in case of same-tab updates
    const interval = setInterval(checkOnboarding, 100);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  if (showOnboarding === null) {
    return (
      <IonApp>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh',
          background: '#FAFAFA'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💰</div>
            <div style={{ color: '#6B7280' }}>Loading...</div>
          </div>
        </div>
      </IonApp>
    );
  }

  return (
    <AppProvider>
      <IonApp>
        <IonReactRouter>
          {showOnboarding ? (
            <Route exact path="/">
              <Onboarding />
            </Route>
          ) : (
            <IonTabs>
              <IonRouterOutlet>
                <Route exact path="/">
                  <Home />
                </Route>
                <Route exact path="/tips">
                  <Tips />
                </Route>
                <Route exact path="/shopping-swaps">
                  <ShoppingSwaps />
                </Route>
                <Route exact path="/batch-cooking">
                  <BatchCooking />
                </Route>
                <Route exact path="/saved">
                  <Saved />
                </Route>
                <Route exact path="/cost-comparison">
                  <CostComparison />
                </Route>
                <Route exact path="/investment">
                  <Investment />
                </Route>
                <Route exact path="/profile">
                  <Profile />
                </Route>
              </IonRouterOutlet>
              <BottomNav />
            </IonTabs>
          )}
        </IonReactRouter>
      </IonApp>
    </AppProvider>
  );
}

export default App;
