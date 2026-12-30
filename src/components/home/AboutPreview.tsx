import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="py-section">
      <Container className="layout-grid items-center gap-y-10">
        <Reveal className="col-span-4 md:col-span-3 lg:col-span-5">
          <Portrait className="mx-auto w-full max-w-[26rem]" />
        </Reveal>
        <Reveal className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-7">
          <h2 id="about-title" className="text-h2 font-semibold">
            A Little About Me
          </h2>
          <p className="mt-5 text-h3 font-medium text-primary">
            I&apos;m someone who enjoys exploring how technology and design come
            together to solve real-world problems.
          </p>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
            I love learning new things, experimenting with ideas, and creating
            digital experiences that are both useful and meaningful.
          </p>
          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">What I do</dt>
              <dd className="mt-1 font-medium">{site.title}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Away from work</dt>
              <dd className="mt-1 font-medium">
                Reading, music, and creative experiments
              </dd>
            </div>
          </dl>
          <ArrowLink href="/about" className="mt-6">
            Get to Know Me
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  );
}
