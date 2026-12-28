import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/sound';
import { SITE_CONFIG } from '../data/siteConfig';
import { scrollToTarget, scrollToTop } from '../utils/smoothScroll';
import { EASE_OUT } from '../motion/presets';

interface NavbarProps {
  onOpenSection: (section: 'work' | 'about' | 'thoughts' | 'contact') => void;
  activeSection: string | null;
}

const menuList: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.06 },
  },
  exit: {
    transition: { staggerChildren: 0.025, staggerDirection: -1 },
  },
};

const menuItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.16, ease: 'easeIn' },
  },
};

export const Navbar: React.FC<NavbarProps> = ({ onOpenSection, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on Escape or when an overlay opens / viewport grows.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = () => {
      if (desktopQuery.matches) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    desktopQuery.addEventListener?.('change', handleBreakpoint);
    return () => {
      window.removeEventListener('keydown', handleKey);
      desktopQuery.removeEventListener?.('change', handleBreakpoint);
    };
  }, [mobileMenuOpen]);

  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
    if (!muted) sound.playClick(900);
  };

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'work', label: 'PROJECTS' },
    { id: 'thoughts', label: 'RESEARCH' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'certifications', label: 'CERTIFICATIONS' },
    { id: 'contact', label: 'CONTACT' },
  ] as const;

  const handleNavigate = (id: (typeof navItems)[number]['id']) => {
    sound.playClick(850);
    setMobileMenuOpen(false);

    if (id === 'home') {
      scrollToTop(1.2);
      return;
    }
    if (id === 'about' || id === 'contact') {
      onOpenSection(id);
      return;
    }

    const targetMap: Record<'skills' | 'certifications' | 'thoughts' | 'work', string> = {
      skills: 'skills-section',
      certifications: 'certifications-section',
      thoughts: 'research-section',
      work: 'work',
    };
    const el = document.getElementById(targetMap[id]);
    if (el) scrollToTarget(el, { offset: -90, duration: 1.2 });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'py-3.5 bg-black/80 backdrop-blur-md border-b border-white/10'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            sound.playClick(600);
            scrollToTop(1.2);
          }}
          className="group flex items-center gap-2 text-2xl sm:text-3xl font-extrabold tracking-tighter text-white hover:text-[#65FF00] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
          style={{ fontFamily: 'Syne, Inter, sans-serif' }}
        >
          <span>{SITE_CONFIG.brandName}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#65FF00] scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 origin-center" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative text-[11px] xl:text-xs font-bold tracking-[0.12em] xl:tracking-[0.16em] uppercase transition-colors duration-200 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] ${
                  isActive ? 'text-[#65FF00]' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 bottom-0 h-[2px] w-full bg-[#65FF00] origin-left transition-transform duration-300 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}

          {/* Direct Resume Link */}
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-1.5 text-xs lg:text-[13px] font-bold tracking-[0.16em] uppercase text-white/70 hover:text-[#65FF00] transition-colors duration-200 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
          >
            <span>RESUME</span>
            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleSound}
            title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
            className="flex items-center gap-2 pl-4 border-l border-white/20 text-xs font-mono text-white/60 hover:text-[#65FF00] active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
          >
            {isMuted ? (
              <>
                <VolumeX size={14} />
                <span className="hidden xl:inline text-[11px] tracking-widest uppercase">SOUND OFF</span>
              </>
            ) : (
              <>
                <Volume2 size={14} className="text-[#65FF00]" />
                <span className="hidden xl:inline text-[11px] tracking-widest text-[#65FF00] uppercase">SOUND ON</span>
              </>
            )}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={handleToggleSound}
            className="p-2 text-white/70 hover:text-white active:scale-90 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
            aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-[#65FF00]" />}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.playClick(750);
              setMobileMenuOpen((open) => !open);
            }}
            className="p-2 text-white hover:text-[#65FF00] active:scale-90 transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -60, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="inline-flex"
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ opacity: 0, rotate: 60, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -60, scale: 0.8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="inline-flex"
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: EASE_OUT }}
            className="lg:hidden overflow-hidden bg-black/95 border-b border-white/10 backdrop-blur-xl"
          >
            <motion.div
              variants={menuList}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="px-6 py-6 flex flex-col gap-4"
            >
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  variants={menuItem}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNavigate(item.id)}
                  className={`text-left text-lg font-bold tracking-widest uppercase py-2 hover:text-[#65FF00] border-b border-white/5 transition-colors duration-200 focus:outline-none focus-visible:text-[#65FF00] ${
                    activeSection === item.id ? 'text-[#65FF00]' : 'text-white'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.a
                variants={menuItem}
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center justify-between text-lg font-bold tracking-widest uppercase py-2 text-[#65FF00] border-b border-white/5"
              >
                <span>RESUME (PDF)</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
