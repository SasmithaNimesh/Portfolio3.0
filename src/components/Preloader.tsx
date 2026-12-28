import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: (skipped?: boolean) => void;
}

const NAME = 'SASMITHA NIMESH';
const SUBTITLE = 'COMPUTER SCIENCE | ARTIFICIAL INTELLIGENCE';

/** Subtle drifting dust atmosphere — pure canvas, no external assets. */
const AmbientAtmosphere: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.5 + Math.random() * 1.4,
      speed: 0.00008 + Math.random() * 0.00022,
      drift: (Math.random() - 0.5) * 0.00012,
      alpha: 0.08 + Math.random() * 0.26,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.y -= p.speed;
          p.x += p.drift;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }
        context.beginPath();
        context.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(226, 232, 224, ${p.alpha})`;
        context.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none" />;
};

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [isDone, setIsDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minShowMs = reducedMotion ? 350 : 2400;
    const startedAt = performance.now();
    let rafId = 0;

    const finish = (skipped: boolean) => {
      if (completedRef.current) return;
      completedRef.current = true;
      cancelAnimationFrame(rafId);
      setProgress(1);
      setIsDone(true);
      onComplete(skipped);
    };

    const tick = () => {
      if (completedRef.current) return;
      const elapsed = performance.now() - startedAt;
      setProgress(Math.min(1, elapsed / minShowMs));
      if (elapsed >= minShowMs) {
        finish(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') finish(true);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  const skip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsDone(true);
    onComplete(true);
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] } }}
          className="fixed inset-0 z-[100] bg-black text-white overflow-hidden"
        >
          {/* Ambient lighting & dust */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(101,255,0,0.09) 0%, rgba(255,255,255,0.035) 32%, rgba(0,0,0,0) 68%)',
              filter: 'blur(40px)',
            }}
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <AmbientAtmosphere />

          <div className="relative z-10 absolute inset-0 flex flex-col items-center justify-center px-6">
            {/* SN Monogram — masked reveal with soft light sweep */}
            <div className="relative overflow-hidden px-4">
              <motion.div
                initial={{ clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0, letterSpacing: '-0.04em' }}
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, letterSpacing: '-0.075em' }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
                className="text-[30vw] sm:text-[190px] md:text-[230px] font-extrabold leading-[0.82] select-none"
                style={{
                  fontFamily: 'Syne, Inter, sans-serif',
                  background: 'linear-gradient(180deg, #ffffff 15%, #cfd6cc 62%, #7d877c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                SN
              </motion.div>
              <motion.div
                initial={{ x: '-130%', opacity: 0 }}
                animate={{ x: '130%', opacity: [0, 0.55, 0] }}
                transition={{ duration: 1.25, delay: 0.55, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.28), rgba(101,255,0,0.14), transparent)',
                  transform: 'skewX(-18deg)',
                }}
              />
            </div>

            {/* Hairline divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.95, ease: [0.19, 1, 0.22, 1] }}
              className="mt-6 sm:mt-8 h-px w-24 sm:w-36 origin-center bg-gradient-to-r from-transparent via-[#65FF00]/70 to-transparent"
            />

            {/* Full name — per-letter cinematic reveal */}
            <div className="mt-6 sm:mt-8 flex items-center justify-center gap-[0.22em] overflow-hidden">
              {NAME.split('').map((char, i) => (
                <span key={i} className="overflow-hidden inline-block">
                  <motion.span
                    initial={{ y: '110%', opacity: 0, filter: 'blur(4px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.75,
                      delay: 1.05 + i * 0.032,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                    className="inline-block text-base sm:text-2xl md:text-[30px] font-bold tracking-[0.12em]"
                    style={{ fontFamily: 'Syne, Inter, sans-serif' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                </span>
              ))}
            </div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10, letterSpacing: '0.42em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
              transition={{ duration: 0.9, delay: 1.65, ease: [0.19, 1, 0.22, 1] }}
              className="mt-4 sm:mt-5 font-mono text-[9px] sm:text-[11px] uppercase text-white/55 text-center px-4"
            >
              {SUBTITLE}
            </motion.div>
          </div>

          {/* Intro progress */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute bottom-7 left-6 sm:left-10 flex flex-col gap-2 font-mono text-[9px] sm:text-[10px] tracking-[0.24em] text-white/50 uppercase"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#65FF00] animate-pulse" />
              <span>PREPARING THE EXPERIENCE</span>
              <span className="text-[#65FF00]">{Math.round(progress * 100)}%</span>
            </div>
            <div className="h-[2px] w-40 sm:w-52 bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#65FF00]"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </motion.div>

          {/* Skip Intro */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            onClick={skip}
            className="absolute bottom-7 right-6 sm:right-10 z-10 font-mono text-[10px] tracking-[0.24em] text-white/60 hover:text-[#65FF00] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00] px-2 py-1"
            aria-label="Skip intro"
          >
            SKIP INTRO [ESC]
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
