import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IonIcon } from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { celebrationVariants } from '../utils/animations';
import { haptics } from '../utils/haptics';

interface SuccessAnimationProps {
  show: boolean;
  message?: string;
  icon?: string;
  onComplete?: () => void;
  duration?: number;
}

/**
 * Animated success indicator with haptic feedback
 * Use for successful saves, purchases, or completions
 */
const SuccessAnimation: React.FC<SuccessAnimationProps> = ({
  show,
  message = 'Saved!',
  icon = checkmarkCircle,
  onComplete,
  duration = 1500,
}) => {
  React.useEffect(() => {
    if (show) {
      haptics.success();
      if (onComplete) {
        const timer = setTimeout(onComplete, duration);
        return () => clearTimeout(timer);
      }
    }
  }, [show, onComplete, duration]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="success-animation-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(4px)',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            className="success-animation-content"
            variants={celebrationVariants}
            initial="initial"
            animate="animate"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              padding: '32px',
              borderRadius: '24px',
              backgroundColor: 'white',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 15,
                delay: 0.1,
              }}
            >
              <IonIcon
                icon={icon}
                style={{
                  fontSize: '64px',
                  color: '#10B981',
                }}
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#1F2937',
                margin: 0,
              }}
            >
              {message}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessAnimation;
