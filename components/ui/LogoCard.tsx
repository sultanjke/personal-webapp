import type { CSSProperties, ReactNode } from "react";
import { gradientMask } from "./GradientMask";
import ExpandableCard from "./ExpandableCard";
import Icon from "./Icon";
import Modal from "./modal";
import { ScrollRevealItem } from "./scroll-reveal";

// White card with an organisation's logo, used by the Certificates and Experience grids: logo +
// arrow, title and a short meta line (dates); optionally the logo again as a big grainy watermark off
// the bottom-right corner (Certificates). The whole card opens a modal with `children`, or, with
// `expandable` (Experience), expands in place to show them (ExpandableCard).

// Per-logo settings, keyed by the logo path. The SVGs in public/icons are cropped to their artwork.
// - height: header logo height (px), so logos of very different shapes carry similar visual weight:
//   wide wordmarks (Anthropic ~9:1, Kazakhtelecom ~6:1) are short, square marks (Huawei, TCO) tallest.
// - aspect: artwork width / height, for sizing the watermark box.
// - mark (only for logos shown with a watermark): the big watermark anchored to the bottom-right
//   corner. `width` is a share of the card with a floor so it stays legible on narrow phone cards;
//   `shift` [right, down] moves it past the corner by a share of its own size (so the crop is the same
//   at any card height), and the card clips the overflow. `mobileShift` is the same for phones (below
//   640px); it falls back to `shift`.
type LogoConfig = {
  height: number;
  aspect: number;
  mark?: { width: string; shift: [string, string]; mobileShift?: [string, string] };
};
export const LOGOS: Record<string, LogoConfig> = {
  "/icons/anthropic.svg": {
    height: 11,
    aspect: 536.25 / 60,
    mark: { width: "max(88%, 250px)", shift: ["20%", "8%"], mobileShift: ["35%", "8%"] },
  },
  "/icons/cisco.svg": {
    height: 22,
    aspect: 30 / 15.81,
    mark: { width: "max(62%, 150px)", shift: ["20%", "50%"], mobileShift: ["20%", "50%"] },
  },
  "/icons/huawei.svg": {
    height: 28,
    aspect: 981.5 / 1000,
    mark: { width: "max(46%, 115px)", shift: ["20%", "34%"], mobileShift: ["20%", "34%"] },
  },
  "/icons/kt.svg": { height: 16, aspect: 888.333 / 138.333 },
  "/icons/kmg.svg": { height: 22, aspect: 888.997 / 219.553 },
  "/icons/tco.svg": { height: 28, aspect: 473.367 / 472.951 },
  "/icons/ncoc.svg": { height: 28, aspect: 429.988 / 392.94 },
};

// Grayscale grain, pre-rendered to 100px tiles at 2x: an SVG with feTurbulence (baseFrequency 0.9, 3 octaves) and
// feColorMatrix desaturating it, at opacity 0.09 for the card and 0.6 for the watermark. As an SVG filter the noise is
// computed while the page paints, which is slow in Safari, mostly on iPhones. Set backgroundSize to NOISE_TILE and
// backgroundRepeat to repeat (sanitize.css sets no-repeat on everything).
const CARD_NOISE = "url('/static/noise-card.webp')";
const MARK_NOISE = "url('/static/noise-mark.webp')";
const NOISE_TILE = "100px 100px";

// Soften the watermark toward the card's right and bottom edges.
const rightFade = gradientMask({
  direction: "to right",
  transparencyStops: [
    [0, 100],
    [100, 30],
  ],
});
const bottomFade = gradientMask({
  direction: "to bottom",
  transparencyStops: [
    [0, 100],
    [100, 30],
  ],
});

// Mask layers for the watermark: the logo's shape, then the two edge fades, intersected
// (prefixed properties first so `intersect` wins where supported).
function watermarkMask(shapeUrl: string): CSSProperties {
  return {
    WebkitMaskImage: `${shapeUrl}, ${rightFade.WebkitMaskImage}, ${bottomFade.WebkitMaskImage}`,
    maskImage: `${shapeUrl}, ${rightFade.maskImage}, ${bottomFade.maskImage}`,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskComposite: "source-in",
    maskComposite: "intersect",
  };
}

