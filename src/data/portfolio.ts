export interface ProjectEntry {
  id: string;
  index: string;
  name: string;
  japaneseLabel?: string;
  category: string;
  headline?: string;
  description: string;
  highlights: string[];
  architectureNotes: string[];
  websiteUrl?: string;
  repositoryUrl: string;
  status: 'published' | 'planned';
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
  name: 'Kaleb Berry',
  role: 'Frontend Engineer',
  location: 'Kansas City Metropolitan Area, United States',
  headline: 'Where structure meets expression.',
  introParagraphs: [
    "I'm Kaleb Berry, a frontend engineer passionate about creating thoughtful interfaces, accessible systems, and expressive digital experiences.",
    'My work explores the relationship between design and engineering, with an emphasis on structure, clarity, and the people who interact with technology.',
  ],
  specializations: [
    'Design systems',
    'Accessible interfaces',
    'Component architecture',
    'Visual composition',
    'Creative frontend development',
    'Interaction design',
    'Developer experience',
    'Human-centered engineering',
  ],
  primaryActions: {
    work: { label: 'Explore selected work', href: '#work' },
    resume: { label: 'View résumé', href: '/assets/KalebBerry-Resume.pdf' },
  },
} as const;

export const allProjects: ProjectEntry[] = [
  {
    id: 'vaelis',
    index: '01',
    name: 'Vaelis',
    category: 'Open Source / CSS Architecture / Spatial Composition',
    description:
      'A human-first, native CSS composition system for intentional web layouts. Vaelis explores how structure can enable creativity through responsive composition, spatial relationships, and developer experience.',
    highlights: [
      'Zero runtime JavaScript — pure native CSS encapsulated in @layer vl-grid',
      'Four pillars: CSS Grid, Flexbox Flow, Subgrid Alignment, and Container Queries',
      'Core v0.3.0 stylesheet, optional markup validator, and progressive Agent Skill v0.2.0',
    ],
    architectureNotes: [
      '.vl-container — spatial boundaries',
      '.vl-composition — inline-size query context',
      '.vl-grid / .vl-flex-grid — structure & flow',
      'vl-subgrid — cross-component track alignment',
    ],
    websiteUrl: 'https://vaelis.eien.studio/',
    repositoryUrl: 'https://github.com/kalebberry/Vaelis',
    status: 'published',
  },
  {
    id: 'kangae',
    index: '02',
    name: 'Kangae',
    japaneseLabel: '考え',
    category: 'Developer Experience / Human-Centered AI',
    headline: 'Think with AI, not through AI.',
    description:
      'An exploration of how artificial intelligence can support human reasoning, learning, and engineering ownership without replacing them.',
    highlights: [
      'Portable .kangae/ protocol adaptable across Build, Study, and Review contexts',
      'Anti-deskilling checks: proof of understanding, takeover detection, assistance debt',
      'Reusable skills and optional Understand → Think → Attempt → Test → Review → Reflect lifecycle',
    ],
    architectureNotes: [
      'Build — preserve engineering ownership',
      'Study — active recall & prediction',
      'Review — evidence-backed judgment',
      'Vendor-neutral portable Markdown protocol',
    ],
    repositoryUrl: 'https://github.com/kalebberry/Kangae',
    status: 'published',
  },
  {
    // Planned future addition: retained in content architecture, excluded from rendered prototypes.
    id: 'mika',
    index: '03',
    name: 'Mika',
    category: 'Planned Addition',
    description: 'Planned future portfolio entry.',
    highlights: [],
    architectureNotes: [],
    repositoryUrl: 'https://github.com/kalebberry',
    status: 'planned',
  },
];

export const selectedProjects: ProjectEntry[] = allProjects.filter(
  (project) => project.status === 'published'
);

