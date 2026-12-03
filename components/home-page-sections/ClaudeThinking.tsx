"use client";

// An easter egg for the Projects call-to-action card: its phrase ("Seasoning...") as Claude Code shows it while
// thinking, with the same spinner glyph in front, and under it Claude Code's other thinking words running down
// the card, fading and blurring away. Every few seconds it moves on like a carousel: the phrase floats up and
// disappears, the first word below rises into its place, and the list slides up a line. It only runs while the
// card is on screen; with reduced motion it stays still. Screen readers get just the phrase. In Claude Code's
// terminal look: `.claude-thinking-font` (globals.css).

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { TextShimmer } from "@/components/ui/shimmer-text";
import { CLAUDE_THINKING_WORDS as WORDS } from "@/constants/CLAUDE_THINKING_WORDS";

// Claude Code's spinner (outside Ghostty): these glyphs forward, then back. U+FE0E keeps each a text glyph, not
// an emoji.
const GLYPHS = ["·", "✢", "*", "✶", "✻", "✽"].map((g) => `${g}︎`);
const FRAMES = [...GLYPHS, ...[...GLYPHS].reverse()];
const FRAME_MS = 120;

// how often the carousel moves on, how many list lines are drawn (the rest would be faded out by the list's
// mask anyway) and the movement's timing
const SWITCH_MS = 2400;
const VISIBLE_LINES = 14;
const MOVE = { duration: 0.6, ease: [0.22, 1, 0.36, 1] } as const;

/** each list line is a little blurrier than the one above */
const lineBlur = (i: number) => `blur(${(Math.min(i, 15) * 0.22).toFixed(2)}px)`;

/** the spinner glyph, cycling; in a fixed-width box so the text after it doesn't shift between glyphs */
function SpinnerGlyph() {
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState(1);
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), FRAME_MS);
    return () => window.clearInterval(timer);
  }, [reduce]);
  return <span className="claude-thinking-glyph">{FRAMES[reduce ? 1 : frame]}</span>;
}

/**
 * The thinking line (in `className`'s box) and, as a sibling, the list of words under it (`listClassName`,
 * e.g. positioned to run down the card). The list starts from the word after the phrase's own word
 * (alphabetically, wrapping around), or from the first word when the phrase isn't one of them (a translation).
 */
export function ClaudeThinking({
  phrase,
  className = "",
  listClassName = "",
}: {
  phrase: string;
  className?: string;
  listClassName?: string;
}) {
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
  const lines = Array.from({ length: VISIBLE_LINES }, (_, i) => at(step + i));

  return (
    <>
      <div ref={ref} className={className}>
        <span className="sr-only">{phrase}</span>
        <span aria-hidden="true" className="claude-thinking-font flex items-center gap-2 fs-xl leading-[1.5em]">
          <SpinnerGlyph />
          {/* the old phrase floats up and fades while the new one rises in from the list below */}
          <span className="relative grow h-[1.5em]">
            <AnimatePresence initial={false}>
              <motion.span
                key={top}
                className="absolute left-0 top-0 whitespace-nowrap"
                initial={{ y: "1.9em", opacity: 0, filter: "blur(1px)" }}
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
      <ul aria-hidden="true" className={`claude-thinking-font claude-thinking-words ${listClassName}`}>
        {/* popLayout: the line leaving for the top is taken out of the flow at once, so the rest slide up */}
        <AnimatePresence mode="popLayout" initial={false}>
          {lines.map((w, i) => (
            <motion.li
              key={w}
              layout="position"
              initial={{ opacity: 0, filter: lineBlur(i) }}
              animate={{ opacity: 1, filter: lineBlur(i) }}
              exit={{ opacity: 0, y: "-0.8em", filter: "blur(0px)" }}
              transition={MOVE}
            >
              {w}…
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
