import React from 'react';
import { motion } from 'motion/react';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
  distance?: number;
}

const getOffsets = (direction: RevealDirection, distance: number) => {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance, scale: 0.985 };
    case 'down':
      return { x: 0, y: -distance, scale: 0.985 };
    case 'left':
      return { x: distance, y: 0, scale: 0.985 };
    case 'right':
      return { x: -distance, y: 0, scale: 0.985 };
    case 'scale':
      return { x: 0, y: 12, scale: 0.96 };
    case 'fade':
    default:
      return { x: 0, y: 0, scale: 1 };
  }
};

/**
 * Bidirectional Scroll Reveal:
 * Animates elements smoothly IN when scrolling forward AND gracefully OUT on reverse scroll.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up' as RevealDirection,
  delay = 0,
  duration = 0.6,
  className = '',
  distance = 22,
}) => {
  const offset = getOffsets(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  stagger = 0.07,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0.1 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.975 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Pure invisible spacing bridge (zero lines, zero clipped edges, pure smooth breath).
 * Soft ambient lighting comes from the continuous fixed page backdrop instead.
 */
export const SeamlessAuroraBridge: React.FC<{
  variant?: 'cyan-left' | 'cobalt-right' | 'center';
  className?: string;
}> = ({ className = '' }) => {
  return <div aria-hidden="true" className={`w-full h-12 sm:h-20 ${className}`} />;
};
