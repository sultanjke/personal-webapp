import { formatMonth } from "@/utils/format-month";

type EducationDataItem = {
  university: string;
  logo?: string;
  website?: string;
  degree: string;
  // "YYYY-MM"
  start: string;
  end: string;
  details: string[];
};

const EDUCATION_DATA: Record<string, EducationDataItem> = {
  kbtu: {
    university: "Kazakh-British Technical University",
    website: "https://kbtu.edu.kz/en",
    degree: "Bachelor's Degree in Information Systems",
    start: "2025-09",
    end: "2028-06",
    details: ["Pursuing Bachelor's in Information Systems with focus on software engineering."],
  },
  apec: {
    university: "APEC PetroTechnic",
    website: "https://www.apec.edu.kz/en",
    degree: "Associate's Degree in Computer Systems and Software Engineering",
    start: "2021-09",
    end: "2025-05",
    details: ["GPA: 3.57/4; Academic Excellence Scholarship holder."],
  },
};

/** one entry, with formatted dates: long ("September 2025") and short ("Sep 2025") */
export function getEducation(key: keyof typeof EDUCATION_DATA) {
  const item = EDUCATION_DATA[key];
  return {
    university: item.university,
    logo: item.logo,
    website: item.website,
    degree: item.degree,
    start: formatMonth(item.start),
    end: formatMonth(item.end),
    startMobile: formatMonth(item.start, true),
    endMobile: formatMonth(item.end, true),
    details: item.details,
  };
}

export default EDUCATION_DATA;
