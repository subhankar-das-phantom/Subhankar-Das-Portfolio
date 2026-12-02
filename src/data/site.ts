export interface SiteConfig {
  name: string;
  displayName: string;
  role: string;
  subRole: string;
  location: string;
  country: string;
  status: string;
  tagline: string;
  statement: string;
  supportingText: string;
  secondaryLine: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
    resume: string;
    gmailCompose: string;
  };
  navigation: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const siteConfig: SiteConfig = {
  name: "SUBHANKAR DAS",
  displayName: "Subhankar Das",
  role: "Full-Stack Developer",
  subRole: "BCA Student",
  location: "Andal, West Bengal",
  country: "India",
  status: "Open to software development internships and junior full-stack opportunities.",
  tagline: "Product & Systems Engineering",
  statement: "I build software that gets used.",
  supportingText:
    "I design and ship full-stack web products and local-first native systems software—combining responsive interfaces, transactional databases, Windows internals, and applied local AI.",
  secondaryLine:
    "Anchored by Bharat Enterprise (multi-tenant pharmaceutical billing SaaS), VCA (native Rust AI desktop automation agent), and Accountly.",
  email: "subhankar.das.dev@gmail.com",
  links: {
    github: "https://github.com/subhankar-das-phantom",
    linkedin: "https://www.linkedin.com/in/subhankar-das-610883317/",
    resume: "/resume/Subhankar-Das-Resume.pdf",
    gmailCompose:
      "https://mail.google.com/mail/?view=cm&fs=1&to=subhankar.das.dev@gmail.com&su=Software%20Engineering%20Opportunity%20%E2%80%94%20Subhankar%20Das",
  },
  navigation: [
    {
      label: "Overview",
      href: "/",
      description: "Flagship work, engineering evidence, and technical profile",
    },
    {
      label: "Work",
      href: "/work",
      description: "Case studies across Bharat Enterprise, VCA, Accountly, PFT, and EVORA",
    },
    {
      label: "Engineering",
      href: "/#engineering",
      description: "What broke, architectural pivots, and query benchmarks",
    },
    {
      label: "About",
      href: "/about",
      description: "How real problems shaped the progression of each system",
    },
    {
      label: "Resume",
      href: "/resume",
      description: "Structured curriculum vitae and downloadable PDF",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Direct inbox, GitHub, LinkedIn, and internship availability",
    },
  ],
};
