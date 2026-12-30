import { Container } from "@/components/ui/Container";
import { ExperienceList } from "@/components/ui/ExperienceList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="border-t border-border py-section"
    >
      <Container className="layout-grid gap-y-10">
        <SectionHeading
          id="journey-title"
          title="Every Step Shapes the Journey."
          className="col-span-4 md:col-span-8 lg:col-span-4"
        />
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <ExperienceList items={experience} />
        </Reveal>
      </Container>
    </section>
  );
}
