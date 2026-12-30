import { cn } from "@/lib/utils";

/** Small decorative four-point glint. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={cn("animate-glint size-5 text-gold", className)}
    >
      <path d="M12 0Q13.8 10.2 24 12 13.8 13.8 12 24 10.2 13.8 0 12 10.2 10.2 12 0Z" />
    </svg>
  );
}
