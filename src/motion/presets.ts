import type { Transition, Variants } from 'framer-motion';

/**
 * Shared motion language for the portfolio.
 * One set of curves keeps every reveal, hover, and overlay feeling related.
 */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN: [number, number, number, number] = [0.7, 0, 0.84, 0];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export const SPRING_UI: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};

/** Reveals fire once, slightly before the element fully enters the viewport. */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
  margin: '0px 0px -6% 0px',
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const stagger = (staggerChildren = 0.07, delayChildren = 0.04): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

/** Soft lift used on cards and interactive surfaces. */
export const CARD_HOVER = {
  y: -5,
  transition: { duration: 0.28, ease: EASE_OUT },
};

/* ── Overlay "pages" (About, Research, Contact, Projects) ───────────── */

/** Dimmed, blurred backdrop: fades first on entry, lingers slightly on exit. */
export const MODAL_BACKDROP: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.32, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_IN, delay: 0.06 },
  },
};

/** The scrolling overlay surface that carries the page-like content. */
export const MODAL_PANEL: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.56,
      ease: EASE_OUT,
      delayChildren: 0.1,
      staggerChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 18,
    scale: 0.995,
    transition: { duration: 0.26, ease: EASE_IN },
  },
};

/** Staggered content blocks inside an overlay. */
export const MODAL_ITEM: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.16, ease: EASE_IN },
  },
};

/** Nested detail layer inside an overlay (e.g. a single project specimen). */
export const DETAIL_BACKDROP: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.26, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_IN, delay: 0.05 } },
};

export const DETAIL_PANEL: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.975 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.46,
      ease: EASE_OUT,
      delayChildren: 0.08,
      staggerChildren: 0.045,
    },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.985,
    transition: { duration: 0.22, ease: EASE_IN },
  },
};
