import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SplitLines, TextReveal } from './TextReveal';
import { SITE_CONFIG } from '../data/siteConfig';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

export const ConceptualSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const data = SITE_CONFIG.sections.conceptual;
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.12, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-40, 40]);
  const inkY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [26, -26]);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#CAD0C7] text-black overflow-hidden border-b border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Editorial Conceptual Hero */}
        <div className="relative p-6 sm:p-10 lg:p-12 xl:p-16 flex flex-col justify-between min-h-[700px] lg:min-h-[850px] border-b lg:border-b-0 lg:border-r border-black/15 overflow-hidden group">
          {/* Background Model Image with soft blending and parallax */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.div
              style={{ scale: imgScale, y: imgY }}
              className="absolute inset-0 will-change-transform"
            >
              <img
                src="/assets/conceptual_woman.jpg"
                alt="Conceptual Study - Neue Revision"
                className="w-full h-full object-cover object-center opacity-90 contrast-105 group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </motion.div>
            {/* Fine ruled vertical lines overlay */}
            <div
              className="absolute inset-y-0 right-0 w-32 pointer-events-none opacity-25"
              style={{
                backgroundImage: 'repeating-linear-gradient(to right, #000 0, #000 1px, transparent 1px, transparent 6px)',
              }}
            />
          </div>

          {/* Top Metadata */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="relative z-10 flex flex-col gap-1.5 font-mono text-[11px] sm:text-xs tracking-[0.2em] font-semibold text-black/80"
          >
            <div className="flex items-center gap-2">
              <span>INDX</span>
              <span className="w-8 h-[1px] bg-black/40" />
              <span>// CONCEPTUAL</span>
            </div>
            <div className="text-black font-bold tracking-widest uppercase">
              REVISION — NEUE 7.6
            </div>
          </motion.div>

          {/* Bottom Massive Typography with masked split-text reveal */}
          <div className="relative z-10 mt-auto pt-20 max-w-full">
            <TextReveal
              tag="h2"
              className="text-[clamp(1.25rem,7vw,3.75rem)] lg:text-[calc(4.4vw-10px)] xl:text-[min(4.4vw-12px,4.5rem)] font-black uppercase tracking-tight leading-[0.92] text-white drop-shadow-[0_2px_15px_rgba(0,0,0,0.7)] whitespace-nowrap"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            >
              {"NOTHING\nSTAYS\nUNTOUCHED"}
            </TextReveal>
          </div>
        </div>

        {/* Right Side: Two Stacked Editorial Zones */}
        <div className="flex flex-col">
          {/* Top Zone: Perspective / Not the Truth */}
          <div className="p-8 sm:p-14 lg:p-16 bg-[#E1E4DF] flex flex-col justify-between border-b border-black/15">
            <div>
              <div className="mb-12 sm:mb-16">
                <TextReveal
                  tag="h3"
                  className="text-[clamp(1.125rem,6.1vw,3.75rem)] lg:text-[min(4.2vw-12px,3.5rem)] font-black tracking-tighter uppercase leading-[0.9] text-black whitespace-nowrap"
                  style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                  delay={0.08}
                >
                  {"PERSPECTIVE\nNOT THE\nTRUTH"}
                </TextReveal>
              </div>

              {/* 2-Column Catalog Note Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 pt-6 border-t border-black/20">
                {/* Column 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4, transition: { duration: 0.25, ease: EASE_OUT } }
                  }
                  className="p-3 -m-3 hover:bg-black/[0.03] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/30 font-mono text-xs font-bold tracking-widest text-black">
                    <span>CAT — 1.07</span>
                    <span className="tracking-tighter">|||</span>
                  </div>
                  <p className="font-mono text-[11px] sm:text-xs leading-relaxed uppercase tracking-wider text-black/85">
                    {data.tag1}
                  </p>
                </motion.div>

                {/* Column 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.14 }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4, transition: { duration: 0.25, ease: EASE_OUT } }
                  }
                  className="p-3 -m-3 hover:bg-black/[0.03] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/30 font-mono text-xs font-bold tracking-widest text-black">
                    <span>CAT — 1.08</span>
                    <span className="tracking-tighter">|||</span>
                  </div>
                  <p className="font-mono text-[11px] sm:text-xs leading-relaxed uppercase tracking-wider text-black/85">
                    {data.tag2}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Zone: Dark Abstract Inks & Manifesto Quote */}
          <div className="relative p-8 sm:p-14 lg:p-16 bg-black text-white min-h-[380px] sm:min-h-[440px] flex items-end overflow-hidden group">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.div
                style={{ y: inkY }}
                className="absolute -inset-y-8 inset-x-0 will-change-transform"
              >
                <img
                  src="/assets/smoke_ink.jpg"
                  alt="Fluid ink abstract"
                  className="w-full h-full object-cover opacity-60 contrast-125 group-hover:scale-105 group-hover:opacity-75 transition-all duration-1000 ease-out"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <SplitLines
                tag="p"
                mode="words"
                lines={[{ text: data.bottomQuote }]}
                stagger={0.028}
                duration={0.75}
                className="text-[clamp(0.9375rem,4.6vw,1.5rem)] sm:text-3xl lg:text-[min(3.1vw-8px,2.25rem)] font-extrabold uppercase tracking-tight leading-[1.1] text-white/95"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
