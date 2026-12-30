import { ProjectCard } from "@/components/projects/ProjectCard";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section aria-labelledby="work-title" className="py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading
            id="work-title"
            title="Selected Works"
            description="A few projects that reflect my curiosity, creativity, and problem-solving journey."
          />
          <ArrowLink href="/projects">View All Projects</ArrowLink>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Reveal className="h-full">
                <ProjectCard project={project} linkLabel="View Case Study" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
