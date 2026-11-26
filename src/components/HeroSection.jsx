import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/content';

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[current];

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[82svh] sm:min-h-[86svh] lg:min-h-[88svh] xl:max-h-[920px] flex items-center pt-20 pb-16 overflow-hidden bg-primary-950"
    >
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.img}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.img}
            alt={slide.tag}
            className={`w-full h-full object-cover transition-transform duration-[7000ms] ease-out ${
              index === current ? 'scale-100' : 'scale-105'
            }`}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/85 to-primary-950/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-transparent to-primary-950/40" />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10 py-8 sm:py-12 md:py-16">
        <div className="max-w-2xl xl:max-w-3xl text-white">
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
            <span className="w-6 sm:w-8 h-px bg-harvest-300" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-harvest-200">
              {activeSlide.tag}
            </span>
          </div>

          <h1 className="font-serif text-[2rem] sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold mb-4 sm:mb-5 leading-[1.08] tracking-tight">
            {activeSlide.headlineTop}
            <br />
            <span className="italic font-medium text-harvest-300">
              {activeSlide.headlineAccent}
            </span>
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-primary-100/90 mb-7 sm:mb-8 max-w-xl leading-relaxed">
            {activeSlide.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-primary-950 hover:bg-cream rounded-lg font-semibold shadow-elevated transition-all duration-200 hover:-translate-y-0.5 text-sm sm:text-base"
            >
              <ShoppingBag size={18} />
              <span>Explore Product Catalog</span>
            </a>
            <a
              href="#clinic"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-primary-900/75 hover:bg-primary-900 backdrop-blur-md text-white border border-white/25 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
            >
              <Stethoscope size={18} className="text-harvest-300" />
              <span>Plant Care Guide</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-primary-200/90 pt-4 sm:pt-5 border-t border-white/15 max-w-lg">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BadgeCheck size={16} className="text-harvest-300 shrink-0" />
              Authorized Distributor: Unipower &amp; CIC
            </span>
            <span className="text-primary-300/70 hidden sm:inline">&bull;</span>
            <span>Kadawatha &amp; Kiribathgoda</span>
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls */}
      <div className="absolute bottom-5 sm:bottom-6 left-0 right-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-primary-200/80 mr-1">
              0{current + 1} / 0{HERO_SLIDES.length}
            </span>
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.tag}
                type="button"
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === idx
                    ? 'bg-harvest-300 w-7 sm:w-8'
                    : 'bg-white/35 hover:bg-white/65 w-2 sm:w-2.5'
                }`}
                aria-label={`View slide ${idx + 1}: ${slide.tag}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
