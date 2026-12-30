import { Container } from "@/components/ui/Container";
import { Portrait } from "@/components/ui/Portrait";
import { site } from "@/data/site";

export function AboutIntroduction() {
  return (
    <Container className="layout-grid items-center gap-y-12 pt-14 pb-section md:pt-20">
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        <h1 className="text-h1 font-bold">A Little More About Me.</h1>
        <p className="mt-6 text-h3 font-medium text-primary">
          I&apos;m {site.name}, a developer and UI/UX designer who enjoys turning
          ideas into intuitive designs and functional digital experiences.
        </p>
        <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-muted">
          <p>
            I&apos;m an Informatics student at Universitas Ciputra in Surabaya,
            and an iOS developer at the Apple Developer Academy. I keep growing
            beyond class through competitions, committees, student
            organizations, and volunteering.
          </p>
          <p>
            I enjoy exploring how technology and design come together to solve
            real-world problems.
          </p>
          <p>
            I love learning new things, experimenting with ideas, and creating
            digital experiences that are both useful and meaningful.
          </p>
        </div>
      </div>
      <Portrait
        pose="welcoming"
        eager
        className="col-span-4 mx-auto w-full max-w-[24rem] md:col-span-8 lg:col-span-4 lg:col-start-9"
      />
    </Container>
  );
}
