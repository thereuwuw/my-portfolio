import type { CaseStudyContent } from "@/types/project";
import { ProjectGallery } from "./ProjectGallery";

interface CaseStudySectionProps {
  id: string;
  title: string;
  content: CaseStudyContent;
}

export function CaseStudySection({ id, title, content }: CaseStudySectionProps) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="layout-grid gap-y-5 py-10 md:py-14"
    >
      <h2
        id={`${id}-title`}
        className="col-span-4 text-h2 font-semibold md:col-span-8 lg:col-span-4"
      >
        {title}
      </h2>
      <div className="col-span-4 space-y-5 text-lg leading-relaxed md:col-span-8 lg:col-span-7 lg:col-start-6">
        {content.paragraphs?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {content.points && (
          <ul className="list-disc space-y-2.5 pl-6 marker:text-secondary">
            {content.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {content.images && <ProjectGallery images={content.images} />}
      </div>
    </section>
  );
}
