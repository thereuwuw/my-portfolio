export type ProjectCategory =
  | "UI/UX Design"
  | "iOS Development"
  | "Web Development"
  | "Product Design"
  | "Game Design";

export type ProjectStatus =
  | "Completed product"
  | "Prototype"
  | "Concept"
  | "Research project";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/** Chapters of a case study, in reading order (see `data/case-study.ts`). */
export type CaseStudySectionId =
  | "overview"
  | "challenge"
  | "goals"
  | "research"
  | "ideation"
  | "design"
  | "development"
  | "solution"
  | "decisions"
  | "testing"
  | "outcomes"
  | "reflection";

export interface CaseStudyContent {
  paragraphs?: string[];
  points?: string[];
  images?: ProjectImage[];
}

export interface Project {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  description: string;
  cover: ProjectImage;
  /** Wide image for the case study hero on larger screens. */
  showcase?: ProjectImage;
  /** True while the cover is illustrative artwork rather than product imagery. */
  coverIsIllustration: boolean;
  featured: boolean;
  tools: string[];
  /** `null` means "not provided yet"; the UI leaves the field out. */
  status: ProjectStatus | null;
  role: string | null;
  timeline: string | null;
  team: string | null;
  platform: string | null;
  /** Only links with a real URL are rendered. */
  links: { demo?: string; source?: string; prototype?: string };
  /** Omit any chapter that has no content yet. */
  sections: Partial<Record<CaseStudySectionId, CaseStudyContent>>;
  gallery?: ProjectImage[];
}
