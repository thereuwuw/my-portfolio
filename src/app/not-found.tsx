import type { Metadata } from "next";
import { MascotIllustration } from "@/components/mascot/MascotIllustration";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `Page not found | ${site.name}` },
};

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-section text-center">
      <MascotIllustration pose="thinking" eager className="w-52" />
      <h1 className="mt-8 text-h1 font-bold">This page drifted away.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">
        Error 404. The address may have changed, or the page may never have
        existed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          Browse Projects
        </ButtonLink>
      </div>
    </Container>
  );
}
