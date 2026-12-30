"use client";

import * as m from "motion/react-m";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { projectFilters, projects } from "@/data/projects";
import { ProjectFilter } from "./ProjectFilter";
import { ProjectGrid } from "./ProjectGrid";

/** Filterable gallery. The filter lives in the URL, so views can be shared. */
export function ProjectBrowser() {
  const active = useSearchParams().get("category");
  return <ProjectBrowserView active={active} />;
}

export function ProjectBrowserView({ active }: { active: string | null }) {
  const filter = projectFilters.find(({ slug }) => slug === active);
  const visible =
    active === null
      ? projects
      : projects.filter(
          (project) => filter && project.categories.includes(filter.label),
        );

  // Next.js syncs history updates with useSearchParams without a page request.
  const setFilter = (slug: string | null) =>
    window.history.replaceState(
      null,
      "",
      slug ? `/projects?category=${slug}` : "/projects",
    );

  return (
    <>
      <ProjectFilter active={active} onChange={setFilter} />
      <p role="status" className="mt-5 text-muted">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
        {filter && ` in ${filter.label}`}
      </p>
      <m.div
        key={active ?? "all"}
        data-reveal
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-8"
      >
        {visible.length > 0 ? (
          <ProjectGrid projects={visible} />
        ) : (
          <EmptyState
            title="Nothing here yet"
            description="No projects match this category. Try another one, or browse everything."
          >
            <Button variant="secondary" onClick={() => setFilter(null)}>
              Show all projects
            </Button>
          </EmptyState>
        )}
      </m.div>
    </>
  );
}
