import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/ArrowLink";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  linkLabel: string;
  headingLevel?: "h2" | "h3";
  /** Set for a card visible on first paint. */
  eager?: boolean;
}

/** The link stretches over the whole card, so the image is clickable too. */
export function ProjectCard({
  project,
  linkLabel,
  headingLevel: Heading = "h3",
  eager = false,
}: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-tint">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-focus-within:scale-[1.03] group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-6 text-sm font-medium text-primary">
        {project.categories.join(" / ")}
        {project.status && ` · ${project.status}`}
      </p>
      <Heading className="mt-1.5 text-h3 font-semibold">{project.title}</Heading>
      <p className="mt-2 max-w-prose leading-relaxed text-muted">
        {project.description}
      </p>
      <dl className="mt-4 space-y-1 text-sm">
        {project.role && (
          <div className="flex gap-2">
            <dt className="shrink-0 font-medium">Role:</dt>
            <dd className="text-muted">{project.role}</dd>
          </div>
        )}
        <div className="flex gap-2">
          <dt className="shrink-0 font-medium">Tools:</dt>
          <dd className="text-muted">{project.tools.join(", ")}</dd>
        </div>
      </dl>
      <Link
        href={`/projects/${project.slug}`}
        prefetch
        className="mt-auto inline-flex min-h-11 self-start pt-3 items-center gap-2 font-medium text-primary underline-offset-4 outline-none group-hover:underline after:absolute after:-inset-2 after:rounded-[1.75rem] focus-visible:after:outline-3 focus-visible:after:outline-focus"
      >
        {linkLabel}
        <span className="sr-only">: {project.title}</span>
        <Arrow />
      </Link>
    </article>
  );
}
