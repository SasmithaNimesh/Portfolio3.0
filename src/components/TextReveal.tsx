import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { EASE_OUT } from '../motion/presets';

type RevealTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
export type RevealMode = 'lines' | 'words' | 'chars';

export interface RevealLine {
  text: string;
  className?: string;
}

interface SplitLinesProps {
  lines: RevealLine[];
  tag?: RevealTag;
  className?: string;
  style?: React.CSSProperties;
  /** Mask a whole line, stagger words, or stagger characters. */
  mode?: RevealMode;
  delay?: number;
  duration?: number;
  stagger?: number;
  /** Controlled playback (for the hero after the intro). Omit to trigger in view. */
  play?: boolean;
  once?: boolean;
  amount?: number;
}

const DEFAULT_STAGGER: Record<RevealMode, number> = {
  lines: 0.1,
  words: 0.04,
  chars: 0.028,
};

/**
 * The core masked-typography primitive. Text sits inside overflow-hidden masks
 * and rises into place with a soft blur/rotation settle. All three modes share
 * the same timing curves so headings across the site feel like one system.
 */
export const SplitLines: React.FC<SplitLinesProps> = ({
  lines,
  tag = 'div',
  className = '',
  style,
  mode = 'lines',
  delay = 0,
  duration = 0.9,
  stagger,
  play,
  once = true,
  amount = 0.2,
}) => {
  const reduceMotion = useReducedMotion();
  const Tag = motion[tag] as typeof motion.div;
  const childStagger = stagger ?? DEFAULT_STAGGER[mode];

  if (reduceMotion) {
    return (
      <Tag className={className} style={style}>
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className={`block ${line.className ?? ''}`}>
            {line.text}
          </span>
        ))}
      </Tag>
    );
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: childStagger,
      },
    },
  };

  const maskedItemVariants: Variants = {
    hidden: { y: '118%', opacity: 0, rotateZ: 0.7, filter: 'blur(5px)' },
    visible: {
      y: '0%',
      opacity: 1,
      rotateZ: 0,
      filter: 'blur(0px)',
      transition: { duration, ease: EASE_OUT },
    },
  };

  const charVariants: Variants = {
    hidden: { y: '112%', opacity: 0, filter: 'blur(3px)' },
    visible: {
      y: '0%',
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: Math.min(duration, 0.8), ease: EASE_OUT },
    },
  };

  const isControlled = typeof play === 'boolean';

  return (
    <Tag
      variants={containerVariants}
      initial="hidden"
      animate={isControlled ? (play ? 'visible' : 'hidden') : undefined}
      whileInView={isControlled ? undefined : 'visible'}
      viewport={
        isControlled
          ? undefined
          : { once, amount, margin: '0px 0px -6% 0px' }
      }
      className={className}
      style={style}
    >
      {lines.map((line, lineIndex) => {
        if (mode === 'lines') {
          return (
            <span key={lineIndex} className="block overflow-hidden py-1">
              <motion.span
                variants={maskedItemVariants}
                className={`block will-change-transform ${line.className ?? ''}`}
              >
                {line.text}
              </motion.span>
            </span>
          );
        }

        if (mode === 'chars') {
          return (
            <span key={lineIndex} className={`block ${line.className ?? ''}`}>
              {Array.from(line.text).map((char, charIndex) =>
                char === ' ' ? (
                  <span key={charIndex} className="inline-block">
                    &nbsp;
                  </span>
                ) : (
                  <span
                    key={charIndex}
                    className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
                  >
                    <motion.span
                      variants={charVariants}
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </motion.span>
                  </span>
                )
              )}
            </span>
          );
        }

        const words = line.text.split(' ');
        return (
          <span key={lineIndex} className={`block ${line.className ?? ''}`}>
            {words.map((word, wordIndex) => (
              <React.Fragment key={wordIndex}>
                {wordIndex > 0 && ' '}
                <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                  <motion.span
                    variants={maskedItemVariants}
                    className="inline-block will-change-transform"
                  >
                    {word}
                  </motion.span>
                </span>
              </React.Fragment>
            ))}
          </span>
        );
      })}
    </Tag>
  );
};

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  tag?: RevealTag;
  style?: React.CSSProperties;
  mode?: RevealMode;
  stagger?: number;
  play?: boolean;
  once?: boolean;
  amount?: number;
}

/** Backwards-compatible wrapper: pass a string, optionally choose line/word/char mode. */
export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  mode = 'lines',
  once = true,
  amount = 0.2,
  ...rest
}) => (
  <SplitLines
    lines={children.split('\n').map((text) => ({ text }))}
    mode={mode}
    once={once}
    amount={amount}
    {...rest}
  />
);
