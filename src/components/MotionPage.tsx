import { motion } from 'framer-motion';
import React from 'react';
import { pageVariants } from '../utils/animations';

type MotionPageProps = {
  children: React.ReactNode;
  className?: string;
  /** Disable animations (for performance) */
  instant?: boolean;
};

const MotionPage: React.FC<MotionPageProps> = ({ children, className, instant = false }) => {
  if (instant) {
    return <div className={`motion-page-wrapper ${className || ''}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`motion-page-wrapper ${className || ''}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
};

export default MotionPage;
