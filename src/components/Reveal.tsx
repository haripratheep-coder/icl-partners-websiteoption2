import React, { RefObject, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

export function useRevealOnce(
  ref: RefObject<HTMLElement | null>,
  threshold = 0.12,
  rootMargin = '0px 0px -6% 0px'
): boolean {
  const [visible, setVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setVisible(true);
    };
    mq.addEventListener('change', onMq);

    if (visible) {
      return () => mq.removeEventListener('change', onMq);
    }

    const el = ref.current;
    if (!el) {
      return () => mq.removeEventListener('change', onMq);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      mq.removeEventListener('change', onMq);
    };
  }, [ref, threshold, rootMargin, visible]);

  return visible;
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useRevealOnce(ref, 0.12, '0px 0px -6% 0px');

  return (
    <div
      ref={ref}
      className={`icl-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface LineMaskHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  lines: React.ReactNode[];
  baseDelayMs?: number;
  staggerMs?: number;
  forceVisible?: boolean;
}

export function LineMaskHeading({
  as = 'h2',
  id,
  className = '',
  lines,
  baseDelayMs = 0,
  staggerMs = 90,
  forceVisible,
}: LineMaskHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const observedVisible = useRevealOnce(
    headingRef,
    0.2,
    '0px 0px -4% 0px'
  );
  const isVisible =
    forceVisible !== undefined ? forceVisible : observedVisible;

  const Tag = as;

  return (
    <Tag ref={headingRef} id={id} className={className}>
      {lines.map((line, idx) => (
        <span
          key={idx}
          className={`icl-mask-line ${isVisible ? 'is-visible' : ''}`}
        >
          <span
            className="icl-mask-inner"
            style={
              isVisible || baseDelayMs > 0 || idx > 0
                ? { transitionDelay: `${baseDelayMs + idx * staggerMs}ms` }
                : undefined
            }
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealChildProps {
  visible: boolean;
  colIndex?: number;
  childIndex?: number;
  delayMs?: number;
  className?: string;
  children: React.ReactNode;
}

export function RevealChild({
  visible,
  colIndex = 0,
  childIndex = 0,
  delayMs,
  className = '',
  children,
}: RevealChildProps) {
  const computedDelay =
    delayMs !== undefined ? delayMs : colIndex * 90 + childIndex * 70;

  return (
    <div
      className={`icl-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={
        computedDelay > 0 ? { transitionDelay: `${computedDelay}ms` } : undefined
      }
    >
      {children}
    </div>
  );
}
