import { HeroSection } from "@/components/hero/HeroSection";
import { BharatEnterpriseHero } from "@/components/projects/BharatEnterpriseHero";
import { VcaShowcaseSection } from "@/components/projects/VcaShowcaseSection";
import { OtherProjects } from "@/components/projects/OtherProjects";
import { WhatBrokeSequence } from "@/components/engineering/WhatBrokeSequence";
import { TechStackSection } from "@/components/engineering/TechStackSection";
import { AcademicSection } from "@/components/academic/AcademicSection";
import { GitHubContributionGraph } from "@/components/engineering/GitHubContributionGraph";
import { HiringCTASection } from "@/components/hiring/HiringCTASection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <BharatEnterpriseHero />
      <VcaShowcaseSection />
      <OtherProjects />
      <WhatBrokeSequence />
      <TechStackSection />
      <AcademicSection />
      <GitHubContributionGraph />
      <HiringCTASection />
    </div>
  );
}