// The logo as a big, grainy watermark bleeding off the bottom-right corner. The logo is a mask over a
// grain-filled box, so the texture sits inside the logo shape. From `sm` up a blurred copy behind it
// adds a soft halo; phones skip it, since blur filters are costly on iOS.
function LogoWatermark({ logo }: { logo: string }) {
  const config = LOGOS[logo];
  if (!config?.mark) return null;
  const { shift, mobileShift = shift } = config.mark;
  // the `.logo-watermark` rule in globals.css picks the mobile or desktop shift by breakpoint
  const box = {
    right: 0,
    bottom: 0,
    width: config.mark.width,
    aspectRatio: String(config.aspect),
    "--shift-x": shift[0],
    "--shift-y": shift[1],
    "--shift-x-mobile": mobileShift[0],
    "--shift-y-mobile": mobileShift[1],
    zIndex: -5,
  } as CSSProperties; // cast: the custom properties aren't in React's CSSProperties type
  const url = `url("${logo}")`;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        draggable={false}
        fetchPriority="low"
        className="logo-watermark hidden sm:block absolute pointer-events-none blur-14 opacity-12"
        style={box}
      />
      <span
        aria-hidden="true"
        className="logo-watermark absolute pointer-events-none opacity-80 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          ...box,
          backgroundColor: "rgb(28 32 36 / 0.1)",
          backgroundImage: MARK_NOISE,
          backgroundSize: NOISE_TILE,
          backgroundRepeat: "repeat",
          ...watermarkMask(url),
        }}
      />
    </>
  );
}

// Icon + text facts, wrapping item by item on narrow cards.
export function CardDetails({
  details,
  className = "c-[#60646c]",
}: {
  details: { icon: string; text: string }[];
  className?: string;
}) {
  return (
    <span className={`flex flex-wrap gap-x-3 gap-y-1 text-xs ${className}`}>
      {details.map(({ icon, text }) => (
        <span key={text} className="flex items-center gap-1 whitespace-nowrap">
          <Icon name={icon} className="c-[#8b8d98]" />
          {text}
        </span>
      ))}
    </span>
  );
}

