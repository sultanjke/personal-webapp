import EXPERIENCES_DATA from "@/constants/EXPERIENCES_DATA";
import Space from "../ui/Space";
import BluredCircle from "./BluredCircle";
import Icon from "../ui/Icon";
import { ExpandableGroup } from "../ui/ExpandableCard";
import LogoCard from "../ui/LogoCard";
import SkillChips from "../ui/SkillChips";
import { LinkPreview } from "@/components/ui/link-preview";

// the role still in progress gets a framed "Current position" box
const isCurrent = (item: (typeof EXPERIENCES_DATA)[string]) => item.end === "Present";

export default function Experiences() {
  const experiences = Object.entries(EXPERIENCES_DATA);
  const currentIndex = experiences.findIndex(([, item]) => isCurrent(item));
  const currentRow = currentIndex === -1 ? -1 : Math.floor(currentIndex / 2);

  return (
    <section className="relative">
      <BluredCircle radius={200} top="20%" left="95%" color="c-gold2" blur="200px" />
      <BluredCircle radius={250} top="10rem" left="20%" color="c-sky1 opacity-50" blur="200px" />

      <div className="mx-auto max-w-page">
        <h2 className="H1" id="experience">
          Experience
        </h2>
        <Space size="h-8" />
        {/* two cards per row, sharing its height; clicking either card opens or closes both (same row group) */}
        <ExpandableGroup>
          <ul role="list" className="list-none grid grid-cols-2 gap-2 sm:gap-3">
            {experiences.map(([key, item], index) => (
              <ExperienceCard
                key={key}
                {...item}
                row={String(Math.floor(index / 2))}
                // the other card in the "Current position" box's row gets a matching frame with a reveal hint
                besideCurrent={Math.floor(index / 2) === currentRow && !isCurrent(item)}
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
  end,
  startMobile,
  endMobile,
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
}: (typeof EXPERIENCES_DATA)[string] & { row: string; besideCurrent: boolean }) {
  const dates = (from: string, to: string) => `${from.replace(/^• /, "")} – ${to}`;
  const details = [
    location && { icon: "bf-i-ph-map-pin", text: location },
    format && { icon: "bf-i-ph-monitor", text: format },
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
        end === "Present"
          ? { icon: "bf-i-ph-lightning", text: "Current position", beam: true }
          : besideCurrent
          ? {
              text: "Press to reveal details",
              openText: "Press to hide details",
              muted: true,
            }
          : undefined
      }
      meta={dates(startMobile, endMobile)}
      ariaLabel={`${title} at ${company}`}
      expandable
      expandGroup={row}
    >
      <div className="mt-4 pt-4 b-t-1 b-[#e8e8ec]">
        <p className="text-xs c-[#60646c]">{company}</p>
        <ul className="mt-3 text-sm leading-relaxed c-[#1c2024] space-y-2">
          {whatIDid.map((item, index) => (
            <Li key={`what-i-did-${title}-${index}`}>{item}</Li>
          ))}
        </ul>
        {(githubLink || projectLink) && (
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
        )}
        <SkillChips skills={skills} variant="light" className="mt-4" />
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
