import { cn } from "@/lib/utils";

/** Centres content at a 1200px maximum with responsive gutters. */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[79rem] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}
