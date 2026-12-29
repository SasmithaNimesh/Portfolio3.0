import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Database,
  ImageOff,
  LucideIcon,
  Package,
  Server,
  Sparkles,
  Cpu,
  ChartNoAxesColumn,
} from 'lucide-react';
import { Project, categoryShort } from '../data/projects';
import { SHOWCASE, Tech } from '../data/showcase';
import { sound } from '../utils/sound';

/** Generic category icons (no brand logos, no extra dependency). */
const iconFor = (name: string): LucideIcon => {
  if (/mongo|firebase/i.test(name)) return Database;
  if (/express|flask|node|api$|newsapi/i.test(name)) return Server;
  if (/gemini|scikit|statistic|prolog rules/i.test(name)) return Sparkles;
  if (/esp32|rfid|load cell/i.test(name)) return Cpu;
  if (/pandas|numpy|scipy|matplotlib|ggplot|graphics/i.test(name)) return ChartNoAxesColumn;
  if (/^(javascript|css|html|python|java|c\+\+|r|prolog)$/i.test(name)) return Braces;
  return Package;
};

const TechRow: React.FC<{ tech: Tech; filled: boolean; delay: number }> = ({
  tech,
  filled,
  delay,
}) => {
  const Icon = iconFor(tech.name);
  return (
    <li className="grid grid-cols-[14px_minmax(0,1.4fr)_minmax(44px,1fr)_3ch] items-center gap-2.5 text-xs">
      <Icon size={14} aria-hidden="true" className="text-[#A0A0A0]" />
      <span className="leading-tight text-white">{tech.name}</span>
      <span aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-white/[0.08]">
        <span
          className="block h-full origin-left rounded-full bg-[#65FF00] transition-transform duration-700 ease-out"
          style={{
            width: `${tech.share}%`,
            transform: `scaleX(${filled ? 1 : 0})`,
            transitionDelay: filled ? `${delay}ms` : '0ms',
          }}
        />
      </span>
      <span className="text-right font-mono text-[11px] tabular-nums text-[#A0A0A0]">
        {tech.share}
        <span className="sr-only"> percent</span>
      </span>
    </li>
  );
};

const GroupLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h4 className="mb-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
    {children}
  </h4>
);

interface ProjectPanelProps {
  project: Project;
  active: boolean;
  /** False until the section has entered the viewport. */
  animate: boolean;
  onDetails: (project: Project) => void;
}

