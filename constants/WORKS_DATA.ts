import WashlyImage from "@/public/works/washly.png";
import StockifyImage from "@/public/works/stockify-dashboard.png";
import ApecImage from "@/public/works/apec.png";
import ApecImage2 from "@/public/works/apec-2.png";
import ApecImage3 from "@/public/works/apec-3.png";
import Portfolio from "@/public/works/portfolio.png";
import KBCImage from "@/public/works/kbc.png";
import ShanyraqImage1 from "@/public/works/shanyraq-1.png";
import ShanyraqImage3 from "@/public/works/shanyraq-3.png";
import ShanyraqImage4 from "@/public/works/shanyraq-4.png";
import ShanyraqImage5 from "@/public/works/shanyraq-5.png";
import ShanyraqImage6 from "@/public/works/shanyraq-6.png";
import ShanyraqImage7 from "@/public/works/shanyraq-7.png";
import StockifyShowcase2 from "@/public/works/stockify-inventory.png";
import StockifyShowcase3 from "@/public/works/stockify-products.png";
import StockifyShowcase4 from "@/public/works/stockify-settings.png";
import StockifyShowcase5 from "@/public/works/stockify-expenses.png";
import { StaticImageData } from "next/image";

type WorkDataItem = {
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  imgs: StaticImageData[];
  cardImg?: StaticImageData;
  cardImgs?: StaticImageData[];
  whatIDid: string[];
  githubLink?: string;
};

// keeps the keys (WORKS_DATA.washly, ...) while checking every entry against WorkDataItem
const defineWorks = <T extends Record<string, WorkDataItem>>(works: T) => works;

const WORKS_DATA = defineWorks({
  apecpetrotechnic: {
    title: "APEC PetroTechnic",
    subtitle: "UI & UX Design for the college website",
    tools: ["Figma", "Wordpress"],
    imgs: [ApecImage, ApecImage2, ApecImage3],
    githubLink:
      "https://www.figma.com/proto/Pf2gXttoaufRbSOVSt4pg0/apec.edu.kz?page-id=0%3A1&node-id=6-2&viewport=518%2C190%2C0.11&t=CWSHFrRQDkyrbtHT-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=6%3A2",
    description:
      "A ready-to-launch website for APEC PetroTechnic College, designed in Figma and developed using Wordpress CMS with a custom theme.",
    whatIDid: ["Designed the whole UI in Figma and developed the website using Wordpress with a custom theme"],
  },
  washly: {
    title: "Washly",
    subtitle: "A landing-page for an on-demand car wash platform",
    tools: ["NextJS", "React", "TypeScript", "Tailwind CSS", "Radix UI"],
    imgs: [WashlyImage],
    githubLink: "https://github.com/sultanjke/washly-landing-page",
    description:
      "Next.js 16 + React 19 app-router landing page with TypeScript, Tailwind CSS v4, and Next Themes for light/dark theming.",
    whatIDid: [
      "Washly Landing is a production-ready marketing site that introduces the consumer app and partner platform. It includes animated sections, pricing tables, partner onboarding flows, and a theme toggle that switches both UI palette and copy.",
    ],
  },
  shanyraq: {
    title: "Shanyraq",
    subtitle: "Full-stack pilot MVP for transparent apartment construction and building management in Kazakhstan",
    tools: ["NextJS", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Vercel Blob", "shadcn/ui"],
    cardImg: ShanyraqImage1,
    cardImgs: [ShanyraqImage1, ShanyraqImage3, ShanyraqImage6],
    imgs: [ShanyraqImage1, ShanyraqImage3, ShanyraqImage4, ShanyraqImage5, ShanyraqImage6, ShanyraqImage7],
    githubLink: "https://github.com/sultanjke/shanyraq-client",
    description:
      "Shanyraq is a full-stack pilot MVP for transparent apartment construction and building management in Kazakhstan. It gives residents, managers, contractors, and auditors one evidence base for documents, finance, approvals, risk checks, and audit history.",
    whatIDid: [
      "Built a role-based Next.js App Router application with localized resident, manager, contractor, and auditor workflows.",
      "Implemented document versioning, transparent financial reporting, resident approvals, and simulated red-flag risk checks for construction and building-management oversight.",
      "Added secure demo authentication, a Drizzle/PostgreSQL data model, Vercel Blob upload support with a local fallback, and hash-chain audit events for accountability.",
    ],
  },
  kbc: {
    title: "Kausar Business Consulting",
    subtitle: "UI & UX Design for the Kausar Business Consulting Agency",
    tools: ["Figma"],
    imgs: [KBCImage],
    githubLink:
      "https://www.figma.com/proto/ImFytyA2QUKEcnx8kCAVav/BI---TECH--Kausar-Business-Consulting--Project?page-id=0%3A1&node-id=47-2&viewport=1591%2C451%2C0.36&t=D5PrW2z1m2Fxf8NU-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=47%3A2",
    description:
      "A professional website design for Kausar Business Consulting Agency, focused on showcasing their services and expertise.",
    whatIDid: ["Designed the entire UI/UX in Figma, focusing on a clean and professional look."],
  },
  mecheyevs: {
    title: "You're here!",
    subtitle: "A portfolio website to showcase my works",
    tools: ["NextJS", "TypeScript", "React", "UnoCSS", "Motion", "Radix UI"],
    description:
      "A portfolio website to showcase my works, built with Next.js, React and TypeScript, styled with UnoCSS and animated with Motion.",
    imgs: [Portfolio],
    githubLink: "https://github.com/sultanjke/personal-webapp",
    whatIDid: [
      "Designed and developed the entire portfolio website from scratch, focusing on responsive design and user experience.",
    ],
  },
  stockify: {
    title: "Stockify",
    subtitle:
      "Building and deploying a full-stack Inventory (Warehouse) Management Application using Nextjs, Redux, Node, and AWS.",
    tools: ["NextJS", "React", "Redux", "Tailwind CSS", "NodeJS", "AWS Services", "Prisma ORM", "Material UI"],
    imgs: [StockifyImage, StockifyShowcase2, StockifyShowcase3, StockifyShowcase4, StockifyShowcase5],
    githubLink: "https://github.com/sultanjke/stockify-client",
    description:
      "This is a complete Full Stack Inventory Management Dashboard Application designed to streamline business operations. It allows users to track inventory, manage products, monitor sales and purchases, and view expense summaries through an interactive dashboard.",
    whatIDid: [
      "The application is built using Next.js for a high-performance frontend, styled with Tailwind CSS, and utilizes Material UI Data Grid for handling complex datasets. State management is robustly handled by Redux Toolkit and RTK Query. The backend is powered by Node.js and Express, using Prisma ORM for seamless database interactions with PostgreSQL.",
      "The project also includes a comprehensive deployment strategy using AWS services including RDS, EC2, API Gateway, Amplify, and S3.",
    ],
  },
});

/** one work, typed as WorkDataItem */
export function getWork(key: keyof typeof WORKS_DATA): WorkDataItem {
  return WORKS_DATA[key];
}

export default WORKS_DATA;
