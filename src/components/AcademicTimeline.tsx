import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { GraduationCap, Check, Radio, ArrowUpRight } from 'lucide-react';
import { ACADEMIC_PROGRESSION } from '../data/credentials';
import { SplitLines } from './TextReveal';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

const STATUS_STYLES = [
  {
    label: 'COMPLETED',
    icon: Check,
    badge: 'border-[#65FF00]/50 bg-[#65FF00]/10 text-[#65FF00]',
    card: 'border-[#65FF00]/25 bg-[#65FF00]/[0.035]',
    node: 'border-[#65FF00] bg-[#65FF00] text-black',
    glow: 'bg-[#65FF00]/[0.09]',
  },
  {
    label: 'CURRENTLY STUDYING',
    icon: Radio,
    badge: 'border-[#65FF00] bg-[#65FF00] text-black',
    card: 'border-[#65FF00]/60 bg-gradient-to-b from-[#65FF00]/[0.09] to-[#65FF00]/[0.02] shadow-[0_0_60px_-30px_rgba(101,255,0,0.55)]',
    node: 'border-[#65FF00] bg-black text-[#65FF00] shadow-[0_0_24px_rgba(101,255,0,0.55)]',
    glow: 'bg-[#65FF00]/[0.14]',
  },
  {
    label: 'PLANNED PROGRESSION',
    icon: ArrowUpRight,
    badge: 'border-white/25 bg-white/5 text-white/70',
    card: 'border-white/12 bg-white/[0.02]',
    node: 'border-white/30 bg-black text-white/60',
    glow: 'bg-white/[0.03]',
  },
];

export const AcademicTimeline: React.FC = () => {
  const reduceMotion = useReducedMotion();

  const stageGrid: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const stageItem: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_OUT } },
      }
    : {
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: EASE_OUT },
        },
      };

  return (
    <section
      id="academic-section"
      className="relative z-10 w-full bg-black text-white border-b border-white/10 px-6 sm:px-10 lg:px-14 py-20 sm:py-28 overflow-hidden"
    >
      {/* Ambient emerald lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[620px] rounded-full bg-[#65FF00]/[0.05] blur-[160px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(101,255,0,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(101,255,0,0.2) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 20%, black, transparent 75%)',
        }}
      />

      <div className="relative max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 sm:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#65FF00] mb-4"
            >
              <GraduationCap size={15} />
              <span>ACADEMIC TRAJECTORY // 05</span>
            </motion.div>
            <SplitLines
              tag="h2"
              mode="lines"
              lines={[
                { text: 'ACADEMIC' },
                { text: 'PROGRESSION.', className: 'text-[#65FF00]' },
              ]}
              className="text-[clamp(1.0625rem,5.8vw,3.375rem)] lg:text-[clamp(2.25rem,3.9vw,4.4rem)] font-black uppercase tracking-tight leading-[0.9]"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.12 }}
            className="max-w-xl font-mono text-xs sm:text-sm leading-relaxed uppercase tracking-wider text-white/65"
          >
            A staged path from Diploma to Higher National Diploma, with BSc (Hons) progression planned after HND completion.
          </motion.p>
        </div>

        <div className="relative">
          {/* Desktop connecting emerald spine — draws from left to right on entry */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
            className="hidden lg:block absolute top-[27px] left-[16.66%] right-[16.66%] h-[1px] origin-left bg-gradient-to-r from-[#65FF00]/80 via-[#65FF00]/55 to-white/20"
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.35 }}
            className="hidden lg:block absolute top-[27px] left-[16.66%] w-1/3 h-[1px] origin-left shadow-[0_0_14px_#65FF00]"
          />

          <motion.div
            variants={stageGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6"
          >
            {ACADEMIC_PROGRESSION.map((stage, i) => {
              const style = STATUS_STYLES[i];
              const StatusIcon = style.icon;
              return (
                <motion.div
                  key={stage.stage}
                  variants={stageItem}
                  className="relative lg:pt-16 pl-11 lg:pl-0"
                >
                  {/* Mobile vertical spine */}
                  {i < ACADEMIC_PROGRESSION.length - 1 && (
                    <div className="lg:hidden absolute left-[15px] top-9 bottom-[-32px] w-[1px] bg-gradient-to-b from-[#65FF00]/80 via-[#65FF00]/40 to-white/15" />
                  )}

                  {/* Timeline node */}
                  <div className="absolute left-0 top-0 lg:left-1/2 lg:top-0 lg:-translate-x-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full border font-mono text-[11px] font-bold lg:w-14 lg:h-14 lg:text-sm">
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: 0.18 + i * 0.1,
                      }}
                      className={`relative flex items-center justify-center w-full h-full rounded-full border ${style.node}`}
                    >
                      {i === 1 && (
                        <span className="absolute inset-0 rounded-full border border-[#65FF00]/60 animate-ping opacity-60" />
                      )}
                      <span className="relative">{String(i + 1).padStart(2, '0')}</span>
                    </motion.span>
                  </div>

                  <motion.div
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { y: -5, transition: { duration: 0.3, ease: EASE_OUT } }
                    }
                    className={`relative overflow-hidden border p-6 sm:p-7 h-full flex flex-col transition-colors duration-300 ${style.card}`}
                  >
                    <div className={`pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full blur-[70px] ${style.glow}`} />

                    <div className="relative flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#65FF00]">
                        {stage.stage}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[9px] sm:text-[10px] tracking-[0.16em] uppercase ${style.badge}`}>
                        <StatusIcon size={11} />
                        {style.label}
                      </span>
                    </div>

                    <h3
                      className="relative text-xl sm:text-2xl font-bold uppercase tracking-tight leading-tight text-white"
                      style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                    >
                      {stage.title}
                    </h3>

                    <div className="relative mt-3 font-mono text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#65FF00]/90">
                      {stage.institution}
                    </div>
                    {stage.detail && (
                      <p className="relative mt-2 mb-6 text-xs sm:text-[13px] leading-relaxed text-white/60">
                        {stage.detail}
                      </p>
                    )}

                    <div className="relative mt-auto pt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10">
                      {stage.gpa ? (
                        <div>
                          <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/40">
                            {stage.gpaLabel}
                          </div>
                          <div
                            className="text-3xl sm:text-4xl font-black tracking-tight leading-none text-[#65FF00] mt-1"
                            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                          >
                            {stage.gpa}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/40">
                            EXPECTED PROGRESSION
                          </div>
                          <div className="text-lg sm:text-xl font-bold tracking-tight text-white/85 mt-1">
                            {stage.date}
                          </div>
                        </div>
                      )}
                      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/50 max-w-[150px] text-right">
                        {stage.status}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
