export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Development",
    skills: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "JavaScript",
      "TypeScript",
      "React",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "Phaser",
    ],
  },
  {
    title: "UI/UX Design",
    skills: [
      "Figma",
      "Sketch",
      "Adobe Illustrator",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Design Systems",
      "Apple Human Interface Guidelines",
    ],
  },
  {
    title: "Tools and Workflow",
    skills: ["Git", "GitHub", "Xcode", "Jira", "VS Code"],
  },
];
