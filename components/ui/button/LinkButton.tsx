"use client";

import { forwardRef } from "react";
import { ButtonProps, classes } from "./Button";

type ButtonStyleProps = Omit<ButtonProps, "isLoading" | "type">;

export type LinkButtonProps =
  | (React.ComponentPropsWithoutRef<"a"> & ButtonStyleProps)
  | (React.ComponentPropsWithoutRef<"button"> & ButtonStyleProps & { href?: undefined });

type Ref = HTMLAnchorElement | HTMLButtonElement;

const LinkButton = forwardRef<Ref, LinkButtonProps>(function (
  { className, preStyled = true, variation, href, children, iconButton = false, rounded = false, ...props },
  ref
) {
  const cls = `inline-flex items-center justify-center  ${classes.base} ${classes[variation]}
      ${rounded ? "rd-full" : "rd-0.5em"}
      ${iconButton ? "h-2.75em w-2.75em" : "h-2.75em px-1em "}
      ${!iconButton ? "min-w-6em" : ""}
  `;

  if (typeof href === "string") {
    return (
      <a
        ref={ref as React.ForwardedRef<HTMLAnchorElement>}
        href={href}
        className={`${preStyled ? cls : ""} ${className}`}
        style={{ textDecoration: "none", ...(props as React.ComponentPropsWithoutRef<"a">).style }}
        {...(props as React.ComponentPropsWithoutRef<"a">)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.ForwardedRef<HTMLButtonElement>}
      className={`${preStyled ? cls : ""} ${className}`}
      {...(props as React.ComponentPropsWithoutRef<"button">)}
    >
      {children}
    </button>
  );
});

LinkButton.displayName = "LinkButton";
export default LinkButton;