export default function LogoCard({
  logo,
  label,
  title,
  meta,
  details,
  ariaLabel,
  watermark = false,
  highlight,
  expandable = false,
  expandGroup,
  toggleLabels,
  revealDelay,
  children,
}: {
  /** path of an SVG in public/icons with an entry in LOGOS */
  logo?: string;
  /** organisation name; shown as text in the header when there's no logo */
  label: string;
  title: string;
  /** short line at the bottom, e.g. dates */
  meta: string;
  /** small facts under the title, each with an icon (e.g. location, work format, type) */
  details?: { icon: string; text: string }[];
  /** seconds the list item waits before fading in on scroll; unset: no reveal */
  revealDelay?: number;
  /** accessible name: the modal trigger's label, or what an expandable card's details are about */
  ariaLabel: string;
  /** show the logo as a big watermark off the bottom-right corner (needs `mark` in LOGOS) */
  watermark?: boolean;
  /**
   * frames the card in a dark box with this header. `beam`: the animated light beam (the current
   * position). `muted`: grey, right-aligned header, for hints; `openText` replaces `text` while the
   * card is open, followed by an arrow that flips.
   */
  highlight?: { icon?: string; text: string; openText?: string; beam?: boolean; muted?: boolean };
  /** expand in place with a "View details" toggle instead of opening a modal */
  expandable?: boolean;
  /** expandable cards with the same group (inside an ExpandableGroup) open and close together */
  expandGroup?: string;
  /** expandable cards: the toggle's accessible name, in the page's language (see ExpandableCard) */
  toggleLabels?: { show: string; hide: string };
  /** modal body, or the expandable card's details */
  children: ReactNode;
}) {
  // white card, so colors are fixed light-theme slate values rather than the dark-theme tokens
  const face = (
    <>
      <span
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          backgroundImage: CARD_NOISE,
          backgroundSize: NOISE_TILE,
          backgroundRepeat: "repeat",
          borderRadius: "inherit",
        }}
      />
      {watermark && logo && <LogoWatermark logo={logo} />}
      <span className="h-7 flex items-center justify-between gap-2">
        {logo ? (
          // decorative: the card is named by its aria-label / title.
          // Grey at rest, its real colors on hover (black for the black logos).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo}
            alt=""
            fetchPriority="low"
            className="w-auto grayscale opacity-50 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100"
            style={{ height: LOGOS[logo]?.height ?? 24 }}
            draggable={false}
          />
        ) : (
          <span className="min-w-0 truncate font-display fw-600 text-sm tracking-wider c-[#8b8d98] transition-colors duration-200 group-hover:c-[#1c2024]">
            {label}
          </span>
        )}
        {/* the arrow marks cards that open a modal */}
        {!expandable && (
          <Icon
            name="bf-i-ph-arrow-up-right"
            className="c-[#8b8d98] shrink-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:c-[#1c2024]"
          />
        )}
      </span>
      {/* when a card is stretched to its row's height, Certificates push the date to the bottom; expandable
          cards keep their texts together and any spare height ends up at the card's bottom */}
      <span className={`flex flex-col gap-1.5 mt-3 ${expandable ? "" : "grow"}`}>
        <span className="font-display fw-500 text-sm sm:text-base leading-snug tracking-wide c-[#1c2024]">{title}</span>
        {/* expandable cards keep these for the details, so the collapsed card stays clean */}
        {!expandable && details && details.length > 0 && <CardDetails details={details} />}
      </span>
      <span className="c-[#60646c] text-xs mt-3">{meta}</span>
    </>
  );

  // the details row opens the expandable part and peeks out, faded, while it's collapsed
  const peek = details?.length ? "2rem" : undefined;

  const card = expandable ? (
    <ExpandableCard face={face} name={ariaLabel} group={expandGroup} peek={peek} toggleLabels={toggleLabels}>
      {details && details.length > 0 && (
        // collapsed, pushed to the bottom of the faded peek so it barely shows; slides up when opened
        // (.peek-push in globals.css)
        <span className="peek-push block" style={{ "--peek-push": `calc(${peek} - 0.95rem)` } as CSSProperties}>
          <CardDetails details={details} className="c-[#60646c]" />
        </span>
      )}
      {children}
    </ExpandableCard>
  ) : (
    <Modal
      title={title}
      trigger={
        <button
          type="button"
          aria-label={ariaLabel}
          className="group relative isolate overflow-clip w-full flex flex-col text-left p-3 sm:p-4 bg-white rd-3 light:shadow-[0_0_0_1px_#e0e1e6,0_1px_3px_rgb(0_0_0/0.05)]"
        >
          {face}
        </button>
      }
    >
      {children}
    </Modal>
  );

  // .expandable-item (globals.css): on phones an opened card takes the full row
  const itemClass = expandable ? "expandable-item" : "";
  // with revealDelay, the list item fades in on scroll (ScrollRevealItem), that many seconds late
  const Item = revealDelay === undefined ? "li" : ScrollRevealItem;
  const itemProps = revealDelay === undefined ? {} : { delay: revealDelay };
  if (!highlight)
    return (
      <Item className={`flex ${itemClass}`} {...itemProps}>
        {card}
      </Item>
    );
  return (
    // a dark frame (.frame-box in globals.css; .beam-box adds the animated light beam around its edge).
    // Frames share one fixed header height, so cards framed side by side line up exactly.
    <Item
      {...itemProps}
      className={`${
        highlight.beam ? "beam-box" : "frame-box"
      } relative isolate flex flex-col p-1 bg-base2 rd-4 ${itemClass}`}
    >
      <span
        className={`h-7 sm:h-8 flex items-center gap-1.5 px-2 text-xs sm:text-sm fw-500 ${
          highlight.muted ? "justify-end c-base10" : "c-base12"
        }`}
      >
        {highlight.icon && <Icon name={highlight.icon} className={highlight.muted ? "c-base10" : "c-base11"} />}
        {highlight.openText ? (
          // swapped by .frame-text-* in globals.css, following the card's open state
          <>
            <span className="frame-text-closed">{highlight.text}</span>
            <span className="frame-text-open">{highlight.openText}</span>
            {/* points up while the card is open (.frame-arrow in globals.css) */}
            <Icon name="bf-i-ph-arrow-down" className="frame-arrow" />
          </>
        ) : (
          highlight.text
        )}
      </span>
      <span className="grow flex">{card}</span>
    </Item>
  );
}
