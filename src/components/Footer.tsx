import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUp, Disc } from 'lucide-react';
import { sound } from '../utils/sound';
import { SITE_CONFIG } from '../data/siteConfig';
import { SplitLines } from './TextReveal';
import { scrollToTop } from '../utils/smoothScroll';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

interface FooterProps {
  onOpenSection: (section: 'work' | 'about' | 'thoughts' | 'contact') => void;
}

const footerColumns: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

const footerColumn: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const Footer: React.FC<FooterProps> = ({ onOpenSection }) => {
  const [times, setTimes] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      const updated: { [key: string]: string } = {};
      SITE_CONFIG.locations.forEach(loc => {
        updated[loc.city] = now.toLocaleTimeString('en-US', {
          timeZone: loc.timeZone,
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
        });
      });
      setTimes(updated);
    };
    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToTop = () => {
    sound.playClick(900);
    scrollToTop(1.2);
  };

  return (
    <footer className="relative w-full bg-black text-white pt-20 pb-12 px-6 sm:px-10 lg:px-14 border-t border-white/10 select-none">
      <div className="max-w-[1920px] mx-auto flex flex-col justify-between">
        {/* Top Tier: Clocks & Navigation Columns */}
        <motion.div
          variants={footerColumns}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10 font-mono text-xs"
        >
          {/* Studio Clocks (4 cols) */}
          <motion.div variants={footerColumn} className="md:col-span-4 space-y-4">
            <span className="text-white/40 tracking-[0.25em] uppercase block">SYNCHRONIZED CLOCKS</span>
            <div className="space-y-2 text-white/80 uppercase tracking-widest">
              {SITE_CONFIG.locations.map(loc => (
                <div key={loc.city} className="flex justify-between py-1 border-b border-white/5">
                  <span>{loc.city} [{loc.code}]</span>
                  <span className="text-[#65FF00] font-bold tabular-nums">{times[loc.city] || '12:00'}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Sitemap Links (4 cols) */}
          <motion.div variants={footerColumn} className="md:col-span-4 space-y-4">
            <span className="text-white/40 tracking-[0.25em] uppercase block">INDEX DIRECTORY</span>
            <div className="flex flex-col gap-2 font-bold tracking-widest uppercase text-white/80">
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('work'); }}
                className="text-left py-1 hover:text-[#65FF00] hover:translate-x-1 transition-[color,transform] duration-200 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              >
                01 // SELECTED WORKS
              </button>
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('about'); }}
                className="text-left py-1 hover:text-[#65FF00] hover:translate-x-1 transition-[color,transform] duration-200 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              >
                02 // PRAXIS &amp; MANIFESTO
              </button>
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('thoughts'); }}
                className="text-left py-1 hover:text-[#65FF00] hover:translate-x-1 transition-[color,transform] duration-200 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              >
                03 // PAPERS &amp; INSIGHTS
              </button>
              <button
                type="button"
                onClick={() => { sound.playClick(850); onOpenSection('contact'); }}
                className="text-left py-1 hover:text-[#65FF00] hover:translate-x-1 transition-[color,transform] duration-200 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
              >
                04 // INITIATE DISPATCH
              </button>
            </div>
          </motion.div>

          {/* Colophon & Back to Top (4 cols) */}
          <motion.div variants={footerColumn} className="md:col-span-4 flex flex-col justify-between items-start md:items-end">
            <div className="space-y-2 text-left md:text-right">
              <span className="text-white/40 tracking-[0.25em] uppercase block">EDITION &amp; SYSTEM</span>
              <p className="text-white/80 uppercase tracking-widest">
                {SITE_CONFIG.colophon.version}<br />
                ENGINEERED &amp; DIRECTED BY {SITE_CONFIG.colophon.artDirection}<br />
                {SITE_CONFIG.colophon.techStack}
              </p>
            </div>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll back to top of the page"
              className="group mt-8 flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#65FF00] hover:text-black border border-white/20 active:scale-95 transition-all duration-300 font-mono text-xs uppercase tracking-widest focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
            >
              <span>BACK TO SUMMIT</span>
              <ArrowUp
                size={14}
                className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
              />
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom Giant Brand Header */}
        <div className="pt-12">
          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label={`${SITE_CONFIG.brandName} - return to top`}
            className="block w-full text-left bg-transparent border-none p-0 whitespace-nowrap overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
          >
            <SplitLines
              tag="h2"
              mode="chars"
              lines={[{ text: SITE_CONFIG.brandName }]}
              stagger={0.045}
              duration={0.85}
              className="block whitespace-nowrap text-[clamp(2.25rem,10vw,9rem)] leading-none font-black tracking-tighter text-white hover:text-[#65FF00] transition-colors duration-300 select-none"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.15 }}
            className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[10px] sm:text-xs tracking-widest uppercase text-white/40"
          >
            <div>ALL RIGHTS RESERVED © {SITE_CONFIG.colophon.copyrightYears} {SITE_CONFIG.name}</div>
            <div className="text-[#65FF00]">{SITE_CONFIG.colophon.tagline}</div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
