import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  metadataBase: new URL("https://subhankar-das.vercel.app"),
  title: {
    default: "Subhankar Das — Full-Stack Developer",
    template: "%s | Subhankar Das",
  },
  description:
    "Full-stack developer and BCA Honours student building real-world software across frontend, backend, databases, and business workflows. Creator of Bharat Enterprise SaaS.",
  keywords: [
    "Subhankar Das",
    "Full-Stack Developer",
    "MERN Developer",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Bharat Enterprise",
    "Accountly",
    "VCA",
    "Rust",
    "Windows Automation",
    "Software Engineer Portfolio",
    "Andal",
    "West Bengal",
    "India",
  ],
  authors: [{ name: siteConfig.displayName, url: siteConfig.links.github }],
  creator: siteConfig.displayName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://subhankar-das.vercel.app",
    title: "Subhankar Das — Full-Stack Developer",
    description:
      "I build software that gets used. Real-world products across business operations, financial ledgers, and full-stack engineering.",
    siteName: "Subhankar Das — Product Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subhankar Das — Full-Stack Developer",
    description: "I build software that gets used.",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Subhankar Das",
    jobTitle: "Full-Stack Developer",
    description:
      "Full-stack developer and BCA Honours student building production software across business operations, financial transparency, and web systems.",
    url: "https://subhankar-das.vercel.app",
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Andal",
      addressRegion: "West Bengal",
      addressCountry: "India",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Kazi Nazrul University (RICIS Institutions)",
    },
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Subhankar Das — Product Engineering Portfolio",
    url: "https://subhankar-das.vercel.app",
    author: {
      "@type": "Person",
      name: siteConfig.displayName,
      email: siteConfig.email,
      url: "https://subhankar-das.vercel.app",
    },
  };
}

export function generateSoftwareApplicationJsonLd(project: {
  name: string;
  headline: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    headline: project.headline,
    description: project.description,
    applicationCategory: project.applicationCategory ?? "BusinessApplication",
    operatingSystem: project.operatingSystem ?? "Web",
    author: {
      "@type": "Person",
      name: siteConfig.displayName,
      email: siteConfig.email,
    },
    url: project.url,
  };
}
