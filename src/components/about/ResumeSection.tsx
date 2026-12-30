import { Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { hasResume, RESUME_PATH } from "@/lib/resume";

export function ResumeSection() {
  return (
    <section aria-labelledby="resume-title" className="border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-16">
        <h2 id="resume-title" className="max-w-xl text-h2 font-semibold">
          Want to know more about my professional journey?
        </h2>
        {hasResume() ? (
          <ButtonLink href={RESUME_PATH} download>
            Download My Resume <Download aria-hidden className="size-4.5" />
          </ButtonLink>
        ) : (
          <div>
            <p className="mb-3 text-muted">My resume will be available here soon.</p>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch instead
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  );
}
