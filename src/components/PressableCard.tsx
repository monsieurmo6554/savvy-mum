import React from 'react';
import { motion } from 'framer-motion';
import { haptics } from '../utils/haptics';
import { springConfig } from '../utils/animations';

interface PressableCardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  hapticStyle?: 'light' | 'medium' | 'heavy' | 'selection';
  scale?: number;
}

/**
 * A card component with native-feeling press interactions
 * Includes haptic feedback and smooth scale animations
 */
const PressableCard: React.FC<PressableCardProps> = ({
  children,
  onClick,
  className = '',
  disabled = false,
  hapticStyle = 'light',
  scale = 0.97,
}) => {
  const handleTap = async () => {
    if (disabled) return;

    // Trigger haptic feedback
    switch (hapticStyle) {
      case 'light':
        await haptics.light();
        break;
      case 'medium':
        await haptics.medium();
        break;
      case 'heavy':
        await haptics.heavy();
        break;
      case 'selection':
        await haptics.selection();
        break;
    }

    onClick?.();
  };

  return (
    <motion.div
      className={`pressable-card ${className}`}
      whileTap={{ scale: disabled ? 1 : scale }}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      transition={springConfig.snappy}
      onClick={handleTap}
      style={{
        cursor: disabled ? 'default' : 'pointer',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      {children}
    </motion.div>
  );
};

export default PressableCard;
