import type { CaseStudySectionId } from "@/types/project";

/** Order and headings for case study chapters. */
export const caseStudySections: { id: CaseStudySectionId; title: string }[] = [
  { id: "overview", title: "Project Overview" },
  { id: "challenge", title: "The Challenge" },
  { id: "goals", title: "Project Goals" },
  { id: "research", title: "Research and Discovery" },
  { id: "ideation", title: "Ideation and Planning" },
  { id: "design", title: "Design Process" },
  { id: "development", title: "Development Process" },
  { id: "solution", title: "Final Solution" },
  { id: "decisions", title: "Challenges and Decisions" },
  { id: "testing", title: "Testing and Evaluation" },
  { id: "outcomes", title: "Outcomes" },
  { id: "reflection", title: "Personal Reflection" },
];
