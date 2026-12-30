import { Suspense } from "react";
import {
  ProjectBrowser,
  ProjectBrowserView,
} from "@/components/projects/ProjectBrowser";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";

const description =
  "A collection of projects where ideas, design, and technology come together. Each project represents a different challenge, learning experience, and opportunity to create something meaningful.";

export const metadata = pageMetadata({
  title: "Projects",
  description,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Container className="pt-14 pb-section md:pt-20">
      <SectionHeading
        as="h1"
        title="Things I've Made & Explored."
        description={description}
        className="max-w-3xl"
      />
      <div className="mt-10">
        {/* The fallback is the full gallery, so the static HTML lists every project. */}
        <Suspense fallback={<ProjectBrowserView active={null} />}>
          <ProjectBrowser />
        </Suspense>
      </div>
    </Container>
  );
}
