import type { Experience } from "@/types/experience";

/** Newest first. Set `isPlaceholder` to true for entries that are not final. */
export const experience: Experience[] = [
  {
    id: "apple-developer-academy",
    organization: "Apple Developer Academy @ UC Surabaya",
    position: "iOS Developer",
    period: "Mar 2026 – Present",
    description:
      "A 10-month intensive, project-based program focused on iOS development and professional growth.",
    contributions: [
      "Design and develop user-centered apps with Swift and SwiftUI",
      "Translate user requirements and design concepts into working features, following Apple's Human Interface Guidelines",
      "Build, test, and refine apps in cross-functional teams through Challenge-Based Learning",
    ],
    highlighted: true,
    isPlaceholder: false,
  },
  {
    id: "student-union",
    organization: "Student Union of Informatics, Universitas Ciputra",
    position: "Secretary",
    period: "Started Jun 2025",
    description:
      "Kept the organization's documents, timelines, and communication running smoothly.",
    contributions: [
      "Managed key documents, timelines, and proposals",
      "Streamlined administrative workflows and maintained well-structured filing systems",
    ],
    highlighted: true,
    isPlaceholder: false,
  },
  {
    id: "apple-foundation",
    organization: "Apple Foundation",
    position: "UI Designer Trainee",
    period: "May 2023",
    description:
      "Worked in a team to develop an app prototype using Challenge-Based Learning and Design Thinking.",
    contributions: [
      "Researched user needs and created wireframes and high-fidelity prototypes",
      "Refined the interface for usability and visual appeal, and implemented it in SwiftUI",
    ],
    highlighted: true,
    isPlaceholder: false,
  },
];
