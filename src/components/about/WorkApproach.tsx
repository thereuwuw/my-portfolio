import { Compass, Hammer, RefreshCw, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Understand",
    description:
      "I start by understanding the problem before jumping into solutions.",
    icon: Search,
    className: "bg-softblue text-navy",
  },
  {
    title: "Explore",
    description: "I enjoy exploring ideas and different possibilities.",
    icon: Compass,
    className: "bg-periwinkle text-navy lg:mt-8",
  },
  {
    title: "Build",
    description: "I turn thoughtful ideas into functional experiences.",
    icon: Hammer,
    className: "bg-[#353b9b] text-white lg:mt-16",
  },
  {
    title: "Improve",
    description:
      "I believe every solution can grow through feedback and iteration.",
    icon: RefreshCw,
    className: "bg-navy text-white dark:bg-night lg:mt-24",
  },
];

export function WorkApproach() {
  return (
    <section aria-labelledby="approach-title" className="pb-section">
      <Container>
        <SectionHeading id="approach-title" title="How I Approach Things." />
        <Reveal>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, description, icon: Icon, className }) => (
              <li
                key={title}
                className={`flex flex-col rounded-card p-7 lg:min-h-72 ${className}`}
              >
                <Icon aria-hidden strokeWidth={1.5} className="size-9" />
                <h3 className="mt-8 text-h3 font-semibold lg:mt-auto">{title}</h3>
                <p className="mt-2 leading-relaxed">{description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
