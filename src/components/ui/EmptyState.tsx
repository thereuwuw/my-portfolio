import { MascotIllustration, type MascotPose } from "@/components/mascot/MascotIllustration";

interface EmptyStateProps {
  title: string;
  description: string;
  pose?: MascotPose;
  headingLevel?: "h2" | "h3";
  children?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  pose = "thinking",
  headingLevel: Heading = "h2",
  children,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-6 rounded-card bg-tint px-6 py-12 text-center sm:flex-row sm:gap-10 sm:px-12 sm:text-left">
      <MascotIllustration pose={pose} className="w-36 shrink-0" />
      <div className="min-w-0">
        <Heading className="text-h3 font-semibold">{title}</Heading>
        <p className="mt-2 max-w-prose text-muted">{description}</p>
        {children && <div className="mt-5">{children}</div>}
      </div>
    </div>
  );
}
