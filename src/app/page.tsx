import { HeroSection } from "@/components/home/HeroSection";
import { SelectedOutcomes } from "@/components/home/SelectedOutcomes";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsOverview } from "@/components/home/SkillsOverview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SelectedOutcomes />
      <FeaturedProjects />
      <SkillsOverview />
    </>
  );
}