export const experience = {
  heading: 'Grounded in experience.',
  intro:
    'My professional journey has taken me through enterprise applications, design systems, content platforms, and collaborative engineering environments.',
  featured: {
    company: 'Federal Reserve Bank of Kansas City',
    role: 'Frontend Developer — Contractor',
    status: 'Current experience',
    summary:
      'Contributing to enterprise web applications and shared design systems, with an emphasis on accessibility, reusable component architecture, and maintainability.',
    highlights: [
      'Developing and refining accessible reusable components.',
      'Supporting the evolution of enterprise design systems.',
      'Developing features and resolving issues in enterprise CMS environments.',
      'Working with C#, Razor, SQL, Sitecore, deployment pipelines, and application configurations.',
      'Collaborating with product owners and engineers.',
      'Translating abstract business requirements into technical solutions.',
      'Contributing to shared engineering knowledge and collaborative development practices.',
    ],
    featured: true,
  } satisfies ExperienceEntry,
  previous: [
    {
      company: 'Digital Ally',
      role: 'Frontend Engineer',
      summary:
        'Refactored UI/UX for FleetVu and EvoWeb, and implemented Figma designs into responsive pages.',
    },
    {
      company: 'Torch AI',
      role: 'Frontend Engineer',
      summary:
        'Implemented, designed, and developed the public-facing website from initial design to finished product.',
    },
    {
      company: 'Cerner',
      summary: 'Prior enterprise software engineering experience.',
    },
  ] satisfies ExperienceEntry[],
} as const;

export const about = {
  heading: 'Always a student of the craft.',
  paragraphs: [
    "I'm a frontend engineer based in the Kansas City area, driven by curiosity and a love for creating beautiful interfaces.",
    'My interests extend beyond writing code into visual composition, interactive experiences, and building systems that help others create.',
    "Throughout my professional journey, I've learned that engineering is as much about understanding people as it is about understanding technology.",
    'I value environments where people feel trusted, supported, and encouraged to explore.',
    'Outside of engineering, I draw inspiration from video games, Japanese graphic design, and the relationship between structure and artistic expression.',
  ],
  portraitPlaceholder: {
    label: 'Portrait Plate — Pending Approved Photography',
    note: 'Reserved for an approved personal portrait of Kaleb Berry. No fictional portrait generated.',
  },
} as const;

export const contact = {
  heading: "Let's connect.",
  copy: "I'm always interested in thoughtful conversations, new ideas, and opportunities to create meaningful digital experiences.",
  links: [
    {
      label: 'Email',
      displayValue: 'kaleb.berry@outlook.com',
      href: 'mailto:kaleb.berry@outlook.com',
    },
    {
      label: 'GitHub',
      displayValue: 'github.com/kalebberry',
      href: 'https://github.com/kalebberry',
      external: true,
    },
    {
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/kalebgberry',
      href: 'https://www.linkedin.com/in/kalebgberry/',
      external: true,
    },
    {
      label: 'Résumé',
      displayValue: 'KalebBerry-Resume.pdf',
      href: '/assets/KalebBerry-Resume.pdf',
      external: true,
    },
    {
      label: 'Studio Eien',
      displayValue: 'eien.studio',
      href: 'https://eien.studio/',
      external: true,
      optional: true,
    },
  ] satisfies ContactLink[],
} as const;

export const heroStudies = [
  {
    id: 'study-01',
    number: '01',
    title: 'Study 01 — The Ink Cut',
    reference: 'Shungen · Diagonal Plane Collision',
    href: '/studies/01/',
    previewImage: '/images/previews/study-01-desktop.png',
    summary:
      'Diagonal ink-and-paper collision where giant typography and a floating cutout plate bridge across contrasting dark and light spatial planes.',
  },
  {
    id: 'study-02',
    number: '02',
    title: 'Study 02 — The Fragmented Poster',
    reference: 'Hagiwara · Staggered Vertical Slats',
    href: '/studies/02/',
    previewImage: '/images/previews/study-02-desktop.png',
    summary:
      'Obsidian poster ground with three vertically staggered photographic slats physically overlapped by monolithic display typography.',
  },
  {
    id: 'study-03',
    number: '03',
    title: 'Study 03 — The Floating Monograph',
    reference: 'Muchineko · Suspended Focal Plate & Perimeter Type',
    href: '/studies/03/',
    previewImage: '/images/previews/study-03-desktop.png',
    summary:
      'Single floating focal artwork suspended in generous ivory Yohaku negative space with editorial typography anchored to all four viewport corners.',
  },
  {
    id: 'study-04',
    number: '04',
    title: 'Study 04 — The Layered Stage',
    reference: 'Wuthering Waves · Three-Depth-Plane Overlap',
    href: '/studies/04/',
    previewImage: '/images/previews/study-04-desktop.png',
    summary:
      'Colossal background typography occluded by a midground angled visual slice, overlapped by a foreground cobalt accent bar and editorial headline.',
  },
  {
    id: 'study-05',
    number: '05',
    title: 'Study 05 — The Geometric Mosaic',
    reference: 'Zelda Portal · Boundary-Crossing Facets',
    href: '/studies/05/',
    previewImage: '/images/previews/study-05-desktop.png',
    summary:
      'Interlocking polygonal image facets straddling a dark-to-light horizontal boundary, counterbalanced by asymmetric editorial typography.',
  },
  {
    id: 'study-06',
    number: '06',
    title: 'Study 06 — The Typographic Collision',
    reference: 'Shungen × Armonia · Type-First Floating Collage',
    href: '/studies/06/',
    previewImage: '/images/previews/study-06-desktop.png',
    summary:
      'Extreme-scale staggered display words act as the primary architecture, with contrasting image plates woven directly into the typographic negative spaces.',
  },
] as const;

