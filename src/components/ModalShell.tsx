import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { sound } from '../utils/sound';
import { MODAL_BACKDROP, MODAL_PANEL } from '../motion/presets';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  /** Inner layout classes that preserve each overlay's original composition. */
  contentClassName: string;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Shared overlay "page" shell.
 *
 * AnimatePresence lives here (not inside a conditionally mounted modal) so exit
 * animations always play. The backdrop and the scrolling panel animate
 * independently for a layered, cinematic transition. Opens at the top, traps
 * keyboard focus while open, and restores focus to the trigger on close.
 */
export const ModalShell: React.FC<ModalShellProps> = ({
  isOpen,
  onClose,
  labelledBy,
  contentClassName,
  children,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const root = rootRef.current;
    const scrollEl = scrollRef.current;
    if (scrollEl) scrollEl.scrollTop = 0;

    // Wait one frame so AnimatePresence has mounted the overlay before focusing.
    const focusFrame = window.requestAnimationFrame(() => {
      const dialogs = root?.querySelectorAll<HTMLElement>('[role="dialog"]');
      const target =
        dialogs && dialogs.length > 0 ? dialogs[dialogs.length - 1] : scrollEl;
      target?.focus({ preventScroll: true });
    });

    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || !root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter(
        (el) =>
          el.getClientRects().length > 0 &&
          !el.closest('[inert]') &&
          el.getAttribute('aria-hidden') !== 'true'
      );

      if (focusable.length === 0) {
        event.preventDefault();
        root.focus({ preventScroll: true });
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !root.contains(active)) {
          event.preventDefault();
          last.focus({ preventScroll: true });
        }
      } else if (active === last || !root.contains(active)) {
        event.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', handleTab);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleTab);

      const previous = previousFocusRef.current;
      if (previous && document.contains(previous)) {
        previous.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-root"
          ref={rootRef}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50"
        >
          {/* Layered backdrop: dim + blur fades independently of the content panel */}
          <motion.div
            variants={MODAL_BACKDROP}
            aria-hidden="true"
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          />

          {/* Scrolling overlay page */}
          <motion.div
            ref={scrollRef}
            variants={MODAL_PANEL}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            data-lenis-prevent="true"
            tabIndex={-1}
            style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
            className="relative h-full w-full overflow-y-auto overscroll-contain focus:outline-none"
          >
            <div className={contentClassName}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface ModalCloseButtonProps {
  onClose: () => void;
  label: string;
}

/** Shared close control with the original hover rotation + a soft press state. */
export const ModalCloseButton: React.FC<ModalCloseButtonProps> = ({ onClose, label }) => (
  <button
    type="button"
    onClick={() => {
      sound.playClick(600);
      onClose();
    }}
    aria-label={label}
    className="p-3 text-white/70 hover:text-[#65FF00] hover:rotate-90 active:scale-90 transition-all duration-300 shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#65FF00]"
  >
    <X size={28} />
  </button>
);
