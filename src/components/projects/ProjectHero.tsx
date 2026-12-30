import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

export function ProjectHero({ project }: { project: Project }) {
  const links = [
    { label: "Live Demo", href: project.links.demo },
    { label: "Source Code", href: project.links.source },
    { label: "Prototype", href: project.links.prototype },
  ].filter((link): link is { label: string; href: string } => !!link.href);

  return (
    <Container className="pt-8">
      <Link
        href="/projects"
        className="group inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        <ArrowLeft
          aria-hidden
          className="size-[1.125em] transition-transform duration-200 group-hover:-translate-x-1"
        />
        Back to Projects
      </Link>
      <div className="layout-grid mt-6 items-end gap-y-6">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <h1 className="text-display font-bold">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            {project.description}
          </p>
        </div>
        <ul className="col-span-4 flex flex-wrap gap-2 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:justify-end">
          {project.categories.map((category) => (
            <li key={category}>
              <Badge tone="tint">{category}</Badge>
            </li>
          ))}
        </ul>
      </div>
      {links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map(({ label, href }, index) => (
            <ButtonLink
              key={label}
              href={href}
              variant={index === 0 ? "primary" : "secondary"}
            >
              {label} <ArrowUpRight aria-hidden className="size-4.5" />
            </ButtonLink>
          ))}
        </div>
      )}
      <figure className="mt-10">
        {project.showcase && (
          <Image
            {...project.showcase}
            alt={project.showcase.alt}
            sizes="(min-width: 1264px) 1200px, 100vw"
            loading="eager"
            fetchPriority="high"
            className="hidden h-auto w-full rounded-card md:block"
          />
        )}
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden rounded-card bg-tint",
            project.showcase && "md:hidden",
            project.coverIsIllustration ? "md:aspect-[2/1]" : "md:aspect-[3/2]",
          )}
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1264px) 1200px, 100vw"
            loading="eager"
            fetchPriority={project.showcase ? "auto" : "high"}
            className="object-cover"
          />
        </div>
        {project.coverIsIllustration && (
          <figcaption className="mt-3 text-sm text-muted">
            Illustrative artwork, not a screenshot of the project.
          </figcaption>
        )}
      </figure>
    </Container>
  );
}
