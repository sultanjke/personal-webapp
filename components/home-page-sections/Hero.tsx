import BluredCircle from "./BluredCircle";
import { Fragment } from "react";
import Space from "../ui/Space";
import { gradientMask } from "../ui/GradientMask";
import MouseCursor from "./MouseCursor";
import { getDictionary, type HeroWord, type Locale } from "@/i18n";
import { BlurRevealWord, BlurRevealWords } from "@/components/ui/blur-reveal-words";

type HeroText = ReturnType<typeof getDictionary>["hero"];

export default function Hero({ locale }: { locale: Locale }) {
  return (
    <div className="">
      <DesktopHero locale={locale} />
    </div>
  );
}

function DesktopHero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hero;
  return (
    <section className="relative " suppressHydrationWarning>
      <div className="absolute top-2 left-50% -translate-x-50% w-full overflow-clip select-none pointer-events-none">
        <DotGrid rows={24} cols={24} />
      </div>

      <BluredCircle radius={200} top="20%" left="85%" color="c-cyan2" blur="200px" />
      <BluredCircle radius={200} top="60%" left="5%" color="c-indigo2" blur="200px" />
      <div className="max-w-page mx-auto">
        <div>
          <div id="hero" />
          <Space size="h-6 sm:h-20" />
          <Greeting text={t.greeting} />
          <Space size="h-6 md:h-20" />
          <HeroSentence t={t} locale={locale} />
        </div>
      </div>
    </section>
  );
}

function Greeting({ text }: { text: string }) {
  return (
    <div className="flex  md:justify-center">
      <div className="grid md:flex flex-row gap-4 md:gap-6 items-center w-fit">
        <p className="font-display fs-xl sm:fs-2xl tracking-wider line-height-0.8">{text}</p>
      </div>
    </div>
  );
}

// The sentence is a set of individually styled words, laid out in the language's word order
// (`order` in the dictionaries). Each group of words stays on one line. On load the words blur up into place one
// after another, in that order (BlurReveal's effect, a word at a time so each keeps its styling).
function HeroSentence({ t, locale }: { t: HeroText; locale: Locale }) {
  const lastWord = t.order[t.order.length - 1].at(-1);
  const turn = Object.fromEntries(t.order.flat().map((word, i) => [word, i])) as Record<HeroWord, number>;
  const words: Record<HeroWord, JSX.Element> = {
    i: <IWord text={t.i} />,
    design: <DesignWord text={t.design} />,
    and: <AndWord text={t.and} />,
    develop: <DevelopeWord {...t.develop} />,
    // ends the sentence on its own line in English; mid-sentence (Kazakh) it flows with the other words
    webApps: <WebApplicationsWord full={t.webApps} short={t.webAppsShort} inline={lastWord !== "webApps"} />,
  };
  return (
    <div className="relative ">
      <div
        className={`absolute top-1/2 -translate-y-1/2
        md:left-1/2 -translate-x-1/2
        lt-md:left-0
         `}
      >
        <Circles />
      </div>
      <BlurRevealWords
        as="p"
        delay={0.2}
        speedReveal={0.2}
        className={`
         lt-md:grid justify-start justify-items-start items-start content-center
         font-display ${locale === "en" ? "fs-5xl" : "fs-4xl"} sm:fs-6xl
         md:text-center
         `}
      >
        {t.order.map((group, index) => (
          <Fragment key={group.join("-")}>
            {index > 0 && ` `}
            {group.length === 1 ? (
              <BlurRevealWord index={turn[group[0]]}>{words[group[0]]}</BlurRevealWord>
            ) : (
              <span className="whitespace-nowrap">
                {group.map((word, i) => (
                  <Fragment key={word}>
                    {i > 0 && ` `}
                    <BlurRevealWord index={turn[word]}>{words[word]}</BlurRevealWord>
                  </Fragment>
                ))}
              </span>
            )}
          </Fragment>
        ))}
      </BlurRevealWords>
    </div>
  );
}

