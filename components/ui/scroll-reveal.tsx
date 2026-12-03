"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// An element that fades up out of a slight blur (like BlurReveal) the first time it scrolls into view, `delay`
// seconds late, so elements that arrive together appear one after another. `blur={false}` skips the blur, for
// elements whose own CSS uses `filter` (the animation would override it). With reduced motion it's shown as is.
type ScrollRevealProps = {
  as?: "div" | "li" | "ul" | "h2" | "p";
  delay?: number;
  blur?: boolean;
  className?: string;
  id?: string;
  role?: string;
  children: ReactNode;
};

export function ScrollReveal({ as = "div", delay = 0, blur = true, children, ...rest }: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      {...rest}
      initial={reduce ? false : { opacity: 0, y: 24, ...(blur ? { filter: "blur(8px)" } : {}) }}
      whileInView={{
        opacity: 1,
        y: 0,
        // drop the filter once revealed: a lingering blur(0px) keeps a compositing layer around
        ...(blur ? { filter: "blur(0px)", transitionEnd: { filter: "none" } } : {}),
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/** a list item that reveals on scroll (ScrollReveal as an `li`) */
export function ScrollRevealItem(props: Omit<ScrollRevealProps, "as">) {
  return <ScrollReveal as="li" {...props} />;
}
