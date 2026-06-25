type EducationDataItem = {
  university: string;
  logo?: string;
  website?: string;
  degree: string;
  start: string;
  end: string;
  startMobile: string;
  endMobile: string;
  details: string[];
};
type EducationData = Record<string, EducationDataItem>;

const EDUCATION_DATA: EducationData = {
  kbtu: {
    university: 'Kazakh-British Technical University',
    website: "https://kbtu.edu.kz",
    degree: "Bachelor's Degree in Information Systems",
    start: "• September 2025",
    end: "June 2028",
    startMobile: "• Sep 2025",
    endMobile: "Jun 2028",
    details: [
      "Pursuing Bachelor's in Information Systems with focus on software engineering.",
    ],
  },
  apec: {
    university: "APEC PetroTechnic",
    website: "https://apec.edu.kz",
    degree: "Associate's Degree in Computer Systems and Software Engineering",
    start: "• September 2021",
    end: "May 2025",
    startMobile: "• Sep 2021",
    endMobile: "May 2025",
    details: [
      "GPA: 3.57/4",
      "Academic Excellence Scholarship holder."
    ],
  }
};
export default EDUCATION_DATA;