function IWord({ text }: { text: string }) {
  return <span className="c-base10 blur-1 ">{text}</span>;
}

function DesignWord({ text }: { text: string }) {
  return (
    <span className="relative leading-20">
      <span className="inline-grid ">
        <span className="pr-4 dashed-border-box  fade-to-l select-none" style={{ gridArea: "1/1/-1/-1" }}>
          <span className="invisible" role="heading">
            {text}
          </span>
        </span>
        <span
          className="pr-4 bg-gradient-to-r from-transparent to-indigo3 select-none "
          style={{ gridArea: "1/1/-1/-1" }}
        >
          <span className="invisible " role="heading">
            {text}
          </span>
        </span>
        <span
          className="pr-4 c-transparent bg-clip-text bg-gradient-to-r from-slate9 to-slate12 "
          style={{ gridArea: "1/1/-1/-1" }}
        >
          {text}
        </span>
      </span>
      <MouseCursor />
    </span>
  );
}

// `stem` + the last letter under a blinking text cursor (+ `tail`, e.g. the Kazakh sentence's full stop)
function DevelopeWord({ stem, cursor, tail }: HeroText["develop"]) {
  return (
    <span style={{ fontSize: "1.1em" }} className="tracking-tighter">
      <span className="lt-md:leading-15 bg-gradient-to-r from-transparent via-cyan2A to-cyan2A pt-3 pb-2">
        <span className=" font-mono c-transparent bg-gradient-to-r from-base9 via-base11A to-sage12A bg-clip-text">
          {stem}
        </span>
      </span>
      <span className="lt-md:leading-15 bg-mint3A pt-3 pb-2 relative">
        <span className="font-mono c-mint12 ">{cursor}</span>
        <span className="absolute bottom-0 left-0 right-0 h-0.14em cursor-pulse c-mint12 opacity-40 blur-20"></span>
        <span className="absolute bottom-0 left-0 right-0 h-0.14em cursor-pulse c-mint12"></span>
      </span>
      {/* the display font, not the mono one: a full stop in a monospace cell looks detached */}
      {tail && <span className="c-base11">{tail}</span>}
    </span>
  );
}

function AndWord({ text }: { text: string }) {
  return <span className="blur-1 c-base10">{text}</span>;
}

function WebApplicationsWord({ full, short, inline }: { full: string; short: string; inline: boolean }) {
  return (
    <span className="relative  ">
      <span className="sr-only">{full}</span>
      <span className={inline ? "inline-grid" : "grid"}>
        <span
          className="stroke-text c-transparent fw-400 "
          style={{
            gridArea: "1/1/-1/-1",
            WebkitTextStrokeWidth: "1px",
            WebkitTextStrokeColor: "var(--stroke-color, var(--rx-slate11A))",
            ...gradientMask({
              direction: "to right",
              transparencyStops: [
                [0, 100],
                [55, 50],
                [90, 0],
              ],
            }),
          }}
        >
          <ApplicationWord full={full} short={short} />
        </span>
        <span
          role="none"
          className=" c-base12   select-none"
          style={{
            gridArea: "1/1/-1/-1",
            ...gradientMask({
              direction: "to right",
              transparencyStops: [
                [20, 0],
                [40, 10],
                [55, 40],
                [85, 100],
              ],
            }),
          }}
        >
          <ApplicationWord full={full} short={short} />
        </span>
      </span>
    </span>
  );
}

function ApplicationWord({ full, short }: { full: string; short: string }) {
  return (
    <>
      <span className="lt-xxs:hidden">{full}</span>
      <span className="xxs:hidden">{short}</span>
    </>
  );
}

