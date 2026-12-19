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
      return { x: 0, y: distance, scale: 0.98 };
    case 'down':
      return { x: 0, y: -distance, scale: 0.98 };
    case 'left':
      return { x: distance, y: 0, scale: 0.98 };
    case 'right':
      return { x: -distance, y: 0, scale: 0.98 };
    case 'scale':
      return { x: 0, y: 12, scale: 0.94 };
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
  duration = 0.65,
  className = '',
  distance = 28,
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
  stagger = 0.08,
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
          transition: {
            staggerChildren: stagger,
          },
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
        hidden: { opacity: 0, y: 24, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.55,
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
 * Seamless Aurora Glow Veil between sections (replaces hard horizontal border lines).
 */
export const SeamlessAuroraBridge: React.FC<{
  variant?: 'cyan-left' | 'cobalt-right' | 'center';
  className?: string;
}> = ({ variant = 'center', className = '' }) => {
  const glowStyle =
    variant === 'cyan-left'
      ? 'bg-[radial-gradient(ellipse_55%_100%_at_22%_50%,rgba(0,242,254,0.10),rgba(79,124,255,0.05)_48%,transparent_80%)]'
      : variant === 'cobalt-right'
      ? 'bg-[radial-gradient(ellipse_55%_100%_at_78%_50%,rgba(99,102,241,0.11),rgba(0,242,254,0.05)_48%,transparent_80%)]'
      : 'bg-[radial-gradient(ellipse_60%_100%_at_50%_50%,rgba(0,242,254,0.08),rgba(99,102,241,0.06)_50%,transparent_82%)]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full h-16 sm:h-24 -my-8 sm:-my-12 z-0 overflow-hidden ${className}`}
    >
      <div className={`w-full h-full blur-2xl opacity-80 ${glowStyle}`} />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#00F2FE]/18 via-50% via-[#6366F1]/18 to-transparent" />
    </div>
  );
};
