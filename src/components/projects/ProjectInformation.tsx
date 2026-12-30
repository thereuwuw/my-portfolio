import { Container } from "@/components/ui/Container";
import type { Project } from "@/types/project";

export function ProjectInformation({ project }: { project: Project }) {
  const rows = [
    { label: "Project name", value: project.title },
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Team", value: project.team },
    { label: "Platform", value: project.platform },
    { label: "Tools", value: project.tools.join(", ") },
    { label: "Project status", value: project.status },
  ].filter(({ value }) => value);

  return (
    <section aria-labelledby="information-title">
      <Container className="pt-12">
        <h2 id="information-title" className="sr-only">
          Project Information
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-y border-border py-8 md:grid-cols-4">
          {rows.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
