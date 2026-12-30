import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export function EducationSection() {
  return (
    <section aria-labelledby="education-title" className="bg-tint py-section">
      <Container>
        <SectionHeading id="education-title" title="Education" />
        {education.map((entry) => (
          <article key={entry.id} className="layout-grid mt-10 gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <GraduationCap
                aria-hidden
                strokeWidth={1.5}
                className="size-10 text-secondary"
              />
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <h3 className="text-h3 font-semibold">{entry.institution}</h3>
                {entry.isPlaceholder && (
                  <Badge tone="placeholder">Placeholder</Badge>
                )}
              </div>
              <p className="mt-1.5 font-medium text-primary">{entry.major}</p>
              <p className="mt-0.5 text-muted">{entry.period}</p>
            </div>
            <EducationList title="Academic activities" items={entry.activities} />
            <EducationList title="Achievements" items={entry.achievements} />
          </article>
        ))}
      </Container>
    </section>
  );
}

function EducationList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="col-span-4 lg:col-span-3">
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted marker:text-secondary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
