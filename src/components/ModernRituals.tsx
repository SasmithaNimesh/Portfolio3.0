import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '../utils/sound';
import { TextReveal } from './TextReveal';
import { SITE_CONFIG } from '../data/siteConfig';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

export const ModernRituals: React.FC = () => {
  const [activeThumb, setActiveThumb] = useState(0);
  const data = SITE_CONFIG.sections.neuralSystems;
  const thumbs = data.studies;

  return (
    <section className="relative w-full bg-[#65FF00] text-black overflow-hidden border-b border-black/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[750px] lg:min-h-[880px]">
        {/* Left Content Column (6 cols) */}
        <div className="lg:col-span-6 p-6 sm:p-12 lg:p-16 xl:p-20 flex flex-col justify-between z-10 overflow-hidden">
          <div className="max-w-full">
            {/* Giant Headline - Pure Crisp Black, fully contained inside the neon green section */}
            <div className="mb-8 select-none max-w-full">
              <TextReveal
                tag="h2"
                className="text-[clamp(2rem,10vw,3rem)] sm:text-[clamp(3rem,9.6vw,4.5rem)] lg:text-[calc(6.25vw-22px)] xl:text-[min(6.25vw-24px,6rem)] font-black uppercase tracking-tight leading-[0.88] text-black whitespace-nowrap"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              >
                {data.headline}
              </TextReveal>
            </div>

            {/* Sub-label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-black mb-12 sm:mb-16"
            >
              <div>{data.subTag}</div>
              <div>{data.title}</div>
            </motion.div>

            {/* Blockquote with vertical bar */}
            <div className="flex gap-4 sm:gap-6 mb-8 max-w-xl">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.7, ease: EASE_OUT }}
                className="w-1.5 sm:w-2 bg-black shrink-0 self-stretch origin-top"
              />
              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.08 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-black leading-tight mb-4 whitespace-pre-line"
                  style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                >
                  {data.quote}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.18 }}
                  className="font-mono text-xs sm:text-sm leading-relaxed uppercase tracking-wider text-black/90 font-medium"
                >
                  {data.statement}
                </motion.p>
              </div>
            </div>
          </div>

          {/* Bottom Thumbnails & Active Study Detail */}
          <div className="pt-8 border-t border-black/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4 sm:gap-6">
                {thumbs.map((thumb, idx) => (
                  <button
                    key={idx}
                    aria-label={`Select ${thumb.label}`}
                    onClick={() => {
                      sound.playClick(900 + idx * 80);
                      setActiveThumb(idx);
                    }}
                    className={`group relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden bg-black/10 border-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                      activeThumb === idx 
                        ? 'border-black scale-105 shadow-lg' 
                        : 'border-transparent hover:border-black/50 hover:scale-102'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.label}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-110 transition-transform duration-500"
                    />
                    {activeThumb === idx && (
                      <div className="absolute inset-0 bg-[#65FF00]/15 pointer-events-none" />
                    )}
                  </button>
                ))}
              </div>

              {/* Dynamic study note */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeThumb}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="font-mono text-xs uppercase max-w-xs text-black/80"
                >
                  <div className="font-bold text-black flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-black" />
                    <span>{thumbs[activeThumb].label}</span>
                  </div>
                  <p className="text-[11px] mt-1 text-black/70">
                    {thumbs[activeThumb].detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Center Vertical Ruled Barcode Hatch (1 col on desktop) */}
        <div className="hidden lg:block lg:col-span-1 relative border-l border-r border-black/15">
          <div 
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage: 'repeating-linear-gradient(to bottom, #000 0, #000 1px, transparent 1px, transparent 10px)'
            }}
          />
        </div>

        {/* Right Cellophane Wrap Portrait (5 cols) */}
        <div 
          className="lg:col-span-5 relative min-h-[500px] lg:min-h-full bg-black/5 overflow-hidden flex items-center justify-center group"
        >
          <img
            src="/assets/plastic_wrap.jpg"
            alt="Study 04.13 - Neural Systems"
            className="w-full h-full object-cover object-center contrast-115 group-hover:scale-[1.04] transition-transform duration-1000 ease-out"
          />
        </div>
      </div>
    </section>
  );
};
