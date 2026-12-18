import React from 'react';
import { scrollToSection } from '../lib/motion';
import { Reveal } from './Reveal';

interface FooterProps {
  onOpenContact?: (topic?: string) => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id, 68);
  };

  return (
    <footer className="bg-[#182E27] text-[#FBF7F1] pt-14 pb-12 lg:pt-16 lg:pb-14">
      <div className="icl-container">
        <Reveal>
          {/* Main rounded card */}
          <div className="bg-[#293D37] border border-[#FBF7F1]/22 rounded-[16px] px-6 py-10 md:px-10 md:py-12 lg:px-14 lg:py-12 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Brand Lockup */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-center text-left lg:text-center">
              <img
                src="/assets/logo-icl-light.png"
                alt="ICL Partners"
                className="h-[112px] w-auto object-contain mb-3"
              />
              <p className="font-serif text-[20px] leading-[26px] text-[#F0E6D2] mb-1">
                Value Creation Partners
              </p>
              <p className="font-sans text-[13px] leading-[20px] text-[#D7AD6B]">
                More Value. More Options. More Freedom.
              </p>
            </div>

            {/* Primary Links */}
            <div className="lg:col-span-4">
              <p className="font-sans text-[12px] leading-[18px] text-[#FBF7F1]/60 mb-4">
                Primary Links
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                <div className="flex flex-col gap-3">
                  <a
                    href="#design-to-sell"
                    onClick={(e) => scrollTo(e, 'design-to-sell')}
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    Design to Sell
                  </a>
                  <a
                    href="#value-levers"
                    onClick={(e) => scrollTo(e, 'value-levers')}
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    How We Create Value
                  </a>
                  <a
                    href="#services"
                    onClick={(e) => scrollTo(e, 'services')}
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    Services
                  </a>
                  <a
                    href="#our-team"
                    onClick={(e) => scrollTo(e, 'our-team')}
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    Our Team
                  </a>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href="#insights"
                    onClick={(e) => e.preventDefault()}
                    aria-disabled="true"
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    Insights
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenContact) {
                        onOpenContact();
                      } else {
                        scrollTo(e, 'contact');
                      }
                    }}
                    className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-3">
              <p className="font-sans text-[12px] leading-[18px] text-[#FBF7F1]/60 mb-4">
                Contact Details
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="mailto:manoj@iclpartners.co"
                  className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors"
                >
                  manoj@iclpartners.co
                </a>
                <a
                  href="mailto:rianna@iclpartners.co"
                  className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors"
                >
                  rianna@iclpartners.co
                </a>
              </div>
            </div>

            {/* Legal */}
            <div className="lg:col-span-1">
              <p className="font-sans text-[12px] leading-[18px] text-[#FBF7F1]/60 mb-4">
                Legal
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  aria-disabled="true"
                  className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                >
                  Privacy
                </a>
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  aria-disabled="true"
                  className="font-sans text-[15px] leading-[22px] text-[#FBF7F1] hover:text-[#D7AD6B] transition-colors whitespace-nowrap"
                >
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="font-sans text-[13px] leading-[21px] text-[#FBF7F1]/65 mb-8">
          ICL Partners is a trading name of Intention Coaching Limited, a company incorporated in Hong Kong. The information on this website is provided for general information purposes only and does not constitute financial, investment, legal, or professional advisory services. Nothing on this site should be construed as an offer, solicitation, or recommendation to buy or sell any asset, security, or investment product. ICL Partners does not hold a licence to provide regulated financial advice under the Securities and Futures Ordinance (Cap. 571) of Hong Kong or equivalent legislation in any other jurisdiction. Founders and business owners should seek independent professional advice before making any capital, strategic, or transactional decisions. All case stories and outcomes referenced on this site are illustrative of past engagements and are not a guarantee of future results. Confidentiality is maintained across all enquiries.
        </p>

          {/* Copyright */}
          <p className="font-sans text-[13px] leading-[20px] text-[#FBF7F1]/65">
            © 2026 ICL Partners
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
