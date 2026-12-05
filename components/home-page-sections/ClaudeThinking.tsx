"use client";

// An easter egg in the footer: a phrase ("Seasoning...") as Claude Code shows it while thinking, with the same
// spinner glyph in front. Every few seconds it moves on like a carousel through Claude Code's other thinking words:
// the current word floats up and disappears, and the next one rises into its place. It only runs while it's on
// screen; with reduced motion it stays still. Screen readers get just the
// phrase. In Claude Code's terminal look: `.claude-thinking-font` (globals.css).

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { TextShimmer } from "@/components/ui/shimmer-text";
import { CLAUDE_THINKING_WORDS as WORDS } from "@/constants/CLAUDE_THINKING_WORDS";

// Claude Code's spinner (outside Ghostty): these glyphs forward, then back. U+FE0E keeps each a text glyph, not
// an emoji.
const GLYPHS = ["·", "✢", "*", "✶", "✻", "✽"].map((g) => `${g}︎`);
const FRAMES = [...GLYPHS, ...[...GLYPHS].reverse()];
const FRAME_MS = 120;

// how often the carousel moves on, and the movement's timing
const SWITCH_MS = 2400;
const MOVE = { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const;

/**
 * the spinner glyph, cycling while any of it is on screen (elsewhere it would re-render the footer 8 times a second
 * for nobody); in a fixed-width box so the text after it doesn't shift between glyphs
 */
function SpinnerGlyph() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const onScreen = useInView(ref);
  const [frame, setFrame] = useState(1);
  useEffect(() => {
    if (reduce || !onScreen) return;
    const timer = window.setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => window.clearInterval(timer);
  }, [reduce, onScreen]);
  return (
    <span ref={ref} className="claude-thinking-glyph">
      {FRAMES[reduce ? 1 : frame]}
    </span>
  );
}

/**
 * The thinking line, in `className`'s box (which also sets the font size). After the phrase it cycles from the
 * word after the phrase's own word (alphabetically, wrapping around), or from the first word when the phrase
 * isn't one of them.
 */
export function ClaudeThinking({ phrase, className = "" }: { phrase: string; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const word = phrase.replace(/[.…\s]+$/, "").toLowerCase();
  const first = WORDS.findIndex((w) => w.toLowerCase() === word) + 1;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const timer = window.setInterval(() => setStep((s) => s + 1), SWITCH_MS);
    return () => window.clearInterval(timer);
  }, [reduce, inView]);

  const at = (i: number) => WORDS[(first + i) % WORDS.length];
  const top = step === 0 ? phrase : `${at(step - 1)}…`;

  return (
    <div ref={ref} className={className}>
      <span className="sr-only">{phrase}</span>
      <span aria-hidden="true" className="claude-thinking-font flex items-center gap-2 leading-[1.5em]">
        <SpinnerGlyph />
        {/* the old word floats up and fades while the new one rises in from below */}
        <span className="relative grow h-[1.5em]">
          <AnimatePresence initial={false}>
            <motion.span
              key={top}
              className="absolute left-0 top-0 whitespace-nowrap"
              initial={{ y: "1em", opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
              exit={{ y: "-1em", opacity: 0, filter: "blur(4px)" }}
              transition={MOVE}
            >
              <TextShimmer as="span" className="claude-thinking-shimmer" duration={2.2} spread={2}>
                {top}
              </TextShimmer>
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </div>
  );
}
