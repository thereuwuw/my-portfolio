import { Container } from "@/components/ui/Container";
import { InterestCollage } from "@/components/ui/InterestCollage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PersonalInterests() {
  return (
    <section aria-labelledby="interests-title" className="pt-8 pb-section">
      <Container>
        <SectionHeading
          id="interests-title"
          title="Beyond the Screen"
          description="A little glimpse into the things that inspire me."
        />
        <Reveal className="mt-10">
          <InterestCollage />
        </Reveal>
      </Container>
    </section>
  );
}
