import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillGroups } from "@/components/ui/SkillGroups";

export function SkillsOverview() {
  return (
    <section aria-labelledby="skills-title" className="py-section">
      <Container className="layout-grid gap-y-10">
        <SectionHeading
          id="skills-title"
          title="Tools Behind the Work"
          description="The technologies and tools I use to bring ideas to life."
          className="col-span-4 md:col-span-8 lg:col-span-4"
        />
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <SkillGroups />
        </Reveal>
      </Container>
    </section>
  );
}
