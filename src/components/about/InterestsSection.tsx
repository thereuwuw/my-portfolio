import { Container } from "@/components/ui/Container";
import { InterestCollage } from "@/components/ui/InterestCollage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function InterestsSection() {
  return (
    <section aria-labelledby="interests-title" className="pb-section">
      <Container>
        <SectionHeading id="interests-title" title="Beyond Work" />
        <Reveal className="mt-10">
          <InterestCollage />
        </Reveal>
      </Container>
    </section>
  );
}
