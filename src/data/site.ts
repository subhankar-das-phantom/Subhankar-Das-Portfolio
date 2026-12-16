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
    detailedCv: string;
    gmailCompose: string;
  };
  navigation: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const CANONICAL_EMAIL = "subhankar.das.dev@gmail.com";

export const siteConfig: SiteConfig = {
  name: "SUBHANKAR DAS",
  displayName: "Subhankar Das",
  role: "Full-Stack Developer / Software Engineer",
  subRole: "BCA Student · Product Builder · Systems Engineering",
  location: "Andal, West Bengal",
  country: "India",
  status: "Open to software development internships and junior full-stack engineering roles.",
  tagline: "Interactive Product Engineering Journal",
  statement: "I build software that gets used.",
  supportingText:
    "I engineer production-oriented web applications, transactional backend systems, and local-first native software across React, TypeScript, Node.js, MongoDB, and Rust.",
  secondaryLine:
    "Anchored by Bharat Enterprise (multi-tenant operational SaaS), VCA (native Rust desktop agent), Shop Inventory Ledger, and Accountly.",
  email: CANONICAL_EMAIL,
  links: {
    github: "https://github.com/subhankar-das-phantom",
    linkedin: "https://www.linkedin.com/in/subhankar-das-610883317/",
    resume: "/resume/Subhankar-Das-Resume.pdf",
    detailedCv: "/resume/Subhankar-Das-Detailed-CV.pdf",
    gmailCompose: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CANONICAL_EMAIL)}&su=Software%20Engineering%20Opportunity%20%E2%80%94%20Subhankar%20Das`,
  },
  navigation: [
    {
      label: "Home",
      href: "/",
      description: "Interactive product engineering overview, archive, and diagrams",
    },
    {
      label: "Work",
      href: "/work",
      description: "Curated case studies across SaaS ledgers, native Rust systems, and full-stack apps",
    },
    {
      label: "Journal",
      href: "/blog",
      description: "Engineering journal backed by Git history, tags, and verified benchmarks",
    },
    {
      label: "Engineering",
      href: "/#engineering",
      description: "Architecture decisions, production bugs, and verified benchmarks",
    },
    {
      label: "About",
      href: "/about",
      description: "Systems progression and academic honours standing",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Direct email, GitHub, LinkedIn, and role availability",
    },
  ],
};
