import { projectFilters } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  /** Filter slug, or `null` for all projects. */
  active: string | null;
  onChange: (slug: string | null) => void;
}

export function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  const options = [{ slug: null, label: "All Projects" }, ...projectFilters];
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2.5"
    >
      {options.map(({ slug, label }) => {
        const selected = slug === active;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(slug)}
            className={cn(
              "min-h-11 rounded-full border px-5 py-2 font-medium transition-colors duration-200",
              selected
                ? "border-primary bg-primary text-on-primary"
                : "border-border-strong hover:border-primary hover:bg-tint",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
