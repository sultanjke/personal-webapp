import Icon from "../ui/Icon";
import Gallery from "../ui/Gallery";
import { StaticImageData } from "next/image";

type Category = "UI Design" | "Front End" | "Back End";

/** the modal's texts in the page's language (works.* in the dictionaries) */
export type WorkLabels = {
  openDetails: string;
  liveWebsite: string;
  source: string;
  technologiesUsed: string;
  whatIDid: string;
};

type Props = {
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  imgs: StaticImageData[];
  whatIDid: string[];
  categories?: Category[];
  linkToProject?: string;
  githubLink?: string;
  labels: WorkLabels;
};

const TOOL_ICONS: Record<string, string> = {
  NextJS: "i-logos-nextjs-icon",
  React: "i-logos-react",
  "T3 Stack": "i-ph-stack-duotone",
  Prisma: "i-logos-prisma",
  TypeScript: "i-logos-typescript-icon",
  "Server Components": "i-ph-hard-drives-duotone",
  "Tailwind CSS": "i-logos-tailwindcss-icon",
  PostgreSQL: "i-logos-postgresql",
  "Framer Motion": "i-logos-framer",
  MetaMask: "i-logos-metamask-icon",
  Redux: "i-logos-redux",
  NodeJS: "i-logos-nodejs-icon",
  "AWS Services": "i-logos-aws",
  Figma: "i-logos-figma",
  Wordpress: "i-logos-wordpress-icon",
};

export default function WorkItemModalContent({
  title,
  imgs,
  description,
  subtitle,
  tools,
  whatIDid,
  categories,
  linkToProject,
  githubLink,
  labels,
}: Props) {
  return (
    <div className="">
      <h3 className="H1">{title}</h3>
      <div className="h-3"></div>
      <p className="c-base11">{subtitle}</p>
      <div className="flex gap-4">
        {linkToProject && (
          <a href={linkToProject} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
            {labels.liveWebsite}
            <Icon name="bf-i-ph-arrow-up-right" className="c-base11 fs-lg" />
          </a>
        )}
        {githubLink && (
          <a href={githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
            {labels.source}
            <Icon name="bf-i-ph-arrow-up-right" className="c-base11 fs-lg" />
          </a>
        )}
      </div>
      <div className="h-6"></div>
      <Gallery images={imgs.map((img) => ({ imgObject: img, src: "", alt: "" }))} />
      {tools && tools.length > 0 && (
        <>
          <div className="h-6"></div>
          <Tools tools={tools} heading={labels.technologiesUsed} />
          <div className="h-6"></div>
          <div className="b-1 b-base4"></div>
        </>
      )}

      <div className="h-6"></div>
      {/* <h3 className='H4 c-base11'>Description</h3> */}
      <p className="">{description}</p>
      <div className="h-6"></div>
      <h3 className="H4">{labels.whatIDid}</h3>
      <ul>
        {whatIDid &&
          whatIDid.length > 0 &&
          whatIDid.map((i, index) => {
            return <li key={`${title}-what-I-did-${index}`}>{i}</li>;
          })}
      </ul>
    </div>
  );
}

function Tools({ tools, heading }: { tools: string[]; heading: string }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      <h4 className="fw-500 c-base11 mr-auto">{heading}</h4>
      <div className="h-3"></div>
      <ul className="flex gap-1.5 flex-wrap">
        {tools.map((t, index) => {
          const iconClass = TOOL_ICONS[t];
          if (iconClass) {
            return (
              <li
                key={`technologies-used-${index}`}
                title={t}
                tabIndex={0}
                aria-label={t}
                className="group relative rd-full b-1 b-base6 p-2 flex items-center justify-center bg-base2 outline-none focus-visible:b-base8"
              >
                <Icon name={iconClass} className="text-xl" />
                <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rd-full b-1 b-base6 bg-base2 px-2 py-0.5 fs-xs c-base11 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                  {t}
                </span>
              </li>
            );
          }
          return (
            <li
              key={`technologies-used-${index}`}
              className="rd-full b-1 b-base6 px-2.5 fs-xs whitespace-nowrap c-base11 flex items-center justify-center"
            >
              {t}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