export const editorialPrototypes = [
  {
    id: 'editorial-monograph',
    letter: 'D',
    title: 'Concept D — Editorial Monograph',
    direction: 'Muchineko × Northline · Concept Sheet Editorial',
    href: '/editorial-monograph/',
    previewImage: '/images/previews/editorial-monograph-desktop.png',
    summary:
      'Warm uncoated paper, corner-bracketed viewports, registration marks, Muchineko-inspired horizontal system breakdown strips, bespoke editorial plates, and architectural serif typography.',
  },
  {
    id: 'editorial-fieldguide',
    letter: 'E',
    title: 'Concept E — Editorial Field Guide',
    direction: 'Shungen × Zelda Portal · Layered Story Spreads',
    href: '/editorial-fieldguide/',
    previewImage: '/images/previews/editorial-fieldguide-desktop.png',
    summary:
      'Sunlit parchment paired with dramatic forest-slate diagonal chapter bands, a diamond-pip chapter tracker, overlapping chamfered callout plates, and expressive artbook storytelling.',
  },
  {
    id: 'editorial-tactical',
    letter: 'F',
    title: 'Concept F — Editorial Tactical',
    direction: 'Wuthering Waves × Hagiwara · Precision Magazine HUD',
    href: '/editorial-tactical/',
    previewImage: '/images/previews/editorial-tactical-desktop.png',
    summary:
      'Cool alabaster broadsheet with obsidian ink, signature cobalt-cerulean tactical accent bars, chamfered geometry, coordinate marginalia, and sharp editorial-meets-UI contrast.',
  },
] as const;

export const prototypes = [
  {
    id: 'editorial',
    letter: 'A',
    title: 'Concept A — The Editorial',
    direction: 'Architectural · Refined · Human',
    href: '/editorial/',
    previewImage: '/images/previews/editorial-desktop.png',
    summary:
      'Light paper tones, charcoal ink, muted olive accents, high-contrast serif display type, fine architectural hairlines, and generous editorial pacing inspired by Northline Atelier and Armonia Excursions.',
  },
  {
    id: 'atmospheric',
    letter: 'B',
    title: 'Concept B — The Atmospheric',
    direction: 'Cinematic · Immersive · Grounded',
    href: '/atmospheric/',
    previewImage: '/images/previews/atmospheric-desktop.png',
    summary:
      'Deep pine forest greens, layered environmental depth, integrated hero typography, dramatic light-to-dark section transitions, and framed creative worlds inspired by Forest, Zelda UI/Portal, and Wuthering Waves.',
  },
  {
    id: 'artbook',
    letter: 'C',
    title: 'Concept C — The Artbook',
    direction: 'Experimental · Technical · Expressive',
    href: '/artbook/',
    previewImage: '/images/previews/artbook-desktop.png',
    summary:
      'Warm monochrome parchment and ink black, numbered chapters, fragmented photographic slats, composition studies, technical annotations, and bold typographic contrast inspired by Shungen, Muchineko, and Hagiwara.',
  },
] as const;
