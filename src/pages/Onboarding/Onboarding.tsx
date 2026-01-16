import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon
} from '@ionic/react';
import { arrowForward } from 'ionicons/icons';
import { useState } from 'react';
import './Onboarding.css';

const Onboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to SavvyMum',
      subtitle: 'Money Confidence for Busy Mums',
      description: 'Practical tips to save money and grow your wealth, designed for your busy lifestyle.',
      icon: '💰',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)'
    },
    {
      title: 'Save Money Daily',
      subtitle: 'Quick, Actionable Tips',
      description: 'Get daily money-saving tips that fit into your schedule. No overwhelming advice, just practical strategies.',
      icon: '💡',
      gradient: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)'
    },
    {
      title: 'Smart Shopping',
      subtitle: 'Find Better Alternatives',
      description: 'Discover cheaper alternatives to your regular purchases. Save money without sacrificing quality.',
      icon: '🛒',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)'
    },
    {
      title: 'Grow Your Wealth',
      subtitle: 'Learn to Invest',
      description: 'Simple, approachable investment education. Start your journey to financial independence today.',
      icon: '📈',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleGetStarted = () => {
    // Store onboarding completion
    localStorage.setItem('onboarding_completed', 'true');
    // Force a page reload to ensure App component re-renders
    window.location.href = '/';
  };

  const currentStepData = steps[currentStep];

  return (
    <IonPage>
      <IonContent fullscreen className="onboarding-content">
        <div className="onboarding-container" style={{ background: currentStepData.gradient }}>
          <div className="onboarding-header">
            {currentStep < steps.length - 1 && (
              <IonButton
                fill="clear"
                onClick={handleSkip}
                style={{ '--color': 'white', opacity: 0.9 }}
              >
                Skip
              </IonButton>
            )}
          </div>

          <div className="onboarding-content-wrapper">
            <div className="onboarding-icon">
              <span style={{ fontSize: '80px' }}>{currentStepData.icon}</span>
            </div>

            <h1 className="onboarding-title">{currentStepData.title}</h1>
            <h2 className="onboarding-subtitle">{currentStepData.subtitle}</h2>
            <p className="onboarding-description">{currentStepData.description}</p>
          </div>

          <div className="onboarding-footer">
            <div className="onboarding-indicators">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`indicator ${index === currentStep ? 'active' : ''}`}
                />
              ))}
            </div>

            <IonButton
              expand="block"
              onClick={handleNext}
              className="onboarding-button"
              style={{
                '--background': 'white',
                '--color': '#8B5CF6',
                '--border-radius': '16px',
                '--padding-top': '16px',
                '--padding-bottom': '16px',
                'font-weight': '600',
                'font-size': '16px',
                'margin-top': '32px'
              }}
            >
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
              <IonIcon icon={arrowForward} slot="end" style={{ marginLeft: '8px' }} />
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
