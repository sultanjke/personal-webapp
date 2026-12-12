// The site's UI texts. Portfolio content (works, experiences, education) lives in constants/*_DATA.ts instead.

/** the words of the hero sentence, which each have their own styling (components/home-page-sections/Hero.tsx) */
export type HeroWord = "i" | "design" | "and" | "develop" | "webApps";

const SITE_TEXT = {
  nav: {
    works: "Works",
    tools: "Tools",
    contact: "Contact",
    contactMe: "Contact Me",
    openMenu: "Open Menu",
    closeMenu: "Close Menu",
  },
  hero: {
    greeting: "Hello. I'm Sultan.",
    i: "I",
    design: "design",
    and: "and",
    // the last letter (`cursor`) gets the blinking text cursor; `tail` follows it unstyled
    develop: { stem: "develop", cursor: "e", tail: "" },
    webApps: "web applications.",
    /** shown instead of webApps on the narrowest screens */
    webAppsShort: "web apps.",
    /** word order; words in one group never wrap apart */
    order: [["i", "design"], ["and"], ["develop"], ["webApps"]] as HeroWord[][],
  },
  works: {
    heading: "Works",
    /** the call-to-action card at the end of the Works grid (links to Contact) */
    cta: "Let's try to collaborate together!",
    openDetails: "Open Work Details",
    liveWebsite: "Live Website",
    source: "Source",
    technologiesUsed: "Technologies Used",
    whatIDid: "What I did",
  },
  experience: {
    heading: "Experience",
    currentPosition: "Current position",
    revealDetails: "Reveal details",
    hideDetails: "Hide details",
    /** the expandable card's accessible name, e.g. "Software Engineering Intern at Tengizchevroil" */
    roleAt: (title: string, company: string) => `${title} at ${company}`,
    showDetailsLabel: "show details",
    hideDetailsLabel: "hide details",
    skills: "Skills",
    formats: { "On-site": "On-site", Hybrid: "Hybrid", Remote: "Remote" },
  },
  education: {
    heading: "Education",
    visitWebsite: (university: string) => `Visit ${university} website`,
  },
  tools: {
    heading: "Tools",
    favorite: "Most loved",
    favoriteLabel: "Show Favorite Tools",
    mostUsed: "Most Used",
    mostUsedLabel: "Show Most Used Tools",
    painful: "Painful, But Life Saving!",
    painfulLabel: "Show Painful-but-life-saving Tools",
  },
  about: {
    heading: "About Me",
    // the first paragraph is also the page's meta description
    paragraphs: [
      "A 20-year-old, rapidly developing software engineer, focused on creating innovative solutions. My skills include a wide range of programming languages, experience developing client-server and web applications, and working effectively in a team.",
      "I help businesses create user experiences that give them a competitive edge",
      "and over the past few years, I've worked with various teams as both a Developer and Designer.",
    ],
  },
  contact: {
    heading: "Contact Me",
    intro: "Let's get in touch.",
    text: "Feel free to contact me. I try to reach back to you soon.",
    scheduleCall: "Schedule a call",
    emailMe: "Email Me",
  },
  footer: {
    /** shown as Claude Code's thinking line (ClaudeThinking.tsx), cycling through its words */
    thinking: "Seasoning...",
  },
};

export default SITE_TEXT;
