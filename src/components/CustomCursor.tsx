import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'inspect' | 'view'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  // Glycerin liquid physics - calm, smooth, silky lag
  const springConfig = { damping: 30, stiffness: 180, mass: 1.1 };
  const smoothX = useSpring(-100, springConfig);
  const smoothY = useSpring(-100, springConfig);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      smoothX.set(e.clientX);
      smoothY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check if hovering an artwork card
      const isCard = target.closest('.group') && (target.closest('img') || target.tagName === 'IMG' || target.closest('[data-cursor="inspect"]'));
      if (isCard) {
        setCursorType('inspect');
        setCursorLabel('VIEW [✦]');
        return;
      }

      // Check if hovering clickable button or link
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.getAttribute('role') === 'button';

      if (isClickable) {
        setCursorType('pointer');
        setCursorLabel('');
        return;
      }

      setCursorType('default');
      setCursorLabel('');
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [smoothX, smoothY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-100 overflow-hidden select-none">
      {/* 1. Pinpoint Center Dot */}
      <div
        className={`fixed w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
          cursorType === 'inspect'
            ? 'opacity-0'
            : cursorType === 'pointer'
            ? 'bg-[#65FF00] scale-125'
            : 'bg-white/90'
        }`}
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          mixBlendMode: 'difference',
        }}
      />

      {/* 2. Trailing Morphing Ring with soft liquid ease */}
      <motion.div
        className={`fixed -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-mono text-[9px] font-semibold tracking-[0.25em] uppercase transition-all duration-500 ease-out ${
          cursorType === 'inspect'
            ? 'w-24 h-8 rounded-full bg-[#65FF00] text-black border border-black shadow-2xl'
            : cursorType === 'pointer'
            ? 'w-11 h-11 rounded-full border border-[#65FF00]/60 bg-[#65FF00]/[0.08]'
            : 'w-8 h-8 rounded-full border border-white/30'
        }`}
        style={{
          left: reduceMotion ? pos.x : smoothX,
          top: reduceMotion ? pos.y : smoothY,
          mixBlendMode: cursorType === 'inspect' ? 'normal' : 'difference',
        }}
      >
        {cursorType === 'inspect' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="tracking-[0.2em]"
          >
            {cursorLabel}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
};