export const ProjectPanel: React.FC<ProjectPanelProps> = ({
  project,
  active,
  animate,
  onDetails,
}) => {
  const entry = SHOWCASE[project.id];
  const [shot, setShot] = useState(0);

  const previews: Array<{ type: 'image' | 'video'; src: string }> = project.video
    ? [{ type: 'video', src: project.video }]
    : project.imageNote
    ? []
    : [project.image, ...(project.gallery ?? [])].map((src) => ({ type: 'image', src }));
  const captions = entry?.captions ?? [];
  const measured = entry?.tools.filter((t) => t.share !== undefined) ?? [];
  const unmeasured = entry?.tools.filter((t) => t.share === undefined) ?? [];
  const filled = active && animate;

  const primaryUrl =
    project.status === 'Repository Empty'
      ? undefined
      : project.liveUrl ?? project.github ?? project.linkedin;

  const links = [
    { label: 'GitHub', href: project.github },
    { label: 'Live demo', href: project.liveUrl },
    { label: 'Documentation', href: entry?.docs },
    { label: 'LinkedIn', href: project.linkedin },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const primaryClass =
    'inline-flex items-center gap-2 rounded-md bg-[#65FF00] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-black transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

  return (
    <article
      id={`panel-${project.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${project.id}`}
      className={`[grid-area:1/1] min-w-0 rounded-2xl border border-white/[0.12] bg-white/[0.015] p-4 sm:p-6 xl:p-8 transition-[opacity,transform] duration-300 ease-out ${
        active
          ? 'opacity-100 translate-y-0'
          : 'hidden lg:block lg:invisible opacity-0 translate-y-1.5'
      }`}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-[#65FF00]">
            Featured project
          </p>
          <h3
            className="mt-2 text-[clamp(1.35rem,5.5vw,2.25rem)] font-extrabold leading-tight tracking-tight [overflow-wrap:anywhere]"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            {entry?.name ?? project.title}
          </h3>
          <p className="mt-1.5 text-sm sm:text-base text-[#A0A0A0]">{entry?.tagline}</p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-3 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-white/80">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              project.status === 'Completed'
                ? 'bg-[#65FF00]'
                : project.status === 'Repository Empty'
                ? 'bg-white/30'
                : 'bg-amber-300'
            }`}
          />
          {project.status === 'Repository Empty' ? 'Planned' : project.status}
        </p>
      </header>

      {/* Preview: fixed ratio, so switching images never resizes the panel */}
      <figure className="mt-5">
        <div className="relative aspect-[16/10] lg:aspect-auto lg:h-[clamp(280px,50vh,520px)] overflow-hidden rounded-xl border border-white/[0.12] bg-[#0a0a0a]">
          {previews.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <ImageOff size={22} aria-hidden="true" className="text-white/30" />
              <p className="text-sm text-[#A0A0A0]">No screenshot published yet</p>
            </div>
          ) : (
            active &&
            animate && (
              previews[shot].type === 'video' ? (
                <video
                  key={previews[shot].src}
                  src={previews[shot].src}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label={`${entry?.name ?? project.title}: project recording`}
                  className="absolute inset-0 h-full w-full object-contain bg-black"
                />
              ) : (
                <a
                  href={previews[shot].src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open full-size image: ${captions[shot] ?? project.title}`}
                  className="absolute inset-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#65FF00]"
                >
                  <img
                    key={previews[shot].src}
                    src={previews[shot].src}
                    alt={`${entry?.name ?? project.title}: ${captions[shot] ?? 'preview'}`}
                    decoding="async"
                    className="h-full w-full object-contain animate-fadeIn"
                  />
                </a>
              )
            )
          )}
        </div>
        {previews.length > 1 && (
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2" role="group" aria-label="Choose a preview">
              {previews.map((preview, i) => (
                <button
                  key={preview.src}
                  type="button"
                  aria-label={captions[i] ?? `Preview ${i + 1}`}
                  aria-pressed={i === shot}
                  onClick={() => {
                    sound.playClick(850);
                    setShot(i);
                  }}
                  className={`h-10 w-14 overflow-hidden rounded-md border transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] ${
                    i === shot ? 'border-[#65FF00]' : 'border-white/[0.12] hover:border-white/40'
                  }`}
                >
                  {active && animate && (
                    <img src={preview.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  )}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#A0A0A0]">{captions[shot]}</span>
          </figcaption>
        )}
      </figure>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-8">
        <div>
          <p className="text-sm leading-relaxed text-white/85">{project.description}</p>
          <ul className="mt-5 space-y-2">
            {entry?.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-[#A0A0A0]">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#65FF00]" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <section
          aria-label="Technology stack"
          className="self-start rounded-xl border border-white/[0.12] bg-white/[0.035] p-4 sm:p-5 backdrop-blur-md"
        >
          {entry && entry.languages.length > 0 ? (
            <>
              <GroupLabel>Code by language, %</GroupLabel>
              <ul className="space-y-2">
                {entry.languages.map((t, i) => (
                  <TechRow key={t.name} tech={t} filled={filled} delay={i * 60} />
                ))}
              </ul>
              {measured.length > 0 && (
                <div className="mt-5">
                  <GroupLabel>Code using each tool, approx. %</GroupLabel>
                  <ul className="space-y-2">
                    {measured.map((t, i) => (
                      <TechRow key={t.name} tech={t} filled={filled} delay={200 + i * 60} />
                    ))}
                  </ul>
                </div>
              )}
              {unmeasured.length > 0 && (
                <div className="mt-5">
                  <GroupLabel>Also built with</GroupLabel>
                  <ul className="flex flex-wrap gap-1.5">
                    {unmeasured.map((t) => {
                      const Icon = iconFor(t.name);
                      return (
                        <li
                          key={t.name}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] px-2 py-1 text-[11px]"
                        >
                          <Icon size={12} aria-hidden="true" className="text-[#A0A0A0]" />
                          {t.name}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              <p className="mt-4 border-t border-white/[0.08] pt-3 text-[11px] leading-relaxed text-[#A0A0A0]">
                Measured from the repository code. Shows use within this project, not skill level.
              </p>
            </>
          ) : (
            <>
              <GroupLabel>Technology stack</GroupLabel>
              <p className="text-xs leading-relaxed text-[#A0A0A0]">{entry?.stackNote}</p>
            </>
          )}
        </section>
      </div>

      <footer className="mt-6 flex flex-col gap-5 border-t border-white/[0.12] pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-xs">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                {/^\d{4}$/.test(project.year) ? 'Year' : 'Timeline'}
              </dt>
              <dd className="mt-1 text-white">
                {project.status === 'Repository Empty' ? 'Not started' : project.year}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#A0A0A0]">
                Area
              </dt>
              <dd className="mt-1 text-white">
                {project.categories.map(categoryShort).join(', ')}
              </dd>
            </div>
          </dl>
          {links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#A0A0A0] underline-offset-4 transition-colors hover:text-[#65FF00] hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
                  >
                    {l.label}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {primaryUrl && (
            <button
              type="button"
              onClick={() => {
                sound.playThud();
                onDetails(project);
              }}
              className="rounded-md border border-white/[0.12] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-white/40 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
            >
              Case study
            </button>
          )}
          {primaryUrl ? (
            <a href={primaryUrl} target="_blank" rel="noreferrer" className={primaryClass}>
              View project <ArrowRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                sound.playThud();
                onDetails(project);
              }}
              className={primaryClass}
            >
              View project <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};
