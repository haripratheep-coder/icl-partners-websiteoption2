import React, { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/iclData';
import {
  prefersReducedMotion,
  scrollToSection,
  usePhotoParallax,
  usePrefersReducedMotion,
} from '../lib/motion';
import { RevealChild, useRevealOnce } from './Reveal';

export function HeroAndStats() {
  const reducedMotion = usePrefersReducedMotion();
  const [heroEntered, setHeroEntered] = useState(prefersReducedMotion);

  const heroFrameRef = useRef<HTMLDivElement>(null);
  const heroParallaxRef = useRef<HTMLDivElement>(null);
  usePhotoParallax(heroFrameRef, heroParallaxRef, -0.06, 1.08);

  const statsSectionRef = useRef<HTMLElement>(null);
  const statsGridRef = useRef<HTMLDivElement>(null);
  const statsRevealed = useRevealOnce(statsGridRef, 0.12, '0px 0px -6% 0px');

  const [hasCounted, setHasCounted] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    prefersReducedMotion() ? STATS.map((s) => s.value) : STATS.map(() => 0)
  );

  // Hero Intro: wait for web fonts + 2 frames + ~120ms so starting state paints first
  useEffect(() => {
    if (reducedMotion) {
      setHeroEntered(true);
      return;
    }

    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;
    let timer: number | undefined;

    const readyPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve();

    readyPromise.then(() => {
      if (cancelled) return;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          timer = window.setTimeout(() => {
            if (!cancelled) setHeroEntered(true);
          }, 120);
        });
      });
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [reducedMotion]);

  // Stats Count-Up: 35% threshold, 350ms delay, 1.8s duration, ease-out-quart
  useEffect(() => {
    if (reducedMotion) {
      setCounts(STATS.map((s) => s.value));
      setHasCounted(true);
      return;
    }
    if (hasCounted) return;

    const el = statsSectionRef.current;
    if (!el) return;

    let delayTimer: number | undefined;
    let animRaf = 0;
    let cancelled = false;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasCounted(true);
            observer.disconnect();

            delayTimer = window.setTimeout(() => {
              if (cancelled) return;
              const duration = 1800;
              const start = performance.now();

              const tick = (now: number) => {
                if (cancelled) return;
                const progress = Math.min(1, (now - start) / duration);
                // Ease-out-quart: 1 - (1 - p)^4
                const eased = 1 - Math.pow(1 - progress, 4);
                setCounts(STATS.map((s) => Math.round(s.value * eased)));
                if (progress < 1) {
                  animRaf = requestAnimationFrame(tick);
                }
              };
              animRaf = requestAnimationFrame(tick);
            }, 350);
            break;
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      if (delayTimer !== undefined) clearTimeout(delayTimer);
      if (animRaf) cancelAnimationFrame(animRaf);
    };
  }, [hasCounted, reducedMotion]);

  const headlineLines = ['Build a business', 'you would love', 'to buy.'];

  const heroFadeStyle = (delayMs: number): React.CSSProperties =>
    reducedMotion
      ? {}
      : {
          opacity: heroEntered ? 1 : 0,
          transform: heroEntered
            ? 'translate3d(0, 0, 0)'
            : 'translate3d(0, 20px, 0)',
          transition: `opacity 1000ms var(--ease-out) ${delayMs}ms, transform 1000ms var(--ease-out) ${delayMs}ms`,
        };

  return (
    <>
      {/* 1. Hero · Cream · two columns */}
      <section id="hero" className="bg-[#FBF7F1] overflow-x-clip">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-stretch justify-between">
          {/* Left column */}
          <div className="flex-1 px-[20px] md:px-[48px] lg:pl-[64px] lg:pr-10 xl:pl-[120px] xl:pr-12 pt-[56px] pb-[48px] md:pt-[72px] md:pb-[64px] lg:py-[84px] flex flex-col justify-center">
            <p
              className="type-eyebrow text-[#7C5E33] mb-6"
              style={heroFadeStyle(100)}
            >
              VALUE CREATION PARTNERS
            </p>
            <h1 className="type-display text-[#1C352D] mb-7">
              {headlineLines.map((line, idx) => (
                <span
                  key={line}
                  className={`icl-mask-line ${heroEntered ? 'is-visible' : ''}`}
                >
                  <span
                    className="icl-mask-inner"
                    style={
                      reducedMotion
                        ? undefined
                        : { transitionDelay: `${250 + idx * 90}ms` }
                    }
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p
              className="type-body text-[#5C6B62] max-w-[470px]"
              style={heroFadeStyle(550)}
            >
              We help founders and leadership teams build companies that can thrive beyond the founder and that investors trust, value and compete for.
            </p>

            <div style={heroFadeStyle(700)}>
              <div className="w-full max-w-[560px] h-px bg-[#1C352D]/15 my-9" />

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('value-levers', 68)}
                  className="icl-btn-secondary type-btn w-full sm:w-auto"
                >
                  Explore how we create value
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('services', 68)}
                  className="icl-btn-outlined type-btn w-full sm:w-auto"
                >
                  View our services
                </button>
              </div>
            </div>
          </div>

          {/* Right column: flush to right edge, 662x740 on desktop */}
          <div className="w-full lg:w-[46%] xl:w-[662px] shrink-0 px-[20px] md:px-[48px] lg:px-0 pb-[64px] md:pb-[80px] lg:pb-0">
            <div
              ref={heroFrameRef}
              className="w-full aspect-[4/5] lg:aspect-auto lg:h-[680px] xl:h-[740px] overflow-hidden bg-[#274036]/10"
              style={
                reducedMotion
                  ? undefined
                  : {
                      clipPath: heroEntered
                        ? 'inset(0 0 0 0)'
                        : 'inset(100% 0 0 0)',
                      transition:
                        'clip-path 1500ms var(--ease-wipe) 150ms',
                    }
              }
            >
              <div
                ref={heroParallaxRef}
                className="w-full h-full will-change-transform"
              >
                <img
                  src="/assets/hero-team.jpg"
                  alt="Leadership team collaborating around a timber boardroom table"
                  className="w-full h-full object-cover object-center"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: heroEntered
                            ? 'scale(1.08)'
                            : 'scale(1.18)',
                          transition:
                            'transform 2200ms var(--ease-out) 150ms',
                        }
                  }
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics · Deep Green · 4 equal columns with 1px Cream 14% dividers */}
      <section
        id="statistics"
        ref={statsSectionRef}
        className="bg-[#1C352D] text-[#FBF7F1] py-[48px] lg:py-[56px]"
      >
        <div className="icl-container">
          <div ref={statsGridRef} className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-6 lg:py-4 ${
                  idx % 2 === 1 ? 'pl-6 md:pl-10 lg:pl-10' : 'pr-6 md:pr-10 lg:pr-8'
                } ${
                  idx > 0
                    ? 'lg:border-l lg:border-[#FBF7F1]/14 lg:pl-10'
                    : ''
                } ${
                  idx % 2 === 1
                    ? 'border-l border-[#FBF7F1]/14 lg:border-l'
                    : ''
                } ${
                  idx >= 2
                    ? 'border-t border-[#FBF7F1]/14 lg:border-t-0'
                    : ''
                }`}
              >
                <RevealChild
                  visible={statsRevealed}
                  colIndex={idx}
                  childIndex={0}
                >
                  <div className="type-stat text-[#FBF7F1]">
                    {counts[idx]}
                    {stat.suffix}
                  </div>
                </RevealChild>
                <RevealChild
                  visible={statsRevealed}
                  colIndex={idx}
                  childIndex={1}
                >
                  <p className="type-small text-[#FBF7F1]/75 mt-2 lg:whitespace-nowrap">
                    {stat.label}
                  </p>
                </RevealChild>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
