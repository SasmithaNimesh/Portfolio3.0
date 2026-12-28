import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { sound } from '../utils/sound';
import { SITE_CONFIG } from '../data/siteConfig';
import { SplitLines } from './TextReveal';
import { Magnetic } from './Magnetic';
import { EASE_OUT, VIEWPORT_ONCE } from '../motion/presets';

interface HeadHeroProps {
  onOpenSection: (section: 'work' | 'contact') => void;
  /** True once the intro overlay has handed off (or was skipped). */
  ready: boolean;
}

export const HeadHero: React.FC<HeadHeroProps> = ({ onOpenSection, ready }) => {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const reduceMotion = useReducedMotion();

  // Reduced-motion visitors get the static fallback without fetching the video.
  const allowVideo =
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gentle parallax for the hero text (independent of the background video)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -60]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 50, damping: 28, mass: 1.2 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  const ambientX = useTransform(springX, [-0.5, 0.5], reduceMotion ? ['0px', '0px'] : ['-10px', '10px']);
  const ambientY = useTransform(springY, [-0.5, 0.5], reduceMotion ? ['0px', '0px'] : ['-8px', '8px']);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  useEffect(() => {
    if (!allowVideo) return;
    const video = videoRef.current;
    if (!video) return;

    // Muted is required for reliable autoplay across desktop and mobile browsers.
    // Playback is intentionally started once on mount and is never looped,
    // resumed, or rewound by scrolling, section changes, or in-page navigation.
    video.muted = true;
    video.loop = false;
    video.currentTime = 0;

    let cancelled = false;
    const attempt = video.play();
    if (attempt) {
      attempt.catch((error: DOMException) => {
        // Ignore aborts caused by React StrictMode remount; only real
        // autoplay blocks should trigger the static fallback.
        if (cancelled || error?.name === 'AbortError') return;
        setVideoFailed(true);
        setVideoReady(false);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [allowVideo]);

  /* Coordinated hero copy entrance, released as the intro overlay lifts. */
  const copyContainer: Variants = {
    hidden: {},
    visible: {
      transition: { delayChildren: 0.06, staggerChildren: 0.11 },
    },
  };
  const copyItem: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } },
      }
    : {
        hidden: { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT } },
      };
  const titleItem: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.35, ease: EASE_OUT } },
      }
    : {
        hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 1.05, ease: EASE_OUT },
        },
      };

  return (
    <div className="relative w-full bg-transparent">
      {/* FULL-SCREEN HERO VIDEO WITH STATIC FALLBACK */}
      <section
        ref={heroRef}
        id="home"
        onMouseMove={handleMouseMove}
        className="relative min-h-[100dvh] w-full flex items-end lg:items-center px-6 sm:px-10 lg:px-14 pt-28 pb-16 overflow-hidden select-none bg-black"
      >
        <div className="absolute inset-0 overflow-hidden bg-black pointer-events-none">
          {/* Exact final-frame fallback keeps the hero cinematic after playback. */}
          <img
            src="/images/landing-cinematic-final.webp"
            alt={SITE_CONFIG.heroImageAlt}
            className="landing-hero-media absolute inset-0 h-full w-full object-cover"
          />
          {allowVideo && !videoFailed && (
            <video
              ref={videoRef}
              src="/videos/landing-hero.mp4"
              poster="/images/landing-cinematic-final.webp"
              autoPlay
              loop={false}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              onLoadedData={() => {
                const attempt = videoRef.current?.play();
                if (attempt) attempt.catch(() => undefined);
              }}
              onPlaying={() => {
                setVideoReady(true);
                setVideoFailed(false);
              }}
              onEnded={() => {
                const video = videoRef.current;
                if (video) {
                  video.pause();
                  video.loop = false;
                }
                setVideoReady(true);
              }}
              onError={() => {
                setVideoFailed(true);
                setVideoReady(false);
              }}
              className={`landing-hero-media absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle dark overlay & existing left-side scrim for hero copy legibility */}
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent w-full lg:w-[60%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />
          {/* Extra lower scrim on narrow screens so hero copy never obscures the person */}
          <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/95 via-black/55 to-transparent lg:hidden" />
          <motion.div
            style={{ x: ambientX, y: ambientY }}
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[#65FF00]/[0.03] blur-[160px]"
          />
          {/* Architectural hairline grid — existing UI detail */}
          <div className="absolute inset-0 px-6 sm:px-10 lg:px-14 grid grid-cols-4 gap-0 pointer-events-none">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="relative h-full">
                <div className="absolute top-24 bottom-6 left-0 w-[1px] bg-white/[0.05]" />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          style={{ y: heroTextY }}
          className="max-w-[540px] lg:max-w-[560px] relative z-10"
        >
          <motion.div
            variants={copyContainer}
            initial="hidden"
            animate={ready ? 'visible' : 'hidden'}
          >
            <motion.div
              variants={copyItem}
              className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#65FF00] mb-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#65FF00] shadow-[0_0_10px_#65FF00]" />
              <span>SN // PERSONAL PORTFOLIO</span>
            </motion.div>

            <motion.div variants={copyItem}>
              <h2
                className="text-lg sm:text-2xl font-extrabold tracking-[0.18em] uppercase text-white/95"
                style={{ fontFamily: 'Syne, Inter, sans-serif' }}
              >
                {SITE_CONFIG.name}
              </h2>
              <p className="mt-2 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/55">
                Computer Science | Artificial Intelligence
              </p>
            </motion.div>

            <motion.h1
              variants={titleItem}
              className="mt-7 sm:mt-9 text-[clamp(1.5rem,7.6vw,2.25rem)] sm:text-5xl lg:text-[64px] xl:text-[72px] font-extrabold leading-[1.02] tracking-tight text-white"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            >
              Building Intelligent Experiences Through Code.
            </motion.h1>

            <motion.p
              variants={copyItem}
              className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-white/70"
            >
              Computer Science undergraduate passionate about Artificial Intelligence,
              software engineering, computer vision, and creating meaningful digital experiences.
            </motion.p>

            <motion.div
              variants={copyItem}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Magnetic max={6} strength={0.2}>
                <button
                  onClick={() => {
                    sound.playClick(850);
                    onOpenSection('work');
                  }}
                  className="group inline-flex items-center gap-3 bg-[#65FF00] text-black px-6 sm:px-7 py-3.5 sm:py-4 font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase hover:bg-white active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </Magnetic>
              <Magnetic max={6} strength={0.2}>
                <button
                  onClick={() => {
                    sound.playClick(850);
                    onOpenSection('contact');
                  }}
                  className="group inline-flex items-center gap-3 border border-white/30 text-white px-6 sm:px-7 py-3.5 sm:py-4 font-mono text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase hover:border-[#65FF00] hover:text-[#65FF00] hover:bg-[#65FF00]/[0.06] active:scale-[0.98] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#65FF00]"
                >
                  <span>Let&apos;s Connect</span>
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: ready ? 0.7 : 0, ease: EASE_OUT }}
          className="absolute bottom-7 left-6 sm:left-10 lg:left-14 z-10 flex items-center gap-4 font-mono pointer-events-none"
        >
          <div className="space-y-0.5">
            <div className="text-white/60 text-xs font-bold tracking-widest">IDX/{SITE_CONFIG.initials}</div>
            <div className="text-[#65FF00] font-black tracking-widest text-sm">2026</div>
          </div>
        </motion.div>
      </section>

      {/* BROUGHT TOTALLY DOWN: MANIFESTO & CREATOR CREDENTIALS (existing section) */}
      <section className="relative z-10 w-full bg-black border-b border-white/10 py-16 sm:py-20 px-6 sm:px-10 lg:px-14">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="w-full min-w-0 lg:flex-1 lg:max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="font-mono text-xs text-[#65FF00] tracking-[0.3em] uppercase block mb-3"
            >
              CREATOR MANIFESTO // 01
            </motion.span>
            <SplitLines
              tag="h2"
              mode="lines"
              lines={[
                { text: SITE_CONFIG.manifesto.heroHeadlinePart1, className: 'text-[#65FF00]' },
                { text: SITE_CONFIG.manifesto.heroHeadlinePart2 },
                { text: SITE_CONFIG.manifesto.heroHeadlinePart3 },
              ]}
              className="text-[clamp(1.3rem,5.5vw,2.75rem)] md:text-[clamp(1.5rem,3.2vw,3rem)] lg:text-[clamp(2rem,3.2vw,3.375rem)] font-black uppercase tracking-tight leading-[0.92] text-white"
              style={{ fontFamily: 'Syne, Inter, sans-serif' }}
            />
          </div>

          <div className="relative group overflow-hidden w-full max-w-md lg:shrink-0">
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.04, 1], y: [0, -4, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { repeat: Infinity, duration: 8, ease: 'easeInOut' }
              }
              className="absolute inset-0 z-0 pointer-events-none opacity-25 group-hover:opacity-40 transition-opacity duration-700 overflow-hidden"
            >
              <img
                src="/assets/paris.jpg"
                alt={SITE_CONFIG.name}
                className="w-full h-full object-cover object-[center_20%] grayscale contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/80" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
              className="relative z-10 flex items-center gap-4 sm:gap-5 p-5 sm:p-6 bg-black/60 backdrop-blur-sm border border-white/10 hover:border-[#65FF00]/50 transition-all duration-500 shadow-2xl"
            >
              <div className="w-1.5 h-14 bg-[#65FF00] shadow-[0_0_12px_#65FF00]" />
              <div>
                <div className="text-[clamp(0.95rem,4.2vw,1.25rem)] whitespace-nowrap font-black tracking-wider text-[#65FF00] uppercase font-mono">
                  {SITE_CONFIG.name}
                </div>
                <div className="text-xs font-mono tracking-[0.25em] text-white/80 uppercase mt-0.5">
                  {SITE_CONFIG.role}
                </div>
                <div className="text-[10px] font-mono tracking-wider text-white/40 uppercase mt-1">
                  {SITE_CONFIG.distinction}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
