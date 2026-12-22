import { HeroSection } from "@/components/hero/HeroSection";
import { SelectedWorkGrid } from "@/components/home/SelectedWorkGrid";
import { CraftSection } from "@/components/home/CraftSection";
import { JourneySection } from "@/components/home/JourneySection";
import { ContactFinale } from "@/components/home/ContactFinale";
import { HomeScrollChoreography } from "@/components/home/HomeScrollChoreography";
import { TimelineScrollGuide } from "@/components/home/TimelineScrollGuide";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HomeScrollChoreography />
      <TimelineScrollGuide />
      <HeroSection />
      <SelectedWorkGrid />
      <CraftSection />
      <JourneySection />
      <ContactFinale />
    </div>
  );
}
