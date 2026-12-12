"use client";

// componentry's Signature (https://componentry.dev/docs/components/signature), ported to this project: the same
// pen-drawing effect, on `motion` instead of framer-motion, and on paths prepared ahead of time (constants/
// SIGNATURE.ts) instead of loading a font with opentype.js in the browser. Two kinds of signature:
// - "stroke" (hand-drawn): each pen stroke is drawn along its path, in drawing order;
// - "outline" (letters from a font): each letter's outline is traced as a thin stroke, one letter after another,
//   while a mask made of thick strokes along the same outlines lets the solid fill appear only where the "pen" has
//   passed, as in the original.
// It draws on mount, or with `inView` once it's scrolled into view. With reduced motion it shows the finished
// signature at once.

import { useId } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/utils/utils";
import type { SignatureData } from "@/constants/SIGNATURE";

export interface SignatureProps {
  signature: SignatureData;
  /** stroke and fill colour */
  color?: string;
  /** the visible pen line's width in px (default: the signature's own); on an outline signature it stays on the
   *  letters' edges, so it also sets how bold they look */
  strokeWidth?: number;
  /** seconds to draw each pen stroke (stroke) or each letter (outline) */
  duration?: number;
  /** seconds before the first one starts */
  delay?: number;
  /** seconds between the starts of two strokes or letters */
  stagger?: number;
  /** draw once it's scrolled into view (fully, above the bottom 15% of the screen) instead of on mount */
  inView?: boolean;
  className?: string;
}

const variants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

export function Signature({
  signature,
  color = "currentColor",
  strokeWidth = signature.strokeWidth,
  duration = signature.kind === "stroke" ? 2.4 : 1.5,
  delay = 0,
  stagger = 0.2,
  inView = false,
  className,
}: SignatureProps) {
  const reduce = useReducedMotion();
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;
  const { width, height, paths } = signature;

  const transition = (i: number) => ({
    pathLength: { delay: delay + i * stagger, duration, ease: "easeInOut" as const },
    opacity: { delay: delay + i * stagger + 0.01, duration: 0.01 },
  });

  return (
    <motion.svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      role="img"
      aria-label={signature.text}
      className={cn("overflow-visible", className)}
      initial={reduce ? false : "hidden"}
      animate={reduce || !inView ? "visible" : undefined}
      whileInView={!reduce && inView ? "visible" : undefined}
      viewport={{ once: true, amount: "all", margin: "0px 0px -15% 0px" }}
    >
      {signature.kind === "stroke" ? (
        paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={variants}
            transition={transition(i)}
          />
        ))
      ) : (
        <>
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              {paths.map((d, i) => (
                <motion.path
                  key={i}
                  d={d}
                  stroke="white"
                  strokeWidth={signature.fontSize * 0.22}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  variants={variants}
                  transition={transition(i)}
                />
              ))}
            </mask>
          </defs>

          {/* the pen's line along each outline */}
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="butt"
              strokeLinejoin="round"
              variants={variants}
              transition={transition(i)}
            />
          ))}

          <g mask={`url(#${maskId})`}>
            {paths.map((d, i) => (
              <path key={i} d={d} fill={color} />
            ))}
          </g>
        </>
      )}
    </motion.svg>
  );
}
