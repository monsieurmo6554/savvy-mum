import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon
} from '@ionic/react';
import { AnimatePresence, motion } from 'framer-motion';
import { arrowForward, bulb, swapHorizontal, trendingUp, sparkles } from 'ionicons/icons';
import { useState } from 'react';
import { haptics } from '../../utils/haptics';
import { springConfig } from '../../utils/animations';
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

  const handleNext = async () => {
    await haptics.light();
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = async () => {
    await haptics.light();
    handleGetStarted();
  };

  const handleGetStarted = async () => {
    await haptics.success();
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
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={springConfig.smooth}
              >
                <motion.div
                  className="onboarding-icon-wrapper"
                  style={{ color: currentStepData.color } as React.CSSProperties}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ ...springConfig.bouncy, delay: 0.1 }}
                >
                  <IonIcon icon={currentStepData.icon} className="onboarding-icon" />
                </motion.div>

                <motion.h1
                  className="onboarding-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig.smooth, delay: 0.15 }}
                >
                  {currentStepData.title}
                </motion.h1>
                <motion.h2
                  className="onboarding-subtitle"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig.smooth, delay: 0.2 }}
                >
                  {currentStepData.subtitle}
                </motion.h2>
                <motion.p
                  className="onboarding-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...springConfig.smooth, delay: 0.25 }}
                >
                  {currentStepData.description}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="onboarding-footer">
            <div className="onboarding-indicators">
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  className={`indicator ${index === currentStep ? 'active' : ''}`}
                  initial={{ scale: 0.8 }}
                  animate={{
                    scale: index === currentStep ? 1.2 : 1,
                    backgroundColor: index === currentStep ? '#F97316' : '#E5E7EB'
                  }}
                  transition={springConfig.snappy}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springConfig.smooth, delay: 0.3 }}
            >
              <motion.div
                whileTap={{ scale: 0.96 }}
                transition={springConfig.snappy}
              >
                <IonButton
                  expand="block"
                  onClick={handleNext}
                  className="onboarding-button"
                >
                  {currentStep === steps.length - 1 ? (
                    <>
                      Get Started
                      <IonIcon icon={sparkles} slot="end" />
                    </>
                  ) : (
                    <>
                      Next
                      <IonIcon icon={arrowForward} slot="end" />
                    </>
                  )}
                </IonButton>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
