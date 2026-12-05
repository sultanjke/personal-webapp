import Icon from "@/components/ui/Icon";
import Space from "../ui/Space";
import WorkItem from "./WorkItem";
import { getWork } from "@/constants/WORKS_DATA";
import { getDictionary, type Locale } from "@/i18n";
import { CardContainer } from "./WorkItemCard";
import GradientBorderOverlay from "../ui/GradientBorderOverlay";
import { ScrollRevealItem } from "@/components/ui/scroll-reveal";
import type { CSSProperties } from "react";

// the right-hand column's cards fade in a step after the left-hand ones next to them
const SECOND_COLUMN_DELAY = 0.15;

// The call-to-action card's glow, drawn without a blur filter (whose offscreen surface is costly on iPhones): the
// gradient reaches 30px past the glow's top and left edges and the mask fades it in over 60px there, and to half at
// the card's right edge, the falloff the former `blur(15px)` gave it. Prefixed properties first, so browsers that
// support the standard ones use `intersect`.
const CTA_GLOW_FADES =
  "linear-gradient(to bottom, transparent, #000 60px), linear-gradient(to right, transparent, #000 60px), linear-gradient(to left, rgb(0 0 0 / 0.5), #000 30px)";
const CTA_GLOW_MASK = {
  WebkitMaskImage: CTA_GLOW_FADES,
  maskImage: CTA_GLOW_FADES,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as CSSProperties;

export default function Works({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).works;
  // the work modal's texts
  const labels = {
    openDetails: t.openDetails,
    liveWebsite: t.liveWebsite,
    source: t.source,
    technologiesUsed: t.technologiesUsed,
    whatIDid: t.whatIDid,
  };
  return (
    <section className="relative" suppressHydrationWarning>
      <div className="mx-auto max-w-page">
        <h2 className="H1" id="works">
          {t.heading}
        </h2>
        <Space size="h-8" />
        <ul className="grid gap-4 !lt-xs:grid-cols-1 " style={{ gridTemplateColumns: "3fr 2fr" }}>
          <WorkItem
            {...getWork(locale, "shanyraq")}
            labels={labels}
            gridRow="xs:g-row-1/4"
            gridColumn="xs:g-col-1/2"
            categories={["UI Design", "Front End", "Back End"]}
            gradient="from-[#2563EB]/80 via-[#2563EB]/30 "
            borderGradeintFrom="from-[#2563EB]/90"
            linkToProject="https://shanyraq.tech/"
          />
          <WorkItem
            {...getWork(locale, "washly")}
            labels={labels}
            gridRow="xs:g-row-3/5"
            gridColumn="xs:g-col-2/3"
            revealDelay={SECOND_COLUMN_DELAY}
            categories={["UI Design", "Front End", "Back End"]}
            gradient="from-[#806761]/80 via-[#806761]/30 "
            borderGradeintFrom="from-[#806761]/90"
            linkToProject="https://washly-landing.vercel.app/"
          />
          <WorkItem
            {...getWork(locale, "stockify")}
            labels={labels}
            gridRow="xs:g-row-1/3"
            gridColumn="xs:g-col-2/3"
            revealDelay={SECOND_COLUMN_DELAY}
            // Stockify's own violet (its logo), so it doesn't repeat Shanyraq's blue beside it
            gradient=" from-[#6C47FF] via-[#6C47FF]/30 "
            borderGradeintFrom="from-[#6C47FF]/90"
            linkToProject="https://stockify-client.onrender.com/"
          />
          <WorkItem
            {...getWork(locale, "apecpetrotechnic")}
            labels={labels}
            gridRow="xs:g-row-4/6"
            gridColumn="xs:g-col-1/2"
            categories={["UI Design", "Front End"]}
            gradient="from-[#0F6E52]  via-[#0F6E52]/30"
            borderGradeintFrom="from-[#0F6E52]/90"
          />
          <WorkItem
            {...getWork(locale, "kbc")}
            labels={labels}
            // its screenshot is tall (2:3) and would stretch the card; capped so the card is exactly as tall as
            // Shanyraq, the other three-row card (595px: about 95px of title and padding + 500px of screenshot)
            imgMaxHeight="500px"
            gridRow="xs:g-row-6/9"
            gridColumn="xs:g-col-1/2"
            categories={["UI Design", "Front End"]}
            gradient="from-[#462D45] via-[#372028]/30"
            borderGradeintFrom="from-[#462D45]/90"
          />
          <WorkItem
            {...getWork(locale, "mecheyevs")}
            labels={labels}
            gridRow="xs:g-row-5/7"
            gridColumn="xs:g-col-2/3"
            revealDelay={SECOND_COLUMN_DELAY}
            categories={["UI Design", "Front End", "Back End"]}
            gradient="from-[#695796] via-[#695796]/30"
            borderGradeintFrom="from-[#695796]/90"
          />
          {/* <WorkItem
            {...WORKS_DATA.dbiliaPremier}
            gridRow="xs:g-row-6/9"
            gridColumn="xs:g-col-2/3"
            categories={["UI Design", "Front End"]}
            gradient="from-[#8F4F3B] via-[#8F4F3B]/30"
            borderGradeintFrom="from-[#8F4F3B]/90"
          /> */}
          <ScrollRevealItem
            className=" rd-3  sahdow-xl  bg-clip-padding xs:g-row-7/9 xs:g-col-2/3 grid"
            delay={SECOND_COLUMN_DELAY}
          >
            <a href="#contact" className="block rd-3">
              <CardContainer
                gradient={""}
                borderGradeintFrom={"from-white/20 !via-slate3A  !to-white/20"}
                borderGradeintTo="to-white/8"
              >
                <div
                  className="block h-full  bg-gradient-to-b from-black/30 via-black/25 via-60% "
                  style={{ gridArea: "1/1/-1/-1" }}
                >
                  <div className="flex flex-col h-full">
                    <div className="px-5 pt-5 xs:px-6  xs:pt-5 ">
                      <p className="fs-xl c-base11">{t.cta}</p>
                    </div>
                    <div className="lt-xs:h-4"></div>
                    <div className="grid items-end pl-10  xs:pl-16 pt-3 ">
                      <div className=" relative isolate ">
                        {/* soft light behind the arrow (CTA_GLOW_MASK) */}
                        <div className="w-full h-50 relative top-5">
                          <div
                            className="absolute -top-7.5 -left-7.5 right-0 bottom-0 bg-gradient-to-br from-white/20 to-transparent"
                            style={CTA_GLOW_MASK}
                          />
                        </div>
                        <div className="absolute mt-auto flex justify-end right-5 bottom-5 xs:right-6  xs:bottom-5 ">
                          <div className="aspect-ratio-1/1 rd-full  w-12 h-12 flex justify-center items-center  bg-gradient-to-br from-transparent via-transparent via-30%  hover:to-base3A relative">
                            <GradientBorderOverlay from="from-base6A" via="via-base3A" direction="135deg" />
                            <Icon name="bf-i-ph-arrow-right" className="c-base11 fs-lg" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContainer>
            </a>
          </ScrollRevealItem>
        </ul>
      </div>
    </section>
  );
}

function Overlay({ expanded }) {
  return (
    <div className="relative">
      {!expanded && (
        <div className="bg-gradient-via-b from-transparent  via-base1 h-20 absolute w-full bottom-0 -translate-y-0% z-10 "></div>
      )}
    </div>
  );
}

function Li({ className = "", children }) {
  return (
    <li className={`${className} flex gap-1.5 items-baseline`}>
      <div className="pb-0.125em ">
        <div className="w-1.5 h-1.5 rd-full  bg-base6 shrink-0 " />
      </div>
      <div className="grow">{children}</div>
    </li>
  );
}
