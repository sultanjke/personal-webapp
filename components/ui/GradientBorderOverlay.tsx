import { CSSProperties } from "react";

export default function GradientBorderOverlay({
  from = "from-slate6A",
  to = "to-transparent",
  via = "via-slate5A",
  direction = "to bottom",
  borderWidth = "b-1",
  mixBlendMode = "mix-blend-screen",
  inset = 0,
}) {
  return (
    <div
      style={
        {
          // gridArea: "1/1/-1/-1",
          position: "absolute",
          top: inset,
          left: inset,
          bottom: inset,
          right: inset,
          borderRadius: "inherit",
          // overflow: 'clip',
          // borderWidth: 'inherit',
          borderStyle: "solid",
          borderColor: "transparent",
          backgroundClip: "border-box",
          backgroundOrigin: "border-box",
          WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor" /*5'*/,
          maskComposite: "exclude" /*5*/,
          // no backdrop-filter here: the mask leaves only the 1px border visible, and a
          // backdrop blur per instance (dozens on the page) is very costly on iOS Safari
          "--un-gradient-shape": direction,
          pointerEvents: "none",
          // zIndex: 9,
        } as CSSProperties
      }
      className={` bg-gradient-to-br ${from} ${via} ${to} ${borderWidth} ${mixBlendMode} `}
    ></div>
  );
}
