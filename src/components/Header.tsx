import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/iclData';
import {
  prefersReducedMotion,
  scrollToSection,
  scrollToTop,
  setSmoothScrollPaused,
} from '../lib/motion';

interface HeaderProps {
  onOpenContact: (topic?: string) => void;
}

export function Header({ onOpenContact }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuRendered, setMenuRendered] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  const lastScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpen = useRef(false);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (prefersReducedMotion()) {
        setHeaderHidden(false);
        lastScrollY.current = y;
        return;
      }

      if (y <= 240) {
        setHeaderHidden(false);
      } else if (y > lastScrollY.current + 2) {
        setHeaderHidden(true);
      } else if (y < lastScrollY.current - 2) {
        setHeaderHidden(false);
      }
      lastScrollY.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setSmoothScrollPaused('menu', mobileMenuOpen);

    if (mobileMenuOpen) {
      wasMenuOpen.current = true;
      setMenuRendered(true);
      document.body.style.overflow = 'hidden';

      if (prefersReducedMotion()) {
        setMenuVisible(true);
        closeButtonRef.current?.focus();
        return;
      }

      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setMenuVisible(true);
          closeButtonRef.current?.focus();
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    } else if (wasMenuOpen.current) {
      wasMenuOpen.current = false;
      setMenuVisible(false);
      document.body.style.overflow = '';

      if (prefersReducedMotion()) {
        setMenuRendered(false);
        menuButtonRef.current?.focus();
        return;
      }

      const timer = window.setTimeout(() => {
        setMenuRendered(false);
        menuButtonRef.current?.focus();
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      setSmoothScrollPaused('menu', false);
      document.body.style.overflow = '';
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId?: string,
    inert?: boolean
  ) => {
    e.preventDefault();
    if (inert) {
      setMobileMenuOpen(false);
      return;
    }
    if (targetId) {
      setMobileMenuOpen(false);
      setSmoothScrollPaused('menu', false);
      scrollToSection(targetId, 68);
    }
  };

  const shouldHideHeader = headerHidden && !mobileMenuOpen;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#FBF7F1] border-b border-[#1C352D]/15 transition-[transform,height] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          scrolled ? 'h-[72px]' : 'h-[92px]'
        } ${shouldHideHeader ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="icl-container h-full flex items-center justify-between gap-4 xl:gap-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="shrink-0 flex items-center focus-visible:outline-2"
            aria-label="ICL Partners home"
          >
            <img
              src="/assets/logo-icl.png"
              alt="ICL Partners"
              className={`w-auto object-contain transition-[height] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                scrolled ? 'h-[48px]' : 'h-[60px]'
              }`}
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.targetId, item.inert)}
                aria-disabled={item.inert ? 'true' : undefined}
                className="icl-nav-link type-nav text-[#1C352D] hover:text-[#7C5E33] transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className={`icl-btn-secondary type-btn ${
                scrolled ? '!h-[44px]' : ''
              }`}
            >
              Start a conversation
            </button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1C352D] hover:text-[#7C5E33] transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Full-screen Deep Green mobile/tablet overlay (<1024) */}
      {menuRendered && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed inset-0 z-50 bg-[#1C352D] text-[#FBF7F1] flex flex-col justify-between px-5 sm:px-12 py-6 transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            menuVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex items-center justify-between h-[60px]">
            <span className="font-serif text-[22px] tracking-tight text-[#FBF7F1]">
              ICL Partners
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex flex-col gap-5 my-auto">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.targetId, item.inert)}
                style={{
                  transitionDelay: menuVisible ? `${120 + idx * 60}ms` : '0ms',
                }}
                className={`font-serif text-[32px] leading-[40px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-[opacity,transform,color] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  menuVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-5 motion-reduce:opacity-100 motion-reduce:translate-y-0'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div
            style={{
              transitionDelay: menuVisible
                ? `${120 + NAV_ITEMS.length * 60}ms`
                : '0ms',
            }}
            className={`pt-6 border-t border-[#FBF7F1]/14 transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              menuVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="icl-btn-primary type-btn w-full"
            >
              Start a conversation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
