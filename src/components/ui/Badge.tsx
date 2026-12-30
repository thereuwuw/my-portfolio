import { cn } from "@/lib/utils";

const tones = {
  neutral: "border-border bg-card text-foreground",
  tint: "border-transparent bg-tint text-primary",
  /** Marks template content that still needs real information. */
  placeholder: "border-dashed border-border-strong text-muted",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3.5 py-1.5 text-sm font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
