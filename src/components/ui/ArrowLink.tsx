import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text link with an arrow that nudges forward on hover and focus. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <Arrow />
    </Link>
  );
}

/** The arrow itself, for any parent that carries the `group` class. */
export function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="size-[1.125em] shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
    />
  );
}
