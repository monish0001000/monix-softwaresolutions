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
 * Animates elements smoothly IN on scroll and stays guaranteed-visible on ALL viewport heights
 * (never gets stuck hidden on tall mobile sections).
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up' as RevealDirection,
  delay = 0,
  duration = 0.5,
  className = '',
  distance = 18,
}) => {
  const offset = getOffsets(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale: offset.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.01, margin: '0px 0px -24px 0px' }}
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

/**
 * StaggerGrid NEVER hides its children behind a parent intersection threshold
 * (fixes the critical mobile bug where tall multi-row grids stayed stuck at opacity 0.1).
 * Each StaggerItem animates individually as it enters the viewport.
 */
export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
}) => {
  return <div className={className}>{children}</div>;
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.01, margin: '0px 0px -20px 0px' }}
      transition={{
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Pure invisible spacing bridge (zero lines, zero clipped edges, pure smooth breath).
 */
export const SeamlessAuroraBridge: React.FC<{
  variant?: 'cyan-left' | 'cobalt-right' | 'center';
  className?: string;
}> = ({ className = '' }) => {
  return <div aria-hidden="true" className={`w-full h-3 sm:h-8 lg:h-12 ${className}`} />;
};
