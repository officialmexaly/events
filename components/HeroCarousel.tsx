"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles } from
'lucide-react';
import { ParallaxScene } from '@/components/ParallaxScene';
import type { Event } from '@/data/events';

const AUTOPLAY_MS = 7000;

type HeroCarouselProps = {
  slides: Event[];
  onScrollToFeed: () => void;
};

export function HeroCarousel({ slides, onScrollToFeed }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = slides.length;
  const paused = hoverPaused || manualPaused;

  useEffect(() => {
    if (paused || reduceMotion || count <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, count]);

  function goTo(next: number) {
    setIndex(((next % count) + count) % count);
  }

  const slide = slides[index];

  return (
    <section
      className="relative overflow-hidden bg-slate-950 text-white"
      aria-roledescription="carousel"
      aria-label="Featured events"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') goTo(index - 1);
        if (event.key === 'ArrowRight') goTo(index + 1);
      }}>

      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence>
          <motion.div
            key={slide.id}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0">

            <ParallaxScene
              image={slide.image}
              alt=""
              className="h-full"
              depth="strong" />

          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18)_0%,rgba(2,6,23,0.35)_48%,rgba(2,6,23,0.78)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/35 p-5 shadow-[0_24px_80px_-32px_rgba(2,6,23,0.7)] backdrop-blur-sm sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite">

              <p className="mb-5 flex items-center gap-2 text-sm font-medium text-orange-200 drop-shadow-[0_2px_10px_rgba(2,6,23,0.75)]">
                <Sparkles size={16} /> {slide.category} · {slide.location}
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white drop-shadow-[0_2px_16px_rgba(2,6,23,0.9)] sm:text-7xl">
                {slide.title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-100 drop-shadow-[0_2px_12px_rgba(2,6,23,0.85)]">
                {slide.description}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={`/events/${slide.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white drop-shadow-[0_2px_10px_rgba(2,6,23,0.8)] hover:text-orange-300">

                  View event <ArrowRight size={17} />
                </Link>
                <button
                  type="button"
                  onClick={onScrollToFeed}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 drop-shadow-[0_2px_10px_rgba(2,6,23,0.8)] hover:text-orange-300">

                  <ArrowDown size={17} /> See what’s happening
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {count > 1 &&
          <div className="mt-10 flex items-center gap-3">
              <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10">

                <ChevronLeft size={18} />
              </button>
              <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Featured event slides">

                {slides.map((item, slideIndex) =>
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={slideIndex === index}
                aria-label={`Show slide ${slideIndex + 1}: ${item.title}`}
                onClick={() => goTo(slideIndex)}
                className={`h-1.5 rounded-full transition-all ${
                slideIndex === index ?
                'w-8 bg-orange-300' :
                'w-1.5 bg-white/40 hover:bg-white/60'}`} />

              )}
              </div>
              <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10">

                <ChevronRight size={18} />
              </button>
              <button
              type="button"
              onClick={() => setManualPaused((current) => !current)}
              aria-label={manualPaused ? 'Resume autoplay' : 'Pause autoplay'}
              aria-pressed={manualPaused}
              className="ml-1 flex size-9 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/10">

                {manualPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>
          }
        </div>
      </div>
    </section>);

}
