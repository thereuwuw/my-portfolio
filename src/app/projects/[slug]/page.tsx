import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectInformation } from "@/components/projects/ProjectInformation";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { caseStudySections } from "@/data/case-study";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

// Every project is prerendered, and links to it use `prefetch`, so the page can
// ship as complete HTML instead of streaming behind a loading fallback.
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const chapters = caseStudySections.flatMap(({ id, title }) => {
    const content = project.sections[id];
    return content ? [{ id, title, content }] : [];
  });
  // Nothing beyond the overview means the case study is not written yet.
  const isDraft = chapters.every(({ id }) => id === "overview");

  return (
    <article>
      <ProjectHero project={project} />
      <ProjectInformation project={project} />
      <Container className="py-6 md:py-10">
        {chapters.map((chapter) => (
          <CaseStudySection key={chapter.id} {...chapter} />
        ))}
        {project.gallery && (
          <section aria-label="Project gallery" className="py-10">
            <ProjectGallery images={project.gallery} />
          </section>
        )}
        {isDraft && (
          <div className="pt-4 pb-12">
            <EmptyState
              pose="reading"
              title="The full story is still being written"
              description="The process, decisions, and outcomes behind this project will be added here."
            />
          </div>
        )}
      </Container>
      <ProjectNavigation {...getAdjacentProjects(project.slug)} />
    </article>
  );
}
