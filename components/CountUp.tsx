"use client";

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type CountUpProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

// Counts up from 0 to `value` once the number scrolls into view, and resets
// so it counts up again if it scrolls out and back in (matches the rest of
// the app's replay-on-scroll behavior).
export function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1.4,
  className
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduceMotion || !isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest)
    });
    return () => controls.stop();
  }, [isInView, value, duration, reduceMotion]);

  const rendered = reduceMotion ? value : isInView ? display : 0;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(rendered).toLocaleString()}
      {suffix}
    </span>);

}
