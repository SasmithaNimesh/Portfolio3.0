import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Cpu, Award, BookOpen, Layers, BadgeCheck, ExternalLink, GraduationCap, HeartHandshake, Trophy, Users, FlaskConical, Clock } from 'lucide-react';
import { ARCHIVE_MODULES } from '../data/portfolioData';
import { CREDENTIAL_CATEGORIES, CREDENTIALS_LINK, CredentialCategory } from '../data/credentials';
import { RESEARCH_DIRECTION } from '../data/research';
import { sound } from '../utils/sound';
import { SplitLines } from './TextReveal';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  '01': GraduationCap,
  '02': Trophy,
  '03': Users,
  '04': HeartHandshake,
  '05': BadgeCheck,
};

const CATEGORY_SPANS: Record<string, string> = {
  '01': 'lg:col-span-7',
  '02': 'lg:col-span-5',
  '03': 'lg:col-span-4',
  '04': 'lg:col-span-4',
  '05': 'lg:col-span-4',
};

interface Props {
  onOpenSection: (section: 'work' | 'about' | 'thoughts' | 'contact') => void;
}

const skillGroups = [
  {
    title: '01 // AI & DATA SCIENCE',
    items: ['Python', 'Machine Learning', 'Computer Vision', 'NLP', 'Scikit-Learn', 'Pandas', 'Time-Series Modeling'],
  },
  {
    title: '02 // WEB & SYSTEMS',
    items: ['React.js', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Java (OOP)', 'TailwindCSS', 'REST APIs'],
  },
  {
    title: '03 // ROBOTICS & IOT',
    items: ['ESP32', 'RFID Systems', 'Load Cells (HX711)', 'Actuators', 'Firebase Cloud', 'Telegram Bot API'],
  },
  {
    title: '04 // ARCHITECTURE',
    items: ['Monolithic Systems', 'Microservices', 'Serverless', 'Hybrid Cloud', 'Clean Architecture', 'System Design'],
  },
];

/* Shared coordinated reveal used across the three sections below. */
const gridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075, delayChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: EASE_OUT },
  },
};

const CARD_HOVER = {
  y: -4,
  transition: { duration: 0.3, ease: EASE_OUT },
};

