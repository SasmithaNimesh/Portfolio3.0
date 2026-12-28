import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { EXPLORATION_MODULES } from '../data/portfolioData';
import { ExplorationParticles } from './ExplorationParticles';
import { SplitLines } from './TextReveal';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

const moduleGrid: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.085, delayChildren: 0.05 },
  },
};

const moduleCard: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE_OUT },
  },
};

export const ExplorationPhase: React.FC = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-black text-white py-24 sm:py-36 px-6 sm:px-10 lg:px-14 overflow-hidden border-b border-white/10">
      {/* Interactive Floating Darkroom Dust Particles */}
      <ExplorationParticles />

      {/* Background ambient lighting/dust */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#65FF00]/10 blur-[130px]" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-white/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-[1920px] mx-auto flex flex-col items-center">
        {/* Neon Green Pill Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-10 sm:mb-14"
        >
          <span className="inline-block px-3.5 py-1 text-[11px] sm:text-xs font-mono font-bold tracking-[0.25em] text-[#65FF00] uppercase border border-[#65FF00] bg-[#65FF00]/5 hover:bg-[#65FF00] hover:text-black hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            [ EXPLORATION PHASE ]
          </span>
        </motion.div>

        {/* Massive Center Typography with hover glitch shimmer */}
        <div className="text-center max-w-6xl mb-24 sm:mb-32">
          <SplitLines
            tag="h2"
            mode="words"
            lines={[{ text: 'SOME PIECES SETTLE. SOME DON’T.' }]}
            stagger={0.045}
            duration={0.8}
            amount={0.25}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.92] text-white/95 hover:text-[#65FF00] transition-colors duration-500"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          />
          <SplitLines
            tag="p"
            mode="words"
            lines={[{ text: 'BOTH REVEAL SOMETHING THE FINISHED VERSION CAN’T.' }]}
            stagger={0.03}
            duration={0.7}
            delay={0.12}
            amount={0.25}
            className="mt-4 sm:mt-6 text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white/40 leading-[1.05]"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          />
        </div>

        {/* Source Field Notes Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="w-full text-center mb-10"
        >
          <span className="font-mono text-xs tracking-[0.25em] text-white/50 uppercase">
            SOURCE — FIELD NOTES
          </span>
        </motion.div>

        {/* 4-Module Grid with hover lift and glowing lines */}
        <motion.div
          variants={moduleGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pt-4"
        >
          {EXPLORATION_MODULES.map((mod, index) => (
            <motion.div
              key={mod.number}
              variants={moduleCard}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -6, transition: { duration: 0.3, ease: EASE_OUT } }
              }
              className="group flex flex-col pt-3 p-4 -m-4 rounded bg-transparent hover:bg-white/[0.02] transition-colors duration-300"
            >
              {/* Module Code Header */}
              <div className="flex items-start justify-between pb-3 font-mono text-xs font-bold tracking-widest text-white group-hover:text-[#65FF00] transition-colors duration-300">
                <div className="flex flex-col">
                  <span>{mod.number}</span>
                  <span className="text-[11px] text-white/90 uppercase mt-0.5 tracking-wider font-semibold">{mod.title}</span>
                </div>
                <span className="text-[10px] text-white/30 group-hover:text-[#65FF00] font-mono transition-colors duration-300">0{index + 1}</span>
              </div>

              {/* Neon Green Horizontal Bar Indicator */}
              <div className="w-full h-[3px] bg-white/20 mb-5 relative overflow-hidden">
                <div className="w-8 h-full bg-[#65FF00] group-hover:w-full transition-[width] duration-500 ease-out" />
              </div>

              {/* Module Description */}
              <p className="font-mono text-[11px] sm:text-xs leading-relaxed uppercase tracking-wider text-white/60 group-hover:text-white/90 transition-colors duration-300">
                {mod.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
