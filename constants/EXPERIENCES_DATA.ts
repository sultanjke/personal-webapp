import { formatMonth } from "@/utils/format-month";

type WorkFormat = "On-site" | "Hybrid" | "Remote";

type WorkDataItem = {
  company: string;
  // long words in titles can carry a soft hyphen (­) where they may break on narrow phone cards
  // company logo in public/icons (with an entry in LOGOS in components/ui/LogoCard.tsx); without one the card shows `company` as text
  logo?: string;
  title: string;
  // shown in the card details: "Almaty · Hybrid" (fields left out are skipped)
  location?: string;
  format?: WorkFormat;
  // "YYYY-MM"; no `end` means it's the current position
  start: string;
  end?: string;
  whatIDid: string[];
  skills?: string[];
  githubLink?: string;
  projectLink?: string;
};

const EXPERIENCES_DATA: Record<string, WorkDataItem> = {
  kazakhtelecom: {
    company: 'JSC "Kazakhtelecom"',
    logo: "/icons/kt.svg",
    title: "Software Engineering Intern",
    location: "Almaty, Kazakhstan",
    format: "Hybrid",
    start: "2026-10",
    end: "2026-12",
    whatIDid: [
      "Wrote and optimized SQL queries in Apache Impala (via DBeaver) to extract, transform, and validate large datasets for the data analytics department.",
      "Developed Python scripts to automate data processing, quality checks, and recurring reporting for analysts.",
      "Built internal web tools and dashboards with React.js, Next.js, and Node.js to give analysts easy access to data.",
    ],
    skills: ["Python", "SQL", "Apache Impala", "DBeaver", "React", "Typescript", "Node.js"],
  },
  kmg: {
    company: 'JSC "National Company "KazMunayGas"',
    logo: "/icons/kmg.svg",
    title: "Software Engineering Intern",
    location: "Astana, Kazakhstan",
    format: "On-site",
    start: "2025-04",
    end: "2025-05",
    whatIDid: [
      "Developed a Python script to automate the extraction of legal entity data for 200+ companies using BINs via Open Data Portal API, reducing manual lookup time by 70%.",
      "Built a proof-of-concept Data Lakehouse using MinIO, Apache Iceberg, PySpark, Project Nessie, and Dremio to enable structured data loading, analysis, and support for BI reporting and visualization.",
    ],
    skills: ["Python", "REST APIs", "PySpark", "Apache Iceberg", "MinIO", "Dremio"],
    githubLink: "https://github.com/sultanjke/bin-parsing",
    projectLink: "https://github.com/sultanjke/datalakehouse-concept",
  },
  tco: {
    company: "Tengizchevroil",
    logo: "/icons/tco.svg",
    title: "Software Engineering Intern",
    location: "Atyrau, Kazakhstan",
    format: "On-site",
    start: "2024-08",
    end: "2024-09",
    whatIDid: [
      "Developed a C# script using .NET SDK to parse user login activity from OSIsoft PI Client, reducing manual log review time by 50% and enhancing operational monitoring.",
      "Flagged 200+ inactive employee accounts (within 3 months) by analyzing OSIsoft PI login logs, reducing security risk and manual audit effort by 80%.",
      "Streamlined user identity management by integrating the solution with Active Directory via LDAP, enabling the retrieval of detailed employee information, including full name, corporate email, and supervisor using their account identifier (CAI).",
    ],
    skills: ["C#", ".NET", "OSIsoft PI", "LDAP", "Active Directory"],
    githubLink: "https://github.com/sultanjke/log-analyzer",
  },
  ncoc: {
    company: "North Caspian Operating Company N. V. (NCOC)",
    logo: "/icons/ncoc.svg",
    title: "Cybersecurity Analyst Intern",
    location: "Atyrau, Kazakhstan",
    format: "On-site",
    start: "2023-07",
    end: "2023-08",
    whatIDid: [
      "Developed and implemented a project addressing complex business challenges related to data management and privacy into concrete & tangible recommendations within the Improvement Portfolio Tool (IPT) and Power BI Dashboard contents, classified as restricted data by the company's policy.",
      "Organized user access roles and streamlined data handling processes, improving data security compliance and reducing unauthorized access incidents by 20%.",
    ],
    skills: ["Power BI", "Data Privacy", "Access Management", "Risk Assessment"],
  },
};

/** the experiences in display order, with formatted dates ("Oct 2026 – Present") */
export function getExperiences() {
  return Object.entries(EXPERIENCES_DATA).map(([key, item]) => ({
    id: key,
    company: item.company,
    logo: item.logo,
    title: item.title,
    location: item.location,
    format: item.format,
    current: !item.end,
    dates: `${formatMonth(item.start, true)} – ${formatMonth(item.end, true)}`,
    whatIDid: item.whatIDid,
    skills: item.skills,
    githubLink: item.githubLink,
    projectLink: item.projectLink,
  }));
}
export type Experience = ReturnType<typeof getExperiences>[number];

export default EXPERIENCES_DATA;
