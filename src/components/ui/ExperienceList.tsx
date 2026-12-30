import type { Experience } from "@/types/experience";
import { Badge } from "./Badge";

/** Timeline used on the homepage (selected roles) and the About page (all). */
export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ol className="relative space-y-12 before:absolute before:inset-y-2 before:left-[0.4375rem] before:w-px before:bg-border-strong/50">
      {items.map((item) => (
        <li key={item.id} className="relative pl-9 md:pl-12">
          <span
            aria-hidden
            className="absolute top-2 left-0 size-[0.9375rem] rounded-full border-[3px] border-background bg-secondary ring-1 ring-secondary"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h3 className="text-h3 font-semibold">{item.position}</h3>
            {item.isPlaceholder && <Badge tone="placeholder">Placeholder</Badge>}
          </div>
          <p className="mt-1.5 font-medium text-primary">{item.organization}</p>
          <p className="mt-0.5 text-sm text-muted">{item.period}</p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            {item.description}
          </p>
          <ul className="mt-3 max-w-prose list-disc space-y-1.5 pl-5 text-muted marker:text-secondary">
            {item.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
