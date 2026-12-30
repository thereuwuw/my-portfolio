import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { ExperienceList } from "@/components/ui/ExperienceList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function ExperienceHighlights() {
  return (
    <section
      aria-labelledby="experience-title"
      className="border-t border-border py-section"
    >
      <Container className="layout-grid gap-y-10">
        <Reveal className="order-2 col-span-4 md:col-span-8 lg:order-1 lg:col-span-6">
          <ExperienceList items={experience.filter((item) => item.highlighted)} />
        </Reveal>
        <div className="order-1 col-span-4 md:col-span-8 lg:order-2 lg:col-span-4 lg:col-start-9">
          <SectionHeading
            id="experience-title"
            title="Where I've Been Growing"
            description="Every experience brings a new perspective and an opportunity to learn."
          />
          <ArrowLink href="/about#journey" className="mt-4">
            See the full journey
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}
