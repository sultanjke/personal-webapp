"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";

// An element that fades up out of a slight blur (like BlurReveal) the first time it scrolls into view, `delay`
// seconds late, so elements that arrive together appear one after another. `blur={false}` skips the blur, for
// elements whose own CSS uses `filter` (the animation would override it). With reduced motion it's shown as is.
//
// The animation is a CSS transition (.scroll-reveal in styles/globals.css), started by the page's reveal script
// (REVEAL_SCRIPT in reveal-script.ts, inlined by the root layout), so content on screen appears without waiting for
// React, and sections you scroll past are shown at once instead of waiting, blank, until you scroll back. Phones and
// tablets skip the blur: a blurred card is a large offscreen surface, and a fast swipe through a section reveals
// several at once, which is what made iOS Safari run out of memory. The script sets data-revealed on the element
// before React hydrates, hence suppressHydrationWarning.
type ScrollRevealProps = {
  as?: "div" | "li" | "ul" | "h2" | "p";
  delay?: number;
  blur?: boolean;
  className?: string;
  id?: string;
  role?: string;
  children: ReactNode;
};

type RevealWindow = Window & { __reveal?: (element: Element) => void; __revealStart?: () => void };

/**
 * Has the page's reveal script reveal `element` when it scrolls into view (shown at once if the script didn't run),
 * and starts the reveals if they're still waiting for the fonts: never later than hydration.
 */
export function revealOnScroll(element: Element) {
  const page = window as RevealWindow;
  if (!page.__reveal) {
    element.setAttribute("data-revealed", "instant");
    return;
  }
  page.__reveal(element);
  page.__revealStart?.();
}

export function ScrollReveal({ as = "div", delay = 0, blur = true, className, children, ...rest }: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (ref.current) revealOnScroll(ref.current);
  }, []);
  const Tag = as as "div";
  return (
    <Tag
      {...rest}
      ref={ref as RefObject<HTMLDivElement>}
      className={className ? `scroll-reveal ${className}` : "scroll-reveal"}
      data-reveal-blur={blur ? "" : undefined}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
      suppressHydrationWarning
    >
      {children}
    </Tag>
  );
}

/** a list item that reveals on scroll (ScrollReveal as an `li`) */
export function ScrollRevealItem(props: Omit<ScrollRevealProps, "as">) {
  return <ScrollReveal as="li" {...props} />;
}

/**
 * A list whose items fade up one after another once `amount` of it is on screen (like the Tools tiles): each item
 * rises 16px, from 96% of its size, over `duration` seconds, `stagger` seconds after the one before (CSS under
 * "Reveal on scroll" in styles/globals.css). Each item needs the `reveal-tile` class and suppressHydrationWarning:
 * the reveal script gives it its place in the stagger (--reveal-i) before React hydrates. The reveal sets the
 * items' `transition`, so a transition of their own goes in `itemTransition` (CSS, e.g. "filter 1s ease").
 */
export function RevealGroup({
  as = "ul",
  amount = 0.2,
  stagger,
  duration,
  ease,
  itemTransition,
  className,
  children,
}: {
  as?: "ul" | "div";
  amount?: number;
  stagger: number;
  duration: number;
  /** a CSS easing function */
  ease: string;
  itemTransition?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (ref.current) revealOnScroll(ref.current);
  }, []);
  const Tag = as as "ul";
  return (
    <Tag
      ref={ref as RefObject<HTMLUListElement>}
      className={className}
      data-reveal-group=""
      data-reveal-amount={amount}
      style={
        {
          "--reveal-stagger": `${stagger}s`,
          "--reveal-duration": `${duration}s`,
          "--reveal-ease": ease,
          "--reveal-item-transition": itemTransition,
        } as CSSProperties
      }
      suppressHydrationWarning
    >
      {children}
    </Tag>
  );
}
