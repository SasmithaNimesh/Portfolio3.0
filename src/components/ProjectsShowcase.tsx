import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { PROJECTS, PROJECT_CATEGORIES, categoryShort, Project } from '../data/projects';
import { sound } from '../utils/sound';
import { SplitLines } from './TextReveal';
import { EASE_IN, EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

interface ProjectsShowcaseProps {
  onSelectWork: (project: Project) => void;
}

const STATUS_STYLES: Record<string, string> = {
  Completed: 'border-[#65FF00]/60 bg-[#65FF00]/10 text-[#65FF00]',
  'Research in Progress': 'border-[#65FF00]/60 bg-[#65FF00]/10 text-[#65FF00]',
  'Repository Empty': 'border-white/25 bg-white/5 text-white/60',
};

const STAGGER_STEP = 0.055;
const MAX_STAGGER_INDEX = 6;

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onSelectWork }) => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const gridRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const gridInView = useInView(gridRef, { once: true, amount: 0.06 });

  const filters = ['ALL', ...PROJECT_CATEGORIES.map((c) => c.id)];

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const revealCards = reduceMotion ? true : gridInView;

  return (
    <section
      id="work"
      className="relative z-10 w-full bg-black text-white border-b border-white/10 px-6 sm:px-10 lg:px-14 py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 sm:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#65FF00] mb-4"
            >
              <span className="w-2 h-2 bg-[#65FF00]" />
              <span>PROJECT INDEX // 01</span>
            </motion.div>
            <SplitLines
              tag="h2"
              mode="lines"
              lines={[
                { text: 'SELECTED' },
                { text: 'WORKS.', className: 'text-[#65FF00]' },
              ]}
              className="text-[clamp(1.75rem,8.4vw,3.75rem)] font-black uppercase tracking-tight leading-[0.9]"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.12 }}
            className="max-w-xl font-mono text-xs sm:text-sm leading-relaxed uppercase tracking-wider text-white/65"
          >
            Verified projects with multi-category alignment. Click a card to inspect details, stack, links and previews.
          </motion.p>
        </div>

        {/* Category navigation */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.1 }}
          className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none"
          role="tablist"
          aria-label="Project categories"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <motion.button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
                onClick={() => {
                  sound.playClick(850);
                  setActiveFilter(filter);
                }}
                className={`shrink-0 px-4 py-2 font-mono text-[10px] sm:text-xs tracking-[0.14em] uppercase transition-colors duration-200 border focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] ${
                  isActive
                    ? 'bg-[#65FF00] text-black border-[#65FF00] font-bold'
                    : 'bg-white/5 text-white/70 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {filter === 'ALL' ? 'ALL PROJECTS' : categoryShort(filter)}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Project grid with smooth filtering transitions */}
        <div className="mt-10" ref={gridRef}>
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => {
                const hiddenState = {
                  opacity: 0,
                  y: reduceMotion ? 0 : 30,
                  scale: reduceMotion ? 1 : 0.98,
                };

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={hiddenState}
                    animate={
                      revealCards
                        ? {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: reduceMotion ? 0.25 : 0.6,
                              ease: EASE_OUT,
                              delay: reduceMotion
                                ? 0
                                : Math.min(index, MAX_STAGGER_INDEX) * STAGGER_STEP,
                            },
                          }
                        : hiddenState
                    }
                    exit={{
                      opacity: 0,
                      y: reduceMotion ? 0 : -14,
                      scale: reduceMotion ? 1 : 0.97,
                      transition: { duration: 0.22, ease: EASE_IN },
                    }}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -6,
                            transition: { duration: 0.28, ease: EASE_OUT, delay: 0 },
                          }
                    }
                    whileTap={{ scale: 0.992, transition: { duration: 0.15 } }}
                    className="group flex flex-col bg-white/[0.02] border border-white/10 hover:border-[#65FF00]/40 hover:bg-white/[0.035] transition-colors duration-300"
                    onClick={() => {
                      sound.playThud();
                      onSelectWork(project);
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect project ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        sound.playThud();
                        onSelectWork(project);
                      }
                    }}
                  >
                    {/* Thumbnail with consistent aspect ratio */}
                    <div className="relative overflow-hidden aspect-[4/3] bg-black/60">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className={`w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                          project.imageNote ? 'object-contain' : ''
                        }`}
                      />
                      {project.status && (
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase border backdrop-blur-sm ${
                            STATUS_STYLES[project.status] ?? STATUS_STYLES.Completed
                          }`}
                        >
                          {project.status}
                        </span>
                      )}
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-white/45">
                        <span>{project.location}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>
                      <h3
                        className="mt-3 text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#65FF00] transition-colors duration-300"
                        style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/62 flex-1">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.categories.map((catId) => (
                          <span
                            key={catId}
                            className="px-2 py-0.5 border border-white/10 bg-white/5 font-mono text-[9px] tracking-[0.12em] uppercase text-white/60"
                          >
                            {categoryShort(catId)}
                          </span>
                        ))}
                      </div>

                      {(project.github || project.liveUrl) && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1.5 border border-white/15 bg-white/5 font-mono text-[9px] tracking-[0.14em] uppercase text-white/70 hover:text-[#65FF00] hover:border-[#65FF00]/50 transition-colors duration-200"
                            >
                              GITHUB
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1.5 border border-[#65FF00]/40 bg-[#65FF00]/10 font-mono text-[9px] tracking-[0.14em] uppercase text-[#65FF00] hover:border-[#65FF00] transition-colors duration-200"
                            >
                              LIVE DEMO
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {visibleProjects.length === 0 && (
            <p className="py-16 text-center font-mono text-xs uppercase tracking-widest text-white/45">
              NO PROJECTS IN THIS CATEGORY
            </p>
          )}
        </div>

        <div className="mt-10 font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 flex items-center justify-between">
          <span>SHOWING {visibleProjects.length} PROJECTS</span>
          <span className="text-[#65FF00]">VERIFIED GITHUB REPOSITORIES</span>
        </div>
      </div>
    </section>
  );
};
