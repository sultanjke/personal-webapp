import type { Dictionary } from "./en";

const kk: Dictionary = {
  name: "Сұлтан Мечеев",
  nav: {
    works: "Жобалар",
    tools: "Құралдар",
    contact: "Байланыс",
    contactMe: "Байланыс",
    openMenu: "Мәзірді ашу",
    closeMenu: "Мәзірді жабу",
    language: "Тіл",
  },
  hero: {
    greeting: "Сәлем. Мен Сұлтанмын.",
    i: "Мен",
    design: "жобалаймын",
    and: "және",
    develop: { stem: "әзірлеймі", cursor: "н", tail: "." },
    webApps: "веб-қосымшаларды",
    webAppsShort: "веб-қосымшаларды",
    // Kazakh puts the object before the verbs: "Мен веб-қосымшаларды жобалаймын және әзірлеймін."
    order: [["i"], ["webApps"], ["design"], ["and"], ["develop"]],
  },
  works: {
    heading: "Жобалар",
    cta: "Бірге жұмыс істеп көрейік!",
    openDetails: "Жоба туралы толығырақ",
    liveWebsite: "Сайтты ашу",
    source: "Бастапқы код",
    technologiesUsed: "Қолданылған технологиялар",
    whatIDid: "Не істедім",
  },
  experience: {
    heading: "Тәжірибе",
    currentPosition: "Қазіргі қызметім",
    revealDetails: "Толығырақ",
    hideDetails: "Жасыру",
    roleAt: (title, company) => `${company}, ${title}`,
    showDetailsLabel: "толығырақ көрсету",
    hideDetailsLabel: "жасыру",
    skills: "Дағдылар",
    formats: { "On-site": "Кеңседе", Hybrid: "Гибрид", Remote: "Қашықтан" },
  },
  education: {
    heading: "Білім",
    visitWebsite: (university) => `Сайтты ашу: ${university}`,
  },
  tools: {
    heading: "Құралдар",
    favorite: "Ең сүйіктілері",
    favoriteLabel: "Сүйікті құралдарды көрсету",
    mostUsed: "Ең жиі қолданатындарым",
    mostUsedLabel: "Ең жиі қолданылатын құралдарды көрсету",
    painful: "Ауыр, бірақ құтқарады!",
    painfulLabel: "«Ауыр, бірақ құтқаратын» құралдарды көрсету",
  },
  about: {
    heading: "Мен туралы",
    paragraphs: [
      "Инновациялық шешімдер жасауға бағытталған, қарқынды дамып келе жатқан 20 жастағы бағдарламалық жасақтама инженерімін. Менің дағдыларым — көптеген бағдарламалау тілдерін меңгеру, клиент-серверлік және веб-қосымшаларды әзірлеу тәжірибесі және командада тиімді жұмыс істеу.",
      "Мен бизнеске бәсекелік артықшылық беретін пайдаланушы тәжірибесін жасауға көмектесемін,",
      "ал соңғы бірнеше жылда түрлі командалармен {developer} әрі {designer} ретінде жұмыс істедім.",
    ],
    roles: { developer: "әзірлеуші", designer: "дизайнер" },
  },
  contact: {
    heading: "Байланыс",
    text: "Маған кез келген уақытта жаза беріңіз — мүмкіндігінше тез жауап беруге тырысамын.",
    scheduleCall: "Қоңырау жоспарлау",
    emailMe: "Хат жазу",
  },
  footer: {
    thinking: "",
    copyright: "© 2026 Sultan Mecheyev",
  },
  dates: {
    present: "қазір",
    months: [
      "Қаңтар",
      "Ақпан",
      "Наурыз",
      "Сәуір",
      "Мамыр",
      "Маусым",
      "Шілде",
      "Тамыз",
      "Қыркүйек",
      "Қазан",
      "Қараша",
      "Желтоқсан",
    ],
    monthsShort: ["Қаң", "Ақп", "Нау", "Сәу", "Мам", "Мау", "Шіл", "Там", "Қыр", "Қаз", "Қар", "Жел"],
  },
};

export default kk;
