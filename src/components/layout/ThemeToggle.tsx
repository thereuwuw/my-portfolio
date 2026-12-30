"use client";

import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset.theme = next;
  };

  // Crossfade the page where supported, unless motion is reduced.
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "startViewTransition" in document) {
    document.startViewTransition(apply);
  } else {
    apply();
  }

  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the theme still applies to this visit.
  }
}

/** The icon and label follow `data-theme` through CSS, so no state is needed. */
export function ThemeToggle() {
  return (
    <IconButton onClick={toggleTheme}>
      <span className="dark:hidden">
        <Moon aria-hidden className="size-5" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:inline">
        <Sun aria-hidden className="size-5" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </IconButton>
  );
}
