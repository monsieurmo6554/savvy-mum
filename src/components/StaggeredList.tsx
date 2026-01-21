import React from 'react';
import { motion } from 'framer-motion';
import { staggerItemVariants } from '../utils/animations';

interface StaggeredListProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before starting the stagger animation */
  delay?: number;
  /** Stagger delay between each child */
  staggerDelay?: number;
}

/**
 * Container that staggers the animation of its children
 */
export const StaggeredList: React.FC<StaggeredListProps> = ({
  children,
  className = '',
  delay = 0.1,
  staggerDelay = 0.08,
}) => {
  return (
    <motion.div
      className={className}
      initial="initial"
      animate="animate"
      variants={{
        initial: {},
        animate: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

interface StaggeredItemProps {
  children: React.ReactNode;
  className?: string;
  /** Custom index for manual control of animation delay */
  index?: number;
}

/**
 * Individual item within a StaggeredList
 */
export const StaggeredItem: React.FC<StaggeredItemProps> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      className={className}
      variants={staggerItemVariants}
    >
      {children}
    </motion.div>
  );
};

export default StaggeredList;
