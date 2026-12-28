import React from 'react';
import { motion } from 'framer-motion';
import { Award, MapPin, Compass, Terminal, FileText, ArrowUpRight, Cpu, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { RESEARCH_DIRECTION } from '../data/research';
import { ModalShell, ModalCloseButton } from './ModalShell';
import { MODAL_ITEM } from '../motion/presets';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="about-heading"
      contentClassName="max-w-5xl mx-auto min-h-screen px-6 sm:px-12 py-12 flex flex-col justify-between text-white"
    >
      {/* Header */}
      <motion.div
        variants={MODAL_ITEM}
        className="flex items-center justify-between gap-4 pb-8 border-b border-white/15"
      >
        <div className="min-w-0 flex-1">
          <span className="font-mono text-xs tracking-[0.25em] text-[#65FF00] uppercase block">
            PROFILE // PRAXIS & MANIFESTO
          </span>
          <h2
            id="about-heading"
            className="text-[clamp(1rem,5.6vw,2.25rem)] sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mt-1"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            ABOUT SASMITHA
          </h2>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase bg-white/5 px-3 py-1.5 border border-white/10">
            <span>SCROLL / SLIDE DOWN FOR MANIFESTO</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[#65FF00]"
            >
              ↓
            </motion.span>
          </div>

          <ModalCloseButton onClose={onClose} label="Close About Modal" />
        </div>
      </motion.div>

      {/* Main Editorial Content */}
      <div className="py-12 space-y-16">
        {/* Core Manifesto */}
        <motion.div variants={MODAL_ITEM} className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-[#65FF00]/10 border border-[#65FF00]/30 text-[#65FF00] font-mono text-xs uppercase tracking-widest break-words max-w-full">
              {SITE_CONFIG.distinction}
            </span>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 px-3 py-1 bg-white/5 hover:bg-[#65FF00] hover:text-black border border-white/20 transition-all font-mono text-xs uppercase tracking-widest text-white/80"
            >
              <FileText size={13} />
              <span>DOWNLOAD FULL CV (PDF)</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
          <h3
            className="text-[clamp(1rem,5.6vw,2.25rem)] sm:text-[2.375rem] md:text-5xl font-black uppercase text-white leading-tight break-words"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            {SITE_CONFIG.manifesto.quote}
          </h3>
          <p className="font-mono text-xs sm:text-sm leading-relaxed uppercase tracking-wider text-white/80 max-w-3xl">
            {SITE_CONFIG.manifesto.statement}
          </p>
        </motion.div>

        {/* Experience & Leadership Pillars */}
        <motion.div variants={MODAL_ITEM} className="pt-10 border-t border-white/10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#65FF00] tracking-widest uppercase">
              <Award size={14} className="shrink-0" />
              <span>ROLES, RESEARCH &amp; ACADEMIC DISTINCTION</span>
            </div>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="sm:hidden flex items-center gap-1.5 font-mono text-xs text-[#65FF00] uppercase"
            >
              <span>CV (PDF)</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            {/* 1. Academic Progression */}
            <div className="p-5 bg-white/[0.02] border border-white/10 space-y-3 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
                <span className="text-[#65FF00] font-bold tracking-wider">// ACADEMIC PROGRESSION</span>
                <span className="text-[#65FF00]/85 font-bold">GPA 4.00 / 4.00</span>
              </div>
              <h4 className="text-white font-bold text-sm uppercase">Higher National Diploma in Computer Science with AI</h4>
              <p className="text-white/70 uppercase leading-relaxed text-[11px]">
                Currently studying at NIBM Kandy Innovation Centre (4.00 / 4.00 GPA) after completing the Diploma in Computer Science with AI (4.00 / 4.00 GPA). Planned BSc (Hons) progression at Coventry University, UK, expected 2027–2028.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">NIBM KANDY</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">COVENTRY UNIVERSITY (PLANNED)</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">4.00 / 4.00 GPA</span>
              </div>
            </div>

            {/* 2. Active Research */}
            <div className="p-5 bg-white/[0.02] border border-white/10 space-y-3 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
                <span className="text-[#65FF00] font-bold tracking-wider">// ACTIVE RESEARCH</span>
                <span className="text-[#65FF00]/85 font-bold">IN PROGRESS</span>
              </div>
              <h4 className="text-white font-bold text-sm uppercase">{RESEARCH_DIRECTION.title}</h4>
              <p className="text-white/70 uppercase leading-relaxed text-[11px]">
                {RESEARCH_DIRECTION.description} Ongoing experimentation — not completed academic research or published work.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">SENTINEL-2</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">SUPER-RESOLUTION</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">QUANTITATIVE EVALUATION</span>
              </div>
            </div>

            {/* 3. Leadership */}
            <div className="p-5 bg-white/[0.02] border border-white/10 space-y-3 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
                <span className="text-[#65FF00] font-bold tracking-wider">// LEADERSHIP &amp; IMPACT</span>
                <span className="text-white/40">SASNAKA SANSADA</span>
              </div>
              <h4 className="text-white font-bold text-sm uppercase">District Coordinator • Polonnaruwa District</h4>
              <p className="text-white/70 uppercase leading-relaxed text-[11px]">
                Directing regional educational outreach, seminar programs, and youth welfare projects for Sasnaka Sansada Volunteering Organization. Coordinating multi-disciplinary volunteer cohorts to elevate education and public welfare.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">DISTRICT LEAD</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">COMMUNITY</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">EMPOWERMENT</span>
              </div>
            </div>

            {/* 4. Open Source */}
            <div className="p-5 bg-white/[0.02] border border-white/10 space-y-3 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px]">
                <span className="text-[#65FF00] font-bold tracking-wider">// OPEN SOURCE ECOSYSTEM</span>
                <span className="text-white/40">10+ PUBLIC REPOS</span>
              </div>
              <h4 className="text-white font-bold text-sm uppercase">Applied AI &amp; Full-Stack Software Developer</h4>
              <p className="text-white/70 uppercase leading-relaxed text-[11px]">
                Architecting production-ready open source software ranging from Generative AI news summarizers (Google Gemini API), IoT retail carts (ESP32 / Firebase), to unsupervised ML for humanitarian fund allocation.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">GEMINI API</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">ESP32 IOT</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] text-white/80">MERN STACK</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Technical Arsenal (4 Categories) */}
        <motion.div variants={MODAL_ITEM} className="pt-10 border-t border-white/10 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-[#65FF00] tracking-widest uppercase">
            <Cpu size={14} className="shrink-0" />
            <span>TECHNICAL ARSENAL &amp; CAPABILITIES</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 bg-white/[0.02] border border-white/10 space-y-2 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="text-[#65FF00] font-bold">01 // AI &amp; DATA SCIENCE</div>
              <p className="text-white/60 text-[11px] leading-relaxed">Python, Machine Learning, Computer Vision, NLP, Scikit-Learn, ProLog, Pandas, Time-Series Modeling.</p>
            </div>
            <div className="p-4 bg-white/[0.02] border border-white/10 space-y-2 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="text-[#65FF00] font-bold">02 // WEB &amp; SYSTEMS</div>
              <p className="text-white/60 text-[11px] leading-relaxed">React.js, Node.js, Express, MongoDB, MySQL, Java (OOP), TailwindCSS, REST APIs, Git &amp; GitHub.</p>
            </div>
            <div className="p-4 bg-white/[0.02] border border-white/10 space-y-2 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="text-[#65FF00] font-bold">03 // ROBOTICS &amp; IOT</div>
              <p className="text-white/60 text-[11px] leading-relaxed">ESP32, RFID Systems, Load Cells (HX711), Actuators, Firebase Cloud, Telegram Bot API, Embedded Systems.</p>
            </div>
            <div className="p-4 bg-white/[0.02] border border-white/10 space-y-2 hover:border-[#65FF00]/35 transition-colors duration-300">
              <div className="text-[#65FF00] font-bold">04 // ARCHITECTURE</div>
              <p className="text-white/60 text-[11px] leading-relaxed">Monolithic, Microservices, Serverless, Hybrid Cloud Integration, Clean Architecture, System Design.</p>
            </div>
          </div>
        </motion.div>

        {/* Split Grid: Principles & Practice */}
        <motion.div variants={MODAL_ITEM} className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-white/10 font-mono text-xs">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#65FF00] font-bold tracking-widest uppercase">
              <Terminal size={14} />
              <span>CORE PRINCIPLES</span>
            </div>
            <ul className="space-y-3 text-white/75 uppercase tracking-wider">
              {SITE_CONFIG.principles.map((p, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#65FF00]">//</span>
                  <span><strong>{p.title}:</strong> {p.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#65FF00] font-bold tracking-widest uppercase">
              <MapPin size={14} />
              <span>STUDIO &amp; RESEARCH COORDINATES</span>
            </div>
            <div className="space-y-2 text-white/75 uppercase tracking-wider">
              {SITE_CONFIG.locations.map((loc, idx) => (
                <p key={idx}>{loc.city} — {loc.area} ({loc.coordinates})</p>
              ))}
              <p className="pt-2 text-[#65FF00] font-bold">STATUS: {SITE_CONFIG.availabilityStatus}</p>
            </div>
          </div>
        </motion.div>

        {/* Selected Clients & Institutions */}
        <motion.div
          id="about-distinctions"
          variants={MODAL_ITEM}
          className="pt-10 border-t border-white/10"
        >
          <div className="flex items-center gap-2 text-xs font-mono text-[#65FF00] tracking-widest uppercase mb-6">
            <Award size={14} className="shrink-0" />
            <span>ACADEMIC DISTINCTION, RESEARCH &amp; AFFILIATIONS</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 font-mono text-xs uppercase tracking-wide sm:tracking-widest text-white/70">
            {SITE_CONFIG.clients.map((c, idx) => (
              <div key={idx} className="p-3 sm:p-4 bg-white/[0.02] border border-white/10 hover:border-[#65FF00]/50 hover:-translate-y-1 transition-all duration-300 min-w-0">
                <div className="text-white font-bold break-words">{c.name}</div>
                <div className="text-[10px] text-white/40 mt-1 break-words">{c.location}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        variants={MODAL_ITEM}
        className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs text-white/40"
      >
        <span>SASMITHA NIMESH ARCHIVES</span>
        <span className="text-[#65FF00] uppercase">TURNING DATA INTO DECISIONS</span>
      </motion.div>
    </ModalShell>
  );
};
