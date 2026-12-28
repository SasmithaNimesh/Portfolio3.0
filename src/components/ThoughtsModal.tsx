import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Clock, ArrowUpRight } from 'lucide-react';
import { RESEARCH_DIRECTION } from '../data/research';
import { SITE_CONFIG } from '../data/siteConfig';
import { ModalShell, ModalCloseButton } from './ModalShell';
import { MODAL_ITEM } from '../motion/presets';

interface ThoughtsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThoughtsModal: React.FC<ThoughtsModalProps> = ({ isOpen, onClose }) => {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="thoughts-heading"
      contentClassName="max-w-5xl mx-auto min-h-screen px-6 sm:px-12 py-12 flex flex-col justify-between text-white"
    >
      <motion.div
        variants={MODAL_ITEM}
        className="flex items-start justify-between gap-4 pb-8 border-b border-white/15"
      >
        <div className="min-w-0 flex-1">
          <span className="font-mono text-xs tracking-[0.25em] text-[#65FF00] uppercase block">
            RESEARCH // CURRENT DIRECTION
          </span>
          <h2
            id="thoughts-heading"
            className="text-[clamp(1rem,5.4vw,2.25rem)] sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mt-1"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            RESEARCH NOTES
          </h2>
        </div>
        <div className="shrink-0">
          <ModalCloseButton onClose={onClose} label="Close Research Modal" />
        </div>
      </motion.div>

      <div className="py-12 space-y-10">
        <motion.article
          variants={MODAL_ITEM}
          className="relative overflow-hidden border border-[#65FF00]/35 bg-[#65FF00]/[0.04] p-5 sm:p-10"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#65FF00]/[0.09] blur-[100px]" />
          <div className="relative flex flex-wrap items-center gap-3 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase">
            <span className="inline-flex items-center gap-2 text-[#65FF00]">
              <FlaskConical size={14} />
              ACTIVE RESEARCH
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 border border-[#65FF00]/40 bg-[#65FF00]/10 text-[#65FF00]">
              <Clock size={12} />
              {RESEARCH_DIRECTION.status}
            </span>
          </div>

          <h3
            className="relative mt-5 text-[clamp(1rem,5.2vw,1.5rem)] sm:text-4xl font-black uppercase tracking-tight leading-tight text-white break-words"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            {RESEARCH_DIRECTION.title}
          </h3>

          <p className="relative mt-5 text-sm sm:text-base leading-relaxed text-white/75">
            {RESEARCH_DIRECTION.description}
          </p>

          <div className="relative mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RESEARCH_DIRECTION.focusAreas.map((area) => (
              <div
                key={area}
                className="px-4 py-3 border border-white/12 bg-black/50 font-mono text-[11px] tracking-[0.14em] uppercase text-white/75 hover:border-[#65FF00]/40 transition-colors duration-300 break-words"
              >
                {area}
              </div>
            ))}
          </div>

          <div className="relative mt-8 pt-6 border-t border-white/10 font-mono text-[11px] sm:text-xs leading-relaxed uppercase tracking-wider text-white/55">
            {RESEARCH_DIRECTION.stageNote}
          </div>
        </motion.article>

        <motion.div
          variants={MODAL_ITEM}
          className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-xs tracking-[0.18em] uppercase text-white/40"
        >
          <span>NO COMPLETED PUBLICATIONS CLAIMED</span>
          <a
            href={SITE_CONFIG.socials[0].url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[#65FF00] hover:text-white transition-colors"
          >
            <span>CONNECT ON LINKEDIN</span>
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>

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
