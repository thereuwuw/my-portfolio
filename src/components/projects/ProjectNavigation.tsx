import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import type { Project } from "@/types/project";

export function ProjectNavigation({
  previous,
  next,
}: {
  previous: Project;
  next: Project;
}) {
  return (
    <nav aria-label="More projects" className="bg-tint py-16 md:py-20">
      <Container className="layout-grid items-center gap-y-10">
        <Link
          href={`/projects/${next.slug}`}
          prefetch
          className="group col-span-4 grid items-center gap-6 rounded-card md:col-span-8 md:grid-cols-2 lg:col-span-9 lg:gap-10"
        >
          <span className="relative block aspect-[4/3] overflow-hidden rounded-card">
            <Image
              src={next.cover.src}
              alt=""
              fill
              sizes="(min-width: 768px) 440px, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </span>
          <span className="block">
            <span className="flex items-center gap-2 font-medium text-primary">
              Next Project <Arrow />
            </span>
            <span className="mt-2 block text-h1 font-bold">{next.title}</span>
            <span className="mt-3 block text-muted">{next.description}</span>
          </span>
        </Link>
        <Link
          href={`/projects/${previous.slug}`}
          prefetch
          className="group col-span-4 rounded-sm md:col-span-8 lg:col-span-3 lg:text-right"
        >
          <span className="flex items-center gap-2 font-medium text-primary lg:justify-end">
            <ArrowLeft
              aria-hidden
              className="size-[1.125em] transition-transform duration-200 group-hover:-translate-x-1"
            />
            Previous Project
          </span>
          <span className="mt-1 block text-h3 font-semibold">{previous.title}</span>
        </Link>
      </Container>
    </nav>
  );
}
