"use client";

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

export type RevealVariant =
'fade' |
'fade-up' |
'fade-down' |
'slide-left' |
'slide-right' |
'zoom-in' |
'zoom-out';

export const revealVariants: Record<RevealVariant, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  'fade-up': {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 }
  },
  'fade-down': {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 }
  },
  'slide-left': {
    hidden: { opacity: 0, x: 56 },
    visible: { opacity: 1, x: 0 }
  },
  'slide-right': {
    hidden: { opacity: 0, x: -56 },
    visible: { opacity: 1, x: 0 }
  },
  'zoom-in': {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 }
  },
  'zoom-out': {
    hidden: { opacity: 0, scale: 1.15 },
    visible: { opacity: 1, scale: 1 }
  }
};

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  amount?: number;
  once?: boolean;
  duration?: number;
};

// Replays every time a section crosses into/out of view by default (once is
// false), so scrolling back up reverses the reveal instead of only firing once.
export function ScrollReveal({
  children,
  className,
  variant = 'fade-up',
  delay = 0,
  amount = 0.2,
  once = false,
  duration = 0.6
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={revealVariants[variant]}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}>

      {children}
    </motion.div>);

}
