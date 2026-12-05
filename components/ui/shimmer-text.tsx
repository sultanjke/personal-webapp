"use client";

// Text Shimmer (motion-primitives / shadcn registry), ported to this project: same API, but the Tailwind
// arbitrary-value classes are the plain `.text-shimmer` class in styles/globals.css (with the component's
// dark-mode colours, since the site is dark-only), and `cn` comes from @/utils/utils. The sweep is a CSS animation
// there (the same linear, endlessly repeating move of the background from 100% to 0%), not a motion animation of
// background-position, which ran in JavaScript on every frame, even with the text off screen.

import React from "react";
import { cn } from "@/utils/utils";

export type TextShimmerProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  duration?: number;
  spread?: number;
};

function TextShimmerComponent({
  children,
  as: Component = "p",
  className,
  duration = 2,
  spread = 2,
}: TextShimmerProps) {
  return (
    <Component
      className={cn("text-shimmer", className)}
      style={
        {
          "--spread": `${children.length * spread}px`,
          "--shimmer-duration": `${duration}s`,
          backgroundImage: "var(--bg), linear-gradient(var(--base-color), var(--base-color))",
        } as React.CSSProperties
      }
    >
      {children}
    </Component>
  );
}

export const TextShimmer = React.memo(TextShimmerComponent);
