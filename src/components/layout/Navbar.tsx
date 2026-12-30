import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";
import { NavLinks, NavList } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex min-h-[4.5rem] flex-wrap items-center justify-between gap-x-3">
        <Wordmark />
        <nav aria-label="Main" className="hidden md:block">
          <Suspense fallback={<NavList variant="bar" />}>
            <NavLinks variant="bar" />
          </Suspense>
        </nav>
        <div className="flex items-center gap-1 md:gap-3">
          <ThemeToggle />
          <div className="hidden md:block">
            <ButtonLink href="/contact">Let&apos;s Talk</ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
