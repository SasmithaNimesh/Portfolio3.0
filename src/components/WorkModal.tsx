import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Filter, Eye } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES, categoryShort, Project } from '../data/projects';
import { sound } from '../utils/sound';
import { SITE_CONFIG } from '../data/siteConfig';
import { ModalShell } from './ModalShell';
import {
  DETAIL_BACKDROP,
  DETAIL_PANEL,
  EASE_IN,
  EASE_OUT,
  MODAL_ITEM,
} from '../motion/presets';

interface WorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedWork?: Project | null;
  onSelectWork: (work: Project) => void;
  onBackToGrid: () => void;
}

export const WorkModal: React.FC<WorkModalProps> = ({
  isOpen,
  onClose,
  selectedWork,
  onSelectWork,
  onBackToGrid,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const gridRegionRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const detailTriggerRef = useRef<HTMLElement | null>(null);
  const wasDetailOpenRef = useRef(false);

  const activeItem = selectedWork ?? null;

  // While a specimen detail is layered on top, the grid behind it is inert:
  // no pointer events, no keyboard focus, and it is skipped by the modal trap.
  useEffect(() => {
    const region = gridRegionRef.current;
    if (!region) return;
    if (activeItem) region.setAttribute('inert', '');
    else region.removeAttribute('inert');
  }, [activeItem]);

  // Move focus into the detail layer when it opens, reset its scroll, and
  // return focus to the originating card when it closes back to the grid.
  useEffect(() => {
    if (activeItem) {
      if (!wasDetailOpenRef.current) {
        detailTriggerRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      wasDetailOpenRef.current = true;
      if (detailRef.current) detailRef.current.scrollTop = 0;

      const frame = window.requestAnimationFrame(() => {
        detailRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (wasDetailOpenRef.current) {
      wasDetailOpenRef.current = false;
      const previous = detailTriggerRef.current;
      if (previous && document.contains(previous)) {
        previous.focus({ preventScroll: true });
      }
    }
  }, [activeItem]);

  const filters: Array<{ id: string; label: string }> = [
    { id: 'ALL', label: 'ALL PROJECTS' },
    ...PROJECT_CATEGORIES.map((c) => ({ id: c.id, label: c.short })),
  ];

  const filteredWorks =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((w) => w.categories.includes(activeFilter));

  const closeDetail = () => {
    sound.playClick(600);
    onBackToGrid();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="work-heading"
      contentClassName="max-w-[1920px] mx-auto min-h-screen px-6 sm:px-10 lg:px-14 py-8 flex flex-col justify-between"
    >
      <div ref={gridRegionRef} className="flex flex-col flex-1">
        {/* Header */}
        <motion.div
          variants={MODAL_ITEM}
          className="flex items-center justify-between gap-4 pb-6 border-b border-white/15"
        >
          <div className="min-w-0 flex-1">
            <span className="font-mono text-xs tracking-[0.25em] text-[#65FF00] uppercase block">
              INDEX // CURATED ARCHIVE
            </span>
            <h2
              id="work-heading"
              className="text-[clamp(1rem,5.6vw,2.25rem)] sm:text-5xl font-black uppercase tracking-tight text-white mt-1"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            >
              SELECTED WORKS
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase bg-white/5 px-3 py-1.5 border border-white/10">
              <span>SCROLL / SLIDE DOWN FOR ARTIFACTS</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[#65FF00]"
              >
                ↓
              </motion.span>
            </div>

            <button
              type="button"
              onClick={() => {
                sound.playClick(600);
                onClose();
              }}
              className="p-3 text-white/70 hover:text-[#65FF00] hover:rotate-90 active:scale-90 transition-all duration-300 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              aria-label="Close Work Modal"
            >
              <X size={28} />
            </button>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          variants={MODAL_ITEM}
          className="py-6 flex flex-wrap items-center gap-3 font-mono text-xs"
        >
          <span className="flex items-center gap-1.5 text-white/40 mr-2 uppercase tracking-widest">
            <Filter size={13} />
            FILTER:
          </span>
          {filters.map((f) => (
            <motion.button
              key={f.id}
              type="button"
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.15 }}
              onClick={() => {
                sound.playClick(850);
                setActiveFilter(f.id);
              }}
              className={`px-4 py-1.5 uppercase tracking-widest transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] ${
                activeFilter === f.id
                  ? 'bg-[#65FF00] text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid of Works */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8 flex-1 content-start">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredWorks.map((work) => (
              <motion.div
                key={work.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2, ease: EASE_IN } }}
                whileHover={{ y: -4, transition: { duration: 0.28, ease: EASE_OUT } }}
                transition={{ duration: 0.38, ease: EASE_OUT }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect project ${work.title}`}
                onClick={() => {
                  sound.playThud();
                  onSelectWork(work);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    sound.playThud();
                    onSelectWork(work);
                  }
                }}
                className="group cursor-pointer min-w-0 flex flex-col justify-between bg-white/[0.02] p-4 border border-white/10 hover:border-[#65FF00]/50 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              >
                <div className="overflow-hidden bg-black/60 relative mb-4 aspect-[4/3]">
                  <img
                    src={work.image}
                    alt={work.title}
                    loading="lazy"
                    className={`w-full h-full ${
                      work.imageNote ? 'object-contain' : 'object-cover'
                    } grayscale contrast-125 group-hover:scale-105 group-hover:contrast-150 transition-all duration-500`}
                  />
                  {work.status && (
                    <span
                      className={`absolute top-2 left-2 px-2 py-0.5 font-mono text-[8px] tracking-[0.14em] uppercase border backdrop-blur-sm ${
                        work.status === 'Repository Empty'
                          ? 'border-white/25 bg-white/5 text-white/60'
                          : 'border-[#65FF00]/50 bg-[#65FF00]/10 text-[#65FF00]'
                      }`}
                    >
                      {work.status}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-mono text-white/40 mb-1">
                    <span>{work.location} ({work.year})</span>
                    <span className="text-[#65FF00] text-right">{work.categories.map((c) => categoryShort(c)).join(' / ')}</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase text-white group-hover:text-[#65FF00] transition-colors break-words [overflow-wrap:anywhere]">
                    {work.title}
                  </h4>
                  <p className="mt-2 text-xs font-mono text-white/60 line-clamp-2 uppercase">
                    {work.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer Note */}
        <motion.div
          variants={MODAL_ITEM}
          className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs text-white/40"
        >
          <span>SHOWING {filteredWorks.length} ARTIFACTS</span>
          <span className="text-[#65FF00] uppercase">{SITE_CONFIG.brandName.toUpperCase()} ARCHIVE © 2026</span>
        </motion.div>
      </div>

      {/* Layered specimen detail */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="specimen-detail"
            initial="hidden"
            animate="visible"
            exit="exit"
            data-lenis-prevent="true"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              variants={DETAIL_BACKDROP}
              aria-hidden="true"
              onClick={closeDetail}
              className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
            />

            <motion.div
              ref={detailRef}
              variants={DETAIL_PANEL}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-heading"
              tabIndex={-1}
              data-lenis-prevent="true"
              style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
              className="relative max-w-5xl w-full bg-[#111] border border-white/20 p-6 sm:p-10 max-h-[90vh] overflow-y-auto overscroll-contain focus:outline-none"
            >
              <button
                type="button"
                onClick={closeDetail}
                className="absolute top-6 right-6 z-10 text-white/60 hover:text-[#65FF00] hover:rotate-90 active:scale-90 transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
                aria-label="Close project details"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <motion.div variants={MODAL_ITEM} className="space-y-3">
                  <div className="overflow-hidden bg-black border border-white/10 aspect-[4/3] flex items-center justify-center">
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      className={`w-full h-full ${
                        activeItem.imageNote ? 'object-contain' : 'object-cover'
                      } grayscale contrast-125`}
                    />
                  </div>
                  {activeItem.imageNote && (
                    <p className="font-mono text-[9px] tracking-[0.12em] uppercase text-white/45 leading-relaxed">
                      VISUAL NOTE // {activeItem.imageNote}
                    </p>
                  )}
                  {activeItem.gallery && activeItem.gallery.length > 0 && (
                    <div className="grid grid-cols-2 gap-2">
                      {activeItem.gallery.map((src, idx) => (
                        <a
                          key={src}
                          href={src}
                          target="_blank"
                          rel="noreferrer"
                          className="group block bg-black border border-white/10 aspect-[4/3] overflow-hidden hover:border-[#65FF00]/50 transition-colors"
                          aria-label={`Open additional preview ${idx + 1} for ${activeItem.title}`}
                        >
                          <img
                            src={src}
                            alt={`${activeItem.title} preview ${idx + 1}`}
                            loading="lazy"
                            className="w-full h-full object-contain grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-300"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>

                <div className="space-y-6 min-w-0">
                  <motion.div
                    variants={MODAL_ITEM}
                    className="font-mono text-xs text-[#65FF00] tracking-widest uppercase break-words"
                  >
                    SPECIMEN // {activeItem.location} — {activeItem.year}
                  </motion.div>
                  <motion.h3
                    variants={MODAL_ITEM}
                    id="project-detail-heading"
                    className="text-[clamp(0.8125rem,4.1vw,1.5rem)] sm:text-2xl md:text-[clamp(1.0625rem,2.3vw,1.5rem)] lg:text-[clamp(1.5rem,2.2vw,1.75rem)] font-black uppercase text-white break-words leading-[1.02]"
                    style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                  >
                    {activeItem.title}
                  </motion.h3>
                  {activeItem.status && (
                    <motion.div
                      variants={MODAL_ITEM}
                      className="inline-block px-3 py-1.5 border border-[#65FF00]/40 bg-[#65FF00]/10 font-mono text-[10px] tracking-[0.16em] uppercase text-[#65FF00]"
                    >
                      STATUS // {activeItem.status}
                    </motion.div>
                  )}
                  <motion.p
                    variants={MODAL_ITEM}
                    className="font-mono text-xs uppercase leading-relaxed text-white/80"
                  >
                    {activeItem.summary}
                  </motion.p>

                  {activeItem.challenge && (
                    <motion.div
                      variants={MODAL_ITEM}
                      className="p-3 bg-white/[0.03] border-l-2 border-[#65FF00] font-mono text-[11px] space-y-1"
                    >
                      <div className="text-[#65FF00] font-bold uppercase tracking-wider">CHALLENGE //</div>
                      <p className="text-white/70 uppercase leading-relaxed">{activeItem.challenge}</p>
                    </motion.div>
                  )}
                  {activeItem.solution && (
                    <motion.div
                      variants={MODAL_ITEM}
                      className="p-3 bg-white/[0.03] border-l-2 border-white/40 font-mono text-[11px] space-y-1"
                    >
                      <div className="text-white font-bold uppercase tracking-wider">SOLUTION //</div>
                      <p className="text-white/70 uppercase leading-relaxed">{activeItem.solution}</p>
                    </motion.div>
                  )}

                  <motion.div
                    variants={MODAL_ITEM}
                    className="pt-4 border-t border-white/10 space-y-2 font-mono text-xs"
                  >
                    <div className="flex flex-col gap-1 py-1 border-b border-white/5">
                      <span className="text-white/40 uppercase">STACK / SERVICES</span>
                      <span className="text-[#65FF00] uppercase text-[11px] break-words">{activeItem.services}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 py-1 border-b border-white/5">
                      <span className="text-white/40 uppercase shrink-0">MEDIUM</span>
                      <span className="min-w-0 text-white uppercase text-right break-words">{activeItem.medium}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 py-1 border-b border-white/5">
                      <span className="text-white/40 uppercase shrink-0">CLIENT / ARCHIVE</span>
                      <span className="min-w-0 text-white uppercase text-right break-words">{activeItem.client || 'Open Source'}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-x-3 py-1 border-b border-white/5">
                      <span className="text-white/40 uppercase shrink-0">DOMAIN</span>
                      <span className="min-w-0 text-white uppercase text-right break-words">{activeItem.location}</span>
                    </div>
                    {activeItem.categories.map((cat) => (
                      <div key={cat} className="flex flex-wrap justify-between gap-x-3 py-1 border-b border-white/5">
                        <span className="text-white/40 uppercase shrink-0">CATEGORY</span>
                        <span className="min-w-0 text-[#65FF00] uppercase text-[11px] text-right break-words">{categoryShort(cat)}</span>
                      </div>
                    ))}
                  </motion.div>

                  <motion.div variants={MODAL_ITEM} className="flex flex-wrap gap-3 pt-2">
                    {activeItem.github && (
                      <a
                        href={activeItem.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 min-w-[140px] py-2.5 px-4 bg-white/10 hover:bg-[#65FF00] hover:text-black border border-white/20 transition-all font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <span>GITHUB</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {activeItem.linkedin && (
                      <a
                        href={activeItem.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 min-w-[140px] py-2.5 px-4 bg-white/10 hover:bg-[#65FF00] hover:text-black border border-white/20 transition-all font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <span>LINKEDIN</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {activeItem.liveUrl && (
                      <a
                        href={activeItem.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 min-w-[140px] py-2.5 px-4 bg-[#65FF00] text-black hover:bg-white transition-all font-mono text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
                      >
                        <span>LIVE DEMO</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </motion.div>

                  <motion.button
                    variants={MODAL_ITEM}
                    type="button"
                    onClick={closeDetail}
                    className="w-full py-2.5 bg-transparent border border-white/20 text-white/60 hover:text-white font-mono text-xs tracking-widest uppercase hover:border-white/50 transition-colors"
                  >
                    RETURN TO GRID
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModalShell>
  );
};
