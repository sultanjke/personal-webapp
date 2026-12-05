import { formatMonth, type Locale, type Localized } from "@/i18n";

type EducationDataItem = {
  university: Localized;
  logo?: string;
  // the school's site in the page's language (both use /kz, not /kk, for Kazakh)
  website?: Localized;
  degree: Localized;
  // "YYYY-MM"
  start: string;
  end: string;
  details: Localized<string[]>;
};

const EDUCATION_DATA: Record<string, EducationDataItem> = {
  kbtu: {
    university: {
      en: "Kazakh-British Technical University",
      ru: "Казахстанско-Британский технический университет",
      kk: "Қазақстан-Британ техникалық университеті",
    },
    website: { en: "https://kbtu.edu.kz/en", ru: "https://kbtu.edu.kz/ru", kk: "https://kbtu.edu.kz/kz" },
    degree: {
      en: "Bachelor's Degree in Information Systems",
      ru: "Бакалавриат, информационные системы",
      kk: "Бакалавриат, ақпараттық жүйелер",
    },
    start: "2025-09",
    end: "2028-06",
    details: {
      en: ["Pursuing Bachelor's in Information Systems with focus on software engineering."],
      ru: ["Получаю степень бакалавра по информационным системам с упором на программную инженерию."],
      kk: [
        "Бағдарламалық инженерияға басымдық бере отырып, ақпараттық жүйелер бойынша бакалавр дәрежесін алып жатырмын.",
      ],
    },
  },
  apec: {
    university: {
      en: "APEC PetroTechnic",
      ru: "Высший колледж APEC PetroTechnic",
      kk: "APEC PetroTechnic жоғары колледжі",
    },
    website: {
      en: "https://www.apec.edu.kz/en",
      ru: "https://www.apec.edu.kz/ru",
      kk: "https://www.apec.edu.kz/kz",
    },
    degree: {
      en: "Associate's Degree in Computer Systems and Software Engineering",
      ru: "Диплом колледжа: вычислительная техника и программное обеспечение",
      kk: "Колледж дипломы: есептеу техникасы және бағдарламалық қамтамасыз ету",
    },
    start: "2021-09",
    end: "2025-05",
    details: {
      en: ["GPA: 3.57/4; Academic Excellence Scholarship holder."],
      ru: ["Средний балл (GPA): 3,57/4; обладатель повышенной стипендии за отличную успеваемость."],
      kk: ["Орташа балл (GPA): 3,57/4; үздік үлгерім үшін берілетін жоғарғы шәкіртақы иегері."],
    },
  },
};

/** one entry in one language, with formatted dates: long ("September 2025") and short ("Sep 2025") */
export function getEducation(locale: Locale, key: keyof typeof EDUCATION_DATA) {
  const item = EDUCATION_DATA[key];
  return {
    university: item.university[locale],
    logo: item.logo,
    website: item.website?.[locale],
    degree: item.degree[locale],
    start: formatMonth(locale, item.start),
    end: formatMonth(locale, item.end),
    startMobile: formatMonth(locale, item.start, true),
    endMobile: formatMonth(locale, item.end, true),
    details: item.details[locale],
  };
}

export default EDUCATION_DATA;
