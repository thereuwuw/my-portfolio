"use client";

import { Menu, X } from "lucide-react";
import { Suspense, useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { NavLinks, NavList } from "./NavLinks";

/**
 * A native modal dialog, which provides the focus trap, Escape to close, and
 * focus return to the menu button.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // Growing past the breakpoint hides the panel, so release the modal as well.
  useEffect(() => {
    const desktop = window.matchMedia("(width >= 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="md:hidden">
      <IconButton
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu aria-hidden className="size-6" />
      </IconButton>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="mobile-menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-background px-5 py-3 text-foreground sm:px-8 md:hidden"
      >
        <div className="flex justify-end">
          <IconButton aria-label="Close menu" onClick={close}>
            <X aria-hidden className="size-6" />
          </IconButton>
        </div>
        <nav aria-label="Mobile" className="mt-4">
          <Suspense fallback={<NavList variant="panel" onNavigate={close} />}>
            <NavLinks variant="panel" onNavigate={close} />
          </Suspense>
        </nav>
        <ButtonLink href="/contact" onClick={close} className="mt-8 w-full">
          Let&apos;s Talk
        </ButtonLink>
      </dialog>
    </div>
  );
}
