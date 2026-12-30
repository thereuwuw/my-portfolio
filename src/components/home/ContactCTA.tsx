import { Mascot } from "@/components/mascot/Mascot";
import { Arrow } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Sparkle } from "@/components/ui/Sparkle";

/** Closing section whose top edge curves like a planet's horizon. */
export function ContactCTA() {
  return (
    <section aria-labelledby="cta-title" className="on-night text-white">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
        className="-mb-px block h-12 w-full sm:h-20 lg:h-28"
      >
        <path d="M0 120Q720 -100 1440 120Z" className="fill-night" />
      </svg>
      <div className="relative overflow-hidden bg-night">
        <svg
          viewBox="0 0 900 900"
          fill="none"
          aria-hidden
          className="pointer-events-none absolute top-6 left-1/2 w-[56rem] stroke-periwinkle opacity-35"
        >
          <circle cx="450" cy="450" r="250" />
          <circle cx="450" cy="450" r="350" />
          <circle cx="450" cy="450" r="449" />
          <circle cx="202" cy="203" r="9" className="fill-gold stroke-none" />
        </svg>
        <Container className="layout-grid relative items-center gap-y-12 pt-10 pb-section">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <h2 id="cta-title" className="text-h1 font-bold">
              Have an idea in mind?
            </h2>
            <p className="mt-4 font-serif text-h2 text-softblue italic">
              Let&apos;s make something meaningful together.
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-softblue">
              I&apos;m always open to meaningful conversations, creative
              collaborations, and new opportunities.
            </p>
            <ButtonLink href="/contact" variant="light" className="mt-9">
              Let&apos;s Talk <Arrow />
            </ButtonLink>
          </div>
          <div className="relative col-span-4 mx-auto w-56 md:col-span-3 md:w-full md:max-w-72 lg:col-span-4 lg:col-start-9">
            <Mascot pose="relaxing" />
            <Sparkle className="absolute -top-6 left-2" />
          </div>
        </Container>
      </div>
    </section>
  );
}
