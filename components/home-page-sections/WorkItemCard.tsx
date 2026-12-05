import Image, { StaticImageData } from "next/image";
import GradientBorderOverlay from "../ui/GradientBorderOverlay";
import { gradientMask } from "../ui/GradientMask";
import type { CSSProperties } from "react";

// 2D transforms only: translate3d would promote every stacked image to its own GPU layer
const STACK_STYLES: CSSProperties[] = [
  { zIndex: 30, opacity: 1 },
  { transform: "translate(12px, 10px) scale(0.97)", zIndex: 20, opacity: 0.96 },
  { transform: "translate(24px, 20px) scale(0.94)", zIndex: 10, opacity: 0.92 },
];

// Rendered width of the card images: one column below `xs` (480px), otherwise the
// 3fr/2fr grid inside max-w-page (50rem). Without `sizes`, next/image serves the full
// original (up to 3840px wide) to every device.
const CARD_IMAGE_SIZES = "(max-width: 480px) calc(100vw - 72px), (max-width: 832px) 55vw, 420px";

// Fade the image stack out to the right and to the bottom with a single mask
// (two nested masked elements would each need their own offscreen surface).
const rightFade = gradientMask({
  direction: "to right",
  transparencyStops: [
    [0, 100],
    [95, 0],
  ],
});
const bottomFade = gradientMask({
  direction: "to bottom",
  transparencyStops: [
    [0, 100],
    [50, 40],
    [90, 0],
  ],
});
// prefixed properties first, so browsers that support the standard ones use `intersect`
const STACK_MASK = {
  WebkitMaskImage: `${rightFade.WebkitMaskImage}, ${bottomFade.WebkitMaskImage}`,
  maskImage: `${rightFade.maskImage}, ${bottomFade.maskImage}`,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as CSSProperties;

type Props = {
  title: string;
  subtitle: string;
  imgs: StaticImageData[];
  cardImg?: StaticImageData;
  cardImgs?: StaticImageData[];
  gradient: string;
  borderColor?: string;
  borderGradeintFrom: string;
  borderGradeintTo?: string;
  imgMaxHeight?: string;
};

export default function WorkItemCard({
  title,
  imgs,
  cardImg,
  cardImgs,
  subtitle,
  gradient,
  borderGradeintFrom,
  borderGradeintTo,
  imgMaxHeight,
}: Props) {
  return (
    <CardContainer {...{ title, gradient, borderGradeintFrom, borderGradeintTo }}>
      <CardContent
        title={title}
        subtitle={subtitle}
        imgs={imgs}
        cardImg={cardImg}
        cardImgs={cardImgs}
        imgMaxHeight={imgMaxHeight}
      />
    </CardContainer>
  );
}

// The card is always dark: `dark-theme` scopes the dark colour tokens to it, and in the light theme it gets the dark
// page colour as its own background, so it looks the same on the light page as on the dark one.
export function CardContainer({ children, gradient, borderGradeintFrom, borderGradeintTo }) {
  return (
    <div className={`dark-theme c-base12 grid h-full `}>
      <div style={{ gridArea: "1/1/-1/-1" }} className={`relative -z-100 pointer-events-none`}>
        <CardGlow gradient={gradient} />
      </div>
      <div
        className={`h-full rd-3  grid overflow-clip  sahdow-2xl light:bg-base1
      bg-clip-padding grid  `}
        style={{
          gridArea: "1/1/-1/-1",
          // for border gradient
          position: "relative",
          isolation: "isolate",
          borderColor: "transparent",
          borderWidth: 0,
        }}
      >
        <GradientBorderOverlay from={borderGradeintFrom} via="via-slate2A" to="to-transparent" direction="135deg" />
        <GradientBorderOverlay
          from="from-transparent"
          via="via-slate2A"
          to={borderGradeintTo ?? "to-white/20"}
          direction="135deg"
        />
        <GlassFrostEffectLayer />
        <div
          className={` bg-gradient-to-b ${gradient}  h-full grid`}
          style={{
            gridTemplateRows: "auto 1fr",
            gridArea: "1/1/-1/-1",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

// Colored glow behind the card, drawn as a radial gradient in the card's color.
// It replaces a `blur-60` + `mix-blend-screen` layer, which cost ~20 MB of GPU memory
// per card on a 3x iPhone screen.
function CardGlow({ gradient }) {
  const hex = gradient?.match(/#([0-9a-f]{6})/i)?.[1];
  if (!hex) return null;
  const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");
  return (
    <div
      className="absolute -inset-12"
      style={{
        background: `radial-gradient(closest-side at 50% 45%, rgb(${rgb} / 0.45), rgb(${rgb} / 0.28) 45%, rgb(${rgb} / 0.1) 75%, rgb(${rgb} / 0))`,
      }}
    ></div>
  );
}

// function GradientBorderLayer({ borderGradeintFrom = "from-slate5A" }) {
//   return (
//     <div
//       style={{
//         // gridArea: "1/1/-1/-1",
//         position: "absolute",
//         top: 0,
//         left: 0,
//         bottom: 0,
//         right: 0,
//         borderRadius: "inherit",
//         // overflow: 'clip',
//         // borderWidth: 'inherit',
//         borderStyle: "solid",
//         borderColor: "transparent",
//         backgroundClip: "border-box",
//         backgroundOrigin: "border-box",
//         WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
//         mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
//         WebkitMaskComposite: "xor" /*5'*/,
//         maskComposite: "exclude" /*5*/,
//         backdropFilter: "blur(5px)",
//         // zIndex: 9,
//       }}
//       className={` bg-gradient-to-br ${borderGradeintFrom} via-slate4A  to-white/20 b-1 mix-blend-screen `}
//     ></div>
//   );
// }

// The card's grain: noise.svg's feTurbulence pre-rendered to a 100px tile at 2x (public/static/noise.webp), the same
// grain. As an SVG filter the noise is computed while the page paints, which is slow in Safari, mostly on iPhones.
function GlassFrostEffectLayer() {
  return (
    <div
      className="-z-10"
      style={{
        gridArea: "1/1/-1/-1",
        backgroundImage: "url('/static/noise.webp')",
        backgroundSize: "100px 100px",
        backgroundRepeat: "repeat",
        // backdropFilter: "blur(10px)",
      }}
    ></div>
  );
}

function CardContent({
  title,
  subtitle,
  imgs,
  cardImg,
  cardImgs,
  imgMaxHeight,
}: {
  title: string;
  subtitle: string;
  imgs: StaticImageData[];
  cardImg?: StaticImageData;
  cardImgs?: StaticImageData[];
  imgMaxHeight?: string;
}) {
  const previewImg = cardImg ?? imgs[0];
  const stackImgs = cardImgs && cardImgs.length > 0 ? cardImgs.slice(0, 3) : previewImg ? [previewImg] : [];
  const backgroundImg = stackImgs[0];

  return (
    <>
      <div className="px-5 pt-5 xs:px-6  xs:pt-5 ">
        <h3 className={`H3 sm:H3 `}>{title}</h3>
        <p className="c-base11 text-sm">{subtitle}</p>
      </div>
      {stackImgs.length > 0 && (
        <div className="min-h-0 overflow-hidden pt-3 lt-xs:pt-4">
          <div className="grid h-full items-start pl-10 xs:pl-16">
            <div className="relative isolate">
              {/* blured image: on phones a 32px-wide copy stretched to the card looks blurred
                  on its own, so the costly blur filter only applies from `sm` up */}
              <Image
                src={backgroundImg}
                alt=""
                sizes="(min-width: 640px) 128px, 10px"
                quality={50}
                className="block w-full min-w-0 rd-lt-3 shadow-xl object-cover object-top absolute top-0 left-0 right-0 bottom-0 sm:blur-15 opacity-15 -z-10"
              />
              {/* with imgMaxHeight the screenshot is cut there; the mask fades the cut box, so it still fades out */}
              <div style={imgMaxHeight ? { ...STACK_MASK, maxHeight: imgMaxHeight, overflow: "hidden" } : STACK_MASK}>
                <div className="relative">
                  {stackImgs.map((img, index) => (
                    <div
                      key={`${title}-card-img-${index}`}
                      className={index === 0 ? "relative" : "absolute inset-0"}
                      style={STACK_STYLES[index] ?? STACK_STYLES[STACK_STYLES.length - 1]}
                    >
                      <Image
                        src={img}
                        alt=""
                        sizes={CARD_IMAGE_SIZES}
                        className="block w-full min-w-0 rd-lt-3 shadow-xl object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