// One repeating background instead of rows * cols dot elements:
// a 4px dot at the top-center of every cell.
function DotGrid({ rows, cols }) {
  return (
    <div
      className="aspect-ratio-1/1 fade-y w-full min-w-50rem"
      style={{
        backgroundImage: "radial-gradient(circle at 50% 2px, rgb(255 255 255 / 0.1) 1.5px, transparent 2px)",
        backgroundSize: `calc(100% / ${cols}) calc(100% / ${rows})`,
        // sanitize.css sets no-repeat on every element, which would leave a single dot
        backgroundRepeat: "repeat",
        maskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 40%, transparent 60%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 40%, transparent 60%)",
      }}
    ></div>
  );
}

function Circles() {
  return (
    <div className=" grid items-center justify-items-center  ">
      <div className="" style={{ gridArea: "1/1/-1/-1" }}>
        <div className=" w-120 h-120  md:w-120 md:h-120 relative lt-md:hidden">
          <Sparkle className="w-6 h-6 opacity-100  absolute top-18.5% left-70% -translate-y-50% -translate-x-50%" />
          <Sparkle className="w-5 h-5 opacity-80  absolute top-28% left-38% -translate-y-50% -translate-x-50%" />
          <Sparkle className=" w-6 h-6 opacity-7f0  absolute top-20% left-10% -translate-y-50% -translate-x-50%" />
        </div>
        <div className=" w-120 h-120 opacity-60  md:w-120 md:h-120 relative md:hidden">
          <Sparkle className="sm:hidden  w-5 h-5 opacity-80  absolute top-4% left-69% -translate-y-50% -translate-x-50%" />
          <Sparkle className="w-6 h-6 opacity-60  absolute top-36% left-98% -translate-y-50% -translate-x-50%" />
          <Sparkle className=" w-6 h-6 opacity-60  absolute top-90% left-80% -translate-y-50% -translate-x-50%" />
          <Sparkle className=" w-4 h-4 opacity-50  absolute top-99% left-62% -translate-y-50% -translate-x-50%" />
        </div>
      </div>
      <div className="" style={{ gridArea: "1/1/-1/-1" }}>
        <Ring
          id="hero-ring-lg"
          className="w-120 h-120 md:-rotate-30"
          opacity={0.15}
          transparencyStops={[
            [0, 100],
            [20, 50],
            [70, 0],
            [90, 30],
            [100, 0],
          ]}
        />
      </div>
      <div className="" style={{ gridArea: "1/1/-1/-1" }}>
        <Ring
          id="hero-ring-md"
          className="w-90 h-90 md:-rotate-30"
          opacity={0.15}
          transparencyStops={[
            [0, 100],
            [30, 50],
            [70, 0],
            [90, 30],
            [100, 0],
          ]}
        />
      </div>
      <div className="" style={{ gridArea: "1/1/-1/-1" }}>
        <Ring
          id="hero-ring-sm"
          className="w-60 h-60 md:-rotate-30"
          opacity={0.1}
          transparencyStops={[
            [0, 100],
            [30, 50],
            [50, 0],
            [80, 30],
            [100, 10],
          ]}
        />
      </div>
    </div>
  );
}

// A 1px white ring that fades top to bottom. The fade is a gradient on the SVG stroke
// rather than a CSS mask, which would need an offscreen surface the size of the ring.
function Ring({
  id,
  className,
  opacity,
  transparencyStops,
}: {
  id: string;
  className: string;
  opacity: number;
  transparencyStops: [number, number][];
}) {
  return (
    <svg viewBox="0 0 100 100" overflow="visible" aria-hidden="true" className={`block ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          {transparencyStops.map(([position, transparency]) => (
            <stop
              key={position}
              offset={`${position}%`}
              stopColor="white"
              stopOpacity={(opacity * transparency) / 100}
            />
          ))}
        </linearGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="49.9"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Sparkle({ className }) {
  return (
    <div className="animate-pulse ">
      <div
        className={` ${className} `}
        style={{
          backgroundImage: "url('/decorative/sparkle.svg')",
          backgroundSize: "100%",
          backgroundRepeat: "no-repeat",
        }}
      ></div>
    </div>
  );
}
