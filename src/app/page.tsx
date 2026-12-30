import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ExperienceHighlights } from "@/components/home/ExperienceHighlights";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HeroSection } from "@/components/home/HeroSection";
import { PersonalInterests } from "@/components/home/PersonalInterests";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { WhatIDo } from "@/components/home/WhatIDo";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <AboutPreview />
      <WhatIDo />
      <SkillsOverview />
      <ExperienceHighlights />
      <PersonalInterests />
      <ContactCTA />
    </>
  );
}
