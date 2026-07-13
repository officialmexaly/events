"use client";

import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform } from
'framer-motion';
type ParallaxSceneProps = {
  image: string;
  alt: string;
  className?: string;
  depth?: 'subtle' | 'strong';
};
export function ParallaxScene({
  image,
  alt,
  className = '',
  depth = 'subtle'
}: ParallaxSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const intensity = depth === 'strong' ? 1 : 0.6;
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['0%', '0%'] : [`${-13 * intensity}%`, `${13 * intensity}%`]
  );
  const imageRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-3 * intensity, 3 * intensity]
  );
  const imageRotateX = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [4 * intensity, -4 * intensity]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduceMotion ? [1, 1, 1] : [1.14, 1.06, 1.14]
  );
  const frontLayerY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [58 * intensity, -58 * intensity]
  );
  const backLayerY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-34 * intensity, 34 * intensity]
  );
  return (
    <div
      ref={ref}
      className={`relative overflow-hidden [perspective:1000px] ${className}`}>

      <motion.span
        style={{
          y: backLayerY
        }}
        className="absolute -left-16 top-10 size-64 rounded-full border border-white/20 bg-orange-400/15"
        aria-hidden="true" />

      <motion.img
        src={image}
        alt={alt}
        style={{
          y: imageY,
          rotate: imageRotate,
          rotateX: imageRotateX,
          scale: imageScale,
          transformStyle: 'preserve-3d'
        }}
        className="h-[122%] w-full object-cover will-change-transform" />

      <motion.span
        style={{
          y: frontLayerY
        }}
        className="absolute -right-20 top-1/4 size-56 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm"
        aria-hidden="true" />

      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.30)_0%,rgba(2,6,23,0.55)_100%)]" aria-hidden="true" />
    </div>);

}
