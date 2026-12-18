import React, { useRef } from 'react';
import { APPROACH_STAGES, CTA_OPTIONS } from '../data/iclData';
import { LineMaskHeading, Reveal, RevealChild, useRevealOnce } from './Reveal';
import { GlobalPerspectiveSection } from './GlobalPerspectiveSection';
import { TeamSection } from './TeamSection';

interface ApproachAndCtaProps {
  onOpenContact: (topic?: string) => void;
}

export function ApproachAndCta({ onOpenContact }: ApproachAndCtaProps) {
  const approachDesktopRef = useRef<HTMLDivElement>(null);
  const approachDesktopVisible = useRevealOnce(
    approachDesktopRef,
    0.12,
    '0px 0px -6% 0px'
  );

  const approachMobileRef = useRef<HTMLDivElement>(null);
  const approachMobileVisible = useRevealOnce(
    approachMobileRef,
    0.12,
    '0px 0px -6% 0px'
  );

  const ctaGridRef = useRef<HTMLDivElement>(null);
  const ctaGridVisible = useRevealOnce(ctaGridRef, 0.12, '0px 0px -6% 0px');

  return (
    <>
      {/* Global Perspective · Deep Green */}
      <GlobalPerspectiveSection />

      {/* 12. Five stages, one clear path · Sand */}
      <section id="approach" className="bg-[#F0E6D2] icl-section-py">
        <div className="icl-container">
          <div className="mb-14">
            <Reveal>
              <p className="type-eyebrow text-[#7C5E33] mb-4">OUR APPROACH</p>
            </Reveal>
            <LineMaskHeading
              className="type-h1 text-[#1C352D] mb-4"
              lines={['Five stages, one clear path.']}
            />
            <Reveal delayMs={100}>
              <p className="type-body text-[#5C6B62]">
                A structured process, paced to your goals and your timeline.
              </p>
            </Reveal>
          </div>

          {/* Desktop & Tablet (>=768): horizontal timeline */}
          <div
            ref={approachDesktopRef}
            className="hidden md:grid md:grid-cols-5 md:gap-6"
          >
            {APPROACH_STAGES.map((stage, idx) => (
              <div key={stage.title} className="flex flex-col">
                <div className="relative flex items-center mb-7">
                  <RevealChild
                    visible={approachDesktopVisible}
                    delayMs={Math.min(idx, 8) * 80}
                    className="relative z-10 shrink-0"
                  >
                    <div className="w-[44px] h-[44px] rounded-full border border-[#B77B23] bg-[#F0E6D2] flex items-center justify-center">
                      <span className="font-serif text-[20px] leading-none text-[#B77B23]">
                        {stage.number}
                      </span>
                    </div>
                  </RevealChild>
                  {idx < APPROACH_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex-1 h-px bg-[#1C352D]/20 -mr-6"
                    />
                  )}
                </div>
                <RevealChild
                  visible={approachDesktopVisible}
                  delayMs={Math.min(idx, 8) * 80 + 70}
                >
                  <h3 className="type-h3 text-[#1C352D] mb-3">{stage.title}</h3>
                  <p className="type-small text-[#5C6B62]">{stage.body}</p>
                </RevealChild>
              </div>
            ))}
          </div>

          {/* Mobile (<768): vertical timeline with line on the left */}
          <div ref={approachMobileRef} className="md:hidden flex flex-col">
            {APPROACH_STAGES.map((stage, idx) => (
              <div key={stage.title} className="flex items-stretch gap-5">
                <div className="flex flex-col items-center shrink-0">
                  <RevealChild
                    visible={approachMobileVisible}
                    delayMs={Math.min(idx, 8) * 80}
                  >
                    <div className="w-[44px] h-[44px] rounded-full border border-[#B77B23] bg-[#F0E6D2] flex items-center justify-center shrink-0">
                      <span className="font-serif text-[20px] leading-none text-[#B77B23]">
                        {stage.number}
                      </span>
                    </div>
                  </RevealChild>
                  {idx < APPROACH_STAGES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="w-px flex-1 bg-[#1C352D]/20 my-1"
                    />
                  )}
                </div>
                <RevealChild
                  visible={approachMobileVisible}
                  delayMs={Math.min(idx, 8) * 80 + 70}
                  className={
                    idx < APPROACH_STAGES.length - 1 ? 'pb-8' : 'pb-0'
                  }
                >
                  <h3 className="type-h3 text-[#1C352D] mb-2 mt-1">
                    {stage.title}
                  </h3>
                  <p className="type-small text-[#5C6B62]">{stage.body}</p>
                </RevealChild>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team · Cream */}
      <TeamSection />

      {/* 13. Final CTA · Deep Green · centred */}
      <section
        id="contact"
        className="bg-[#1C352D] text-[#FBF7F1] pt-[64px] md:pt-[80px] xl:pt-[104px] pb-[120px]"
      >
        <div className="icl-container">
          <div className="text-center max-w-[660px] mx-auto mb-12 lg:mb-14">
            <Reveal>
              <p className="type-eyebrow text-[#D7AD6B] mb-4">
                CREATE OPTIONS EARLY
              </p>
            </Reveal>
            <LineMaskHeading
              className="type-h1 text-[#FBF7F1] mb-5"
              lines={[
                'Build value before',
                <>
                  you <span className="text-[#D7AD6B]">need to realise it.</span>
                </>,
              ]}
            />
            <Reveal delayMs={120}>
              <p className="type-body text-[#FBF7F1]/78 max-w-[540px] mx-auto">
                The strongest options are created before a capital raise, succession, partnership or sale becomes urgent.
              </p>
            </Reveal>
          </div>

          <div
            ref={ctaGridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#FBF7F1]/16 mb-12"
          >
            {CTA_OPTIONS.map((item, idx) => (
              <button
                key={item.number}
                type="button"
                onClick={() => onOpenContact(item.label)}
                className="text-left px-7 py-7 border-r border-b border-[#FBF7F1]/16 hover:bg-[#274036]/60 transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer flex items-baseline gap-4"
              >
                <RevealChild
                  visible={ctaGridVisible}
                  colIndex={idx % 3}
                  childIndex={0}
                  className="shrink-0"
                >
                  <span className="font-sans font-medium text-[12px] tracking-[0.12em] text-[#D7AD6B] tabular-nums">
                    {item.number}
                  </span>
                </RevealChild>
                <RevealChild
                  visible={ctaGridVisible}
                  colIndex={idx % 3}
                  childIndex={1}
                >
                  <span className="font-serif text-[24px] leading-[30px] text-[#FBF7F1]">
                    {item.label}
                  </span>
                </RevealChild>
              </button>
            ))}
          </div>

          <Reveal delayMs={160}>
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="icl-btn-primary type-btn"
              >
                Start a conversation
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
