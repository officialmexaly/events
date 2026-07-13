"use client";

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { revealVariants, type RevealVariant } from '@/components/ScrollReveal';

type StaggerTag = 'div' | 'ol' | 'ul';

type StaggerProps = {
  children: ReactNode;
  className?: string;
  amount?: number;
  once?: boolean;
  staggerDelay?: number;
  tag?: StaggerTag;
};

// Wraps a list/grid of StaggerItem children so they reveal one after another
// as the group scrolls into view, instead of all at once.
export function Stagger({
  children,
  className,
  amount = 0.15,
  once = false,
  staggerDelay = 0.09,
  tag = 'div'
}: StaggerProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    if (tag === 'ol') return <ol className={className}>{children}</ol>;
    if (tag === 'ul') return <ul className={className}>{children}</ul>;
    return <div className={className}>{children}</div>;
  }

  const MotionTag = motion[tag];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } }
      }}>

      {children}
    </MotionTag>);

}

type StaggerItemTag = 'div' | 'li';

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  duration?: number;
  tag?: StaggerItemTag;
};

export function StaggerItem({
  children,
  className,
  variant = 'fade-up',
  duration = 0.5,
  tag = 'div'
}: StaggerItemProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    if (tag === 'li') return <li className={className}>{children}</li>;
    return <div className={className}>{children}</div>;
  }

  const MotionTag = motion[tag];

  return (
    <MotionTag
      className={className}
      variants={revealVariants[variant]}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}>

      {children}
    </MotionTag>);

}
