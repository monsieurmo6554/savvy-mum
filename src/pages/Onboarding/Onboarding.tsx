import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon
} from '@ionic/react';
import { AnimatePresence, motion } from 'framer-motion';
import { arrowForward, bulb, swapHorizontal, trendingUp } from 'ionicons/icons';
import { useState } from 'react';
import './Onboarding.css';

const Onboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: 'Welcome to SavvyMum',
      subtitle: 'Money Confidence for Busy Mums',
      description: 'Practical tips to save money and grow your wealth, designed for your busy lifestyle.',
      icon: bulb,
      color: '#F97316'
    },
    {
      title: 'Save Money Daily',
      subtitle: 'Quick, Actionable Tips',
      description: 'Get daily money-saving tips that fit into your schedule. No overwhelming advice, just practical strategies.',
      icon: bulb,
      color: '#EA580C'
    },
    {
      title: 'Smart Shopping',
      subtitle: 'Find Better Alternatives',
      description: 'Discover cheaper alternatives to your regular purchases. Save money without sacrificing quality.',
      icon: swapHorizontal,
      color: '#F97316'
    },
    {
      title: 'Grow Your Wealth',
      subtitle: 'Learn to Invest',
      description: 'Simple, approachable investment education. Start your journey to financial independence today.',
      icon: trendingUp,
      color: '#EA580C'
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
        <div className="onboarding-container">
          <div className="onboarding-header">
            {currentStep < steps.length - 1 && (
              <IonButton
                fill="clear"
                onClick={handleSkip}
                className="skip-button"
              >
                Skip
              </IonButton>
            )}
          </div>

          <div className="onboarding-content-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={`step-${currentStep}`}
                className="onboarding-step"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <motion.div
                  className="onboarding-icon-wrapper"
                  style={{ color: currentStepData.color } as React.CSSProperties}
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <IonIcon icon={currentStepData.icon} className="onboarding-icon" />
                </motion.div>

                <motion.h1
                  className="onboarding-title"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.05 }}
                >
                  {currentStepData.title}
                </motion.h1>
                <motion.h2
                  className="onboarding-subtitle"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                >
                  {currentStepData.subtitle}
                </motion.h2>
                <motion.p
                  className="onboarding-description"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 }}
                >
                  {currentStepData.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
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

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <IonButton
                expand="block"
                onClick={handleNext}
                className="onboarding-button"
              >
                {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                <IonIcon icon={arrowForward} slot="end" />
              </IonButton>
            </motion.div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
