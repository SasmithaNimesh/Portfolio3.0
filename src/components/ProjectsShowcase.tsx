import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES, Project } from '../data/projects';
import { SHOWCASE, SHOWCASE_ORDER } from '../data/showcase';
import { sound } from '../utils/sound';
import { SplitLines } from './TextReveal';
import { ProjectPanel } from './ProjectPanel';
import { EASE_OUT, SPRING_UI, VIEWPORT_ONCE } from '../motion/presets';

interface ProjectsShowcaseProps {
  onSelectWork: (project: Project) => void;
}

/** Short pause so sweeping the mouse across the list does not flicker the panel. */
const HOVER_INTENT_MS = 110;

const ORDERED: Project[] = [
  ...SHOWCASE_ORDER.map((id) => PROJECTS.find((p) => p.id === id)).filter(
    (p): p is Project => Boolean(p)
  ),
  // A project added to projects.ts but not yet to the order list still appears.
  ...PROJECTS.filter((p) => !SHOWCASE_ORDER.includes(p.id)),
];

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onSelectWork }) => {
  const [filter, setFilter] = useState('ALL');
  const [activeId, setActiveId] = useState(ORDERED[0].id);
  /** Set by click, tap or keyboard. Hover previews return to it. */
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const hoverTimer = useRef<number>();
  const layoutRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inView = useInView(layoutRef, { once: true, amount: 0.08 });

  const visible =
    filter === 'ALL' ? ORDERED : ORDERED.filter((p) => p.categories.includes(filter));

  const cancelHover = () => window.clearTimeout(hoverTimer.current);
  useEffect(() => cancelHover, []);

  const pin = (id: string) => {
    cancelHover();
    setActiveId(id);
    setPinnedId(id);
  };

  const preview = (id: string, e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelHover();
    hoverTimer.current = window.setTimeout(() => setActiveId(id), HOVER_INTENT_MS);
  };

  const restorePinned = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    cancelHover();
    if (pinnedId && visible.some((p) => p.id === pinnedId)) setActiveId(pinnedId);
  };

  const applyFilter = (next: string) => {
    sound.playClick(850);
    setFilter(next);
    cancelHover();
    const list = next === 'ALL' ? ORDERED : ORDERED.filter((p) => p.categories.includes(next));
    if (list.length && !list.some((p) => p.id === activeId)) {
      setActiveId(list[0].id);
      setPinnedId(null);
    }
  };

  const onListKeyDown = (e: React.KeyboardEvent) => {
    const index = visible.findIndex((p) => p.id === activeId);
    const last = visible.length - 1;
    let next: number;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = index >= last ? 0 : index + 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = index <= 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    const id = visible[next].id;
    pin(id);
    listRef.current?.querySelector<HTMLElement>(`#tab-${id}`)?.focus();
  };

  return (
    <section
      id="work"
      className="relative z-10 w-full bg-black text-white border-b border-white/10 px-4 sm:px-10 lg:px-14 py-20 sm:py-28"
    >
      <div className="max-w-[1500px] mx-auto">
        <header className="mb-10 sm:mb-14">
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
            lines={[{ text: 'SELECTED' }, { text: 'WORKS.', className: 'text-[#65FF00]' }]}
            className="text-[clamp(1.75rem,8.4vw,3.75rem)] font-black uppercase tracking-tight leading-[0.9]"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-8 flex gap-2 overflow-x-auto pb-1 scrollbar-none"
          >
            {[{ id: 'ALL', short: 'All' }, ...PROJECT_CATEGORIES].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => applyFilter(c.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase border transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] ${
                  filter === c.id
                    ? 'border-[#65FF00] bg-[#65FF00]/10 text-[#65FF00]'
                    : 'border-white/[0.12] text-[#A0A0A0] hover:text-white hover:border-white/30'
                }`}
              >
                {c.short}
              </button>
            ))}
          </div>
        </header>

        <motion.div
          ref={layoutRef}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          onPointerLeave={restorePinned}
          className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(230px,300px)_minmax(0,1fr)] lg:gap-6 xl:gap-10"
        >
          {/* Navigation: horizontal rail on small screens, sticky list on desktop */}
          <nav aria-label="Projects" className="min-w-0 lg:self-start lg:[@media(min-height:740px)]:sticky lg:[@media(min-height:740px)]:top-24">
            <div
              ref={listRef}
              role="tablist"
              aria-label="Projects"
              onKeyDown={onListKeyDown}
              className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:flex-col lg:gap-0.5 lg:overflow-x-visible lg:pb-0"
            >
              {visible.map((project) => {
                const entry = SHOWCASE[project.id];
                const active = project.id === activeId;
                return (
                  <button
                    key={project.id}
                    id={`tab-${project.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`panel-${project.id}`}
                    tabIndex={active ? 0 : -1}
                    onPointerEnter={(e) => preview(project.id, e)}
                    onPointerLeave={cancelHover}
                    onClick={(e) => {
                      sound.playClick(850);
                      pin(project.id);
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                    }}
                    className={`relative shrink-0 flex items-center gap-3 rounded-lg border px-2.5 py-2 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#65FF00] lg:w-full ${
                      active
                        ? 'border-transparent bg-white/[0.035]'
                        : 'border-white/[0.12] lg:border-transparent hover:bg-white/[0.025]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-indicator"
                        transition={SPRING_UI}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg border border-[#65FF00]/60"
                      />
                    )}
                    <img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      width={40}
                      height={40}
                      className={`h-9 w-9 shrink-0 rounded-md border border-white/[0.12] object-cover transition-[filter,opacity] duration-300 ${
                        active ? '' : 'grayscale opacity-70'
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block whitespace-nowrap text-[13px] font-semibold leading-tight lg:truncate ${
                          active ? 'text-white' : 'text-white/80'
                        }`}
                      >
                        {entry?.name ?? project.title}
                      </span>
                      <span className="hidden truncate text-[11px] text-[#A0A0A0] lg:block">
                        {entry?.hint}
                      </span>
                    </span>
                    <ChevronRight
                      size={14}
                      aria-hidden="true"
                      className={`hidden shrink-0 transition-all duration-200 lg:block ${
                        active ? 'translate-x-0 text-[#65FF00]' : '-translate-x-1 text-white/25'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </nav>

          {/*
            On desktop every panel shares one grid cell, so the section keeps the
            height of the tallest and nothing below moves while switching.
          */}
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)]">
            {ORDERED.map((project) => (
              <ProjectPanel
                key={project.id}
                project={project}
                active={project.id === activeId}
                animate={inView}
                onDetails={onSelectWork}
              />
            ))}
          </div>
        </motion.div>

        <p className="mt-8 font-mono text-[10px] tracking-[0.2em] uppercase text-white/40" aria-live="polite">
          Showing {visible.length} of {ORDERED.length} projects
        </p>
      </div>
    </section>
  );
};
