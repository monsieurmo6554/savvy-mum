import { motion } from 'framer-motion';
import React from 'react';

type MotionPageProps = {
  children: React.ReactNode;
  className?: string;
};

const MotionPage: React.FC<MotionPageProps> = ({ children, className }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{ height: '100%' }}
    >
      {children}
    </motion.div>
  );
};

export default MotionPage;
