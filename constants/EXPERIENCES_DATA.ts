import { formatMonth, type Locale, type Localized } from "@/i18n";

type WorkFormat = "On-site" | "Hybrid" | "Remote";

type WorkDataItem = {
  company: Localized;
  // long words in titles can carry a soft hyphen (­) where they may break on narrow phone cards
  // company logo in public/icons (with an entry in LOGOS in components/ui/LogoCard.tsx); without one the card shows `company` as text
  logo?: string;
  title: Localized;
  // shown in the card details: "Almaty · Hybrid" (fields left out are skipped)
  location?: Localized;
  format?: WorkFormat; // translated in the dictionaries (experience.formats)
  // "YYYY-MM"; no `end` means it's the current position
  start: string;
  end?: string;
  whatIDid: Localized<string[]>;
  skills?: string[];
  githubLink?: string;
  projectLink?: string;
};

const EXPERIENCES_DATA: Record<string, WorkDataItem> = {
  kazakhtelecom: {
    company: { en: 'JSC "Kazakhtelecom"', ru: "АО «Казахтелеком»", kk: "«Қазақтелеком» АҚ" },
    logo: "/icons/kt.svg",
    title: {
      en: "Software Engineering Intern",
      ru: "Стажёр по разработке ПО",
      kk: "Инженер-бағдарламашы",
    },
    location: { en: "Almaty, Kazakhstan", ru: "Алматы, Казахстан", kk: "Алматы, Қазақстан" },
    format: "Hybrid",
    start: "2026-10",
    whatIDid: {
      en: [
        "Write and optimize SQL queries in Apache Impala (via DBeaver) to extract, transform, and validate large datasets for the data analytics department.",
        "Develop Python scripts to automate data processing, quality checks, and recurring reporting for analysts.",
        "Build internal web tools and dashboards with React.js, Next.js, and Node.js to give analysts easy access to data.",
      ],
      ru: [
        "Пишу и оптимизирую SQL-запросы в Apache Impala (через DBeaver) для извлечения, преобразования и проверки больших наборов данных для отдела аналитики данных.",
        "Разрабатываю Python-скрипты для автоматизации обработки данных, проверок качества и регулярной отчётности для аналитиков.",
        "Создаю внутренние веб-инструменты и дашборды на React.js, Next.js и Node.js, чтобы у аналитиков был удобный доступ к данным.",
      ],
      kk: [
        "Деректерді талдау бөлімі үшін үлкен деректер жиындарын алу, түрлендіру және тексеру мақсатында Apache Impala-да (DBeaver арқылы) SQL сұраныстарын жазамын және оңтайландырамын.",
        "Талдаушылар үшін деректерді өңдеуді, сапасын тексеруді және тұрақты есептілікті автоматтандыратын Python скрипттерін әзірлеймін.",
        "Талдаушылар деректерге оңай қол жеткізуі үшін React.js, Next.js және Node.js негізінде ішкі веб-құралдар мен дашбордтар жасаймын.",
      ],
    },
    skills: ["Python", "SQL", "Apache Impala", "DBeaver", "React", "Typescript", "Node.js"],
  },
  kmg: {
    company: {
      en: 'JSC "National Company "KazMunayGas"',
      ru: "АО «Национальная компания «КазМунайГаз»",
      kk: "«ҚазМұнайГаз» ұлттық компаниясы» АҚ",
    },
    logo: "/icons/kmg.svg",
    title: {
      en: "Software Engineering Intern",
      ru: "Стажёр по разработке ПО",
      kk: "Инженер-бағдарламашы",
    },
    location: { en: "Astana, Kazakhstan", ru: "Астана, Казахстан", kk: "Астана, Қазақстан" },
    format: "On-site",
    start: "2025-04",
    end: "2025-05",
    whatIDid: {
      en: [
        "Developed a Python script to automate the extraction of legal entity data for 200+ companies using BINs via Open Data Portal API, reducing manual lookup time by 70%.",
        "Built a proof-of-concept Data Lakehouse using MinIO, Apache Iceberg, PySpark, Project Nessie, and Dremio to enable structured data loading, analysis, and support for BI reporting and visualization.",
      ],
      ru: [
        "Разработал Python-скрипт, который автоматически получает данные юридических лиц более 200 компаний по БИН через API портала открытых данных, что сократило время ручного поиска на 70%.",
        "Построил прототип (proof of concept) Data Lakehouse на MinIO, Apache Iceberg, PySpark, Project Nessie и Dremio для структурированной загрузки и анализа данных, а также поддержки BI-отчётности и визуализации.",
      ],
      kk: [
        "Ашық деректер порталының API-і арқылы БСН бойынша 200-ден астам компанияның заңды тұлға деректерін алуды автоматтандыратын Python скриптін әзірледім, бұл қолмен іздеу уақытын 70%-ға қысқартты.",
        "Құрылымдалған деректерді жүктеу мен талдауды, сондай-ақ BI есептілігі мен визуализациясын қамтамасыз ету үшін MinIO, Apache Iceberg, PySpark, Project Nessie және Dremio негізінде Data Lakehouse прототипін (proof of concept) құрдым.",
      ],
    },
    skills: ["Python", "REST APIs", "PySpark", "Apache Iceberg", "MinIO", "Dremio"],
    githubLink: "https://github.com/sultanjke/bin-parsing",
    projectLink: "https://github.com/sultanjke/datalakehouse-concept",
  },
  tco: {
    company: { en: "Tengizchevroil", ru: "Тенгизшевройл", kk: "Теңізшевройл" },
    logo: "/icons/tco.svg",
    title: {
      en: "Software Engineering Intern",
      ru: "Стажёр по разработке ПО",
      kk: "Инженер-бағдарламашы",
    },
    location: { en: "Atyrau, Kazakhstan", ru: "Атырау, Казахстан", kk: "Атырау, Қазақстан" },
    format: "On-site",
    start: "2024-08",
    end: "2024-09",
    whatIDid: {
      en: [
        "Developed a C# script using .NET SDK to parse user login activity from OSIsoft PI Client, reducing manual log review time by 50% and enhancing operational monitoring.",
        "Flagged 200+ inactive employee accounts (within 3 months) by analyzing OSIsoft PI login logs, reducing security risk and manual audit effort by 80%.",
        "Streamlined user identity management by integrating the solution with Active Directory via LDAP, enabling the retrieval of detailed employee information, including full name, corporate email, and supervisor using their account identifier (CAI).",
      ],
      ru: [
        "Разработал C#-скрипт на .NET SDK для разбора активности входа пользователей в OSIsoft PI Client, что сократило время ручной проверки журналов на 50% и улучшило операционный мониторинг.",
        "Выявил более 200 неактивных учётных записей сотрудников (за 3 месяца) по журналам входа OSIsoft PI, что снизило риски безопасности и трудозатраты на ручной аудит на 80%.",
        "Упростил управление учётными записями, интегрировав решение с Active Directory через LDAP: по идентификатору учётной записи (CAI) можно получить подробные сведения о сотруднике, включая ФИО, корпоративную почту и руководителя.",
      ],
      kk: [
        "OSIsoft PI Client-тегі пайдаланушылардың кіру белсенділігін талдайтын C# скриптін .NET SDK көмегімен әзірледім, бұл журналдарды қолмен тексеру уақытын 50%-ға қысқартып, операциялық мониторингті жақсартты.",
        "OSIsoft PI кіру журналдарын талдау арқылы 200-ден астам белсенді емес қызметкер тіркелгісін (3 ай ішінде) анықтадым, бұл қауіпсіздік тәуекелін және қолмен аудит жүргізу еңбегін 80%-ға азайтты.",
        "Шешімді LDAP арқылы Active Directory-мен біріктіріп, пайдаланушы тіркелгілерін басқаруды жеңілдеттім: тіркелгі идентификаторы (CAI) бойынша қызметкердің толық аты-жөнін, корпоративтік поштасын және жетекшісін алуға болады.",
      ],
    },
    skills: ["C#", ".NET", "OSIsoft PI", "LDAP", "Active Directory"],
    githubLink: "https://github.com/sultanjke/log-analyzer",
  },
  ncoc: {
    company: {
      en: "North Caspian Operating Company N. V. (NCOC)",
      ru: "Норт Каспиан Оперейтинг Компани Н.В. (НКОК)",
      kk: "Норт Каспиан Оперейтинг Компани Н.В. (НКОК)",
    },
    logo: "/icons/ncoc.svg",
    title: {
      en: "Cybersecurity Analyst Intern",
      ru: "Стажёр-аналитик по кибер­безопасности",
      kk: "Киберқауіпсіздік талдаушы",
    },
    location: { en: "Atyrau, Kazakhstan", ru: "Атырау, Казахстан", kk: "Атырау, Қазақстан" },
    format: "On-site",
    start: "2023-07",
    end: "2023-08",
    whatIDid: {
      en: [
        "Developed and implemented a project addressing complex business challenges related to data management and privacy into concrete & tangible recommendations within the Improvement Portfolio Tool (IPT) and Power BI Dashboard contents, classified as restricted data by the company's policy.",
        "Organized user access roles and streamlined data handling processes, improving data security compliance and reducing unauthorized access incidents by 20%.",
      ],
      ru: [
        "Разработал и внедрил проект, который превращает сложные бизнес-задачи в области управления данными и конфиденциальности в конкретные практические рекомендации в Improvement Portfolio Tool (IPT) и дашбордах Power BI, содержимое которых по политике компании относится к данным ограниченного доступа.",
        "Упорядочил роли доступа пользователей и оптимизировал процессы работы с данными, что повысило соответствие требованиям безопасности данных и на 20% сократило число инцидентов несанкционированного доступа.",
      ],
      kk: [
        "Деректерді басқару мен құпиялылыққа қатысты күрделі бизнес-міндеттерді Improvement Portfolio Tool (IPT) және мазмұны компания саясаты бойынша шектеулі қолжетімді деректерге жатқызылған Power BI дашбордтары аясында нақты әрі практикалық ұсынымдарға айналдыратын жобаны әзірлеп, енгіздім.",
        "Пайдаланушылардың қолжетімділік рөлдерін реттеп, деректермен жұмыс процестерін оңтайландырдым, бұл деректер қауіпсіздігі талаптарына сәйкестікті арттырып, рұқсатсыз кіру оқиғаларын 20%-ға азайтты.",
      ],
    },
    skills: ["Power BI", "Data Privacy", "Access Management", "Risk Assessment"],
  },
};

/** the experiences in one language, in display order, with formatted dates ("Oct 2026 – Present") */
export function getExperiences(locale: Locale) {
  return Object.entries(EXPERIENCES_DATA).map(([key, item]) => ({
    id: key,
    company: item.company[locale],
    logo: item.logo,
    title: item.title[locale],
    location: item.location?.[locale],
    format: item.format,
    current: !item.end,
    dates: `${formatMonth(locale, item.start, true)} – ${formatMonth(locale, item.end, true)}`,
    whatIDid: item.whatIDid[locale],
    skills: item.skills,
    githubLink: item.githubLink,
    projectLink: item.projectLink,
  }));
}
export type Experience = ReturnType<typeof getExperiences>[number];

export default EXPERIENCES_DATA;
