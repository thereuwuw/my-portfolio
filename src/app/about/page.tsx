import { AboutIntroduction } from "@/components/about/AboutIntroduction";
import { EducationSection } from "@/components/about/EducationSection";
import { ExperienceTimeline } from "@/components/about/ExperienceTimeline";
import { InterestsSection } from "@/components/about/InterestsSection";
import { ResumeSection } from "@/components/about/ResumeSection";
import { SkillsSection } from "@/components/about/SkillsSection";
import { WorkApproach } from "@/components/about/WorkApproach";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The experience, education, skills, and way of working behind a developer and UI/UX designer.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntroduction />
      <ExperienceTimeline />
      <EducationSection />
      <SkillsSection />
      <WorkApproach />
      <InterestsSection />
      <ResumeSection />
    </>
  );
}
