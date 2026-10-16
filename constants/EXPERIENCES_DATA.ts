type WorkDataItem = {
  company: string;
  title: string;
  start: string;
  end: string;
  startMobile: string;
  endMobile: string;
  whatIDid: string[];
  skills?: string[];
  githubLink?: string;
  projectLink?: string;
};
type WorkData = Record<string, WorkDataItem>;

const EXPERIENCES_DATA: WorkData = {
  kazakhtelecom: {
    company: 'JSC "Kazakhtelecom"',
    title: "Software Engineering Intern",
    start: "• October 2026",
    end: "Present",
    startMobile: "• Oct 2026",
    endMobile: "Present",
    whatIDid: [
      "Write and optimize SQL queries in Apache Impala (via DBeaver) to extract, transform, and validate large datasets for the data analytics department.",
      "Develop Python scripts to automate data processing, quality checks, and recurring reporting for analysts.",
      "Build internal web tools and dashboards with React.js, Next.js, and Node.js to give analysts easy access to data."
    ],
    skills: ["Python", "SQL", "Apache Impala", "DBeaver", "React", "Typescript", "Node.js"],
  },
  kmg: {
    company: 'JSC "National Company "KazMunayGas"',
    title: "Software Engineering Intern",
    start: "• April 2025",
    end: "May 2025",
    startMobile: "• Apr 2025",
    endMobile: "May 2025",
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
    title: "Software Engineering Intern",
    start: "• August 2024",
    end: "September 2024",
    startMobile: "• Aug 2024",
    endMobile: "Sep 2024",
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
    title: "Cybersecurity Analyst Intern",
    start: "• July 2023",
    end: "August 2023",
    startMobile: "• Jul 2023",
    endMobile: "Aug 2023",
    whatIDid: [
      "Developed and implemented a project addressing complex business challenges related to data management and privacy into concrete & tangible recommendations within the Improvement Portfolio Tool (IPT) and Power BI Dashboard contents, classified as restricted data by the company's policy.",
      "Organized user access roles and streamlined data handling processes, improving data security compliance and reducing unauthorized access incidents by 20%.",
    ],
    skills: ["Power BI", "Data Privacy", "Access Management", "Risk Assessment"],
  },
  bitech: {
    company: "BI - TECH, Freelance",
    title: "UI/UX Designer",
    start: "• December 2023",
    end: "April 2024",
    startMobile: "• Sep 2021",
    endMobile: "Apr 2023",
    whatIDid: [
      "Designed intuitive UI/UX for 5+ client web applications using Figma, collaborating with developers to deliver responsive, high-performance solutions that met client requirements.",
    ],
    skills: ["Onlook", "Figma", "Prototyping", "System Design"],
  },
};
export default EXPERIENCES_DATA;
