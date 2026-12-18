import { RefObject, useEffect, useState } from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

// ---------------------------------------------------------------------------
// 1. Desktop Smooth Inertial Scroll Engine (lerp 0.085, settle <= 0.4px)
// ---------------------------------------------------------------------------
const LERP = 0.085;
const STOP_THRESHOLD = 0.4;

let engineInitialized = false;
let pauseReasons = new Set<string>();
let currentY = 0;
let targetY = 0;
let rafId = 0;
let isAnimating = false;
let isProgrammaticScroll = false;

function getMaxScroll(): number {
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
}

function clampScroll(y: number): number {
  return Math.max(0, Math.min(getMaxScroll(), y));
}

function canUseInertialScroll(): boolean {
  if (typeof window === 'undefined') return false;
  if (prefersReducedMotion()) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function stopLoop() {
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  isAnimating = false;
}

function tick() {
  if (!canUseInertialScroll() || pauseReasons.size > 0) {
    stopLoop();
    return;
  }

  const maxScroll = getMaxScroll();
  targetY = Math.max(0, Math.min(maxScroll, targetY));
  const diff = targetY - currentY;

  if (Math.abs(diff) <= STOP_THRESHOLD) {
    currentY = targetY;
    isProgrammaticScroll = true;
    window.scrollTo(0, currentY);
    requestAnimationFrame(() => {
      isProgrammaticScroll = false;
    });
    stopLoop();
    return;
  }

  currentY += diff * LERP;
  isProgrammaticScroll = true;
  window.scrollTo(0, currentY);
  requestAnimationFrame(() => {
    isProgrammaticScroll = false;
  });

  rafId = requestAnimationFrame(tick);
}

function ensureLoop() {
  if (!isAnimating) {
    isAnimating = true;
    currentY = window.scrollY;
    rafId = requestAnimationFrame(tick);
  }
}

export function setSmoothScrollPaused(reason: string, paused: boolean): void {
  if (paused) {
    pauseReasons.add(reason);
    stopLoop();
  } else {
    pauseReasons.delete(reason);
    if (pauseReasons.size === 0 && typeof window !== 'undefined') {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  }
}

export function initInertialScroll(): () => void {
  if (typeof window === 'undefined' || engineInitialized) {
    return () => {};
  }
  engineInitialized = true;
  currentY = window.scrollY;
  targetY = window.scrollY;

  const onWheel = (e: WheelEvent) => {
    if (!canUseInertialScroll() || pauseReasons.size > 0) return;
    if (e.ctrlKey || e.metaKey) return;

    // Ignore mostly horizontal trackpad swipes
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

    // Let internal scrollable elements (e.g. ContactModal form) scroll natively
    const targetEl = e.target as HTMLElement | null;
    if (targetEl && targetEl.closest('[role="dialog"]')) return;

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    else if (e.deltaMode === 2) delta *= window.innerHeight;

    if (Math.abs(delta) < 0.5) return;

    e.preventDefault();

    if (!isAnimating) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }

    targetY = clampScroll(targetY + delta);
    ensureLoop();
  };

  const onNativeScroll = () => {
    if (isProgrammaticScroll) return;
    // User scrolled via scrollbar drag, keyboard (PageDown/Arrows/Space), etc.
    currentY = window.scrollY;
    targetY = window.scrollY;
    stopLoop();
  };

  const onResize = () => {
    targetY = clampScroll(targetY);
    currentY = window.scrollY;
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onNativeScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  return () => {
    stopLoop();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onNativeScroll);
    window.removeEventListener('resize', onResize);
    engineInitialized = false;
  };
}

export function glideToPosition(top: number): void {
  if (typeof window === 'undefined') return;
  const clamped = clampScroll(top);

  if (prefersReducedMotion()) {
    stopLoop();
    window.scrollTo(0, clamped);
    currentY = clamped;
    targetY = clamped;
    return;
  }

  if (canUseInertialScroll() && pauseReasons.size === 0) {
    if (!isAnimating) {
      currentY = window.scrollY;
    }
    targetY = clamped;
    ensureLoop();
  } else {
    window.scrollTo({ top: clamped, behavior: 'smooth' });
  }
}

export function scrollToSection(targetId: string, headerOffset = 68): void {
  if (typeof window === 'undefined') return;
  const el = document.getElementById(targetId);
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const destination = rect.top + window.scrollY - headerOffset;
  glideToPosition(destination);
}

export function scrollToTop(): void {
  glideToPosition(0);
}

// ---------------------------------------------------------------------------
// 2. Scroll-linked Photo Parallax Hook (clamped to never expose image edges)
// ---------------------------------------------------------------------------
export function usePhotoParallax(
  containerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  factor: number,
  baseScale: number
): void {
  useEffect(() => {
    const container = containerRef.current;
    const target = targetRef.current;
    if (!container || !target) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;

    const update = () => {
      raf = 0;
      if (mq.matches) {
        target.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Skip off-screen photos
      if (rect.bottom < -40 || rect.top > vh + 40) return;

      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = vh / 2;
      const rawOffset = (elementCenter - viewportCenter) * factor;
      // Max travel stays safely inside the oversized image scale margin
      const maxOffset = Math.max(0, rect.height * (baseScale - 1) * 0.45);
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, rawOffset));
      target.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    };

    const schedule = () => {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    mq.addEventListener('change', schedule);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
    };
  }, [containerRef, targetRef, factor, baseScale]);
}
