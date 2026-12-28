type LenisLike = {
  scrollTo: (target: number | HTMLElement | string, options?: Record<string, unknown>) => void;
  resize?: () => void;
  stop?: () => void;
  start?: () => void;
};

type LenisWindow = Window & { lenis?: LenisLike };

export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const getLenis = (): LenisLike | undefined => {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as LenisWindow).lenis;
};

interface ScrollOptions {
  offset?: number;
  duration?: number;
}

/**
 * Single scroll entry point for navigation. Uses Lenis when present and falls
 * back to instant scrolling for reduced-motion visitors.
 */
export function scrollToTarget(
  target: number | HTMLElement,
  { offset = 0, duration = 1.15 }: ScrollOptions = {}
): void {
  const lenis = getLenis();
  const reduced = prefersReducedMotion();
  if (lenis) {
    lenis.scrollTo(target, reduced ? { offset, immediate: true } : { offset, duration });
    return;
  }

  const top =
    typeof target === 'number'
      ? target
      : target.getBoundingClientRect().top + window.scrollY + offset;

  window.scrollTo({
    top,
    behavior: reduced ? 'auto' : 'smooth',
  });
}

export function scrollToTop(duration = 1.2): void {
  const lenis = getLenis();
  const reduced = prefersReducedMotion();
  if (lenis) {
    lenis.scrollTo(0, reduced ? { immediate: true } : { duration });
    return;
  }
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}
