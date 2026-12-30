import type { Project, ProjectCategory } from "@/types/project";

/**
 * Only confirmed facts live here. Unknown details stay `null` or omitted, and
 * the interface leaves them out.
 */
export const projects: Project[] = [
  {
    slug: "viom",
    title: "VIOM",
    categories: ["Product Design", "iOS Development"],
    description:
      "A vision-powered platform designed to support more informed shrimp feeding decisions.",
    cover: {
      src: "/images/projects/viom/cover.webp",
      alt: "Two VIOM screens: a farm overview and a pond's feeding plan for the day.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/viom/showcase.webp",
      alt: "VIOM screens for ponds, daily feeding plans, and recommendations, beside the feeding tray, camera, and button it works with.",
      width: 2560,
      height: 901,
    },
    coverIsIllustration: false,
    featured: true,
    tools: ["Swift", "SwiftUI", "Computer Vision", "IoT"],
    status: null,
    role: "iOS developer and UI/UX designer",
    timeline: "2026",
    team: "Group project",
    platform: "iOS",
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "VIOM is an iOS app that uses cameras to detect shrimp weight and leftover feed in the feeding tray.",
          "It analyzes them with computer vision to generate a feeding plan that helps shrimp farm technicians improve feed efficiency.",
        ],
      },
      research: {
        paragraphs: [
          "I spoke with shrimp farm technicians and owners to understand their needs. Understanding the problem took more than desk research. It also took direct observation and interaction in the field.",
        ],
      },
      decisions: {
        paragraphs: [
          "The field was completely new to me, so I had to learn shrimp farmers' workflow and problems from scratch. Finding a solution to the feeding problem was harder still, because every variable in the pond is connected to the others.",
          "With limited time, we had to process technical information from the farm carefully to arrive at a solution that truly works.",
        ],
      },
      reflection: {
        paragraphs: [
          "I learned to develop solutions that fit people's existing workflows without adding unnecessary workload or disrupting their daily operations. Understanding the context behind a problem is just as important as building the solution.",
        ],
      },
    },
  },
  {
    slug: "secondplace",
    title: "SecondPlace",
    categories: ["iOS Development", "Product Design"],
    description:
      "An iOS app that connects people to share unused items within their local communities.",
    cover: {
      src: "/images/projects/secondplace/cover.svg",
      alt: "Illustration of a mug, half solid and half 3D mesh, with cameras circling around it.",
      width: 1200,
      height: 900,
    },
    coverIsIllustration: true,
    featured: true,
    tools: ["SwiftUI", "Object Capture", "LiDAR", "Object Detection"],
    status: null,
    role: "iOS Developer",
    timeline: "Oct 2026",
    team: null,
    platform: "iOS",
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "SecondPlace is a community-based item sharing app. It connects people to share unused items within their local communities, giving everyday objects a second place.",
        ],
      },
      development: {
        paragraphs: [
          "I explored Apple's Object Capture and LiDAR capabilities for 3D object scanning, alongside object detection to support item identification.",
        ],
      },
      solution: {
        paragraphs: ["The core features I designed and implemented:"],
        points: [
          "Item discovery",
          "Category filtering",
          "Item details",
          "Messaging",
        ],
      },
    },
  },
  {
    slug: "aromae",
    title: "aromaé",
    categories: ["iOS Development", "UI/UX Design"],
    description:
      "An AI-powered app that helps people understand how a perfume smells before buying it online.",
    cover: {
      src: "/images/projects/aromae/cover.webp",
      alt: "Two aromaé screens: entering a perfume's notes, and an analogy that describes the scent as a pastry shop on a sunny morning.",
      width: 1600,
      height: 1200,
    },
    coverIsIllustration: false,
    featured: true,
    tools: ["AI", "User Interviews", "User Testing", "Heuristic Evaluation"],
    status: null,
    role: "User research, design, and validation",
    timeline: "Aug 2026",
    team: "Group project",
    platform: "iOS",
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "aromaé helps people understand how a perfume smells before buying it online.",
          "Instead of relying on technical fragrance notes, it translates them into simple descriptions, relatable analogies, visual representations, and insights such as occasions and scent evolution.",
        ],
      },
      research: {
        paragraphs: [
          "We interviewed perfume buyers and fragrance experts to identify what people need when they can't smell a perfume first. Before each interview, I studied the subject and the interviewee's background, brand, and work, so I could ask questions that uncovered what we really needed.",
        ],
      },
      decisions: {
        paragraphs: [
          "I stepped into the world of perfume with very little background in it, and it was not easy to turn so much desk research and interview insight into one solution. Listening carefully mattered more than rushing to an answer.",
        ],
      },
      testing: {
        paragraphs: [
          "We validated our ideas through user testing and heuristic evaluation, then refined the experience based on the feedback.",
        ],
      },
      reflection: {
        paragraphs: [
          "Great products are not built by adding more features, but by solving real problems for real people. That means asking the right questions, listening to users, and continuously improving based on their feedback.",
        ],
      },
    },
  },
  {
    slug: "shiflow",
    title: "Shiflow",
    categories: ["iOS Development", "UI/UX Design"],
    description:
      "An iOS app that helps guitarists improve their chord transitions.",
    cover: {
      src: "/images/projects/shiflow/cover.webp",
      alt: "Two Shiflow screens: choosing the chords Am and C at 90 BPM, and practicing the transition on a fretboard.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/shiflow/showcase.webp",
      alt: "Shiflow's chord picker next to its practice screen, with fretboard diagrams and a 90 BPM metronome.",
      width: 2560,
      height: 756,
    },
    coverIsIllustration: false,
    featured: true,
    tools: ["Swift", "SwiftUI", "Human Interface Guidelines"],
    status: null,
    role: "User research, design, and iOS development",
    timeline: "Jun 2026",
    team: "Group project",
    platform: "iOS",
    links: { source: "https://github.com/mozaldy/shiflow" },
    sections: {
      overview: {
        paragraphs: [
          "Shiflow is a group project built during my first month at the Apple Developer Academy. It helps people improve their guitar chord transitions more easily.",
        ],
      },
      challenge: {
        paragraphs: [
          "The idea came from a struggle shared by us and the people we interviewed: moving smoothly between chords.",
        ],
      },
      research: {
        paragraphs: [
          "We conducted user research to identify common challenges in switching between chords, then translated the findings into user-centered features.",
        ],
      },
      development: {
        paragraphs: [
          "We designed and implemented the app in SwiftUI, following Apple's Human Interface Guidelines and iterating on feedback to improve usability and learning.",
        ],
      },
      decisions: {
        paragraphs: [
          "Challenge-Based Learning pushed me far beyond my comfort zone. We could not just create random solutions. Every feature had to clearly address a real problem and actually solve it, which took multiple iterations, constant feedback, and lots of refinement.",
        ],
      },
      reflection: {
        paragraphs: [
          "Building a product is not just about coding. It is about understanding problems deeply, collaborating effectively, and continuously improving. I also learned to design features that feel intuitive and aligned with Apple's design standards.",
        ],
      },
    },
  },
  {
    slug: "palmpay",
    title: "PalmPay",
    categories: ["UI/UX Design", "Product Design"],
    description:
      "A biometric payment app connected to a palm recognition device.",
    cover: {
      src: "/images/projects/palmpay/cover.webp",
      alt: "Two PalmPay screens: the home screen with cards and offers, and a transaction screen.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/palmpay/showcase.webp",
      alt: "PalmPay app screens beside the palm recognition device, the point-of-sale interface on a tablet, and the logo.",
      width: 2560,
      height: 905,
    },
    coverIsIllustration: false,
    featured: false,
    tools: ["Prototyping", "Interface Design", "Device Design", "Branding"],
    status: "Prototype",
    role: "UI/UX and product designer",
    timeline: "2025",
    team: "Group project with business teammates",
    platform: null,
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "PalmPay is a payment app connected to a palm recognition device, developed as a group project for a business plan competition.",
        ],
      },
      design: {
        paragraphs: [
          "I was responsible for the UI/UX and product design, and created the full prototype:",
        ],
        points: [
          "App interface",
          "Device design",
          "Point-of-sale interface",
          "Mascot",
          "Branded merchandise",
        ],
      },
      decisions: {
        paragraphs: [
          "My teammates came from a business background, quite different from mine. I had to translate abstract business ideas into a tangible product that people could see and understand, which meant exploring new tools and approaches.",
        ],
      },
      outcomes: {
        paragraphs: [
          "The design work helped visualize the business concept and made it easier for the team to communicate the product to judges and stakeholders.",
        ],
      },
      reflection: {
        paragraphs: [
          "Working with people from different disciplines showed me the importance of mutual learning in a team. Aligning the business vision with visual execution improved my communication skills and creative thinking.",
        ],
      },
    },
  },
  {
    slug: "digital-creative-student-challenge",
    title: "Digital Creative Student Challenge",
    categories: ["Web Development"],
    description:
      "A competition website with registration, leaderboards, and timeline tracking.",
    cover: {
      src: "/images/projects/digital-creative/cover.webp",
      alt: "The competition website's colorful landing page above its results, team, and category pages.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/digital-creative/showcase.webp",
      alt: "The competition website's landing page beside its results, team, and category pages.",
      width: 2560,
      height: 815,
    },
    coverIsIllustration: false,
    featured: false,
    tools: ["Laravel", "Express", "PostgreSQL"],
    status: null,
    role: "Frontend and backend developer",
    timeline: "2024",
    team: "Group project",
    platform: "Web",
    links: { source: "https://github.com/theressathebez/alp_webdev" },
    sections: {
      overview: {
        paragraphs: [
          "Digital Creative Student Challenge is a competition management website built as a class assignment. It handles the essentials of running a competition: participant registration, leaderboards, and timeline tracking.",
        ],
      },
      development: {
        paragraphs: [
          "I contributed to both frontend and backend development, focusing especially on Laravel integration.",
        ],
      },
      decisions: {
        paragraphs: [
          "Connecting the backend to the frontend with Laravel was challenging at first, since it was quite different from the PHP setup I knew. Over time, I realized Laravel actually streamlined the process.",
          "My teammate's coding style was also very different from mine. I had to adjust to their pace, and eventually managed to align our workflows.",
        ],
      },
      reflection: {
        paragraphs: [
          "I learned to develop a website with a framework commonly used in the industry, and to be more flexible and collaborative when working in a team.",
        ],
      },
    },
  },
  {
    slug: "soulmate",
    title: "SoulMate",
    categories: ["iOS Development"],
    description:
      "A mental health app with mindfulness, journaling, and community support.",
    cover: {
      src: "/images/projects/soulmate/cover.webp",
      alt: "Two SoulMate screens: a dashboard with a daily quote and stress level, and a community feed.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/soulmate/showcase.webp",
      alt: "SoulMate screens for the dashboard, community sharing, journaling, and a guided breathing exercise.",
      width: 2560,
      height: 1106,
    },
    coverIsIllustration: false,
    featured: false,
    tools: ["Swift", "Firebase"],
    status: null,
    role: "Frontend developer",
    timeline: "2025",
    team: "Group project",
    platform: "iOS",
    links: { source: "https://github.com/theressathebez/ALP_Slayvega" },
    sections: {
      overview: {
        paragraphs: [
          "SoulMate is a class assignment built with Swift, designed to help people maintain their mental health through mindfulness, journaling, and community support.",
        ],
      },
      development: {
        paragraphs: [
          "I developed one of the main frontend features and integrated it with Firebase to keep data synchronized.",
        ],
      },
      decisions: {
        paragraphs: [
          "Developing the app required macOS, while I primarily used a Windows laptop. I had to borrow devices from friends and family, which limited my time to explore more Swift toolkits.",
          "Adapting the app for three platforms was also difficult, as I had little experience with platform-specific configurations. We got through it by sharing knowledge and solving problems together.",
        ],
      },
      reflection: {
        paragraphs: [
          "I gained a deeper understanding of Swift, learned to manage tasks collaboratively within a team, and explored the fundamentals of unit testing.",
        ],
      },
    },
  },
  {
    slug: "titipinaja",
    title: "TitipinAja.com",
    categories: ["Web Development"],
    description:
      "A personal shopper website for requesting products from abroad.",
    cover: {
      src: "/images/projects/titipinaja/cover.webp",
      alt: "TitipinAja.com's product list with country filters, above its landing, FAQ, and product pages.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/titipinaja/showcase.webp",
      alt: "TitipinAja.com's landing, FAQ, and product pages beside its product list with country filters.",
      width: 2560,
      height: 812,
    },
    coverIsIllustration: false,
    featured: false,
    tools: ["PHP", "MySQL", "JavaScript", "Tailwind CSS"],
    status: null,
    role: "Full-stack developer",
    timeline: "2024",
    team: "Group project",
    platform: "Web",
    links: { source: "https://github.com/feliciajoshlyn/ALP_WebProg" },
    sections: {
      overview: {
        paragraphs: [
          "TitipinAja.com is a class assignment that lets people request international products through a structured jastip (personal shopper) system.",
        ],
      },
      development: {
        paragraphs: [
          "I contributed to both the backend and the frontend: designing the database, writing the PHP logic, and styling the interface with Tailwind CSS.",
        ],
      },
      decisions: {
        paragraphs: [
          "Designing the database meant working out which data was essential for the system to run efficiently. Building the backend in raw PHP was also hard, since I wasn't used to handling routing and data processing manually.",
          "On the frontend, getting the interface to look clean on different screen sizes took a lot of trial and error.",
        ],
      },
      reflection: {
        paragraphs: [
          "I learned to develop a full-stack web app from scratch, gained confidence in backend logic and UI design, and saw how much communication matters under tight deadlines.",
        ],
      },
    },
  },
  {
    slug: "mindlyhealth",
    title: "MindlyHealth",
    categories: ["iOS Development"],
    description:
      "A mental health support app built on detailed software requirements.",
    cover: {
      src: "/images/projects/mindlyhealth/cover.webp",
      alt: "Two MindlyHealth screens: a journal and a profile page.",
      width: 1600,
      height: 1200,
    },
    showcase: {
      src: "/images/projects/mindlyhealth/showcase.webp",
      alt: "MindlyHealth journal and profile screens beside its architecture diagram, use case diagram, and test plan.",
      width: 2560,
      height: 918,
    },
    coverIsIllustration: false,
    featured: false,
    tools: [
      "Swift",
      "Software Requirements",
      "Use Case Diagrams",
      "Test Plans",
    ],
    status: null,
    role: "Documentation and design",
    timeline: "2025",
    team: "Group project",
    platform: "iOS",
    links: { source: "https://github.com/michellempi/MindlyHealth_IOS" },
    sections: {
      overview: {
        paragraphs: [
          "MindlyHealth is a class assignment to build a mental health support app with Swift. Rather than just developing the app, the main goal was to create a solid foundation through detailed software requirements.",
        ],
      },
      ideation: {
        paragraphs: [
          "I contributed to the documentation and the design process, making sure the app aligned with its requirements. The foundation included:",
        ],
        points: [
          "Software requirements specification (SRS)",
          "Use case, class, and architecture diagrams",
          "Test plans",
        ],
      },
      decisions: {
        paragraphs: [
          "The main challenge wasn't the Swift development itself, but creating accurate and executable requirements. It was difficult to define what the app should do in a way that was both realistic and actionable.",
        ],
      },
      reflection: {
        paragraphs: [
          "I learned how important planning and requirements are before development. In the real world, features can't just be added randomly. They must follow a shared understanding between developers and clients.",
        ],
      },
    },
  },
  {
    slug: "lumo-adventure",
    title: "LUMO Adventure",
    categories: ["Web Development", "Game Design"],
    description:
      "A sound-based serious game exploring solfège through interactive pitch-matching activities.",
    cover: {
      src: "/images/projects/lumo/cover.svg",
      alt: "Illustration of seven notes riding a sound wave, with a small glowing character in the middle.",
      width: 1200,
      height: 900,
    },
    coverIsIllustration: true,
    featured: false,
    tools: ["Phaser", "Web Audio", "JavaScript"],
    status: null,
    role: null,
    timeline: null,
    team: null,
    platform: "Web",
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "LUMO Adventure is a sound-based serious game. Players explore solfège through interactive pitch-matching activities.",
          "It is built for the web with Phaser, Web Audio, and JavaScript.",
        ],
      },
    },
  },
  {
    slug: "jagaeyang",
    title: "JagaEyang",
    categories: ["UI/UX Design", "Product Design"],
    description:
      "A coordinated caregiving app concept designed to support daily care routines.",
    cover: {
      src: "/images/projects/jagaeyang/cover.svg",
      alt: "Illustration of a caregiver beside an older person, framed by a ring that marks parts of the day.",
      width: 1200,
      height: 900,
    },
    coverIsIllustration: true,
    featured: false,
    tools: ["Figma", "User Flow", "Information Architecture"],
    status: "Concept",
    role: null,
    timeline: null,
    team: null,
    platform: null,
    links: {},
    sections: {
      overview: {
        paragraphs: [
          "JagaEyang is a coordinated caregiving app concept designed to support daily care routines.",
          "The work covers user flows and information architecture, designed in Figma.",
        ],
      },
    },
  },
];

export const projectFilters: { slug: string; label: ProjectCategory }[] = [
  { slug: "ui-ux-design", label: "UI/UX Design" },
  { slug: "ios-development", label: "iOS Development" },
  { slug: "web-development", label: "Web Development" },
  { slug: "product-design", label: "Product Design" },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Neighbouring projects, wrapping around at both ends. */
export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  const total = projects.length;
  return {
    previous: projects[(index - 1 + total) % total],
    next: projects[(index + 1) % total],
  };
}
