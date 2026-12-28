import React from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { SplitLines } from './TextReveal';

const MARQUEE_COPIES_PER_GROUP = 4;
const MARQUEE_TEXT = SITE_CONFIG.marqueeTickerText;

export const KineticVerticalBanner: React.FC = () => {
  return (
    <section className="relative w-full bg-black text-[#65FF00] overflow-hidden py-16 sm:py-24 border-b border-white/10 select-none group">
      {/* Giant Screen-Spanning Text — pure CSS infinite marquee, independent of scroll and hover */}
      <div className="w-full overflow-hidden flex items-center">
        <div
          className="nimesh-marquee flex w-max whitespace-nowrap font-black uppercase tracking-tighter leading-none will-change-transform"
          style={{ fontFamily: 'Syne, Inter, sans-serif' }}
        >
          {[0, 1].map((groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0"
              aria-hidden={groupIndex === 1 ? true : undefined}
            >
              {Array.from({ length: MARQUEE_COPIES_PER_GROUP }, (_, copyIndex) =>
                copyIndex % 2 === 0 ? (
                  <span
                    key={copyIndex}
                    className="text-[18vw] text-[#65FF00] mr-12 hover:text-white transition-colors duration-500 drop-shadow-[0_0_20px_rgba(101,255,0,0.3)]"
                  >
                    {MARQUEE_TEXT}
                  </span>
                ) : (
                  <span
                    key={copyIndex}
                    className="text-[18vw] text-transparent [-webkit-text-stroke:2px_#65FF00] mr-12 hover:[-webkit-text-stroke:2px_#ffffff] transition-all duration-500"
                  >
                    {MARQUEE_TEXT}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Massive Statement Banner */}
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14 pt-8">
        <SplitLines
          tag="h3"
          mode="lines"
          duration={0.85}
          stagger={0.11}
          lines={[
            { text: 'THE ARCHIVE OF EVERYTHING' },
            { text: 'I CAN’T KEEP IN ONE PLACE.' },
          ]}
          className="text-[clamp(1.25rem,7vw,3rem)] sm:text-[clamp(2.5rem,7.2vw,3rem)] md:text-[clamp(2.75rem,7.4vw,3.75rem)] lg:text-[clamp(4rem,6.5vw,4.5rem)] xl:text-[clamp(5.25rem,6.8vw,6rem)] font-black uppercase tracking-tighter leading-[0.95] text-white/90"
          style={{ fontFamily: 'Syne, Inter, sans-serif' }}
        />
      </div>
    </section>
  );
};
