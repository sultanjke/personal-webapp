"use client";

import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { GradientText } from "@/components/ui/gradient-text";
import { Caret } from "@/components/remocn/caret";

// The About Me sentence "...as both a {developer} and {designer}." with its two role words animated once the
// paragraph has scrolled fully into view:
// - Developer, in JetBrains Mono like code, takes its colour letter by letter, like typing, with a blinking
//   text caret after the word;
// - Designer is painted in with shadcn's GradientText, whose gradient then keeps flowing through the word.
// None of it changes the words' size (colour changes, a clip-path overlay), so the paragraph never reflows.
// With reduced motion: final colours, nothing moving.

// Developer's colour (white, against the grey paragraph): the letters fade into it one by one, and the caret uses it
const DEVELOPER_COLOR = "#ffffff";

// when each word starts, after the paragraph comes into view (reading order: Developer, then Designer)
const DEVELOPER_START = 0.15;
const DESIGNER_START = 1.05;

export default function RoleWords({ text, roles }: { text: string; roles: { developer: string; designer: string } }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // the whole paragraph, above the bottom 20% of the screen: the reader has actually scrolled to it
  const inView = useInView(ref, { once: true, amount: "all", margin: "0px 0px -20% 0px" });

  return (
    <p ref={ref}>
      {text
        .split(/(\{developer\}|\{designer\})/)
        .map((part, i) =>
          part === "{developer}" ? (
            <DeveloperWord key={i} word={roles.developer} active={inView} />
          ) : part === "{designer}" ? (
            <DesignerWord key={i} word={roles.designer} active={inView} />
          ) : (
            <Fragment key={i}>{part}</Fragment>
          )
        )}
    </p>
  );
}

/** how far the styled copy is revealed (0-100), as clip-paths for the styled copy and the plain word */
function useReveal() {
  const progress = useMotionValue(0);
  const overlayClip = useTransform(progress, (p) => `inset(-0.2em ${100 - p}% -0.2em -0.2em)`);
  const baseClip = useTransform(progress, (p) => `inset(-0.2em -0.2em -0.2em ${p}%)`);
  return { progress, overlayClip, baseClip };
}

// how long each letter takes to change colour, one after another
const CHAR_STEP = 0.075;

function DeveloperWord({ word, active }: { word: string; active: boolean }) {
  const reduce = useReducedMotion();
  const chars = Array.from(word);

  // in a coding font (.role-developer-mono in globals.css); the letters change colour one by one, like typing
  // (a colour change, so nothing moves), and a text caret blinks right after the word
  return (
    <RoleWord className="role-developer-mono">
      {chars.map((char, i) => (
        <span
          key={i}
          style={{
            color: active ? DEVELOPER_COLOR : undefined,
            transition: "color 0.12s ease-out",
            transitionDelay: active && !reduce ? `${DEVELOPER_START + CHAR_STEP * i}s` : "0s",
          }}
        >
          {char}
        </span>
      ))}
      {/* in the space after the word, positioned outside the text flow so it never moves or spaces out the text;
          a plain square-ended bar, 14px tall (a little under the 16px text) and 1.5px wide; tucked a pixel into the
          last letter's spacing, so it hugs the word */}
      <Caret
        height={14}
        width={1.5}
        radius={0}
        blink={true}
        blinkPerSecond={1}
        color={DEVELOPER_COLOR}
        speed={1}
        style={{
          position: "absolute",
          left: "calc(100% - 1px)",
          top: "50%",
          transform: "translateY(-50%)",
          visibility: active ? "visible" : "hidden",
        }}
      />
    </RoleWord>
  );
}

function DesignerWord({ word, active }: { word: string; active: boolean }) {
  const reduce = useReducedMotion();
  const { progress, overlayClip, baseClip } = useReveal();

  useEffect(() => {
    if (!active) return;
    if (reduce) return progress.set(100);
    const controls = animate(progress, 100, { delay: DESIGNER_START, duration: 0.85, ease: [0.65, 0, 0.35, 1] });
    return () => controls.stop();
  }, [active, reduce, progress]);

  // in the paragraph's own font, like the words around it
  return (
    <RoleWord>
      <motion.span style={{ clipPath: baseClip }}>{word}</motion.span>
      {/* shadcn's GradientText with its default colours, flowing through the word */}
      <motion.span aria-hidden="true" className="absolute inset-0 select-none" style={{ clipPath: overlayClip }}>
        <GradientText text={word} />
      </motion.span>
    </RoleWord>
  );
}

/** the word's box: keeps the plain word's size and holds its effect layers */
function RoleWord({ className = "", children }: { className?: string; children: ReactNode }) {
  return <span className={`relative isolate inline-block whitespace-nowrap ${className}`}>{children}</span>;
}
