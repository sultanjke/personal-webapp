import type { CSSProperties, ReactNode } from "react";

// BlurReveal's entrance (components/ui/blur-reveal.tsx) for text built from styled pieces, such as the hero's
// individually styled words, done in CSS (.blur-reveal-* under "Reveal on scroll" in styles/globals.css):
// `BlurRevealWords` wraps the pieces and fades in, while each `BlurRevealWord` blurs up into place in its turn.
// Same timing as BlurReveal's: the pieces start `delay` seconds in, 0.03 / `speedReveal` seconds apart, each taking
// 0.3 / `speedSegment` seconds. It plays on load without waiting for React to hydrate, once the fonts are in (the
// reveal script's html.reveal-ready, 1.5 s at most), so the words don't change font halfway. The text stays real
// text for screen readers; with reduced motion it's shown as is.

type Timing = { delay?: number; speedReveal?: number; speedSegment?: number };

/** wraps the `BlurRevealWord` pieces of a text and reveals them one after another on load */
export function BlurRevealWords({
  as = "p",
  delay = 0,
  speedReveal = 1.5,
  speedSegment = 0.5,
  className,
  children,
}: Timing & { as?: "p" | "div" | "h1" | "h2" | "span"; className?: string; children: ReactNode }) {
  const Tag = as as "p";
  const timing = {
    "--blur-reveal-delay": `${delay}s`,
    "--blur-reveal-stagger": `${0.03 / speedReveal}s`,
    "--blur-reveal-duration": `${0.3 / speedSegment}s`,
  } as CSSProperties;
  return (
    <Tag className={className ? `blur-reveal-words ${className}` : "blur-reveal-words"} style={timing}>
      {children}
    </Tag>
  );
}

/** one piece of a `BlurRevealWords`, revealed in its turn (`index`, from 0); its own styling is untouched */
export function BlurRevealWord({ index, children }: { index: number; children: ReactNode }) {
  return (
    <span className="inline-block blur-reveal-word" style={{ "--blur-reveal-i": index } as CSSProperties}>
      {children}
    </span>
  );
}
