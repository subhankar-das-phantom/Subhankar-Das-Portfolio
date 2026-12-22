export interface SiteConfig {
  name: string;
  displayName: string;
  firstName: string;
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
  firstName: "SUBHANKAR",
  role: "Full-Stack Developer & Systems Engineer",
  subRole: "Web · Backend · Native Rust",
  location: "Andal, West Bengal",
  country: "India",
  status: "Open to internships & junior engineering roles.",
  tagline: "Full-Stack & Systems",
  statement: "Software that ships.",
  supportingText:
    "Full-stack web apps, transactional backends, and native Rust tools.",
  secondaryLine: "Bharat Enterprise · VCA · Shop Inventory Ledger · Accountly",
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
      label: "Work",
      href: "/work",
      description: "Case studies and shipped projects",
    },
    {
      label: "Journal",
      href: "/blog",
      description: "Technical notes and benchmarks",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Email, GitHub, LinkedIn, and resume",
    },
  ],
};
