// Soft background glow drawn with a radial gradient instead of `filter: blur()`.
// A large CSS blur needs an offscreen GPU surface several times the element's size
// (~90 MB per circle on a 3x iPhone screen), which made iOS Safari kill the tab.
// The gradient reproduces a disc of `radius` blurred by `blur`: same peak intensity,
// Gaussian falloff with the same spread. Pass the glow color as a text-color class
// (e.g. "c-cyan2"), since the gradient is drawn with `currentColor`.
export default function BluredCircle({
  top,
  left,
  radius,
  color,
  blur,
  className = "",
}: {
  top: string;
  left: string;
  radius: number;
  color: string;
  blur: string;
  className?: string;
}) {
  const sigma = parseFloat(blur);
  if (!(sigma > 0)) {
    return (
      <div
        aria-hidden="true"
        className={`absolute rd-full -z-1 pointer-events-none select-none bg-current ${color} ${className}`}
        style={{ top, left, width: 2 * radius, height: 2 * radius, transform: "translate(-50%, -50%)" }}
      ></div>
    );
  }
  const spread = Math.sqrt(sigma ** 2 + radius ** 2 / 4);
  const peak = 1 - Math.exp(-(radius ** 2) / (2 * sigma ** 2));
  // the box reaches 3 standard deviations, where the glow has faded out
  const size = 6 * spread;
  const stops = [0, 0.2, 0.4, 0.6, 0.8, 1]
    .map((t) => {
      const alpha = t === 1 ? 0 : peak * Math.exp(-((3 * t) ** 2) / 2);
      return `color-mix(in srgb, currentColor ${(alpha * 100).toFixed(1)}%, transparent) ${t * 100}%`;
    })
    .join(", ");

  return (
    <div
      aria-hidden="true"
      className={`absolute -z-1 pointer-events-none select-none ${color} ${className}`}
      style={{
        top,
        left,
        width: size,
        height: size,
        background: `radial-gradient(closest-side, ${stops})`,
        transform: "translate(-50%, -50%)",
      }}
    ></div>
  );
}
