import { Arrow } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { HeroOrbit } from "./HeroOrbit";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="layout-grid items-center gap-y-12 pt-12 pb-16 md:pt-16 lg:min-h-[42rem] lg:py-20">
        <div className="relative z-10 col-span-4 md:col-span-8 lg:col-span-7">
          <p className="font-medium tracking-wide text-primary uppercase">
            Hello, I&apos;m {site.name}
          </p>
          <h1 id="hero-title" className="mt-5 text-display font-bold">
            {site.tagline[0]}{" "}
            <span className="block text-primary">{site.tagline[1]}</span>
          </h1>
          <p className="mt-7 text-h3 font-semibold">{site.title}</p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
            {site.description}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/projects">
              Explore My Work <Arrow />
            </ButtonLink>
            <ButtonLink href="/about" variant="secondary">
              More About Me
            </ButtonLink>
          </div>
          <p className="mt-9 flex items-baseline gap-3 text-muted">
            <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-accent" />
            Currently exploring design, technology &amp; creative ideas.
          </p>
        </div>
        <div className="col-span-4 md:col-span-8 lg:col-span-5">
          <HeroOrbit />
        </div>
      </Container>
    </section>
  );
}
