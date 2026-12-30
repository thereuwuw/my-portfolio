import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** Pages use `h1` once for their main heading. */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  as: Heading = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Heading
        id={id}
        className={
          Heading === "h1" ? "text-h1 font-bold" : "text-h2 font-semibold"
        }
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}
