import React, { useRef } from 'react';
import { TEAM_MEMBERS } from '../data/iclData';
import { LineMaskHeading, Reveal, RevealChild, useRevealOnce } from './Reveal';

export function TeamSection() {
  const teamGridRef = useRef<HTMLDivElement>(null);
  const teamVisible = useRevealOnce(teamGridRef, 0.12, '0px 0px -6% 0px');

  return (
    <section id="our-team" className="bg-[#FBF7F1] icl-section-py">
      <div className="icl-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-16">
          <div className="max-w-[660px]">
            <Reveal>
              <p className="type-eyebrow text-[#7C5E33] mb-4">OUR TEAM</p>
            </Reveal>
            <LineMaskHeading
              className="type-h1 text-[#1C352D]"
              lines={[
                'Experience across',
                <>
                  business, leadership{' '}
                  <span className="text-[#7C5E33]">and</span>
                </>,
                <span className="text-[#7C5E33]">transformation.</span>,
              ]}
            />
          </div>
          <Reveal delayMs={120}>
            <p className="type-body text-[#5C6B62] max-w-[440px]">
              ICL Partners brings together entrepreneurial, executive and advisory experience. We work across strategy, leadership, culture, execution and value readiness so clients can address the whole business rather than one isolated symptom.
            </p>
          </Reveal>
        </div>

        <div
          ref={teamGridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-14"
        >
          {TEAM_MEMBERS.map((member, idx) => {
            const colIndex = idx % 3;
            return (
              <article key={member.id} className="group flex flex-col">
                <RevealChild
                  visible={teamVisible}
                  colIndex={colIndex}
                  childIndex={0}
                >
                  {member.image ? (
                    <div className="aspect-square w-full overflow-hidden bg-[#1C352D]">
                      <img
                        src={member.image}
                        alt={`${member.name}, ${member.role.toLowerCase()}`}
                        className="w-full h-full object-cover object-top scale-100 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 will-change-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <div
                      aria-label={`${member.name} portrait to follow`}
                      className="aspect-square w-full bg-[#1C352D] p-3.5"
                    >
                      <div className="w-full h-full border border-dashed border-[#D7AD6B]/30 flex flex-col items-center justify-center text-center px-4">
                        <span className="font-serif text-[44px] leading-none text-[#D7AD6B] mb-3">
                          {member.initials}
                        </span>
                        <span className="font-sans font-medium text-[11px] leading-[16px] tracking-[0.2em] uppercase text-[#FBF7F1]/80">
                          PORTRAIT TO FOLLOW
                        </span>
                      </div>
                    </div>
                  )}
                </RevealChild>

                <RevealChild
                  visible={teamVisible}
                  colIndex={colIndex}
                  childIndex={1}
                >
                  <h3 className="type-h3 text-[#1C352D] mt-6">{member.name}</h3>
                </RevealChild>

                <RevealChild
                  visible={teamVisible}
                  colIndex={colIndex}
                  childIndex={2}
                >
                  <p className="font-sans font-medium text-[11px] leading-[18px] tracking-[0.18em] uppercase text-[#7C5E33] mt-1">
                    {member.role}
                  </p>
                </RevealChild>

                <RevealChild
                  visible={teamVisible}
                  colIndex={colIndex}
                  childIndex={3}
                >
                  <div className="w-full h-px bg-[#1C352D]/15 my-4" />
                </RevealChild>

                <RevealChild
                  visible={teamVisible}
                  colIndex={colIndex}
                  childIndex={4}
                >
                  <p
                    className={`font-sans text-[15px] leading-[24px] text-[#5C6B62] ${
                      member.bioItalic ? 'italic' : ''
                    }`}
                  >
                    {member.bio}
                    {member.hasSmMark && (
                      <>
                        <sup className="text-[10px]">SM</sup> Certified
                        Practitioner.
                      </>
                    )}
                  </p>
                </RevealChild>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
