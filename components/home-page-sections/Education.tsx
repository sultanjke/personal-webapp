import { getEducation } from "@/constants/EDUCATION_DATA";
import { getDictionary, type Locale } from "@/i18n";
import Icon from "../ui/Icon";
import DesktopOnly from "../ui/DesktopOnly";
import GradientMask from "../ui/GradientMask";
import MobileOnly from "../ui/MobileOnly";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";
import { ScrollReveal, ScrollRevealItem } from "@/components/ui/scroll-reveal";

export default function Education({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).education;
  return (
    <section className="relative" suppressHydrationWarning>
      <BluredCircle radius={200} top="20%" left="5%" color="c-purple2" blur="200px" />

      <div className="mx-auto max-w-page">
        <ScrollReveal as="h2" className="H1" id="education">
          {t.heading}
        </ScrollReveal>
        <Space size="h-8" />
        <ul role="list" className="list-none list-disc-outside pt-4 b-l-2 b-transparent relative">
          <GradientMask
            className="absolute -top-5% -bottom-5% -left-2px -z-1"
            direction="to bottom"
            transparencyStops={[
              [0, 0],
              [10, 100],
              [90, 100],
              [100, 0],
            ]}
          >
            <div className="w-2px b-base5A b-dashed b-l-2 h-full"></div>
          </GradientMask>
          <EducationItem
            {...getEducation(locale, "kbtu")}
            visitWebsite={t.visitWebsite}
            revealDelay={0}
          ></EducationItem>
          <EducationItem
            {...getEducation(locale, "apec")}
            visitWebsite={t.visitWebsite}
            revealDelay={0.12}
          ></EducationItem>
        </ul>
      </div>
    </section>
  );
}

function EducationItem({
  degree,
  start,
  end,
  startMobile,
  endMobile,
  university,
  logo,
  website,
  details,
  visitWebsite,
  revealDelay,
}: {
  degree: string;
  start: string;
  end: string;
  startMobile: string;
  endMobile: string;
  university: string;
  logo?: string;
  website?: string;
  details: string[];
  visitWebsite: (university: string) => string;
  /** seconds the item waits before fading in on scroll */
  revealDelay: number;
}) {
  return (
    <ScrollRevealItem className="-ml-1.75 flex gap-2" delay={revealDelay}>
      <div className="w-3 h-3 bg-[#5a6169] rd-1 shrink-0 grow-0"></div>
      <div className="pis-2">
        <h3 className="">
          <div className="flex items-center gap-2">
            {logo && (
              <img
                src={logo}
                alt={university}
                fetchPriority="low"
                className="w-8 h-8 object-contain bg-white rounded-md"
              />
            )}
            <div className="H5 line-height-0.8 tracking-wide">{university}</div>
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noreferrer"
                aria-label={visitWebsite(university)}
                className="c-base11 hover:c-base12 shrink-0 leading-0 mb-1"
              >
                <Icon name="i-ph-arrow-square-out" className="fs-lg inline-block" />
              </a>
            )}
          </div>
          <Space size="h-1" />
          <div className="flex flex-wrap items-baseline tracking-wide">
            <div className="font-content c-base11 sm:whitespace-nowrap mie-2">{degree}</div>
            <DesktopOnly>
              <div className="c-base11 fs-sm ">
                • {start} - {end}
              </div>
            </DesktopOnly>
            <MobileOnly>
              <div className="c-base11 fs-sm ">
                • {startMobile} - {endMobile}
              </div>
            </MobileOnly>
          </div>
        </h3>

        <Space size="h-6" />
        <ul
          className={`list-disc-outside fs-sm space-y-1.2em mb-8`}
          style={{
            listStyleImage: 'url("circle-list-item-marker.svg")',
          }}
        >
          {details &&
            details.length > 0 &&
            details.map((item, index: number) => {
              return <Li key={`education-detail-${index}`}>{item}</Li>;
            })}
        </ul>

        <Space size="xs:h-2 h-8" />
      </div>
    </ScrollRevealItem>
  );
}

function Li({ className = "", children }) {
  return (
    <li className={`${className} flex gap-1.5 items-baseline`}>
      <div className="pb-0.125em ">
        <div className="w-1.5 h-1.5 rd-full bg-base6 shrink-0 " />
      </div>
      <div className="grow">{children}</div>
    </li>
  );
}
