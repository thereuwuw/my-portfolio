"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";

interface NavListProps {
  variant: "bar" | "panel";
  pathname?: string;
  onNavigate?: () => void;
}

/** The plain list, also used as the fallback before the path is known. */
export function NavList({ variant, pathname, onNavigate }: NavListProps) {
  return (
    <ul className={variant === "bar" ? "flex flex-wrap items-center gap-1" : "flex flex-col"}>
      {navigation.map(({ href, label }) => {
        const active =
          pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`));
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={
                pathname === href ? "page" : active ? "true" : undefined
              }
              className={cn(
                "flex items-center font-medium underline-offset-8 transition-colors",
                variant === "bar"
                  ? "min-h-11 rounded-full px-2 hover:text-primary lg:px-4"
                  : "min-h-14 border-b border-border text-2xl",
                active
                  ? "text-primary underline decoration-accent decoration-2"
                  : "text-foreground",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function NavLinks(props: Omit<NavListProps, "pathname">) {
  return <NavList {...props} pathname={usePathname()} />;
}
