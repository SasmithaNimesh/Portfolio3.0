import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useSpring,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { Folder, ArrowRight, Sparkles } from 'lucide-react';
import { ARCHIVE_MODULES } from '../data/portfolioData';
import { ArchiveModule } from '../types';
import { sound } from '../utils/sound';
import { scrollToTarget } from '../utils/smoothScroll';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

const archiveList: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.04 },
  },
};

const archiveRow: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const ArchiveSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [hoveredMod, setHoveredMod] = useState<ArchiveModule | null>(null);
  const reduceMotion = useReducedMotion();

  // Floating cursor follower coordinates
  const springConfig = { damping: 25, stiffness: 250 };
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, springConfig);
  const cursorY = useSpring(rawY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    rawX.set(e.clientX + 24);
    rawY.set(e.clientY - 80);
  };

  const toggleExpand = (id: string) => {
    sound.playThud();
    const willOpen = expandedId !== id;
    setExpandedId((prev) => (prev === id ? null : id));

    // Smoothly synchronize Lenis and slide the opened drawer down into full visibility
    setTimeout(() => {
      const globalLenis = (window as unknown as { lenis?: { resize: () => void } }).lenis;
      globalLenis?.resize();

      if (willOpen) {
        const drawerEl = document.getElementById(`archive-drawer-${id}`);
        if (drawerEl) {
          scrollToTarget(drawerEl, { offset: -130, duration: 1.1 });
        }
      }
    }, 120);
  };

  const renderHighlightedText = (text: string, highlights: string[]) => {
    return (
      <span className="leading-tight">
        {text.split(' ').map((word, i) => {
          const isHighlighted = highlights.some(h =>
            h.toUpperCase().includes(word.toUpperCase().replace(/[.,—]/g, ''))
          );
          return (
            <span
              key={i}
              className={isHighlighted ? 'text-[#65FF00] font-bold transition-colors' : 'text-white/80'}
            >
              {word}{' '}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <section
      id="archive-section"
      onMouseMove={handleMouseMove}
      className="relative w-full bg-black text-white pt-12 pb-24 overflow-hidden border-b border-white/10"
    >
      {/* Floating Hover Image Preview that follows the cursor */}
      <AnimatePresence>
        {hoveredMod && hoveredMod.previewImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotate: -1 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            style={{
              x: reduceMotion ? rawX : cursorX,
              y: reduceMotion ? rawY : cursorY,
              position: 'fixed',
              pointerEvents: 'none',
              zIndex: 90,
            }}
            aria-hidden="true"
            className="hidden lg:block w-56 h-36 overflow-hidden border-2 border-[#65FF00] bg-black shadow-2xl"
          >
            <img
              src={hoveredMod.previewImage}
              alt=""
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/80 px-2 py-1 font-mono text-[9px] text-[#65FF00] uppercase tracking-widest flex justify-between">
              <span>{hoveredMod.code}</span>
              <span>{hoveredMod.year}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Subbar: Vertical Storage & Systems Archives */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 mb-12 border-t border-b border-white/15 font-mono text-xs tracking-[0.2em] text-white/60"
        >
          <div className="flex items-center gap-3 text-white">
            <Folder size={14} className="text-[#65FF00]" />
            <span className="font-bold">TECHNICAL &amp; RESEARCH ARCHIVES // 2022-2026</span>
          </div>
          <div className="uppercase tracking-widest text-[#65FF00] font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#65FF00] animate-pulse" />
            <span>AI &amp; ROBOTICS REPOSITORY</span>
          </div>
        </motion.div>

        {/* Modules List */}
        <motion.div
          variants={archiveList}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
          className="flex flex-col divide-y divide-white/10"
        >
          {ARCHIVE_MODULES.map((mod) => {
            const isExpanded = expandedId === mod.id;

            return (
              <motion.div
                key={mod.id}
                variants={archiveRow}
                onMouseEnter={() => setHoveredMod(mod)}
                onMouseLeave={() => setHoveredMod(null)}
                className={`group py-8 sm:py-12 transition-colors duration-300 ${
                  isExpanded ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  aria-controls={`archive-drawer-${mod.id}`}
                  onClick={() => toggleExpand(mod.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleExpand(mod.id);
                    }
                  }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start cursor-pointer select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
                >
                  {/* Left Column: Code, Title, Indicator, Index (5 cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      {/* Code */}
                      <span className="font-mono text-xs text-white/40 group-hover:text-[#65FF00] tracking-[0.2em] block mb-3 transition-colors duration-300">
                        {mod.code}
                      </span>

                      {/* Title */}
                      <h4
                        className="text-[clamp(1rem,5.4vw,1.5rem)] sm:text-4xl lg:text-[clamp(1.375rem,calc(3.05vw_-_7px),2.9rem)] font-black uppercase tracking-tight text-white group-hover:text-[#65FF00] group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-[color,transform] duration-300 ease-out break-words leading-[0.95] pr-2"
                        style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                      >
                        {mod.title}
                      </h4>
                    </div>

                    {/* Indicator lines and Index number */}
                    <div className="mt-8 flex items-center justify-between">
                      {/* 3-bar indicator with green active bar */}
                      <div className="flex flex-col gap-1 w-6">
                        <motion.div
                          animate={{ width: isExpanded ? '100%' : '50%' }}
                          transition={{ duration: 0.4, ease: EASE_OUT }}
                          className="h-[2px] bg-[#65FF00]"
                        />
                        <div className="h-[2px] w-full bg-white/20" />
                        <div className="h-[2px] w-full bg-white/20" />
                      </div>

                      <span className="font-mono text-xs text-white/40 tracking-widest">
                        {mod.index}
                      </span>
                    </div>
                  </div>

                  {/* Center Column: Arrow / Indicator (1 col) */}
                  <div className="hidden lg:flex lg:col-span-1 justify-center pt-8">
                    <ArrowRight
                      className={`text-white/40 group-hover:text-[#65FF00] transition-all duration-300 ${
                        isExpanded ? 'rotate-90 text-[#65FF00] scale-125' : 'group-hover:translate-x-3'
                      }`}
                      size={28}
                    />
                  </div>

                  {/* Right Column: Highlighted Editorial Description (6 cols) */}
                  <div className="lg:col-span-6 lg:pl-4 border-l border-white/10 lg:border-l-0">
                    <p
                      className="text-[clamp(0.8125rem,4.2vw,1.875rem)] lg:text-[clamp(1.25rem,2.1vw,2.25rem)] font-extrabold uppercase tracking-tight leading-[1.12] [overflow-wrap:anywhere]"
                      style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                    >
                      {renderHighlightedText(mod.description, mod.highlightWords)}
                    </p>

                    <div className="mt-6 flex items-center gap-4 text-xs font-mono text-white/40">
                      <span className="px-2 py-0.5 border border-white/20 uppercase tracking-widest text-[10px] text-white/80">
                        {mod.year}
                      </span>
                      <span className="text-[#65FF00] group-hover:underline">
                        {isExpanded ? 'COLLAPSE SPECIMEN [-]' : 'INSPECT SPECIMEN [+]'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expandable Specimen Drawer with spring physics */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`archive-drawer-${mod.id}`}
                      initial={{ opacity: 0, height: 0, y: -16 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -16 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="overflow-hidden mt-8 pt-8 border-t border-white/10"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
                        className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-black/60 p-6 sm:p-8 border border-white/10"
                      >
                        {/* Preview Image */}
                        {mod.previewImage && (
                          <div className="md:col-span-4 h-64 overflow-hidden bg-neutral-900 border border-white/10 relative group/img">
                            <img
                              src={mod.previewImage}
                              alt={mod.title}
                              className="w-full h-full object-cover grayscale contrast-125 group-hover/img:scale-105 transition-transform duration-700 ease-out"
                            />
                            <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 font-mono text-[10px] text-[#65FF00]">
                              SPECIMEN #{mod.index}
                            </div>
                          </div>
                        )}

                        {/* Metadata & Tag List */}
                        <div className={`${mod.previewImage ? 'md:col-span-8' : 'md:col-span-12'} flex flex-col justify-between gap-6`}>
                          <div>
                            <div className="flex items-center gap-2 text-xs font-mono text-[#65FF00] tracking-widest uppercase mb-2">
                              <Sparkles size={14} />
                              <span>ARCHIVE SPECIMEN SPECIFICATION</span>
                            </div>
                            <h5 className="text-2xl sm:text-3xl font-bold uppercase text-white mb-3" style={{ fontFamily: 'Syne, Inter, sans-serif' }}>
                              {mod.code} — {mod.title}
                            </h5>
                            <p className="font-mono text-xs uppercase leading-relaxed text-white/70">
                              {mod.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                            <span className="text-[11px] font-mono text-white/40 tracking-widest mr-2 uppercase">KEYWORDS:</span>
                            {mod.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 bg-white/5 border border-white/15 text-[11px] font-mono tracking-widest text-[#65FF00] uppercase hover:bg-[#65FF00] hover:text-black transition-colors duration-200"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
