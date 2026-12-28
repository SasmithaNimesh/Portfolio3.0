import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Copy, Check, Mail, ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/sound';
import { SITE_CONFIG } from '../data/siteConfig';
import { ModalShell, ModalCloseButton } from './ModalShell';
import { EASE_OUT, MODAL_ITEM } from '../motion/presets';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'COMMISSION',
    budget: '$10k - $25k',
    message: ''
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' }) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const handleCopyEmail = () => {
    sound.playClick(950);
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    sound.playThud();
    const subject = encodeURIComponent(`Portfolio inquiry — ${formData.projectType}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nScope: ${formData.projectType}\nBudget: ${formData.budget}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="contact-heading"
      contentClassName="max-w-5xl mx-auto min-h-screen px-6 sm:px-12 py-12 flex flex-col justify-between text-white"
    >
      {/* Header */}
      <motion.div
        variants={MODAL_ITEM}
        className="flex items-center justify-between gap-4 pb-8 border-b border-white/15"
      >
        <div className="min-w-0 flex-1">
          <span className="font-mono text-xs tracking-[0.25em] text-[#65FF00] uppercase block">
            COMMUNICATIONS // DISPATCH & INQUIRY
          </span>
          <h2
            id="contact-heading"
            className="text-[clamp(1rem,5.6vw,2.25rem)] sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white mt-1"
            style={{ fontFamily: 'Syne, Inter, sans-serif' }}
          >
            INITIATE CONTACT
          </h2>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase bg-white/5 px-3 py-1.5 border border-white/10">
            <span>SCROLL / SLIDE DOWN FOR INQUIRY</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[#65FF00]"
            >
              ↓
            </motion.span>
          </div>

          <ModalCloseButton onClose={onClose} label="Close Contact Modal" />
        </div>
      </motion.div>

      {/* Form & Coordinates */}
      <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Direct Info (5 cols) */}
        <motion.div
          variants={MODAL_ITEM}
          className="lg:col-span-5 min-w-0 space-y-8 font-mono text-xs"
        >
          <div>
            <span className="text-white/40 uppercase tracking-widest block mb-2">AVAILABILITY</span>
            <div className="flex items-start gap-2">
              <span className="w-2.5 h-2.5 mt-0.5 shrink-0 rounded-full bg-[#65FF00] animate-ping" />
              <span className="min-w-0 text-[#65FF00] font-bold uppercase tracking-wider break-words">{SITE_CONFIG.availabilityStatus}</span>
            </div>
          </div>

          <div>
            <span className="text-white/40 uppercase tracking-widest block mb-2">DIRECT DISPATCH</span>
            <div className="flex items-center gap-2 p-2.5 sm:gap-3 sm:p-3 bg-white/5 border border-white/15">
              <Mail size={16} className="text-[#65FF00] shrink-0" />
              <span className="min-w-0 flex-1 text-white font-mono text-[10px] sm:text-xs select-all break-all">{SITE_CONFIG.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ml-auto p-1.5 shrink-0 hover:text-[#65FF00] active:scale-90 transition-all duration-200"
                title="Copy Email"
              >
                {copied ? <Check size={16} className="text-[#65FF00]" /> : <Copy size={16} />}
              </button>
            </div>
            <AnimatePresence>
              {copied && (
                <motion.span
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="text-[10px] text-[#65FF00] mt-1 block"
                >
                  COPIED TO CLIPBOARD
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div>
            <span className="text-white/40 uppercase tracking-widest block mb-2">NETWORK COORDINATES</span>
            <div className="flex flex-col gap-2 uppercase tracking-wider text-white/80">
              {SITE_CONFIG.socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-2 border-b border-white/5 hover:text-[#65FF00] transition-colors"
                >
                  <span className="min-w-0 break-words">{s.label}</span>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="text-white/40 uppercase tracking-widest block mb-1">UNIVERSAL CLOCK</span>
            <span className="text-white font-mono text-xs">{currentTime}</span>
          </div>
        </motion.div>

        {/* Right Column: Inquiry Form (7 cols) */}
        <motion.div
          variants={MODAL_ITEM}
          className="lg:col-span-7 min-w-0 bg-white/[0.02] p-5 sm:p-8 border border-white/10"
        >
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="dispatch-success"
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.08 }}
                  className="w-12 h-12 rounded-full border-2 border-[#65FF00] flex items-center justify-center text-[#65FF00]"
                >
                  <Check size={28} />
                </motion.div>
                <h3
                  className="text-[clamp(1rem,5.2vw,1.875rem)] sm:text-3xl font-black uppercase text-white break-words"
                  style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                >
                  DISPATCH TRANSMITTED
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-white/70 max-w-sm">
                  Your inquiry has been logged into Sasmitha&apos;s dispatch queue. A response will be issued within 48 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="dispatch-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">
                    YOUR NAME / ENTITY *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. HANS ULRICH / ARCHIVE CORP"
                    className="w-full bg-black/60 border border-white/20 p-3 font-mono text-xs uppercase text-white focus:border-[#65FF00] focus:ring-1 focus:ring-[#65FF00] focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">
                    RETURN EMAIL COORDINATE *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. CURATOR@FOUNDATION.ORG"
                    className="w-full bg-black/60 border border-white/20 p-3 font-mono text-xs uppercase text-white focus:border-[#65FF00] focus:ring-1 focus:ring-[#65FF00] focus:outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-project-type" className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">
                      SCOPE OF WORK
                    </label>
                    <select
                      id="contact-project-type"
                      value={formData.projectType}
                      onChange={e => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-black border border-white/20 p-3 font-mono text-xs uppercase text-white focus:border-[#65FF00] focus:ring-1 focus:ring-[#65FF00] focus:outline-none transition-all"
                    >
                      <option value="AI_SYSTEM">AI &amp; MACHINE LEARNING SYSTEM</option>
                      <option value="FULLSTACK">FULL-STACK WEB PLATFORM</option>
                      <option value="ROBOTICS">ROBOTICS &amp; IOT HARDWARE</option>
                      <option value="RESEARCH">RESEARCH &amp; ACADEMIC COLLABORATION</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-budget" className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">
                      ESTIMATED ALLOCATION
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={e => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-black border border-white/20 p-3 font-mono text-xs uppercase text-white focus:border-[#65FF00] focus:ring-1 focus:ring-[#65FF00] focus:outline-none transition-all"
                    >
                      <option value="< $10k">&lt; $10,000</option>
                      <option value="$10k - $25k">$10,000 — $25,000</option>
                      <option value="$25k - $50k">$25,000 — $50,000</option>
                      <option value="$50k+">$50,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs uppercase tracking-widest text-white/60 mb-2">
                    INTENTION &amp; DETAILS *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="DESCRIBE THE CORE INQUIRY, TIMELINE, OR COLLABORATIVE INTENTION..."
                    className="w-full bg-black/60 border border-white/20 p-3 font-mono text-xs uppercase text-white focus:border-[#65FF00] focus:ring-1 focus:ring-[#65FF00] focus:outline-none transition-all"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="w-full py-4 bg-[#65FF00] text-black font-mono font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-white transition-colors"
                >
                  <Send size={14} /> TRANSMIT DISPATCH
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        variants={MODAL_ITEM}
        className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-xs text-white/40"
      >
        <span>SECURE PROTOCOL // END-TO-END</span>
        <span className="text-[#65FF00] uppercase">{SITE_CONFIG.name} © 2026</span>
      </motion.div>
    </ModalShell>
  );
};
