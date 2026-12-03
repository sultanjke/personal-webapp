// remocn Caret (https://remocn.dev/docs/ui/components/caret), rebuilt for a web page. The original is a
// Remotion component: it blinks by video frame (its @remocn/frame-rate hooks and the `remotion` package),
// which a normal page doesn't have. This one keeps the same props and the same bar, and blinks with a CSS
// animation instead (`.remocn-caret-blink` in styles/globals.css): visible for the first half of each cycle,
// `blinkPerSecond * speed` cycles a second. With prefers-reduced-motion it stays solid.

import type { CSSProperties } from "react";
import { cn } from "@/utils/utils";

export interface CaretProps {
  /** Bar colour. Defaults to the text colour. */
  color?: string;
  /** Bar width in px. */
  width?: number;
  /** Bar height in px. */
  height?: number;
  /** Corner radius in px. */
  radius?: number;
  /** A fixed opacity; when set, the caret doesn't blink. */
  opacity?: number;
  /** Whether the caret blinks (when `opacity` isn't set). */
  blink?: boolean;
  /** Full on/off cycles per second (values <= 0 count as 1). */
  blinkPerSecond?: number;
  /** Multiplies the blink rate: 2 blinks twice as fast. */
  speed?: number;
  /** Left margin in px. */
  marginLeft?: number;
  className?: string;
  /** Merged last, so it overrides the computed styles. */
  style?: CSSProperties;
}

export function Caret({
  color = "currentColor",
  width = 2,
  height = 18,
  radius = 1,
  opacity,
  blink = false,
  blinkPerSecond = 1,
  speed = 1,
  marginLeft = 0,
  className,
  style,
}: CaretProps) {
  const blinking = opacity === undefined && blink;
  const cyclesPerSecond = (blinkPerSecond > 0 ? blinkPerSecond : 1) * (speed > 0 ? speed : 1);
  return (
    <span
      aria-hidden="true"
      className={cn(blinking && "remocn-caret-blink", className)}
      style={
        {
          display: "inline-block",
          flexShrink: 0,
          width,
          height,
          borderRadius: radius,
          background: color,
          opacity: opacity ?? 1,
          marginLeft,
          "--caret-cycle": `${1 / cyclesPerSecond}s`,
          ...style,
        } as CSSProperties
      }
    />
  );
}
