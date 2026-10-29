import Image from "next/image";
import type { CSSProperties } from "react";
import CERTIFICATIONS_DATA from "@/constants/CERTIFICATIONS_DATA";
import Icon from "../ui/Icon";
import { gradientMask } from "../ui/GradientMask";
import Modal from "../ui/modal";
import SkillChips from "../ui/SkillChips";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";

export default function Certifications() {
  return (
    <section className="relative">
      <BluredCircle radius={200} top="20%" left="5%" color="c-purple2" blur="200px" />
      <BluredCircle radius={250} top="10rem" left="80%" color="c-pink1 opacity-50" blur="200px" />

      <div className="mx-auto max-w-page">
        <h2 className="H1" id="certifications">
          Certificates
        </h2>
        <Space size="h-8" />
        <ul role="list" className="list-none grid grid-cols-2 gap-2 sm:gap-3">
          {Object.entries(CERTIFICATIONS_DATA).map(([key, item]) => (
            <CertificationCard key={key} {...item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

// Per-logo settings, keyed by the `logo` path. The SVGs are cropped to their artwork.
// - height: header logo height (px), so logos of very different shapes carry similar visual weight:
//   the wide Anthropic wordmark (~9:1) is short, Cisco (~2:1) medium, the square Huawei mark tallest.
// - aspect: artwork width / height, for sizing the watermark box.
// - mark: the big watermark anchored to the bottom-right corner. `width` is a share of the card with a
//   floor so it stays legible on narrow phone cards; `shift` [right, down] moves it past the corner by
//   a share of its own size (so the crop is the same at any card height), and the card clips the
//   overflow. `mobileShift` is the same for phones (below 640px); it falls back to `shift`.
type LogoConfig = {
  height: number;
  aspect: number;
  mark: { width: string; shift: [string, string]; mobileShift?: [string, string] };
};
const LOGOS: Record<string, LogoConfig> = {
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
};

// Grayscale grain, desaturated inside the SVG (feColorMatrix) rather than with a CSS `filter`,
// which would give each card its own offscreen surface on iOS.
const noise = (opacity: number) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${opacity}'/%3E%3C/svg%3E")`;
const CARD_NOISE = noise(0.09);
const MARK_NOISE = noise(0.6);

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

// The issuer logo as a big, grainy watermark bleeding off the bottom-right corner. The logo is
// used as a mask over a grain-filled box, so the texture sits inside the logo shape, and the
// edge fades are extra mask layers on the same element (prefixed properties first so
// `intersect` wins where supported). From `sm` up a blurred copy behind it adds a soft halo;
// phones skip it, since blur filters are costly on iOS.
function LogoWatermark({ logo }: { logo: string }) {
  const config = LOGOS[logo];
  if (!config) return null;
  const { shift, mobileShift = shift } = config.mark;
  // the `.cert-watermark` rule in globals.css picks the mobile or desktop shift by breakpoint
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
        className="cert-watermark hidden sm:block absolute pointer-events-none blur-14 opacity-12"
        style={box}
      />
      <span
        aria-hidden="true"
        className="cert-watermark absolute pointer-events-none opacity-80 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          ...box,
          backgroundColor: "rgb(28 32 36 / 0.1)",
          backgroundImage: MARK_NOISE,
          WebkitMaskImage: `${url}, ${rightFade.WebkitMaskImage}, ${bottomFade.WebkitMaskImage}`,
          maskImage: `${url}, ${rightFade.maskImage}, ${bottomFade.maskImage}`,
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />
    </>
  );
}

// The whole card opens the certificate modal (image + skills).
function CertificationCard({
  title,
  issued,
  image,
  logo,
  skills,
}: (typeof CERTIFICATIONS_DATA)[string]) {
  return (
    <li className="flex">
      <Modal
        title={title}
        trigger={
          <button
            type="button"
            aria-label={`View ${title} certificate`}
            className="group relative isolate overflow-clip w-full flex flex-col gap-3 text-left p-3 sm:p-4 bg-white rd-3"
          >
            <span
              className="absolute inset-0 -z-10 pointer-events-none"
              style={{ backgroundImage: CARD_NOISE, backgroundRepeat: "repeat" }}
            />
            <LogoWatermark logo={logo} />
            {/* white card, so colors are fixed light-theme slate values rather than the dark-theme tokens */}
            <span className="h-7 flex items-center justify-between gap-2">
              {/* decorative: the button's aria-label already names the certificate */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo}
                alt=""
                className="w-auto opacity-50 transition-opacity duration-200 group-hover:opacity-100"
                style={{ height: LOGOS[logo]?.height ?? 24 }}
                draggable={false}
              />
              <Icon
                name="bf-i-ph-arrow-up-right"
                className="c-[#8b8d98] shrink-0 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:c-[#1c2024]"
              />
            </span>
            <span className="grow font-display fw-500 text-sm sm:text-base leading-snug tracking-wide c-[#1c2024]">
              {title}
            </span>
            <span className="c-[#60646c] text-xs">{issued.replace(/^Issued /, "")}</span>
          </button>
        }
      >
        <p className="c-base11 fs-sm mt-1">
          {issued}
        </p>
        <div className="h-5"></div>
        <Image
          src={image}
          alt={`${title} certificate`}
          sizes="(max-width: 832px) 90vw, 760px"
          placeholder="blur"
          className="block w-auto h-auto max-w-full max-h-[60vh] mx-auto rd-2"
        />
        <SkillChips skills={skills} className="mt-5" />
      </Modal>
    </li>
  );
}
