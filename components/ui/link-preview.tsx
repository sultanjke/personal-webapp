"use client";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

import { encode } from "qss";
import React from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

import { cn } from "@/utils/utils";

// Without `url` (static previews only) the trigger is a <button>, so it can open
// something in-page; the ref and any extra props are forwarded to the trigger,
// which lets it be wrapped by another asChild trigger (e.g. a dialog).
type LinkPreviewProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  children: React.ReactNode;
  className?: string;
  width?: number;
  height?: number;
  quality?: number;
  layout?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
} & ({ isStatic: true; imageSrc: string; url?: string } | { isStatic?: false; imageSrc?: never; url: string });

export const LinkPreview = React.forwardRef<HTMLElement, LinkPreviewProps>(function LinkPreview(
  {
    children,
    url,
    className,
    width = 200,
    height = 125,
    quality = 50,
    layout = "fixed",
    isStatic = false,
    imageSrc = "",
    target = "_blank",
    rel = "noreferrer",
    ...triggerProps
  },
  ref
) {
  let src;
  if (!isStatic) {
    const params = encode({
      url,
      screenshot: true,
      meta: false,
      embed: "screenshot.url",
      colorScheme: "dark",
      "viewport.isMobile": true,
      "viewport.deviceScaleFactor": 1,
      "viewport.width": width * 3,
      "viewport.height": height * 3,
    });
    src = `https://api.microlink.io/?${params}`;
  } else {
    src = imageSrc;
  }

  const [isOpen, setOpen] = React.useState(false);

  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);

  const translateX = useSpring(x, springConfig);

  const handleMouseMove = (event: any) => {
    const targetRect = event.target.getBoundingClientRect();
    const eventOffsetX = event.clientX - targetRect.left;
    const offsetFromCenter = (eventOffsetX - targetRect.width / 2) / 2; // Reduce the effect to make it subtle
    x.set(offsetFromCenter);
  };

  return (
    <>
      {isMounted ? (
        <div className="hidden">
          <img src={src} width={width} height={height} alt="hidden image" />
        </div>
      ) : null}

      <HoverCardPrimitive.Root
        openDelay={50}
        closeDelay={100}
        onOpenChange={(open) => {
          setOpen(open);
        }}
      >
        <HoverCardPrimitive.Trigger onMouseMove={handleMouseMove} asChild>
          {url ? (
            <a
              {...triggerProps}
              ref={ref as React.Ref<HTMLAnchorElement>}
              href={url}
              target={target}
              rel={rel}
              className={cn("text-black dark:text-white", className)}
            >
              {children}
            </a>
          ) : (
            <button
              {...triggerProps}
              ref={ref as React.Ref<HTMLButtonElement>}
              type="button"
              className={cn("text-black dark:text-white", className)}
            >
              {children}
            </button>
          )}
        </HoverCardPrimitive.Trigger>

        <HoverCardPrimitive.Portal>
          <HoverCardPrimitive.Content
            className="origin-(--radix-hover-card-content-transform-origin) z-50"
            side="top"
            align="center"
            sideOffset={10}
          >
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                    },
                  }}
                  exit={{ opacity: 0, y: 20, scale: 0.6 }}
                  className="shadow-xl rounded-xl"
                  style={{
                    x: translateX,
                  }}
                >
                  {url ? (
                    <a
                      href={url}
                      className="block p-1 bg-base1 b-1 b-base5A shadow rounded-xl hover:b-base6A"
                      style={{ fontSize: 0 }}
                    >
                      <img
                        src={isStatic ? imageSrc : src}
                        width={width}
                        height={height}
                        className="rounded-lg"
                        alt="preview image"
                      />
                    </a>
                  ) : (
                    <div className="block p-1 bg-base1 b-1 b-base5A shadow rounded-xl" style={{ fontSize: 0 }}>
                      <img src={imageSrc} width={width} height={height} className="rounded-lg" alt="preview image" />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </HoverCardPrimitive.Content>
        </HoverCardPrimitive.Portal>
      </HoverCardPrimitive.Root>
    </>
  );
});
