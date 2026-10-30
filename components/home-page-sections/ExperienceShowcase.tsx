"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type EXPERIENCES_DATA from "@/constants/EXPERIENCES_DATA";
import Icon from "../ui/Icon";
import { CARD_NOISE, CardLogo } from "../ui/LogoCard";
import SkillChips from "../ui/SkillChips";
import { LinkPreview } from "@/components/ui/link-preview";

type Experience = (typeof EXPERIENCES_DATA)[string];

const dates = (from: string, to: string) => `${from.replace(/^• /, "")} – ${to}`;
// the card header drops suffixes like ", Freelance"; the revealed card shows the full name
const shortName = (company: string) => company.split(",")[0];

// Experience as white cards (same look as the Certificates cards): one card revealed full-width on
// top with its details, the rest in a two-column grid below. Clicking a grid card reveals it; the
// cards glide to their new places with a view transition where the browser supports it.
export default function ExperienceShowcase({ items }: { items: [string, Experience][] }) {
  const [selectedKey, setSelectedKey] = useState(items[0]?.[0]);
  const revealedRef = useRef<HTMLDivElement>(null);
  const selected = items.find(([key]) => key === selectedKey) ?? items[0];
  if (!selected) return null;
  const rest = items.filter(([key]) => key !== selected[0]);

  const select = (key: string) => {
    const update = () => flushSync(() => setSelectedKey(key));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // not in TypeScript's DOM types yet
    const startViewTransition = (document as any).startViewTransition?.bind(document);
    const done = () => {
      // keyboard and screen-reader users land on the newly revealed card; scroll it into view
      revealedRef.current?.focus({ preventScroll: true });
      revealedRef.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    };
    if (startViewTransition && !reduceMotion) startViewTransition(update).finished.then(done);
    else {
      update();
      done();
    }
  };

  return (
    <ul role="list" className="list-none grid grid-cols-2 gap-2 sm:gap-3">
      <li className="col-span-2" style={{ viewTransitionName: `experience-${selected[0]}` }}>
        <RevealedCard {...selected[1]} cardRef={revealedRef} />
      </li>
      {rest.map(([key, item]) => (
        <li key={key} className="flex" style={{ viewTransitionName: `experience-${key}` }}>
          <CompactCard {...item} onSelect={() => select(key)} />
        </li>
      ))}
    </ul>
  );
}

function CardBackground() {
  return (
    <span
      className="absolute inset-0 -z-10 pointer-events-none"
      style={{ backgroundImage: CARD_NOISE, backgroundRepeat: "repeat" }}
    />
  );
}

// white cards, so colors are fixed light-theme slate values rather than the dark-theme tokens
function CompactCard({
  title,
  company,
  logo,
  startMobile,
  endMobile,
  onSelect,
}: Experience & { onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`${title} at ${company}: show details`}
      className="group relative isolate overflow-clip w-full flex flex-col gap-3 text-left p-3 sm:p-4 bg-white rd-3"
    >
      <CardBackground />
      <span className="h-7 flex items-center justify-between gap-2">
        <CardLogo logo={logo} label={shortName(company)} />
        <Icon
          name="bf-i-ph-caret-down"
          className="c-[#8b8d98] shrink-0 transition duration-200 group-hover:translate-y-0.5 group-hover:c-[#1c2024]"
        />
      </span>
      <span className="grow font-display fw-500 text-sm sm:text-base leading-snug tracking-wide c-[#1c2024]">
        {title}
      </span>
      <span className="c-[#60646c] text-xs">{dates(startMobile, endMobile)}</span>
    </button>
  );
}

function RevealedCard({
  title,
  start,
  end,
  startMobile,
  endMobile,
  company,
  logo,
  whatIDid,
  skills,
  githubLink,
  projectLink,
  cardRef,
}: Experience & { cardRef: React.Ref<HTMLDivElement> }) {
  return (
    // focusable (not tabbable) so focus can move here after a card is revealed
    <div
      ref={cardRef}
      tabIndex={-1}
      aria-label={`${title} at ${company}`}
      className="relative isolate overflow-clip bg-white rd-3 p-3 sm:p-4 outline-none"
    >
      <CardBackground />
      <div className="flex flex-col gap-3">
        <span className="h-7 flex items-center">
          <CardLogo logo={logo} label={shortName(company)} active />
        </span>
        <h3 className="font-display fw-500 text-sm sm:text-base leading-snug tracking-wide c-[#1c2024]">{title}</h3>
        <span className="c-[#60646c] text-xs">{dates(startMobile, endMobile)}</span>
      </div>

      <div className="mt-4 b-t-1 b-[#e8e8ec] pt-4">
        <p className="c-[#60646c] text-xs">
          {company} • {dates(start, end)}
        </p>
        <ul className="mt-3 text-sm c-[#1c2024] space-y-0.8em">
          {whatIDid.map((item, index) => (
            <li key={`what-i-did-${title}-${index}`} className="flex gap-2 items-baseline">
              <span className="w-1.5 h-1.5 rd-full bg-[#b9bbc6] shrink-0 -translate-y-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {(githubLink || projectLink) && (
          <div className="flex gap-2 mt-4">
            {githubLink &&
              (githubLink.startsWith("http") ? (
                <LinkPreview
                  url={githubLink}
                  className="flex items-center gap-1 hover:underline text-[#1c2024] py-1 px-3 text-xs b-1 b-[#cdced6] rd-1"
                >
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
              <LinkPreview
                url={projectLink}
                className="flex items-center gap-1 hover:underline text-[#1c2024] py-1 px-3 text-xs b-1 b-[#cdced6] rd-1"
              >
                <Icon name="bf-i-ph-arrow-up-right" />
                Project
              </LinkPreview>
            )}
          </div>
        )}
        <SkillChips skills={skills} variant="light" className="mt-4" />
      </div>
    </div>
  );
}
