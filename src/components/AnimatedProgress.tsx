import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedProgressProps {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
  fillClassName?: string;
  color?: string;
  height?: number;
  showLabel?: boolean;
  delay?: number;
}

/**
 * Animated progress bar with spring physics
 * Animates when scrolled into view
 */
const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  value,
  max = 100,
  className = '',
  barClassName = '',
  fillClassName = '',
  color = '#F97316',
  height = 8,
  showLabel = false,
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={className} ref={ref}>
      <div
        className={barClassName}
        style={{
          width: '100%',
          height: `${height}px`,
          backgroundColor: '#E5E7EB',
          borderRadius: `${height / 2}px`,
          overflow: 'hidden',
        }}
      >
        <motion.div
          className={fillClassName}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 15,
            delay: delay,
          }}
          style={{
            height: '100%',
            backgroundColor: color,
            borderRadius: `${height / 2}px`,
          }}
        />
      </div>
      {showLabel && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: delay + 0.3 }}
          style={{
            fontSize: '12px',
            color: '#6B7280',
            marginTop: '4px',
            display: 'block',
          }}
        >
          {Math.round(percentage)}%
        </motion.span>
      )}
    </div>
  );
};

export default AnimatedProgress;
