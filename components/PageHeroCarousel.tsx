"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type HeroSlide = {
  image: string;
  alt: string;
  caption?: string;
};

type PageHeroCarouselProps = {
  eyebrow: string;
  title: string;
  description: string;
  slides: HeroSlide[];
  variant?: "split" | "banner";
  children?: ReactNode;
};

const AUTOPLAY_MS = 6500;

export function PageHeroCarousel({
  eyebrow,
  title,
  description,
  slides,
  variant = "split",
  children,
}: PageHeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = slides.length;
  const paused = hoverPaused || reduceMotion || count <= 1;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  function goTo(next: number) {
    setIndex(((next % count) + count) % count);
  }

  const slide = slides[index];

  if (variant === "banner") {
    return (
      <section
        className="relative overflow-hidden bg-slate-950 text-white"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        <div className="absolute inset-0" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.image}
              src={slide.image}
              alt=""
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.26)_0%,rgba(2,6,23,0.72)_100%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[540px] max-w-7xl items-center px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/35 p-6 text-center shadow-[0_24px_80px_-32px_rgba(2,6,23,0.75)] backdrop-blur-sm sm:p-10">
            <p className="text-sm font-medium text-orange-200 drop-shadow-[0_2px_10px_rgba(2,6,23,0.75)]">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-white drop-shadow-[0_2px_16px_rgba(2,6,23,0.9)] sm:text-7xl">
              {title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-100 drop-shadow-[0_2px_12px_rgba(2,6,23,0.85)]">
              {description}
            </p>
            {children ? <div className="mt-8 flex justify-center">{children}</div> : null}
          </div>
        </div>

        {count > 1 ? (
          <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2 backdrop-blur-md">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="flex size-8 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1.5">
              {slides.map((item, slideIndex) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => goTo(slideIndex)}
                  aria-label={`Show slide ${slideIndex + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    slideIndex === index ? "w-8 bg-orange-300" : "w-1.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="flex size-8 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section
      className="grid min-h-[540px] bg-slate-950 text-white lg:grid-cols-2"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div className="flex items-center px-4 py-16 sm:px-10 lg:px-20">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-orange-300">{eyebrow}</p>
          <h1 className="mt-3 text-5xl font-semibold leading-[0.96] tracking-[-0.05em] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-7 text-lg leading-8 text-slate-300">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>

      <div className="relative min-h-80 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.18)_0%,rgba(2,6,23,0.68)_100%)]" />

        {slide.caption ? (
          <p className="absolute bottom-0 left-0 right-0 bg-slate-950/80 p-4 text-xs leading-5 text-white">
            {slide.caption}
          </p>
        ) : null}

        {count > 1 ? (
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2 backdrop-blur-md">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="flex size-8 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1.5">
              {slides.map((item, slideIndex) => (
                <button
                  key={item.image}
                  type="button"
                  onClick={() => goTo(slideIndex)}
                  aria-label={`Show slide ${slideIndex + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    slideIndex === index ? "w-8 bg-orange-300" : "w-1.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="flex size-8 items-center justify-center rounded-full text-white transition hover:bg-white/10"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
