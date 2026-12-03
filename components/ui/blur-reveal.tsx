"use client";

// Blur Reveal (shadcn registry), ported to this project: `BlurReveal` keeps the original API and behaviour
// (letter by letter, for a plain string). Changes: `React.JSX` is the global `JSX` (this project's
// @types/react predates React.JSX), and the variants are shared by two additions for text that isn't a
// plain string, such as the hero's individually styled words:
// - `BlurRevealWords`: the container, which staggers its `BlurRevealWord` children;
// - `BlurRevealWord`: one piece (a word, kept whole with its own styling) that blurs up into place.

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import type React from "react";

export interface BlurRevealProps {
  children: string;
  className?: string;
  delay?: number;
  speedReveal?: number;
  speedSegment?: number;
  trigger?: boolean;
  onAnimationComplete?: () => void;
  onAnimationStart?: () => void;
  as?: keyof JSX.IntrinsicElements;
  style?: React.CSSProperties;
  inView?: boolean;
  once?: boolean;
  letterSpacing?: string | number;
}

type Timing = { delay?: number; speedReveal?: number; speedSegment?: number };

/** the container staggers its pieces; each piece fades in from a blur, rising 10px */
function blurRevealVariants({ delay = 0, speedReveal = 1.5, speedSegment = 0.5 }: Timing) {
  const stagger = 0.03 / speedReveal;
  const baseDuration = 0.3 / speedSegment;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
    exit: {
      transition: {
        staggerChildren: stagger,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, filter: "blur(12px)", y: 10 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: baseDuration,
      },
    },
    exit: { opacity: 0, filter: "blur(12px)", y: 10 },
  };

  return { containerVariants, itemVariants };
}

export function BlurReveal({
  children,
  className,
  delay = 0,
  speedReveal = 1.5,
  speedSegment = 0.5,
  trigger = true,
  onAnimationComplete,
  onAnimationStart,
  as = "p",
  style,
  inView = false,
  once = true,
  letterSpacing,
}: BlurRevealProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  const { containerVariants, itemVariants } = blurRevealVariants({ delay, speedReveal, speedSegment });

  return (
    <AnimatePresence mode="popLayout">
      {trigger && (
        <MotionTag
          initial="hidden"
          whileInView={inView ? "visible" : undefined}
          animate={inView ? undefined : "visible"}
          exit="exit"
          variants={containerVariants}
          viewport={{ once }}
          className={className}
          onAnimationComplete={onAnimationComplete}
          onAnimationStart={onAnimationStart}
          style={style}
        >
          <span className="sr-only">{children}</span>
          {children &&
            children.split(" ").map((word, wordIndex, wordsArray) => (
              <span key={`word-${wordIndex}`} className="inline-block whitespace-nowrap" aria-hidden="true">
                {word.split("").map((char, charIndex) => (
                  <motion.span
                    key={`char-${wordIndex}-${charIndex}`}
                    variants={itemVariants}
                    className="inline-block"
                    style={letterSpacing ? { marginRight: letterSpacing } : undefined}
                  >
                    {char}
                  </motion.span>
                ))}
                {wordIndex < wordsArray.length - 1 && (
                  <motion.span key={`space-${wordIndex}`} variants={itemVariants} className="inline-block">
                    &nbsp;
                  </motion.span>
                )}
              </span>
            ))}
        </MotionTag>
      )}
    </AnimatePresence>
  );
}

export default BlurReveal;

/**
 * BlurReveal for text built from styled pieces: wraps them and reveals each `BlurRevealWord` inside, one
 * after another, on mount. The text stays real text for screen readers. With reduced motion it's shown as is.
 */
export function BlurRevealWords({
  as = "p",
  className,
  children,
  ...timing
}: Timing & { as?: keyof JSX.IntrinsicElements; className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;
  const { containerVariants } = blurRevealVariants(timing);
  return (
    <MotionTag initial={reduce ? false : "hidden"} animate="visible" variants={containerVariants} className={className}>
      {children}
    </MotionTag>
  );
}

/** one piece of a `BlurRevealWords`, revealed in its turn; its own styling is untouched */
export function BlurRevealWord({ children, speedSegment }: { children: React.ReactNode; speedSegment?: number }) {
  const { itemVariants } = blurRevealVariants({ speedSegment });
  // drop the filter once revealed: a lingering blur(0px) still costs a compositing layer per word
  const variants: Variants = {
    ...itemVariants,
    visible: { ...(itemVariants.visible as object), transitionEnd: { filter: "none" } },
  };
  return (
    <motion.span variants={variants} className="inline-block">
      {children}
    </motion.span>
  );
}
