import { HeroSection } from "@/components/hero/HeroSection";
import { BookProjectArchive } from "@/components/projects/BookProjectArchive";
import { InteractiveProjectRows } from "@/components/projects/InteractiveProjectRows";
import { BharatEnterpriseStory } from "@/components/projects/BharatEnterpriseStory";
import { VcaStory } from "@/components/projects/VcaStory";
import { CapabilitiesRows } from "@/components/engineering/CapabilitiesRows";
import { AcademicSection } from "@/components/academic/AcademicSection";
import { GitHubContributionGraph } from "@/components/engineering/GitHubContributionGraph";
import { HiringCTASection } from "@/components/hiring/HiringCTASection";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Frame 00 — Editorial Identity & Integrated Borderless Dot-Matrix Hero */}
      <HeroSection />

      {/* Frame 01 — Physical 5-Publication Shelf Archive with Continuous Expansion */}
      <BookProjectArchive />

      {/* Frame 02 — Interactive Engineering Rows (More than interfaces.) */}
      <InteractiveProjectRows />

      {/* Frame 03 — Deep Case Study: Bharat Enterprise (Zero UI Screenshots) */}
      <BharatEnterpriseStory compact />

      {/* Frame 04 — Flagship Native Systems & Applied AI Case Study: VCA */}
      <VcaStory compact />

      {/* Frame 05 — Capabilities / Engineering Scope */}
      <CapabilitiesRows />

      {/* Frame 06 — Calm Editorial About, Ongoing Academics & Contribution Graph */}
      <AcademicSection />
      <GitHubContributionGraph />

      {/* Frame 07 — Peak-End Contact Experience */}
      <HiringCTASection />
    </div>
  );
}
