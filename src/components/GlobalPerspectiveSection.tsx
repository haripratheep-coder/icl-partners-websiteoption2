import React from 'react';
import { LineMaskHeading, Reveal } from './Reveal';

export function GlobalPerspectiveSection() {
  return (
    <section
      id="global-perspective"
      className="bg-[#1C352D] text-[#FBF7F1] icl-section-py"
    >
      <div className="icl-container">
        <Reveal>
          <div className="border border-[#FBF7F1]/14 bg-[#274036]/45 p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="type-eyebrow text-[#D7AD6B] mb-5">
                  GLOBAL PERSPECTIVE
                </p>
              </Reveal>
              <LineMaskHeading
                className="type-h1 text-[#FBF7F1]"
                lines={[
                  'Based in Asia.',
                  <em className="font-serif italic text-[#D7AD6B]">
                    Working globally.
                  </em>,
                ]}
              />

              <Reveal delayMs={100}>
                <div className="w-[40px] h-px bg-[#D7AD6B] my-7" />

                <p className="type-body text-[#FBF7F1]/78 max-w-[460px]">
                  ICL Partners works with founders and leadership teams across markets and cultures. Our global experience broadens the perspective we bring, while the work remains grounded in the context of each business.
                </p>
              </Reveal>
            </div>

            {/* Right: static global leadership photo */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="group relative w-full max-w-[420px] lg:max-w-[480px] aspect-[4/5] overflow-hidden bg-[#1C352D] border border-[#FBF7F1]/10">
                <img
                  src="/assets/global-perspective.jpg"
                  alt="International leadership team in discussion in a Hong Kong boardroom"
                  className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(28, 53, 45, 0) 55%, rgba(28, 53, 45, 0.45) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
