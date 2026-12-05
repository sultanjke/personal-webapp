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
import type { Locale, Localized } from "@/i18n";

type WorkDataItem = {
  /** a plain string when it's a name that stays the same in every language */
  title: string | Localized;
  subtitle: Localized;
  description: Localized;
  tools: string[];
  imgs: StaticImageData[];
  cardImg?: StaticImageData;
  cardImgs?: StaticImageData[];
  whatIDid: Localized<string[]>;
  githubLink?: string;
};

// keeps the keys (WORKS_DATA.washly, ...) while checking every entry against WorkDataItem
const defineWorks = <T extends Record<string, WorkDataItem>>(works: T) => works;

const WORKS_DATA = defineWorks({
  apecpetrotechnic: {
    title: "APEC PetroTechnic",
    subtitle: {
      en: "UI & UX Design for the college website",
      ru: "UI/UX-дизайн сайта колледжа",
      kk: "Колледж сайтының UI/UX дизайны",
    },
    tools: ["Figma", "Wordpress"],
    imgs: [ApecImage, ApecImage2, ApecImage3],
    githubLink:
      "https://www.figma.com/proto/Pf2gXttoaufRbSOVSt4pg0/apec.edu.kz?page-id=0%3A1&node-id=6-2&viewport=518%2C190%2C0.11&t=CWSHFrRQDkyrbtHT-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=6%3A2",
    description: {
      en: "A ready-to-launch website for APEC PetroTechnic College, designed in Figma and developed using Wordpress CMS with a custom theme.",
      ru: "Готовый к запуску сайт колледжа APEC PetroTechnic: дизайн в Figma, разработка на CMS WordPress с собственной темой.",
      kk: "APEC PetroTechnic колледжіне арналған, іске қосуға дайын сайт: дизайны Figma-да жасалып, WordPress CMS негізінде жеке тақырыппен әзірленген.",
    },
    whatIDid: {
      en: ["Designed the whole UI in Figma and developed the website using Wordpress with a custom theme"],
      ru: ["Спроектировал весь интерфейс в Figma и разработал сайт на WordPress с собственной темой"],
      kk: ["Бүкіл интерфейсті Figma-да жобалап, сайтты WordPress-те жеке тақырыппен әзірледім"],
    },
  },
  washly: {
    title: "Washly",
    subtitle: {
      en: "A landing-page for an on-demand car wash platform",
      ru: "Лендинг для сервиса автомойки по запросу",
      kk: "Сұраныс бойынша көлік жуу платформасының лендингі",
    },
    tools: ["NextJS", "React", "TypeScript", "Tailwind CSS", "Radix UI"],
    imgs: [WashlyImage],
    githubLink: "https://github.com/sultanjke/washly-landing-page",
    description: {
      en: "Next.js 16 + React 19 app-router landing page with TypeScript, Tailwind CSS v4, and Next Themes for light/dark theming.",
      ru: "Лендинг на Next.js 16 + React 19 (App Router) с TypeScript, Tailwind CSS v4 и Next Themes для светлой и тёмной темы.",
      kk: "TypeScript, Tailwind CSS v4 және ашық/қараңғы тақырыпқа арналған Next Themes қолданылған Next.js 16 + React 19 (App Router) лендингі.",
    },
    whatIDid: {
      en: [
        "Washly Landing is a production-ready marketing site that introduces the consumer app and partner platform. It includes animated sections, pricing tables, partner onboarding flows, and a theme toggle that switches both UI palette and copy.",
      ],
      ru: [
        "Washly Landing — готовый к продакшену маркетинговый сайт, который представляет клиентское приложение и партнёрскую платформу. В нём есть анимированные секции, таблицы тарифов, сценарии подключения партнёров и переключатель темы, меняющий и палитру интерфейса, и тексты.",
      ],
      kk: [
        "Washly Landing — тұтынушы қосымшасы мен серіктестер платформасын таныстыратын, өндіріске дайын маркетингтік сайт. Онда анимацияланған бөлімдер, тариф кестелері, серіктестерді қосу сценарийлері және интерфейстің түстерін де, мәтінін де ауыстыратын тақырып ауыстырғышы бар.",
      ],
    },
  },
  shanyraq: {
    title: "Shanyraq",
    subtitle: {
      en: "Full-stack pilot MVP for transparent apartment construction and building management in Kazakhstan",
      ru: "Full-stack пилотный MVP для прозрачного строительства жилья и управления домами в Казахстане",
      kk: "Қазақстанда тұрғын үй құрылысы мен үй басқаруды ашық етуге арналған full-stack пилоттық MVP",
    },
    tools: ["NextJS", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Vercel Blob", "shadcn/ui"],
    cardImg: ShanyraqImage1,
    cardImgs: [ShanyraqImage1, ShanyraqImage3, ShanyraqImage6],
    imgs: [ShanyraqImage1, ShanyraqImage3, ShanyraqImage4, ShanyraqImage5, ShanyraqImage6, ShanyraqImage7],
    githubLink: "https://github.com/sultanjke/shanyraq-client",
    description: {
      en: "Shanyraq is a full-stack pilot MVP for transparent apartment construction and building management in Kazakhstan. It gives residents, managers, contractors, and auditors one evidence base for documents, finance, approvals, risk checks, and audit history.",
      ru: "Shanyraq — full-stack пилотный MVP для прозрачного строительства жилья и управления домами в Казахстане. Он даёт жильцам, управляющим, подрядчикам и аудиторам единую доказательную базу: документы, финансы, согласования, проверки рисков и историю аудита.",
      kk: "Shanyraq — Қазақстанда тұрғын үй құрылысы мен үй басқаруды ашық етуге арналған full-stack пилоттық MVP. Ол тұрғындарға, басқарушыларға, мердігерлерге және аудиторларға құжаттар, қаржы, келісімдер, тәуекелдерді тексеру және аудит тарихы үшін бірыңғай дәлелдік база береді.",
    },
    whatIDid: {
      en: [
        "Built a role-based Next.js App Router application with localized resident, manager, contractor, and auditor workflows.",
        "Implemented document versioning, transparent financial reporting, resident approvals, and simulated red-flag risk checks for construction and building-management oversight.",
        "Added secure demo authentication, a Drizzle/PostgreSQL data model, Vercel Blob upload support with a local fallback, and hash-chain audit events for accountability.",
      ],
      ru: [
        "Создал ролевое приложение на Next.js App Router с локализованными сценариями для жильцов, управляющих, подрядчиков и аудиторов.",
        "Реализовал версионирование документов, прозрачную финансовую отчётность, согласования жильцов и имитацию проверок рисков («красных флагов») для контроля строительства и управления домами.",
        "Добавил безопасную демо-аутентификацию, модель данных на Drizzle/PostgreSQL, загрузку файлов в Vercel Blob с локальным резервным вариантом и аудит-события на основе хеш-цепочки для подотчётности.",
      ],
      kk: [
        "Тұрғындарға, басқарушыларға, мердігерлерге және аудиторларға арналған локализацияланған жұмыс сценарийлері бар, рөлдерге негізделген Next.js App Router қосымшасын жасадым.",
        "Құрылыс пен үй басқаруды бақылау үшін құжаттарды нұсқалауды, ашық қаржылық есептілікті, тұрғындардың келісуін және тәуекелдерді («қызыл жалауларды») тексеру симуляциясын іске асырдым.",
        "Қауіпсіз демо-аутентификацияны, Drizzle/PostgreSQL деректер моделін, жергілікті резервтік нұсқасы бар Vercel Blob-қа файл жүктеуді және есептілік үшін хеш-тізбекке негізделген аудит оқиғаларын қостым.",
      ],
    },
  },
  kbc: {
    title: "Kausar Business Consulting",
    subtitle: {
      en: "UI & UX Design for the Kausar Business Consulting Agency",
      ru: "UI/UX-дизайн для консалтингового агентства Kausar Business Consulting",
      kk: "Kausar Business Consulting консалтингтік агенттігіне арналған UI/UX дизайн",
    },
    tools: ["Figma"],
    imgs: [KBCImage],
    githubLink:
      "https://www.figma.com/proto/ImFytyA2QUKEcnx8kCAVav/BI---TECH--Kausar-Business-Consulting--Project?page-id=0%3A1&node-id=47-2&viewport=1591%2C451%2C0.36&t=D5PrW2z1m2Fxf8NU-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=47%3A2",
    description: {
      en: "A professional website design for Kausar Business Consulting Agency, focused on showcasing their services and expertise.",
      ru: "Профессиональный дизайн сайта для агентства Kausar Business Consulting, который показывает его услуги и экспертизу.",
      kk: "Kausar Business Consulting агенттігінің қызметтері мен біліктілігін көрсетуге бағытталған кәсіби сайт дизайны.",
    },
    whatIDid: {
      en: ["Designed the entire UI/UX in Figma, focusing on a clean and professional look."],
      ru: ["Спроектировал весь UI/UX в Figma с упором на чистый и профессиональный вид."],
      kk: ["Таза әрі кәсіби көрініске басымдық бере отырып, бүкіл UI/UX-ті Figma-да жобаладым."],
    },
  },
  mecheyevs: {
    title: { en: "You're here!", ru: "Вы здесь!", kk: "Сіз осындасыз!" },
    subtitle: {
      en: "A portfolio website to showcase my works",
      ru: "Сайт-портфолио с моими работами",
      kk: "Жұмыстарымды көрсететін портфолио сайты",
    },
    tools: ["NextJS", "TypeScript", "React", "UnoCSS", "Motion", "Radix UI"],
    description: {
      en: "A portfolio website to showcase my works, built with Next.js, React and TypeScript, styled with UnoCSS and animated with Motion.",
      ru: "Сайт-портфолио с моими работами, созданный на Next.js, React и TypeScript, со стилями на UnoCSS и анимациями на Motion.",
      kk: "Next.js, React және TypeScript негізінде жасалған, UnoCSS арқылы безендірілген және Motion арқылы анимацияланған, жұмыстарымды көрсететін портфолио сайты.",
    },
    imgs: [Portfolio],
    githubLink: "https://github.com/sultanjke/personal-webapp",
    whatIDid: {
      en: [
        "Designed and developed the entire portfolio website from scratch, focusing on responsive design and user experience.",
      ],
      ru: [
        "С нуля спроектировал и разработал весь сайт-портфолио с упором на адаптивный дизайн и удобство использования.",
      ],
      kk: [
        "Адаптивті дизайн мен пайдаланушы тәжірибесіне басымдық бере отырып, бүкіл портфолио сайтын нөлден бастап жобалап, әзірледім.",
      ],
    },
  },
  stockify: {
    title: "Stockify",
    subtitle: {
      en: "Building and deploying a full-stack Inventory (Warehouse) Management Application using Nextjs, Redux, Node, and AWS.",
      ru: "Разработка и развёртывание full-stack приложения для управления складскими запасами на Next.js, Redux, Node и AWS.",
      kk: "Next.js, Redux, Node және AWS көмегімен қойма қорларын басқаруға арналған full-stack қосымшаны әзірлеу және орналастыру.",
    },
    tools: ["NextJS", "React", "Redux", "Tailwind CSS", "NodeJS", "AWS Services", "Prisma ORM", "Material UI"],
    imgs: [StockifyImage, StockifyShowcase2, StockifyShowcase3, StockifyShowcase4, StockifyShowcase5],
    githubLink: "https://github.com/sultanjke/stockify-client",
    description: {
      en: "This is a complete Full Stack Inventory Management Dashboard Application designed to streamline business operations. It allows users to track inventory, manage products, monitor sales and purchases, and view expense summaries through an interactive dashboard.",
      ru: "Полноценное full-stack приложение с дашбордом для управления запасами, которое упрощает бизнес-процессы. Оно позволяет отслеживать остатки, управлять товарами, следить за продажами и закупками и просматривать сводки расходов на интерактивном дашборде.",
      kk: "Бизнес-процестерді жеңілдетуге арналған, қорларды басқаруға арналған толыққанды full-stack дашборд қосымшасы. Ол интерактивті дашборд арқылы қорды қадағалауға, тауарларды басқаруға, сатылым мен сатып алуды бақылауға және шығыстар қорытындысын көруге мүмкіндік береді.",
    },
    whatIDid: {
      en: [
        "The application is built using Next.js for a high-performance frontend, styled with Tailwind CSS, and utilizes Material UI Data Grid for handling complex datasets. State management is robustly handled by Redux Toolkit and RTK Query. The backend is powered by Node.js and Express, using Prisma ORM for seamless database interactions with PostgreSQL.",
        "The project also includes a comprehensive deployment strategy using AWS services including RDS, EC2, API Gateway, Amplify, and S3.",
      ],
      ru: [
        "Приложение построено на Next.js для высокопроизводительного фронтенда, стилизовано с помощью Tailwind CSS и использует Material UI Data Grid для работы со сложными наборами данных. Состоянием надёжно управляют Redux Toolkit и RTK Query. Бэкенд работает на Node.js и Express и взаимодействует с PostgreSQL через Prisma ORM.",
        "Проект также включает продуманную стратегию развёртывания на сервисах AWS: RDS, EC2, API Gateway, Amplify и S3.",
      ],
      kk: [
        "Қосымша жоғары өнімді фронтенд үшін Next.js негізінде құрылған, Tailwind CSS арқылы безендірілген және күрделі деректер жиындарымен жұмыс істеу үшін Material UI Data Grid қолданады. Күйді басқаруды Redux Toolkit пен RTK Query сенімді атқарады. Бэкенд Node.js пен Express негізінде жұмыс істейді және PostgreSQL-мен Prisma ORM арқылы байланысады.",
        "Жоба сондай-ақ AWS қызметтерін (RDS, EC2, API Gateway, Amplify және S3) пайдаланатын кешенді орналастыру стратегиясын қамтиды.",
      ],
    },
  },
});

/** one work in one language: the same fields, with plain strings */
export function getWork(locale: Locale, key: keyof typeof WORKS_DATA) {
  const { title, subtitle, description, whatIDid, ...rest }: WorkDataItem = WORKS_DATA[key];
  return {
    ...rest,
    title: typeof title === "string" ? title : title[locale],
    subtitle: subtitle[locale],
    description: description[locale],
    whatIDid: whatIDid[locale],
  };
}

export default WORKS_DATA;
