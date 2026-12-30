import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillGroups } from "@/components/ui/SkillGroups";

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="py-section">
      <Container className="layout-grid gap-y-10">
        <SectionHeading
          id="skills-title"
          title="Skills and Tools"
          className="col-span-4 md:col-span-8 lg:col-span-4"
        />
        <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <SkillGroups />
        </div>
      </Container>
    </section>
  );
}
