import { Variants, Transition } from 'framer-motion';

/**
 * Animation utilities for native iOS-like feel
 * Spring physics, staggered animations, and micro-interactions
 */

// iOS-like spring configurations
export const springConfig = {
  // Snappy - for quick interactions
  snappy: { type: 'spring', stiffness: 400, damping: 30, mass: 1 } as Transition,
  // Bouncy - for playful elements like success states
  bouncy: { type: 'spring', stiffness: 300, damping: 20, mass: 1 } as Transition,
  // Smooth - for page transitions
  smooth: { type: 'spring', stiffness: 200, damping: 25, mass: 1 } as Transition,
  // Gentle - for subtle animations
  gentle: { type: 'spring', stiffness: 150, damping: 20, mass: 1 } as Transition,
  // Default tween for non-spring
  tween: { type: 'tween', duration: 0.3, ease: [0.4, 0, 0.2, 1] } as Transition,
};

// Page transition variants
export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springConfig.smooth,
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: { duration: 0.2 },
  },
};

// Card press animation
export const cardPressVariants: Variants = {
  idle: {
    scale: 1,
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08)',
  },
  pressed: {
    scale: 0.97,
    boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.04)',
  },
  hover: {
    scale: 1.01,
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
};

// Staggered list animation
export const staggerContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerItemVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springConfig.snappy,
  },
};

// Fade in from different directions
export const fadeInVariants = {
  up: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: springConfig.smooth },
  },
  down: {
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0, transition: springConfig.smooth },
  },
  left: {
    initial: { opacity: 0, x: -24 },
    animate: { opacity: 1, x: 0, transition: springConfig.smooth },
  },
  right: {
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0, transition: springConfig.smooth },
  },
};

// Scale animations for buttons and interactive elements
export const scaleVariants: Variants = {
  initial: { scale: 0.8, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: springConfig.bouncy,
  },
  exit: {
    scale: 0.8,
    opacity: 0,
    transition: { duration: 0.15 },
  },
  tap: { scale: 0.95 },
  hover: { scale: 1.02 },
};

// Success celebration animation
export const celebrationVariants: Variants = {
  initial: {
    scale: 0,
    rotate: -10,
    opacity: 0,
  },
  animate: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 15,
      mass: 1,
    },
  },
};

// Shake animation for errors or attention
export const shakeVariants: Variants = {
  shake: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.5 },
  },
};

// Pulse animation for loading states
export const pulseVariants: Variants = {
  pulse: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Modal/Sheet variants with spring physics
export const sheetVariants: Variants = {
  initial: {
    y: '100%',
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30,
    },
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: { duration: 0.25 },
  },
};

// Backdrop variants
export const backdropVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

// Number counter animation config
export const counterConfig = {
  duration: 1.2,
  ease: [0.25, 0.46, 0.45, 0.94], // Premium easing
};

// Bookmark/save animation
export const bookmarkVariants: Variants = {
  initial: { scale: 1 },
  saved: {
    scale: [1, 1.3, 1],
    transition: {
      duration: 0.4,
      times: [0, 0.5, 1],
      ease: 'easeOut',
    },
  },
};

// Progress bar animation
export const progressVariants: Variants = {
  initial: { width: 0 },
  animate: (width: number) => ({
    width: `${width}%`,
    transition: {
      duration: 0.8,
      ease: [0.34, 1.56, 0.64, 1], // Spring-like ease
    },
  }),
};

// Feature card reveal animation
export const featureCardVariants: Variants = {
  initial: {
    opacity: 0,
    y: 30,
    rotateX: -10,
  },
  animate: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: springConfig.smooth,
  },
};

// Floating animation for decorative elements
export const floatVariants: Variants = {
  float: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Utility function for creating stagger delays
export const getStaggerDelay = (index: number, baseDelay: number = 0.08) => ({
  delay: index * baseDelay,
});
