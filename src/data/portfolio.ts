export interface ProjectEntry {
  id: string;
  slug: string;
  name: string;
  category: string;
  headline?: string;
  description: string;
  highlights: string[];
  websiteUrl?: string;
  repositoryUrl: string;
  status: "published" | "planned";
}

export interface ExperienceEntry {
  company: string;
  role?: string;
  status?: string;
  summary?: string;
  highlights?: string[];
  featured?: boolean;
}

export interface ContactLink {
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
  optional?: boolean;
}

export const identity = {
  name: "Kaleb Berry",
  role: "Frontend Engineer",
  location: "Kansas City metropolitan area, United States",
  headline: "Where structure meets expression.",
  introParagraphs: [
    "I'm Kaleb Berry, a frontend engineer passionate about creating thoughtful interfaces, accessible systems, and expressive digital experiences.",
    "My work explores the relationship between design and engineering, with an emphasis on structure, clarity, and the people who interact with technology.",
  ],
  focusAreas: [
    "Design systems",
    "Accessibility",
    "Visual composition",
    "Interface engineering",
    "Creative frontend development",
  ],
} as const;

export const allProjects: ProjectEntry[] = [
  {
    id: "vaelis",
    slug: "vaelis",
    name: "Vaelis",
    category: "Open Source / CSS Architecture / Spatial Composition",
    description:
      "A human-first, native CSS composition system for intentional web layouts. Vaelis explores how structure can enable creativity through responsive composition, spatial relationships, and developer experience.",
    highlights: [
      "Zero runtime JavaScript — pure native CSS encapsulated in @layer vl-grid",
      "Four pillars: CSS Grid, Flexbox Flow, Subgrid Alignment, and Container Queries",
      "Core v0.3.0 stylesheet, optional markup validator, and progressive Agent Skill v0.2.0",
    ],
    websiteUrl: "https://vaelis.eien.studio/",
    repositoryUrl: "https://github.com/kalebberry/Vaelis",
    status: "published",
  },
  {
    id: "kangae",
    slug: "kangae",
    name: "Kangae",
    category: "Developer Experience / Human-Centered AI",
    headline: "Think with AI, not through AI.",
    description:
      "A portable .kangae/ protocol for thinking with AI — keeping reasoning, debugging, and engineering ownership with the developer across Build, Study, and Review.",
    highlights: [
      "Portable .kangae/ protocol adaptable across Build, Study, and Review contexts",
      "Anti-deskilling checks: proof of understanding, takeover detection, and assistance debt",
      "Reusable skills and optional Understand → Think → Attempt → Test → Review → Reflect lifecycle",
    ],
    repositoryUrl: "https://github.com/kalebberry/Kangae",
    status: "published",
  },
  {
    // Planned future addition: retained in the content model, unpublished until explicitly approved.
    id: "mika",
    slug: "mika",
    name: "Mika",
    category: "Planned Addition",
    description: "Planned future portfolio project.",
    highlights: [],
    repositoryUrl: "https://github.com/kalebberry",
    status: "planned",
  },
];

export const publishedProjects: ProjectEntry[] = allProjects.filter(
  (project) => project.status === "published"
);

export const experience = {
  heading: "Grounded in experience.",
  intro:
    "My professional journey has taken me through enterprise applications, design systems, content platforms, and collaborative engineering environments.",
  featured: {
    company: "Federal Reserve Bank of Kansas City",
    role: "Frontend Developer — Contractor",
    status: "Current experience",
    summary:
      "Contributing to enterprise web applications and shared design systems, with an emphasis on accessibility, reusable component architecture, and maintainability.",
    highlights: [
      "Developing and refining accessible reusable components.",
      "Supporting the evolution of enterprise design systems.",
      "Developing features and resolving issues in enterprise CMS environments.",
      "Working with C#, Razor, SQL, Sitecore, deployment pipelines, and application configurations.",
      "Collaborating with product owners and engineers.",
      "Translating abstract business requirements into technical solutions.",
      "Contributing to shared engineering knowledge and collaborative development practices.",
    ],
    featured: true,
  } satisfies ExperienceEntry,
  previous: [
    {
      company: "Digital Ally",
      role: "Frontend Engineer",
      summary:
        "Refactored UI/UX for FleetVu and EvoWeb, and implemented Figma designs into responsive pages.",
    },
    {
      company: "Torch AI",
      role: "Frontend Engineer",
      summary:
        "Implemented, designed, and developed the public-facing website from initial design to finished product.",
    },
    {
      company: "Cerner",
      summary: "Prior enterprise software engineering experience.",
    },
  ] satisfies ExperienceEntry[],
} as const;

export const about = {
  heading: "Always a student of the craft.",
  paragraphs: [
    "I'm a frontend engineer based in the Kansas City area, driven by curiosity and a love for creating beautiful interfaces.",
    "My interests extend beyond writing code into visual composition, interactive experiences, and building systems that help others create.",
    "Throughout my professional journey, I've learned that engineering is as much about understanding people as it is about understanding technology.",
    "I value environments where people feel trusted, supported, and encouraged to explore.",
    "Outside of engineering, I draw inspiration from video games, Japanese graphic design, and the relationship between structure and artistic expression.",
  ],
} as const;

export const contact = {
  heading: "Let's connect.",
  copy: "I'm always interested in thoughtful conversations, new ideas, and opportunities to create meaningful digital experiences.",
  links: [
    {
      label: "Email",
      displayValue: "kaleb.berry@outlook.com",
      href: "mailto:kaleb.berry@outlook.com",
    },
    {
      label: "GitHub",
      displayValue: "github.com/kalebberry",
      href: "https://github.com/kalebberry",
      external: true,
    },
    {
      label: "LinkedIn",
      displayValue: "linkedin.com/in/kalebgberry",
      href: "https://www.linkedin.com/in/kalebgberry/",
      external: true,
    },
    {
      label: "Résumé",
      displayValue: "KalebBerry-Resume.pdf",
      href: "/assets/KalebBerry-Resume.pdf",
      external: true,
    },
    {
      label: "Studio Eien",
      displayValue: "eien.studio",
      href: "https://eien.studio/",
      external: true,
      optional: true,
    },
  ] satisfies ContactLink[],
} as const;
