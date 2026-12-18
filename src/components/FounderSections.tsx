import React, { useRef, useState } from 'react';
import {
  FOUNDER_STAGES,
  INDEPENDENCE_TABS,
  OUTCOME_CARDS,
} from '../data/iclData';
import { usePhotoParallax, usePrefersReducedMotion } from '../lib/motion';
import {
  LineMaskHeading,
  Reveal,
  RevealChild,
  useRevealOnce,
} from './Reveal';

export function FounderSections() {
  const reducedMotion = usePrefersReducedMotion();
  const [openPillarIdx, setOpenPillarIdx] = useState<number | null>(0);
  const pillarButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Section 4 founder panels parallax + child reveal
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const leftParallaxRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<HTMLDivElement>(null);
  usePhotoParallax(leftPanelRef, leftParallaxRef, -0.08, 1.12);
  usePhotoParallax(rightPanelRef, rightParallaxRef, -0.08, 1.12);

  const leftPanelVisible = useRevealOnce(leftPanelRef, 0.12, '0px 0px -6% 0px');
  const rightPanelVisible = useRevealOnce(
    rightPanelRef,
    0.12,
    '0px 0px -6% 0px'
  );

  // Section 5 outcomes hairline grid
  const outcomesGridRef = useRef<HTMLDivElement>(null);
  const outcomesVisible = useRevealOnce(
    outcomesGridRef,
    0.12,
    '0px 0px -6% 0px'
  );

  // Section 6 founder independence reveal
  const independenceLeftRef = useRef<HTMLDivElement>(null);
  const independenceLeftVisible = useRevealOnce(
    independenceLeftRef,
    0.12,
    '0px 0px -6% 0px'
  );
  const independenceAccordionRef = useRef<HTMLDivElement>(null);
  const independenceAccordionVisible = useRevealOnce(
    independenceAccordionRef,
    0.12,
    '0px 0px -6% 0px'
  );

  // Section 7 founder stages hairline grid
  const stagesGridRef = useRef<HTMLDivElement>(null);
  const stagesVisible = useRevealOnce(stagesGridRef, 0.12, '0px 0px -6% 0px');

  const handlePillarKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % INDEPENDENCE_TABS.length;
      pillarButtonRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        (idx - 1 + INDEPENDENCE_TABS.length) % INDEPENDENCE_TABS.length;
      pillarButtonRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      pillarButtonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      pillarButtonRefs.current[INDEPENDENCE_TABS.length - 1]?.focus();
    }
  };

  return (
    <>
      {/* 3. Founder transformation intro · Cream */}
      <section id="founder-transformation" className="bg-[#FBF7F1] icl-section-py">
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <Reveal>
                <p className="type-eyebrow text-[#7C5E33] mb-4">
                  THE FOUNDER TRANSFORMATION
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#1C352D]"
                lines={[
                  'From being the',
                  <>
                    business <span className="text-[#B77B23]">to owning it.</span>
                  </>,
                ]}
              />
            </div>
            <Reveal delayMs={120}>
              <p className="type-body text-[#5C6B62] max-w-[440px]">
                This is the transformation ICL helps founders make: from a company that runs through you to one that creates value beyond you.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Founder panels · two full-bleed photo panels side by side, 600px tall */}
      <section id="founder-panels" className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left panel */}
        <div
          ref={leftPanelRef}
          className="group relative min-h-[520px] lg:h-[600px] overflow-hidden bg-[#1C352D] flex items-end"
        >
          <div
            ref={leftParallaxRef}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src="/assets/founder-start.jpg"
              alt="Founder working closely at a laptop while team members wait for direction"
              className="w-full h-full object-cover object-center scale-[1.12] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.16] motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:group-hover:scale-100 will-change-transform"
              referrerPolicy="no-referrer"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(28, 53, 45, 0.08) 0%, rgba(28, 53, 45, 0.55) 100%)',
            }}
          />
          <div className="relative z-10 w-full px-5 md:px-12 lg:pl-[64px] xl:pl-[120px] lg:pr-12 pb-12 lg:pb-16">
            <RevealChild
              visible={leftPanelVisible}
              colIndex={0}
              childIndex={0}
            >
              <p className="type-eyebrow text-[#D7AD6B] mb-4">
                WHERE MANY FOUNDERS START
              </p>
            </RevealChild>
            <LineMaskHeading
              className="type-h1 text-[#FBF7F1] mb-6"
              lines={['I am the business.']}
              baseDelayMs={70}
              forceVisible={leftPanelVisible}
            />
            <div className="space-y-2 type-small text-[#FBF7F1]/85">
              <RevealChild
                visible={leftPanelVisible}
                colIndex={0}
                childIndex={2}
              >
                <p>Decisions depend on me.</p>
              </RevealChild>
              <RevealChild
                visible={leftPanelVisible}
                colIndex={0}
                childIndex={3}
              >
                <p>I hold key relationships.</p>
              </RevealChild>
              <RevealChild
                visible={leftPanelVisible}
                colIndex={0}
                childIndex={4}
              >
                <p>The business relies on my involvement.</p>
              </RevealChild>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div
          ref={rightPanelRef}
          className="group relative min-h-[520px] lg:h-[600px] overflow-hidden bg-[#1C352D] flex items-end"
        >
          <div
            ref={rightParallaxRef}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src="/assets/founder-own.jpg"
              alt="Confident leadership team collaborating productively in a boardroom"
              className="w-full h-full object-cover object-center scale-[1.12] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.16] motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:group-hover:scale-100 will-change-transform"
              referrerPolicy="no-referrer"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(28, 53, 45, 0.08) 0%, rgba(28, 53, 45, 0.55) 100%)',
            }}
          />
          <div className="relative z-10 w-full px-5 md:px-12 lg:px-16 xl:pl-[96px] xl:pr-[120px] pb-12 lg:pb-16">
            <RevealChild
              visible={rightPanelVisible}
              colIndex={1}
              childIndex={0}
            >
              <p className="type-eyebrow text-[#D7AD6B] mb-4">
                WHERE WE HELP YOU GO
              </p>
            </RevealChild>
            <LineMaskHeading
              className="type-h1 text-[#FBF7F1] mb-6"
              lines={[
                <>
                  I <span className="text-[#D7AD6B]">own</span> the business.
                </>,
              ]}
              baseDelayMs={160}
              forceVisible={rightPanelVisible}
            />
            <div className="space-y-2 type-small text-[#FBF7F1]/85">
              <RevealChild
                visible={rightPanelVisible}
                colIndex={1}
                childIndex={2}
              >
                <p>A leadership team operates with confidence.</p>
              </RevealChild>
              <RevealChild
                visible={rightPanelVisible}
                colIndex={1}
                childIndex={3}
              >
                <p>Systems and knowledge are embedded.</p>
              </RevealChild>
              <RevealChild
                visible={rightPanelVisible}
                colIndex={1}
                childIndex={4}
              >
                <p>The business creates value beyond me.</p>
              </RevealChild>
            </div>
          </div>
        </div>
      </section>

      {/* 5. More value, more options, more freedom · Sand */}
      <section id="value-outcomes" className="bg-[#F0E6D2] icl-section-py">
        <div className="icl-container">
          <div
            ref={outcomesGridRef}
            className="border-t border-[#B77B23] grid grid-cols-1 md:grid-cols-3 md:border-x md:border-x-[#1C352D]/16"
          >
            {OUTCOME_CARDS.map((card, idx) => (
              <div
                key={card.number}
                className={`py-8 md:px-9 md:py-10 ${
                  idx > 0
                    ? 'border-t border-[#1C352D]/16 md:border-t-0 md:border-l md:border-l-[#1C352D]/16'
                    : ''
                }`}
              >
                <RevealChild
                  visible={outcomesVisible}
                  colIndex={idx}
                  childIndex={0}
                >
                  <p className="font-serif italic text-[24px] leading-[30px] text-[#B77B23]">
                    {card.number}
                  </p>
                </RevealChild>
                <div className="h-[40px] md:h-[112px]" aria-hidden="true" />
                <LineMaskHeading
                  as="h3"
                  className="type-display-m text-[#1C352D]"
                  lines={[card.line1, card.line2]}
                  baseDelayMs={idx * 90 + 70}
                  forceVisible={outcomesVisible}
                />
                <div
                  className="w-[40px] h-px bg-[#B77B23] my-6"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transformOrigin: 'left center',
                          transform: outcomesVisible ? 'scaleX(1)' : 'scaleX(0)',
                          transition: `transform 1000ms var(--ease-out) ${idx * 90 + 350}ms`,
                        }
                  }
                />
                <RevealChild
                  visible={outcomesVisible}
                  colIndex={idx}
                  childIndex={2}
                >
                  <p className="type-small text-[#5C6B62]">{card.body}</p>
                </RevealChild>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Founder independence · Deep Green · editorial copy left, architectural accordion right */}
      <section
        id="founder-independence"
        className="bg-[#1C352D] text-[#FBF7F1] icl-section-py"
      >
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12 lg:gap-16 xl:gap-20">
            <div
              ref={independenceLeftRef}
              className="w-full lg:w-[460px] shrink-0"
            >
              <Reveal>
                <p className="type-eyebrow text-[#D7AD6B] mb-4">
                  FOUNDER INDEPENDENCE
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#FBF7F1]"
                lines={['Build a business that can thrive beyond you.']}
              />
              <div
                className="w-[40px] h-px bg-[#D7AD6B] my-7"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transformOrigin: 'left center',
                        transform: independenceLeftVisible
                          ? 'scaleX(1)'
                          : 'scaleX(0)',
                        transition:
                          'transform 1000ms var(--ease-out) 250ms',
                      }
                }
              />
              <Reveal delayMs={120}>
                <p className="type-body text-[#FBF7F1]/78">
                  Many founder-led businesses grow because the founder stays close to every important decision, customer and problem. We help leadership teams build the capability, systems and confidence for the business to perform without depending on the founder for every result.
                </p>
              </Reveal>
            </div>

            <div
              ref={independenceAccordionRef}
              className="flex-1 w-full border-b border-[#FBF7F1]/16"
            >
              {INDEPENDENCE_TABS.map((pillar, idx) => {
                const isOpen = openPillarIdx === idx;
                return (
                  <div
                    key={pillar.id}
                    className={`border-t border-[#FBF7F1]/16 transition-colors duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'bg-[#274036]/45' : 'hover:bg-[#274036]/20'
                    }`}
                  >
                    <RevealChild
                      visible={independenceAccordionVisible}
                      delayMs={Math.min(idx, 8) * 80}
                    >
                      <button
                        ref={(el) => {
                          pillarButtonRefs.current[idx] = el;
                        }}
                        id={`pillar-btn-${pillar.id}`}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`pillar-panel-${pillar.id}`}
                        onClick={() =>
                          setOpenPillarIdx(isOpen ? null : idx)
                        }
                        onKeyDown={(e) => handlePillarKeyDown(e, idx)}
                        className="group w-full py-6 md:py-7 px-5 md:px-7 flex items-baseline justify-between gap-6 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-5 md:gap-7">
                          <span className="w-5 shrink-0 font-sans font-medium text-[12px] tracking-[0.16em] text-[#D7AD6B] tabular-nums">
                            {pillar.number}
                          </span>
                          <span className="type-h3 text-[#FBF7F1] inline-block transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                            {pillar.heading}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`font-sans text-[22px] leading-none select-none shrink-0 transition-[transform,color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                            isOpen
                              ? 'rotate-45 text-[#D7AD6B]'
                              : 'rotate-0 text-[#FBF7F1]/65 group-hover:text-[#D7AD6B]'
                          }`}
                        >
                          +
                        </span>
                      </button>

                      <div
                        id={`pillar-panel-${pillar.id}`}
                        role="region"
                        aria-labelledby={`pillar-btn-${pillar.id}`}
                        inert={isOpen ? undefined : true}
                        aria-hidden={!isOpen}
                        className={`icl-accordion-grid ${
                          isOpen ? 'is-open' : ''
                        }`}
                      >
                        <div className="icl-accordion-inner">
                          <div className="icl-accordion-content px-5 md:px-7 pb-7 md:pb-8 flex gap-5 md:gap-7">
                            <span className="w-5 shrink-0" aria-hidden="true" />
                            <p className="type-body text-[#FBF7F1]/78 max-w-[560px]">
                              {pillar.body}
                            </p>
                          </div>
                        </div>
                      </div>
                    </RevealChild>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. The founder's role · Cream */}
      <section id="founders-role" className="bg-[#FBF7F1] icl-section-py">
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
            <div className="max-w-[600px]">
              <Reveal>
                <p className="type-eyebrow text-[#7C5E33] mb-4">
                  THE FOUNDER&apos;S ROLE
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#1C352D]"
                lines={['From running the business to owning the asset.']}
              />
            </div>
            <Reveal delayMs={120}>
              <p className="type-body text-[#5C6B62] max-w-[440px]">
                As a company matures, the founder&apos;s role has to change with it. We help you make each shift deliberately, not by accident.
              </p>
            </Reveal>
          </div>

          <div
            ref={stagesGridRef}
            className="border-t border-[#1C352D]/30 pt-10 grid grid-cols-1 md:grid-cols-3"
          >
            {FOUNDER_STAGES.map((stage, idx) => (
              <div
                key={stage.title}
                className={`py-6 md:py-2 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
                } ${
                  idx > 0
                    ? 'border-t border-[#1C352D]/15 md:border-t-0 md:border-l md:border-l-[#1C352D]/15'
                    : ''
                }`}
              >
                <RevealChild visible={stagesVisible} colIndex={idx} childIndex={0}>
                  <p className="type-eyebrow text-[#7C5E33] mb-3">
                    {stage.eyebrow}
                  </p>
                </RevealChild>
                <RevealChild visible={stagesVisible} colIndex={idx} childIndex={1}>
                  <h3 className="type-h3 text-[#1C352D] mb-3">
                    {stage.title}
                  </h3>
                </RevealChild>
                <RevealChild visible={stagesVisible} colIndex={idx} childIndex={2}>
                  <p className="type-small text-[#5C6B62]">{stage.body}</p>
                </RevealChild>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
