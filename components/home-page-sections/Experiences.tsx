import { getExperiences, type Experience } from "@/constants/EXPERIENCES_DATA";
import { getDictionary, type Dictionary, type Locale } from "@/i18n";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";
import Icon from "../ui/Icon";
import { ExpandableGroup } from "../ui/ExpandableCard";
import LogoCard from "../ui/LogoCard";
import SkillChips from "../ui/SkillChips";
import { LinkPreview } from "@/components/ui/link-preview";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function Experiences({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).experience;
  const experiences = getExperiences(locale);
  // the role still in progress (no end date) gets a framed "Current position" box
  const currentIndex = experiences.findIndex((item) => item.current);
  const currentRow = currentIndex === -1 ? -1 : Math.floor(currentIndex / 2);

  return (
    <section className="relative" suppressHydrationWarning>
      <BluredCircle radius={200} top="20%" left="95%" color="c-gold2" blur="200px" />
      <BluredCircle radius={250} top="10rem" left="20%" color="c-sky1 opacity-50" blur="200px" />

      <div className="mx-auto max-w-page">
        <ScrollReveal as="h2" className="H1" id="experience">
          {t.heading}
        </ScrollReveal>
        <Space size="h-8" />
        {/* two cards per row, sharing its height; clicking either card opens or closes both (same row group) */}
        <ExpandableGroup>
          <ul role="list" className="list-none grid grid-cols-2 gap-2 sm:gap-3">
            {experiences.map((item, index) => (
              <ExperienceCard
                key={item.id}
                {...item}
                t={t}
                row={String(Math.floor(index / 2))}
                // the other card in the "Current position" box's row gets a matching frame with a reveal hint
                besideCurrent={Math.floor(index / 2) === currentRow && !item.current}
                // fades in on scroll; the right-hand card a step after the left one
                revealDelay={(index % 2) * 0.12}
              />
            ))}
          </ul>
        </ExpandableGroup>
      </div>
    </section>
  );
}

// Same white card as Certificates (without the corner watermark), expanding in place to show the details.
function ExperienceCard({
  title,
  current,
  dates,
  company,
  logo,
  location,
  format,
  whatIDid,
  skills,
  githubLink,
  projectLink,
  row,
  besideCurrent,
  t,
  revealDelay,
}: Experience & { row: string; besideCurrent: boolean; t: Dictionary["experience"]; revealDelay: number }) {
  const details = [
    location && { icon: "bf-i-ph-map-pin", text: location },
    format && { icon: "bf-i-ph-monitor", text: t.formats[format] },
  ].filter(Boolean) as { icon: string; text: string }[];
  // white card: light-theme slate values, not the dark-theme tokens
  const linkClass =
    "flex items-center gap-1 hover:underline text-[#1c2024] h-auto! py-1! px-3! text-xs b-1 b-[#d9d9e0] hover:b-[#b9bbc6] rd-1";

  return (
    <LogoCard
      logo={logo}
      // the card header drops suffixes like ", Freelance"; the details show the full name
      label={company.split(",")[0]}
      title={title}
      details={details}
      highlight={
        current
          ? { icon: "bf-i-ph-lightning", text: t.currentPosition, beam: true }
          : besideCurrent
          ? {
              text: t.revealDetails,
              openText: t.hideDetails,
              muted: true,
            }
          : undefined
      }
      meta={dates}
      ariaLabel={t.roleAt(title, company)}
      expandable
      expandGroup={row}
      revealDelay={revealDelay}
      toggleLabels={{ show: t.showDetailsLabel, hide: t.hideDetailsLabel }}
    >
      <div className="mt-4 pt-4 b-t-1 b-[#e8e8ec]">
        <p className="text-xs c-[#60646c]">{company}</p>
        <ul className="mt-3 text-sm leading-relaxed c-[#1c2024] space-y-2">
          {whatIDid.map((item, index) => (
            <Li key={`what-i-did-${title}-${index}`}>{item}</Li>
          ))}
        </ul>
        {/* {(githubLink || projectLink) && (
          <div className="flex flex-wrap gap-2 mt-4">
            {githubLink &&
              (githubLink.startsWith("http") ? (
                <LinkPreview url={githubLink} className={linkClass}>
                  <Icon name="bf-i-ph-github-logo" />
                  Source
                </LinkPreview>
              ) : (
                <div className="flex items-center gap-1 c-[#60646c] text-xs">
                  <Icon name="bf-i-ph-lock-key mr-1" />
                  {githubLink}
                </div>
              ))}
            {projectLink && (
              <LinkPreview url={projectLink} className={linkClass}>
                <Icon name="bf-i-ph-arrow-up-right" />
                Project
              </LinkPreview>
            )}
          </div>
        )} */}
        <SkillChips skills={skills} variant="light" label={t.skills} className="mt-4" />
      </div>
    </LogoCard>
  );
}

function Li({ className = "", children }) {
  return (
    <li className={`${className} flex gap-1.5 items-baseline`}>
      <div className="pb-0.125em ">
        <div className="w-1.5 h-1.5 rd-full bg-[#b9bbc6] shrink-0 " />
      </div>
      <div className="grow">{children}</div>
    </li>
  );
}
