export type ProjectCategory =
  | 'Brand Identity & Logo Design'
  | 'Packaging Design'
  | 'Marketing & Promotional Graphics'
  | 'Signage & Large Format Design'
  | 'Typography & Visual Experiments'
  | 'Digital & Social Media Design';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Brand Identity & Logo Design',
  'Packaging Design',
  'Marketing & Promotional Graphics',
  'Signage & Large Format Design',
  'Typography & Visual Experiments',
  'Digital & Social Media Design',
];

export type SpecimenVariant =
  | 'behance'
  | 'identity'
  | 'packaging'
  | 'marketing'
  | 'signage'
  | 'typography'
  | 'digital';

export interface ColorToken {
  name: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  category: ProjectCategory;
  year: string;
  shortDescription: string;
  layoutSpan: 'wide' | 'standard' | 'tall' | 'full';
  /**
   * Leave undefined to render the editorial architectural placeholder plate.
   * Replace with an imported image or public path (e.g. '/projects/my-work.jpg')
   * when adding real project artwork.
   */
  coverImage?: string;
  isBehanceFeatured?: boolean;
  behanceEmbedUrl?: string;
  behanceProjectUrl?: string;
  specimenVariant: SpecimenVariant;
  isPlaceholderWork: boolean;
  details: {
    introduction: string;
    creativeObjective: string;
    designApproach: string;
    visualExploration: string;
    typographySpec: {
      primaryTypeface: string;
      secondaryTypeface: string;
      notes: string;
    };
    colorPalette: ColorToken[];
    deliverables: string[];
    finalArtworkNotes: string;
    /**
     * Add real image URLs here when uploading case study spreads, mockups, and close-ups.
     */
    galleryPlates: {
      id: string;
      caption: string;
      aspect: 'wide' | 'square' | 'detail';
      imageUrl?: string;
    }[];
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'behance-254347349',
    slug: 'behance-showcase-2026',
    indexNumber: '00',
    title: 'Published Behance Showcase',
    category: 'Brand Identity & Logo Design',
    year: '2026',
    shortDescription:
      'Featured published project presented directly from Behance, exploring visual composition, identity systems, and cohesive graphic execution.',
    layoutSpan: 'full',
    isBehanceFeatured: true,
    behanceEmbedUrl: 'https://www.behance.net/embed/project/254347349?ilo0=1',
    behanceProjectUrl: 'https://www.behance.net/gallery/254347349',
    specimenVariant: 'behance',
    isPlaceholderWork: false,
    details: {
      introduction:
        'This featured case study presents published design work directly via the official Behance embed, preserving the complete visual sequence, pacing, and presentation.',
      creativeObjective:
        'Establish a cohesive, memorable visual language that balances expressive editorial craft with practical real-world application across touchpoints.',
      designApproach:
        'Structured around clear hierarchy, deliberate negative space, and disciplined typographic contrast so every visual element carries communicative weight.',
      visualExploration:
        'Explore the full interactive Behance presentation above or open the original gallery link to inspect high-resolution spreads and presentation details.',
      typographySpec: {
        primaryTypeface: 'Editorial Display Serif',
        secondaryTypeface: 'Geometric / Neo-Grotesque Sans',
        notes: 'Balanced scale contrast between expressive display headlines and crisp functional copy.',
      },
      colorPalette: [
        { name: 'Editorial Paper', hex: '#F5F4F0' },
        { name: 'Studio Ink', hex: '#171717' },
        { name: 'Warm Slate', hex: '#777777' },
        { name: 'Signal Lime', hex: '#C7FF45' },
      ],
      deliverables: [
        'Official Behance Presentation',
        'Visual Identity Exploration',
        'Layout & Composition System',
        'Digital & Print-Ready Assets',
      ],
      finalArtworkNotes:
        'Presented live through the official Behance project embed (#254347349) without alteration.',
      galleryPlates: [
        {
          id: 'behance-plate-1',
          caption: 'Official Behance Presentation — Interactive Embed View',
          aspect: 'wide',
        },
      ],
    },
  },
  {
    id: 'cat-brand-identity',
    slug: 'brand-identity-logo-system',
    indexNumber: '01',
    title: 'Brand Identity & Logo Design',
    category: 'Brand Identity & Logo Design',
    year: '2026',
    shortDescription:
      'Editable showcase slot for logomarks, brand guidelines, stationery systems, and foundational visual identity work.',
    layoutSpan: 'wide',
    specimenVariant: 'identity',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Brand Identity & Logo Design work. Replace text and plates in src/data/projects.ts with your selected brand project.',
      creativeObjective:
        'Distill core brand positioning into an unmistakable primary mark, scalable monograms, and a clear visual system across print and digital surfaces.',
      designApproach:
        'Grid-constructed geometry paired with optical balance adjustments, ensuring crisp legibility from small favicons and stamps to large-format applications.',
      visualExploration:
        'Modular grid construction, clearspace ratios, monochrome reversal rules, and stationery composition plates ready for final artwork insertion.',
      typographySpec: {
        primaryTypeface: 'DM Serif Display / Custom Logotype',
        secondaryTypeface: 'Manrope Regular & Medium',
        notes: 'Pair geometric clarity with subtle typographic warmth for enduring brand recognition.',
      },
      colorPalette: [
        { name: 'Paper Base', hex: '#F5F4F0' },
        { name: 'Charcoal Ink', hex: '#171717' },
        { name: 'Stone Rule', hex: '#DAD9D4' },
        { name: 'Acid Accent', hex: '#C7FF45' },
      ],
      deliverables: [
        'Primary & Secondary Logo Suite',
        'Brand Guidelines Book',
        'Color & Typography System',
        'Print Stationery Templates',
      ],
      finalArtworkNotes:
        'Artwork placeholder: attach high-resolution brand board JPG/PNG files in src/data/projects.ts.',
      galleryPlates: [
        { id: 'id-1', caption: 'Full-Width Identity Overview & Grid Construction', aspect: 'wide' },
        { id: 'id-2', caption: 'Stationery Mockup & Material Specification', aspect: 'square' },
        { id: 'id-3', caption: 'Mark Proportions & Optical Close-Up Detail', aspect: 'detail' },
      ],
    },
  },
  {
    id: 'cat-packaging',
    slug: 'packaging-design-exploration',
    indexNumber: '02',
    title: 'Packaging Design',
    category: 'Packaging Design',
    year: '2026',
    shortDescription:
      'Editable showcase slot for structural dielines, tactile packaging sleeves, label systems, and retail shelf presence.',
    layoutSpan: 'standard',
    specimenVariant: 'packaging',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Packaging Design. Highlight structural dielines, substrate choices, and shelf hierarchy once artwork is added.',
      creativeObjective:
        'Design packaging that communicates product character immediately from shelf distance while rewarding close inspection with crisp typographic hierarchy.',
      designApproach:
        'Combine production-ready dieline precision, bleed/safety tolerances, and tactile finishing callouts (spot UV, deboss, matte stock) with disciplined front-of-pack layout.',
      visualExploration:
        'Unfolded structural dieline view paired with 3D box/label compositions and regulatory/nutritional typography blocks.',
      typographySpec: {
        primaryTypeface: 'High-Contrast Display Serif',
        secondaryTypeface: 'Tabular Sans for Specs & Weights',
        notes: 'Engineered for sharp ink trapping on uncoated and coated packaging substrates.',
      },
      colorPalette: [
        { name: 'Uncoated Stock', hex: '#F5F4F0' },
        { name: 'Dense Black', hex: '#171717' },
        { name: 'Kraft Neutral', hex: '#C8C3B8' },
        { name: 'Highlight Lime', hex: '#C7FF45' },
      ],
      deliverables: [
        'Production Dieline & Bleed Setup',
        'Front & Back Label Hierarchy',
        'Print-Ready CMYK / Pantone Files',
        '3D Packaging Mockups',
      ],
      finalArtworkNotes:
        'Artwork placeholder: insert packaging photos or flat dieline renders via src/data/projects.ts.',
      galleryPlates: [
        { id: 'pk-1', caption: 'Structural Dieline & Unfolded Sleeve Layout', aspect: 'wide' },
        { id: 'pk-2', caption: 'Hero Packaging Mockup Composition', aspect: 'square' },
        { id: 'pk-3', caption: 'Label Typography & Print Finish Close-Up', aspect: 'detail' },
      ],
    },
  },
  {
    id: 'cat-marketing',
    slug: 'marketing-promotional-graphics',
    indexNumber: '03',
    title: 'Marketing & Promotional Graphics',
    category: 'Marketing & Promotional Graphics',
    year: '2026',
    shortDescription:
      'Editable showcase slot for campaign collateral, brochures, flyers, event graphics, and multi-channel promotional visuals.',
    layoutSpan: 'standard',
    specimenVariant: 'marketing',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Marketing & Promotional Graphics. Built to showcase campaign systems across print flyers, brochures, and promotional displays.',
      creativeObjective:
        'Drive immediate visual clarity and message retention across fast-scanning promotional touchpoints without sacrificing brand consistency.',
      designApproach:
        'Establish modular grid templates and strong headline-to-CTA anchors that adapt smoothly across portrait posters, tri-fold brochures, and digital banners.',
      visualExploration:
        'Multi-format collateral family demonstrating cohesive color rhythm, typographic scale, and clean callout hierarchy.',
      typographySpec: {
        primaryTypeface: 'Editorial Display Headlines',
        secondaryTypeface: 'Clean Functional Body Sans',
        notes: 'Designed for rapid hierarchy scanning at both arm’s length and print brochure scale.',
      },
      colorPalette: [
        { name: 'Canvas Warm', hex: '#F5F4F0' },
        { name: 'Primary Ink', hex: '#171717' },
        { name: 'Mid Grey', hex: '#777777' },
        { name: 'Campaign Accent', hex: '#C7FF45' },
      ],
      deliverables: [
        'Campaign Key Visual',
        'Print Flyers & Brochures',
        'Promotional Display Assets',
        'Pre-Press Artwork Packages',
      ],
      finalArtworkNotes:
        'Artwork placeholder: replace specimen plates with campaign spreads and print collateral photographs.',
      galleryPlates: [
        { id: 'mk-1', caption: 'Campaign Key Visual — Full-Width Presentation', aspect: 'wide' },
        { id: 'mk-2', caption: 'Brochure & Flyer Spread Mockup', aspect: 'square' },
        { id: 'mk-3', caption: 'Typographic Hierarchy & Grid Detail', aspect: 'detail' },
      ],
    },
  },
  {
    id: 'cat-signage',
    slug: 'signage-large-format-design',
    indexNumber: '04',
    title: 'Signage & Large Format Design',
    category: 'Signage & Large Format Design',
    year: '2026',
    shortDescription:
      'Editable showcase slot for banners, trade show booths, wayfinding signage, vehicle wraps, and architectural print production.',
    layoutSpan: 'wide',
    specimenVariant: 'signage',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Signage & Large Format Design—highlighting real-world scale calculation, viewing distance legibility, and print production expertise.',
      creativeObjective:
        'Deliver high-impact environmental graphics and banners that maintain razor-sharp readability from long viewing distances and align cleanly with physical structures.',
      designApproach:
        'Scale-calibrated typography, bleed and grommet/hem safe zones, color-profiled CMYK exports, and accurate panel tiling for large-format fabrication.',
      visualExploration:
        'Architectural elevation diagrams, viewing-distance scale tests, and environmental installation mockups.',
      typographySpec: {
        primaryTypeface: 'High-Legibility Display',
        secondaryTypeface: 'Bold Geometric Directional Sans',
        notes: 'Letterspacing tuned specifically for large-scale outdoor and exhibition viewing distances.',
      },
      colorPalette: [
        { name: 'Substrate White', hex: '#F5F4F0' },
        { name: 'High-Contrast Black', hex: '#171717' },
        { name: 'Architectural Concrete', hex: '#DAD9D4' },
        { name: 'Visibility Lime', hex: '#C7FF45' },
      ],
      deliverables: [
        'Large-Format Print Artwork',
        'Exhibition & Trade Show Graphics',
        'Banner & Canopy Layouts',
        'Production Spec Sheets',
      ],
      finalArtworkNotes:
        'Artwork placeholder: add installation photos and scaled production elevation sheets in src/data/projects.ts.',
      galleryPlates: [
        { id: 'sg-1', caption: 'Full-Width Environmental Banner & Scale Grid', aspect: 'wide' },
        { id: 'sg-2', caption: 'Exhibition Backdrop Mockup', aspect: 'square' },
        { id: 'sg-3', caption: 'Pre-Press Safe Zone & Grommet Detail', aspect: 'detail' },
      ],
    },
  },
  {
    id: 'cat-typography',
    slug: 'typography-visual-experiments',
    indexNumber: '05',
    title: 'Typography & Visual Experiments',
    category: 'Typography & Visual Experiments',
    year: '2026',
    shortDescription:
      'Editable showcase slot for editorial poster compositions, custom letterform studies, kinetic layouts, and Swiss grid studies.',
    layoutSpan: 'standard',
    specimenVariant: 'typography',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Typography & Visual Experiments—capturing self-initiated poster studies, grid explorations, and expressive letterform compositions.',
      creativeObjective:
        'Push expressive typographic tension, asymmetrical balance, and visual rhythm as primary storytelling devices without relying on heavy illustration.',
      designApproach:
        'Iterative Swiss grid deconstruction, contrasting serif/sans pairings, deliberate scale jumps, and tactile paper-and-ink print sensibility.',
      visualExploration:
        'Poster series explorations examining baseline alignment, negative space framing, and optical weight contrast.',
      typographySpec: {
        primaryTypeface: 'DM Serif Display',
        secondaryTypeface: 'Manrope',
        notes: 'Experiments built on strict mathematical proportions and expressive crop framing.',
      },
      colorPalette: [
        { name: 'Archival Cream', hex: '#F5F4F0' },
        { name: 'Carbon Black', hex: '#171717' },
        { name: 'Graphite', hex: '#777777' },
        { name: 'Electric Chartreuse', hex: '#C7FF45' },
      ],
      deliverables: [
        'Editorial Poster Series',
        'Custom Type Layouts',
        'Grid & Composition Studies',
        'Print Specimen Sheets',
      ],
      finalArtworkNotes:
        'Artwork placeholder: upload poster artworks and close-up typographic crops in src/data/projects.ts.',
      galleryPlates: [
        { id: 'ty-1', caption: 'Poster Series — Full Composition Spread', aspect: 'wide' },
        { id: 'ty-2', caption: 'Framed Print Study', aspect: 'square' },
        { id: 'ty-3', caption: 'Letterform Curve & Baseline Detail', aspect: 'detail' },
      ],
    },
  },
  {
    id: 'cat-digital',
    slug: 'digital-social-media-design',
    indexNumber: '06',
    title: 'Digital & Social Media Design',
    category: 'Digital & Social Media Design',
    year: '2026',
    shortDescription:
      'Editable showcase slot for social media systems, carousel storytelling, web hero graphics, and cohesive digital campaign kits.',
    layoutSpan: 'standard',
    specimenVariant: 'digital',
    isPlaceholderWork: true,
    details: {
      introduction:
        'Placeholder case study structure prepared for Digital & Social Media Design—demonstrating responsive visual storytelling across feeds, carousels, and web touchpoints.',
      creativeObjective:
        'Create thumb-stopping digital visual systems that remain legible on small mobile screens while maintaining editorial restraint and brand clarity.',
      designApproach:
        'Design scalable 1:1, 4:5, and 16:9 component templates anchored by clear focal hierarchy and repeatable typographic rhythm.',
      visualExploration:
        'Carousel storytelling sequence, web hero visual framing, and mobile viewport contrast testing.',
      typographySpec: {
        primaryTypeface: 'Editorial Display + Clean UI Sans',
        secondaryTypeface: 'Manrope SemiBold',
        notes: 'Minimum mobile body threshold calibrated for crisp pixel rendering across devices.',
      },
      colorPalette: [
        { name: 'Screen Paper', hex: '#F5F4F0' },
        { name: 'Deep Ink', hex: '#171717' },
        { name: 'Neutral Rule', hex: '#DAD9D4' },
        { name: 'Digital Accent', hex: '#C7FF45' },
      ],
      deliverables: [
        'Social Campaign Templates',
        'Carousel Visual Narratives',
        'Web & Hero Visuals',
        'Digital Brand Kit',
      ],
      finalArtworkNotes:
        'Artwork placeholder: swap in social grid exports and screen mockups in src/data/projects.ts.',
      galleryPlates: [
        { id: 'dg-1', caption: 'Multi-Format Digital System Overview', aspect: 'wide' },
        { id: 'dg-2', caption: 'Carousel Sequence Mockup', aspect: 'square' },
        { id: 'dg-3', caption: 'Mobile Pixel Hierarchy Close-Up', aspect: 'detail' },
      ],
    },
  },
];

export const GALLERY_PROJECTS = PROJECTS.filter((p) => !p.isBehanceFeatured);
