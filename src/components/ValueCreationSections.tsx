import React, { useRef, useState } from 'react';
import {
  MARQUEE_TERMS,
  SERVICES,
  VALUE_DRIVERS,
  VALUE_LEVERS,
  WHEEL_DRIVER_CODES,
} from '../data/iclData';
import { LineMaskHeading, Reveal, RevealChild, useRevealOnce } from './Reveal';

interface ValueCreationSectionsProps {
  onOpenContact: (topic?: string) => void;
}

function buildDonutSegmentPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
  gapPx: number
): string {
  const halfGap = gapPx / 2;
  const dThetaInner = Math.asin(Math.min(0.99, halfGap / rInner));
  const dThetaOuter = Math.asin(Math.min(0.99, halfGap / rOuter));

  const a1 = (startDeg * Math.PI) / 180;
  const a2 = (endDeg * Math.PI) / 180;

  const iStart = a1 + dThetaInner;
  const iEnd = a2 - dThetaInner;
  const oStart = a1 + dThetaOuter;
  const oEnd = a2 - dThetaOuter;

  const x1 = cx + rInner * Math.cos(iStart);
  const y1 = cy + rInner * Math.sin(iStart);
  const x2 = cx + rOuter * Math.cos(oStart);
  const y2 = cy + rOuter * Math.sin(oStart);
  const x3 = cx + rOuter * Math.cos(oEnd);
  const y3 = cy + rOuter * Math.sin(oEnd);
  const x4 = cx + rInner * Math.cos(iEnd);
  const y4 = cy + rInner * Math.sin(iEnd);

  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `L ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `L ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function ValueCreationSections({
  onOpenContact,
}: ValueCreationSectionsProps) {
  const [selectedLeverId, setSelectedLeverId] = useState<string | null>(null);
  const [hoveredLeverId, setHoveredLeverId] = useState<string | null>(null);
  const [hoveredDriverCode, setHoveredDriverCode] = useState<string | null>(
    null
  );
  const [selectedDriverCode, setSelectedDriverCode] = useState<string | null>(
    null
  );
  const [openServiceId, setOpenServiceId] = useState<string | null>(null);

  const leversGridRef = useRef<HTMLDivElement>(null);
  const leversVisible = useRevealOnce(leversGridRef, 0.12, '0px 0px -6% 0px');

  const driversListRef = useRef<HTMLDivElement>(null);
  const driversVisible = useRevealOnce(driversListRef, 0.12, '0px 0px -6% 0px');

  const servicesListRef = useRef<HTMLDivElement>(null);
  const servicesVisible = useRevealOnce(
    servicesListRef,
    0.12,
    '0px 0px -6% 0px'
  );

  const effectiveLeverId = hoveredLeverId ?? selectedLeverId;
  const activeLever =
    VALUE_LEVERS.find((l) => l.id === effectiveLeverId) ?? null;
  const activeDriverCode = hoveredDriverCode ?? selectedDriverCode;
  const activeDriver =
    VALUE_DRIVERS.find((d) => d.code === activeDriverCode) ?? null;
  const defaultDriver = VALUE_DRIVERS.find((d) => d.code === '09')!;

  const isDriverHighlighted = (code: string): boolean => {
    if (activeDriverCode) {
      return activeDriverCode === code;
    }
    if (activeLever) {
      return activeLever.driverCodes.includes(code);
    }
    return code === '09';
  };

  const hasCustomHighlight = Boolean(activeDriverCode || activeLever);

  // Wheel center content
  const centerHeading = activeDriver
    ? activeDriver.centerHeading
    : activeLever
    ? [activeLever.title]
    : defaultDriver.centerHeading;
  const centerDescription = activeDriver
    ? activeDriver.centerDescription
    : activeLever
    ? activeLever.body
    : defaultDriver.centerDescription;

  const marqueeSet = (
    <div className="flex items-center shrink-0">
      {MARQUEE_TERMS.map((term) => (
        <React.Fragment key={term}>
          <span className="font-serif text-[36px] lg:text-[56px] leading-[1.1] text-[#FBF7F1] whitespace-nowrap">
            {term}
          </span>
          <span
            aria-hidden="true"
            className="w-[7px] h-[7px] rounded-full bg-[#D7AD6B] inline-block mx-6 lg:mx-8 shrink-0"
          />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <>
      {/* 8. Design the business for choice · Deep Green */}
      <section
        id="design-to-sell"
        className="bg-[#1C352D] text-[#FBF7F1] pt-[64px] md:pt-[80px] xl:pt-[104px] pb-[56px]"
      >
        <div className="icl-container pb-[56px] lg:pb-[72px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <Reveal>
                <p className="type-eyebrow text-[#D7AD6B] mb-5">
                  DESIGN TO SELL
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-display text-[#FBF7F1]"
                lines={[
                  'Design the',
                  <>
                    business{' '}
                    <em className="font-serif italic text-[#D7AD6B]">
                      for choice.
                    </em>
                  </>,
                ]}
              />
            </div>
            <Reveal delayMs={120}>
              <p className="type-body text-[#FBF7F1]/78 max-w-[520px]">
                You do not need to be planning a sale to benefit from building a business that could be bought. A company with strong leadership, dependable performance, a clear market position and manageable risk is easier to scale, fund, transfer and own. Design to Sell gives the founder choices before circumstances make the choice for them.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Full-bleed marquee band, 132px tall, 1px Cream 14% lines above and below */}
        <div className="icl-marquee-wrapper w-full h-[132px] border-y border-[#FBF7F1]/14 overflow-hidden flex items-center">
          <div className="icl-marquee-track items-center">
            {marqueeSet}
            {marqueeSet}
            {marqueeSet}
            {marqueeSet}
          </div>
        </div>
      </section>

      {/* 9. Four levers, nine value drivers · Sand */}
      <section id="value-levers" className="bg-[#F0E6D2] icl-section-py">
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <Reveal>
                <p className="type-eyebrow text-[#7C5E33] mb-4">
                  HOW WE CREATE VALUE &amp; WHERE WE LOOK
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#1C352D]"
                lines={['Four levers. Nine value drivers.']}
              />
            </div>
            <Reveal delayMs={120}>
              <p className="type-body text-[#5C6B62] max-w-[440px]">
                Select any value lever to see the underlying drivers we diagnose across your business. Nine value drivers help us see where value is being created, constrained or exposed.
              </p>
            </Reveal>
          </div>

          <div
            ref={leversGridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {VALUE_LEVERS.map((lever, idx) => {
              const isSelected = selectedLeverId === lever.id;
              const isHovered = hoveredLeverId === lever.id;
              const isActive = isSelected || isHovered;
              return (
                <button
                  key={lever.id}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHoveredLeverId(lever.id)}
                  onMouseLeave={() => setHoveredLeverId(null)}
                  onFocus={() => setHoveredLeverId(lever.id)}
                  onBlur={() => setHoveredLeverId(null)}
                  onClick={() => {
                    setSelectedDriverCode(null);
                    setSelectedLeverId((prev) =>
                      prev === lever.id ? null : lever.id
                    );
                  }}
                  className={`text-left bg-[#FBF7F1] p-7 border transition-[border-color,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer flex flex-col justify-start ${
                    isActive
                      ? 'border-[#1C352D] -translate-y-1 motion-reduce:translate-y-0'
                      : 'border-[#1C352D]/20 hover:border-[#1C352D] hover:-translate-y-1 motion-reduce:hover:translate-y-0'
                  }`}
                >
                  <RevealChild
                    visible={leversVisible}
                    colIndex={idx}
                    childIndex={0}
                    className="mb-7 w-full"
                  >
                    <span className="type-eyebrow text-[#7C5E33]">
                      {lever.verb}
                    </span>
                  </RevealChild>
                  <RevealChild
                    visible={leversVisible}
                    colIndex={idx}
                    childIndex={1}
                  >
                    <h3 className="type-h4 text-[#1C352D] mb-3">
                      {lever.title}
                    </h3>
                  </RevealChild>
                  <RevealChild
                    visible={leversVisible}
                    colIndex={idx}
                    childIndex={2}
                  >
                    <p className="type-small text-[#5C6B62]">{lever.body}</p>
                  </RevealChild>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Value driver wheel · Deep Green · wheel left (520px), copy right */}
      <section
        id="value-wheel"
        className="bg-[#1C352D] text-[#FBF7F1] icl-section-py"
      >
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left: SVG Donut Wheel */}
            <Reveal className="relative w-full max-w-[340px] md:max-w-[440px] lg:max-w-[520px] aspect-square shrink-0">
              <svg
                viewBox="0 0 520 520"
                className="w-full h-full select-none"
                role="img"
                aria-label="Nine Value Drivers interactive wheel"
              >
                {WHEEL_DRIVER_CODES.map((code, index) => {
                  const driver = VALUE_DRIVERS.find((d) => d.code === code)!;
                  const startDeg = -130 + index * 40;
                  const endDeg = startDeg + 40;
                  const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;
                  const path = buildDonutSegmentPath(
                    260,
                    260,
                    146,
                    252,
                    startDeg,
                    endDeg,
                    6
                  );
                  const rMid = (146 + 252) / 2;
                  const lx = 260 + rMid * Math.cos(midRad);
                  const ly = 260 + rMid * Math.sin(midRad);

                  const highlighted = isDriverHighlighted(code);
                  const dimmed = hasCustomHighlight && !highlighted;

                  return (
                    <g
                      key={code}
                      role="button"
                      tabIndex={0}
                      aria-label={`${driver.code} ${driver.name}`}
                      onMouseEnter={() => setHoveredDriverCode(code)}
                      onMouseLeave={() => setHoveredDriverCode(null)}
                      onFocus={() => setHoveredDriverCode(code)}
                      onBlur={() => setHoveredDriverCode(null)}
                      onClick={() => {
                        setSelectedLeverId(null);
                        setSelectedDriverCode((prev) =>
                          prev === code ? null : code
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLeverId(null);
                          setSelectedDriverCode((prev) =>
                            prev === code ? null : code
                          );
                        }
                      }}
                      className="cursor-pointer focus:outline-none group"
                    >
                      <path
                        d={path}
                        fill={highlighted ? '#D7AD6B' : '#274036'}
                        opacity={dimmed ? 0.4 : 1}
                        className="transition-[fill,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-focus-visible:stroke-[#FBF7F1] group-focus-visible:stroke-[2.5]"
                      />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={highlighted ? '#1C352D' : '#FBF7F1'}
                        opacity={dimmed ? 0.4 : 1}
                        className="font-sans font-medium text-[12px] lg:text-[13px] pointer-events-none select-none transition-[fill,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                      >
                        {driver.shortLines.length === 1 ? (
                          <tspan x={lx} dy="0">
                            {driver.shortLines[0]}
                          </tspan>
                        ) : (
                          driver.shortLines.map((line, lIdx) => (
                            <tspan
                              key={line}
                              x={lx}
                              dy={lIdx === 0 ? '-0.45em' : '1.15em'}
                            >
                              {line}
                            </tspan>
                          ))
                        )}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Center copy */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-14 sm:px-20">
                <h3 className="font-serif text-[24px] leading-[28px] lg:text-[32px] lg:leading-[36px] text-[#FBF7F1] mb-2">
                  {centerHeading.map((line, i) => (
                    <React.Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </h3>
                <p className="font-sans text-[13px] leading-[19px] lg:text-[15px] lg:leading-[22px] text-[#FBF7F1]/75 max-w-[210px]">
                  {centerDescription}
                </p>
              </div>
            </Reveal>

            {/* Right column */}
            <div className="flex-1 w-full">
              <Reveal>
                <p className="type-eyebrow text-[#D7AD6B] mb-4">
                  WHERE WE LOOK
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#FBF7F1] mb-6"
                lines={['Find the value gaps that matter most.']}
              />
              <Reveal delayMs={100}>
                <p className="type-body text-[#FBF7F1]/78 max-w-[540px] mb-10">
                  Nine value drivers help us see where value is being created, constrained or exposed. They support diagnosis; they do not prescribe the solution.
                </p>
              </Reveal>

              <div
                ref={driversListRef}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-8"
              >
                {VALUE_DRIVERS.map((driver, idx) => {
                  const highlighted = isDriverHighlighted(driver.code);
                  const isAnchorGold =
                    (!hasCustomHighlight && driver.isAnchor) ||
                    (hasCustomHighlight && highlighted);
                  const dimmed = hasCustomHighlight && !highlighted;
                  return (
                    <div
                      key={driver.code}
                      className="border-b border-[#FBF7F1]/14"
                    >
                      <RevealChild
                        visible={driversVisible}
                        delayMs={Math.min(idx, 8) * 80}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredDriverCode(driver.code)}
                          onMouseLeave={() => setHoveredDriverCode(null)}
                          onFocus={() => setHoveredDriverCode(driver.code)}
                          onBlur={() => setHoveredDriverCode(null)}
                          onClick={() => {
                            setSelectedLeverId(null);
                            setSelectedDriverCode((prev) =>
                              prev === driver.code ? null : driver.code
                            );
                          }}
                          className={`w-full text-left py-3.5 transition-[color,opacity] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer flex items-center justify-between gap-4 ${
                            isAnchorGold
                              ? 'text-[#D7AD6B] opacity-100'
                              : dimmed
                              ? 'text-[#FBF7F1] opacity-40 hover:opacity-100'
                              : 'text-[#FBF7F1] opacity-100 hover:text-[#D7AD6B]'
                          }`}
                        >
                          <span className="font-sans text-[15px] leading-[22px]">
                            {driver.name}
                          </span>
                        </button>
                      </RevealChild>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Services · Cream · copy left (480px), accordion right */}
      <section id="services" className="bg-[#FBF7F1] icl-section-py">
        <div className="icl-container">
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">
            <div className="w-full lg:w-[480px] shrink-0">
              <Reveal>
                <p className="type-eyebrow text-[#7C5E33] mb-4">
                  WAYS TO WORK WITH US
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#1C352D] mb-6"
                lines={['Build the capability behind enterprise value.']}
              />
              <Reveal delayMs={120}>
                <p className="type-body text-[#5C6B62]">
                  Our engagements begin with the value gap and the outcome the business needs. The scope may focus on diagnosis, leadership, strategy, execution or readiness, but the work stays connected to the value of the whole company.
                </p>
              </Reveal>
            </div>

            <div
              ref={servicesListRef}
              className="flex-1 border-b border-[#1C352D]/20"
            >
              {SERVICES.map((service, idx) => {
                const isOpen = openServiceId === service.id;
                return (
                  <div
                    key={service.id}
                    className="border-t border-[#1C352D]/20"
                  >
                    <RevealChild
                      visible={servicesVisible}
                      delayMs={Math.min(idx, 8) * 80}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`service-panel-${service.id}`}
                        onClick={() =>
                          setOpenServiceId(isOpen ? null : service.id)
                        }
                        className="w-full py-[28px] flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="type-h4 text-[#1C352D] group-hover:text-[#7C5E33] inline-block transition-[transform,color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[4px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                          {service.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`font-sans text-[22px] leading-none text-[#1C352D] select-none transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                        >
                          +
                        </span>
                      </button>

                      <div
                        id={`service-panel-${service.id}`}
                        inert={isOpen ? undefined : true}
                        aria-hidden={!isOpen}
                        className={`icl-accordion-grid ${
                          isOpen ? 'is-open' : ''
                        }`}
                      >
                        <div className="icl-accordion-inner">
                          <div className="icl-accordion-content pb-7">
                            <p className="type-small text-[#5C6B62] mb-4 max-w-[520px]">
                              {service.description}
                            </p>
                            <button
                              type="button"
                              onClick={() => onOpenContact(service.title)}
                              className="font-sans font-medium text-[15px] text-[#1C352D] hover:text-[#B77B23] underline underline-offset-4 tracking-[0.08em] hover:tracking-[0.12em] transition-[letter-spacing,color] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer"
                            >
                              Explore the Service →
                            </button>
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
    </>
  );
}
