import { Code2, Lightbulb, Palette } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const capabilities = [
  {
    title: "UI/UX Design",
    description: "Creating intuitive and user-centered experiences.",
    icon: Palette,
  },
  {
    title: "Development",
    description: "Building functional and reliable digital products.",
    icon: Code2,
  },
  {
    title: "Product Thinking",
    description: "Turning problems into thoughtful solutions.",
    icon: Lightbulb,
  },
];

export function WhatIDo() {
  return (
    <section aria-labelledby="capabilities-title" className="bg-tint py-section">
      <Container>
        <SectionHeading id="capabilities-title" title="What I Bring to the Table" />
        <Reveal>
          <ul className="mt-10 border-t border-border-strong/40">
            {capabilities.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="layout-grid items-center gap-y-2 border-b border-border-strong/40 py-7 md:py-9"
              >
                <h3 className="col-span-4 flex items-center gap-5 text-h2 font-semibold lg:col-span-6">
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-9 shrink-0 text-secondary"
                  />
                  {title}
                </h3>
                <p className="col-span-4 text-lg text-muted lg:col-span-5 lg:col-start-8">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