export const SkillsCertificationsResearch: React.FC<Props> = ({ onOpenSection }) => {
  return (
    <>
      {/* SKILLS */}
      <section id="skills-section" className="relative z-10 w-full bg-black text-white border-b border-white/10 px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="flex items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#65FF00] mb-4"
              >
                <Cpu size={14} />
                <span>TECHNICAL CAPABILITIES // 05</span>
              </motion.div>
              <SplitLines
                tag="h2"
                mode="lines"
                lines={[
                  { text: 'SKILLS &' },
                  { text: 'SYSTEMS.', className: 'text-[#65FF00]' },
                ]}
                className="text-[clamp(1.0625rem,5.6vw,3.1rem)] lg:text-[clamp(2rem,3.5vw,4.25rem)] font-black uppercase tracking-tight leading-[0.9]"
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
              A practical stack shaped by AI engineering, full-stack product work, robotics, and system design. Built for real-world execution, not just demos.
            </motion.p>
          </div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6"
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.title}
                variants={itemVariants}
                whileHover={CARD_HOVER}
                className="bg-white/[0.02] border border-white/10 hover:border-[#65FF00]/40 hover:bg-white/[0.03] transition-colors duration-300 p-5 sm:p-6"
              >
                <div className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#65FF00] uppercase mb-5">
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1.5 border border-white/12 bg-black/40 text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-white/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            {ARCHIVE_MODULES.map((mod) => (
              <motion.div
                key={mod.id}
                variants={itemVariants}
                className="border border-white/10 px-4 py-3 bg-white/[0.015] hover:border-[#65FF00]/30 transition-colors duration-300"
              >
                <div className="font-mono text-[9px] tracking-[0.2em] text-white/35 uppercase">{mod.index}</div>
                <div className="mt-1 text-[11px] sm:text-xs font-bold tracking-wider uppercase text-white/85">{mod.title}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATIONS / DISTINCTIONS */}
      <section id="certifications-section" className="relative z-10 w-full bg-[#0a0a0a] text-white border-b border-white/10 px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="flex items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#65FF00] mb-4"
              >
                <Award size={14} />
                <span>DISTINCTION &amp; CREDENTIALS // 06</span>
              </motion.div>
              <SplitLines
                tag="h2"
                mode="lines"
                lines={[
                  { text: 'CERTIFICATIONS' },
                  { text: '& HONOURS.', className: 'text-[#65FF00]' },
                ]}
                className="text-[clamp(1.0625rem,5.6vw,3.1rem)] lg:text-[clamp(2rem,3.5vw,4.25rem)] font-black uppercase tracking-tight leading-[0.9]"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.15 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <a
                href={CREDENTIALS_LINK.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick(850)}
                className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#65FF00] hover:text-white transition-colors duration-200 border-b border-[#65FF00]/40 hover:border-white/60 pb-1"
              >
                <span>{CREDENTIALS_LINK.label}</span>
                <ExternalLink
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('about'); }}
                className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white/70 hover:text-[#65FF00] transition-colors duration-200 border-b border-white/20 hover:border-[#65FF00]/60 pb-1"
              >
                <span>VIEW FULL PROFILE</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </motion.div>
          </div>

          {/* Highlight metrics: 4.00/4.00 GPA & IEEE Innovation Nation Grand Finals */}
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-6 sm:mb-7"
          >
            <motion.div
              variants={itemVariants}
              whileHover={CARD_HOVER}
              className="relative overflow-hidden p-6 sm:p-8 border border-[#65FF00]/35 bg-[#65FF00]/[0.05] hover:border-[#65FF00]/60 transition-colors duration-300"
            >
              <div className="font-mono text-[10px] tracking-[0.24em] text-[#65FF00] uppercase">Academic Excellence // Highlight</div>
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-[#65FF00]" style={{ fontFamily: 'Syne, Inter, sans-serif' }}>
                  4.00 / 4.00
                </span>
                <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/60">GPA</span>
              </div>
              <p className="mt-4 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase leading-relaxed text-white/75">
                Current HND in Computer Science with AI GPA · Diploma (completed): 4.00 / 4.00 · BSc (Hons) progression planned 2027–2028 via Coventry University
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              whileHover={CARD_HOVER}
              className="relative overflow-hidden p-6 sm:p-8 border border-[#65FF00]/35 bg-[#65FF00]/[0.05] hover:border-[#65FF00]/60 transition-colors duration-300"
            >
              <div className="font-mono text-[10px] tracking-[0.24em] text-[#65FF00] uppercase">Honors &amp; Recognition // Highlight</div>
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-[#65FF00]" style={{ fontFamily: 'Syne, Inter, sans-serif' }}>
                  TOP 5
                </span>
                <span className="font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/60">2026</span>
              </div>
              <p className="mt-4 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase leading-relaxed text-white/75">
                IEEE Innovation Nation Sri Lanka 2026 — Grand Finals Finalist · Team NOVA · AgriGuard AI
              </p>
            </motion.div>
          </motion.div>

          {/* Five verified credential categories */}
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.06 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6"
          >
            {CREDENTIAL_CATEGORIES.map((category: CredentialCategory) => {
              const Icon = CATEGORY_ICONS[category.index] ?? Award;
              return (
                <motion.div
                  key={category.index}
                  variants={itemVariants}
                  whileHover={CARD_HOVER}
                  className={`border border-white/10 bg-white/[0.02] p-6 sm:p-7 flex flex-col hover:border-[#65FF00]/30 hover:bg-white/[0.03] transition-colors duration-300 ${CATEGORY_SPANS[category.index] ?? 'lg:col-span-4'}`}
                >
                  <div className="flex items-center gap-3 pb-5 border-b border-white/10">
                    <span className="flex items-center justify-center w-8 h-8 border border-[#65FF00]/35 bg-[#65FF00]/[0.07] text-[#65FF00] shrink-0">
                      <Icon size={15} />
                    </span>
                    <div className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-white/85 font-bold">
                      <span className="text-[#65FF00] mr-2">{category.index} //</span>
                      {category.label}
                    </div>
                  </div>

                  <div className="divide-y divide-white/10 flex-1">
                    {category.entries.map((entry, entryIdx) => (
                      <div
                        key={`${category.index}-${entryIdx}`}
                        className={entry.featured
                          ? 'my-3 first:mt-3 last:mb-0 p-4 border border-[#65FF00]/25 bg-[#65FF00]/[0.04]'
                          : 'py-4 first:pt-4 last:pb-0'}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                          <h3 className="text-sm sm:text-base font-bold uppercase tracking-tight leading-snug text-white">
                            {entry.title}
                          </h3>
                          {entry.date && (
                            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/45 shrink-0 sm:text-right">
                              {entry.date}
                            </span>
                          )}
                        </div>
                        {entry.organization && (
                          <div className="mt-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#65FF00]/85">
                            {entry.organization}
                          </div>
                        )}
                        {entry.detail && (
                          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-white/60">
                            {entry.detail}
                          </p>
                        )}
                        {(entry.metric || entry.link) && (
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            {entry.metric && (
                              <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-[#65FF00]/30 bg-[#65FF00]/[0.06] font-mono text-[10px] tracking-[0.16em] uppercase text-[#65FF00]">
                                <span>{entry.metric}</span>
                                {entry.metricLabel && <span className="text-white/55">· {entry.metricLabel}</span>}
                              </span>
                            )}
                            {entry.link && (
                              <a
                                href={entry.link.url}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => sound.playClick(850)}
                                className="group inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-white/55 hover:text-[#65FF00] transition-colors duration-200"
                              >
                                <span>{entry.link.label}</span>
                                <ExternalLink
                                  size={11}
                                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-white/40"
          >
            <span>VERIFIED ACADEMIC, LEADERSHIP, VOLUNTEERING &amp; CREDENTIAL RECORDS</span>
            <a
              href={CREDENTIALS_LINK.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick(850)}
              className="group inline-flex items-center gap-1.5 text-white/55 hover:text-[#65FF00] transition-colors duration-200"
            >
              <span>CREDENTIAL VERIFICATION</span>
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research-section" className="relative z-10 w-full bg-black text-white border-b border-white/10 px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="flex items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#65FF00] mb-4"
              >
                <BookOpen size={14} />
                <span>RESEARCH &amp; WRITING // 07</span>
              </motion.div>
              <SplitLines
                tag="h2"
                mode="lines"
                lines={[
                  { text: 'RESEARCH' },
                  { text: 'NOTES.', className: 'text-[#65FF00]' },
                ]}
                className="text-[clamp(1.0625rem,5.6vw,3.1rem)] lg:text-[clamp(2rem,3.5vw,4.25rem)] font-black uppercase tracking-tight leading-[0.9]"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              />
            </div>
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.15 }}
              onClick={() => { sound.playClick(850); onOpenSection('thoughts'); }}
              className="group self-start inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-white/70 hover:text-[#65FF00] transition-colors duration-200 border-b border-white/20 hover:border-[#65FF00]/60 pb-1"
            >
              <span>OPEN RESEARCH ARCHIVE</span>
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="relative overflow-hidden border border-[#65FF00]/35 bg-gradient-to-br from-[#65FF00]/[0.07] via-black to-black p-5 sm:p-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#65FF00]/[0.08] blur-[120px]" />
            <div className="relative max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                <span className="inline-flex items-center gap-1.5 text-[#65FF00]">
                  <FlaskConical size={13} />
                  CURRENT RESEARCH DIRECTION
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#65FF00]/40 bg-[#65FF00]/10 text-[#65FF00]">
                  <Clock size={11} />
                  {RESEARCH_DIRECTION.status}
                </span>
              </div>
              <h3
                className="mt-5 text-[clamp(1rem,5.6vw,1.5rem)] sm:text-4xl font-black uppercase tracking-tight leading-tight text-white break-words"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              >
                {RESEARCH_DIRECTION.title}
              </h3>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/75">
                {RESEARCH_DIRECTION.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {RESEARCH_DIRECTION.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-2.5 py-1.5 border border-white/12 bg-white/[0.03] font-mono text-[10px] tracking-[0.12em] uppercase text-white/70 hover:border-[#65FF00]/35 transition-colors duration-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#65FF00] mb-3">
                RESEARCH STATUS
              </div>
              <p className="font-mono text-[11px] leading-relaxed uppercase tracking-wider text-white/65">
                {RESEARCH_DIRECTION.stageNote}
              </p>
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('thoughts'); }}
                className="group mt-6 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white/70 hover:text-[#65FF00] transition-colors duration-200"
              >
                <span>RESEARCH DETAILS</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </motion.article>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="mt-8 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-white/40"
          >
            <Layers size={13} className="text-[#65FF00]" />
            <span>Ongoing experimentation only — no completed publications are claimed.</span>
          </motion.div>
        </div>
      </section>
    </>
  );
};
