export interface ExperienceRole {
  id: string;
  role: string;
  period: string;
  summary: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  progression: ExperienceRole[];
  overallPeriod: string;
  location: string;
  responsibilities: string[];
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
  isExternal?: boolean;
  isPlaceholder?: boolean;
}

export const PORTFOLIO_PROFILE = {
  brandMark: 'KUSHAL KALNAD.',
  fullName: 'Kushal Kalnad',
  availabilityLabel: 'AVAILABLE FOR OPPORTUNITIES',
  hero: {
    label: 'PORTFOLIO — 2026',
    headlineTop: 'KUSHAL',
    headlineBottom: 'KALNAD.',
    title: 'GRAPHIC DESIGNER / VISUAL DESIGNER',
    intro:
      'I turn ideas into meaningful visual experiences through design, composition, typography and creative problem-solving.',
    supporting:
      'Exploring the intersection of visual communication, branding, digital design and print production.',
    ctaLabel: 'EXPLORE SELECTED WORK ↓',
  },
  featuredBehance: {
    projectId: '254347349',
    embedUrl: 'https://www.behance.net/embed/project/254347349?ilo0=1',
    galleryUrl: 'https://www.behance.net/gallery/254347349',
    eyebrow: 'FEATURED PROJECT',
    linkLabel: 'View My Work on Behance ↗',
    detailSlug: 'behance-showcase-2026',
  },
  about: {
    sectionLabel: '02 — ABOUT ME',
    heading: 'DESIGN IS MORE THAN JUST HOW IT LOOKS.',
    intro:
      "I'm Kushal, a Graphic Designer and Visual Designer with professional experience in creating visual communication, branding, promotional artwork and print-ready designs.",
    description:
      'My approach combines creative thinking with practical production knowledge. I enjoy working on design challenges that require attention to detail, strong visual hierarchy and an understanding of how artwork translates into the final product.',
    highlights: [
      'Graphic Design',
      'Visual Communication',
      'Brand Identity',
      'Typography',
      'Layout & Composition',
      'Print Production',
      'Signage Design',
      'Creative Problem Solving',
    ],
  },
  experience: {
    sectionLabel: '03 — EXPERIENCE',
    heading: "WHERE I'VE BEEN.",
    entries: [
      {
        id: 'group-bayport',
        company: 'GROUP BAYPORT',
        overallPeriod: 'YYYY — Present (Editable)',
        location: 'Visual Design & Production',
        progression: [
          {
            id: 'graphic-designer',
            role: 'Graphic Designer',
            period: 'Phase 01 · Editable Dates',
            summary:
              'Executed print-ready promotional graphics, large-format signage layouts, and production artwork with strict pre-press accuracy.',
          },
          {
            id: 'team-lead',
            role: 'Team Lead',
            period: 'Phase 02 · Editable Dates',
            summary:
              'Progressed into leading design operations, reviewing multi-market artwork, mentoring designers, and upholding brand and print standards.',
          },
        ],
        responsibilities: [
          'Leading and supporting graphic design operations.',
          'Managing design quality and productivity.',
          'Reviewing artwork and resolving design-related issues.',
          'Working with international customers and internal teams.',
          'Maintaining design standards and print production accuracy.',
          'Supporting team development and process improvements.',
        ],
      },
    ] as ExperienceEntry[],
  },
  capabilities: {
    sectionLabel: '04 — CAPABILITIES',
    heading: 'TOOLS OF THE TRADE.',
    software: [
      {
        name: 'Adobe Photoshop',
        discipline: 'Retouching · Compositing · Color Grading',
      },
      {
        name: 'Adobe Illustrator',
        discipline: 'Vector Systems · Brand Marks · Die-Lines',
      },
      {
        name: 'Adobe InDesign',
        discipline: 'Editorial Grids · Multi-Page Print · Pre-Press',
      },
    ],
    skills: [
      'Graphic Design',
      'Branding',
      'Typography',
      'Layout & Composition',
      'Image Editing',
      'Print Production',
      'Visual Communication',
      'Artwork Preparation',
    ],
  },
  contact: {
    sectionLabel: '05 — GET IN TOUCH',
    headingLine1: "LET'S CREATE",
    headingLine2: 'SOMETHING',
    headingLine3: 'MEANINGFUL.',
    supporting: 'Open to exciting design opportunities, creative collaborations and conversations.',
    links: [
      {
        id: 'email',
        label: 'Email',
        value: 'kushalkalnad5@gmail.com',
        href: 'mailto:kushalkalnad5@gmail.com',
        isExternal: false,
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/kushal-kalnad (Editable)',
        href: 'https://www.linkedin.com',
        isExternal: true,
        isPlaceholder: true,
      },
      {
        id: 'behance',
        label: 'Behance',
        value: 'behance.net/kushalkalnad5',
        href: 'https://www.behance.net/kushalkalnad5',
        isExternal: true,
        isPlaceholder: false,
      },
    ] as ContactLink[],
  },
  footer: {
    copyright: '© 2026 KUSHAL KALNAD.',
    tagline: 'DESIGNED WITH INTENTION.',
  },
} as const;
