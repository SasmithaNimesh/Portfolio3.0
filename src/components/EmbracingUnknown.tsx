import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { SplitLines, TextReveal } from './TextReveal';
import { SITE_CONFIG } from '../data/siteConfig';
import { EmbracingUnknownVisual } from './EmbracingUnknownVisual';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

const quoteList: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const quoteLine: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export const EmbracingUnknown: React.FC = () => {
  const data = SITE_CONFIG.sections.embracingUnknown;

  return (
    <section className="relative w-full bg-white text-black overflow-hidden">
      {/* Full-bleed original portrait photograph */}
      <div className="absolute inset-0 z-0">
        <EmbracingUnknownVisual />
      </div>

      {/* Editorial content above the transparent scene */}
      <div className="relative z-10 max-w-[1920px] mx-auto px-5 sm:px-10 lg:px-14 py-16 sm:py-24 lg:py-32">
        <div className="relative max-w-[min(100%,34rem)] lg:max-w-[50%] rounded-sm bg-white/20 backdrop-blur-[2px] px-3 sm:px-4 py-3 sm:py-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-black/85"
          >
            <span className="w-3 h-3 rounded-full bg-[#2E9E6B] inline-block" />
            <span>{data.statusText}</span>
          </motion.div>
          <div className="mt-6">
            <TextReveal
              tag="h2"
              className="text-[clamp(1.625rem,8.2vw,1.875rem)] sm:text-5xl lg:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[0.92] text-black break-normal"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            >
              {data.headline}
            </TextReveal>
          </div>
          <SplitLines
            tag="p"
            mode="words"
            lines={[{ text: data.subStatement.replace(/\n/g, ' ') }]}
            stagger={0.035}
            duration={0.6}
            delay={0.1}
            className="mt-8 font-mono text-xs sm:text-sm leading-relaxed uppercase tracking-widest text-black/85 max-w-xl"
          />
          <motion.div
            variants={quoteList}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-10 font-mono text-xs uppercase tracking-widest text-black/80 space-y-1"
          >
            <motion.div variants={quoteLine}>{data.quote1}</motion.div>
            <motion.div variants={quoteLine}>{data.quote2}</motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
