export interface ProjectItem {
  id: string;
  chapterTag: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  tools: string[];
  coverImage: string;
  galleryImages: string[];
  summary: string;
  overview: string;
  objective: string;
  creativeApproach: string;
  process: string[];
  outcome: string;
  layoutVariant: 'featured' | 'offset-right' | 'editorial-tall' | 'wide-spread';
  handwrittenNote: string;
}

export interface TimelineMilestone {
  id: string;
  period: string;
  category: 'Education' | 'Internship' | 'Certification' | 'Milestone' | 'Achievement';
  title: string;
  institution: string;
  location: string;
  description: string;
  handwrittenMargin: string;
  image?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accentLabel: string;
  skills: Array<{
    name: string;
    context: string;
    tier: 'Core Craft' | 'Everyday Practice' | 'Exploring';
  }>;
}

export interface ExperienceEntry {
  id: string;
  type: 'Work Experience' | 'Internship' | 'Leadership' | 'Award' | 'Certification' | 'Competition';
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  credentialCode?: string;
}

export interface BeyondMemory {
  id: string;
  title: string;
  category: 'Hobbies' | 'Travel Memories' | 'Creative Rituals' | 'Small Moments';
  caption: string;
  dateNote: string;
  image: string;
  rotation: number;
}

export const portfolioData = {
  brand: {
    name: 'ARIA',
    scriptName: 'Aria',
    subtitle: 'CREATIVE PORTFOLIO',
    tagline: 'Every Story Deserves Its Own Chapter.',
    coverSubtitleLines: ['A BIT ABOUT ME,', 'MY WORK,', 'AND MY JOURNEY'],
    coverPrompt: 'Open My Portfolio',
    scrollCue: 'SCROLL TO OPEN',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  scrapbookHero: {
    leftPolaroidTop: {
      image: '/images/portrait-sunset.jpg',
      alt: 'Woman with dusty-rose hair ribbon looking over a golden sunset city skyline',
      caption: 'Golden hour reflections',
    },
    leftPolaroidBottom: {
      image: '/images/workspace-desk.jpg',
      alt: 'Creative workspace desk with laptop, iced coffee, journal, and indoor plants',
      caption: 'Where ideas take shape',
    },
    leftChecklist: ['Strategy', 'Design', 'Storytelling', 'Content', 'Analytics'],
    rightNoteTitle: 'A Creative Soul',
    rightChecklist: ['Learner', 'Creator', 'Problem Solver', 'Team Player', 'Dreamer'],
    filmStripFrames: [
      {
        image: '/images/film-flower.jpg',
        alt: 'Pink cosmos wildflowers in golden sunlight',
      },
      {
        image: '/images/portrait-sunset.jpg',
        alt: 'Sunset silhouette overlooking city horizon',
      },
      {
        image: '/images/travel-architecture.jpg',
        alt: 'Classical European domed architecture in warm light',
      },
    ],
  },

  about: {
    chapterNumber: 'CHAPTER 01',
    heading: 'Every Story Begins Somewhere.',
    name: '[YOUR NAME]',
    professionalTitle: '[YOUR PROFESSIONAL TITLE]',
    location: '[Your City, Country]',
    portraitImage: '/images/about-portrait.jpg',
    portraitAlt: 'Editorial portrait in warm afternoon window light',
    polaroidCaption: 'Studio notes — Autumn chapter',
    introduction:
      'Replace this introduction with your own story. Speak to what drew you to creative direction, design, strategy, or digital storytelling—and how you bridge thoughtful craftsmanship with human-centered clarity.',
    philosophy:
      'I believe the most memorable digital work carries the warmth of something made by hand: deliberate pacing, tactile detail, honest typography, and an unhurried invitation for the reader to stay a little longer.',
    personalityStatement:
      'Outside of client and studio work, you can find me collecting vintage paper ephemera, sketching café table layouts in linen notebooks, exploring architectural corners on 35mm film, and curating playlists for late-night creative sprints.',
    quotation: 'Not just creating things, but creating experiences worth remembering.',
    ctaLabel: 'Discover My Journey',
  },

  journey: {
    chapterNumber: 'CHAPTER 02',
    heading: 'Little Moments. Big Dreams.',
    intro:
      'An editable chronicle of academic foundations, studio internships, certifications, and pivotal creative chapters.',
    milestones: [
      {
        id: 'ms-1',
        period: '2020 — 2023',
        category: 'Education',
        title: '[Degree / Academic Program Title]',
        institution: '[University or Design Institute Name]',
        location: '[City, Country]',
        description:
          'Studied visual communication, editorial systems, and interactive media. Replace with your coursework highlights, thesis focus, or honors.',
        handwrittenMargin: 'First sketchbook filled',
        image: '/images/travel-architecture.jpg',
      },
      {
        id: 'ms-2',
        period: 'Summer 2023',
        category: 'Internship',
        title: '[Creative & Brand Design Intern]',
        institution: '[Studio or Agency Name]',
        location: '[City / Remote]',
        description:
          'Collaborated on campaign art direction, packaging moodboards, and responsive web prototypes alongside senior designers and copywriters.',
        handwrittenMargin: 'Studio coffee & moodboards',
      },
      {
        id: 'ms-3',
        period: '2024',
        category: 'Certification',
        title: '[Professional Certificate / Specialization]',
        institution: '[Certifying Organization]',
        location: 'Online / Accredited',
        description:
          'Completed structured training in UX architecture, design systems, and front-end prototyping to connect narrative design with production code.',
        handwrittenMargin: 'Theory meets craft',
      },
      {
        id: 'ms-4',
        period: '2024 — 2025',
        category: 'Milestone',
        title: '[Lead Designer / Independent Creative Practice]',
        institution: '[Current Role or Studio]',
        location: '[City, Country]',
        description:
          'Directed end-to-end digital storytelling projects, brand identities, and interactive web experiences for boutique cultural and lifestyle brands.',
        handwrittenMargin: 'Opening new chapters',
        image: '/images/workspace-desk.jpg',
      },
      {
        id: 'ms-5',
        period: '2025 — Present',
        category: 'Achievement',
        title: '[Featured Recognition / Portfolio Launch]',
        institution: '[Publication, Exhibition, or Initiative]',
        location: '[Global]',
        description:
          'Add your latest speaking invite, curated showcase, published case study, or notable personal milestone here.',
        handwrittenMargin: 'Still writing...',
      },
    ] as TimelineMilestone[],
  },

  projects: {
    chapterNumber: 'CHAPTER 03',
    heading: "Things I've Brought to Life.",
    intro:
      'Selected works curated like an editorial collection—open any chapter below to inspect the creative brief, process, and final craft.',
    items: [
      {
        id: 'maison-herbier',
        chapterTag: 'PLATE I',
        title: 'Maison Herbier',
        subtitle: 'Botanical Apothecary Identity & Tactile Packaging System',
        category: 'Brand Identity & Packaging',
        year: '2025',
        role: '[Creative Direction & Packaging Designer]',
        tools: ['Figma', 'Illustrator', 'InDesign', 'Art Direction'],
        coverImage: '/images/project-maison.jpg',
        galleryImages: ['/images/project-maison.jpg', '/images/film-flower.jpg'],
        summary:
          'An heirloom-inspired visual identity, wax-sealed stationery suite, and apothecary packaging language for an artisanal botanical perfumery.',
        overview:
          'Maison Herbier needed a flagship identity that felt discovered in a Parisian archive while functioning effortlessly across e-commerce and retail unboxing.',
        objective:
          'Translate fleeting botanical fragrance notes into physical paper textures, embossed gold foil rituals, and a serene digital storefront.',
        creativeApproach:
          'Paired cotton deckled paper stocks and deep burgundy wax seals with classical serif proportion and generous breathing room.',
        process: [
          'Archival typography & herbarium specimen research',
          'Custom crest illustration and gold-foil stamping hierarchy',
          'Tactile unboxing prototype testing across 4 paper weights',
          'Responsive digital lookbook & scent-note storytelling flow',
        ],
        outcome:
          'Delivered a complete brand book, 12-SKU packaging suite, and launch campaign visual guidelines ready for production.',
        layoutVariant: 'featured',
        handwrittenNote: 'Wax seals & pressed petals',
      },
      {
        id: 'atelier-monograph',
        chapterTag: 'PLATE II',
        title: 'Atelier Monograph',
        subtitle: 'Print-to-Digital Architectural Journal & Web Anthology',
        category: 'Editorial & Web Design',
        year: '2024',
        role: '[Lead Editorial & UI Designer]',
        tools: ['React', 'TypeScript', 'GSAP', 'Editorial Grid'],
        coverImage: '/images/project-atelier.jpg',
        galleryImages: ['/images/project-atelier.jpg', '/images/travel-architecture.jpg'],
        summary:
          'A dual print monograph and interactive digital reading room celebrating slow architecture, sculptural light, and spatial storytelling.',
        overview:
          'Designed an editorial web publication that preserves the quiet rhythm of turning heavy archival pages without sacrificing web accessibility.',
        objective:
          'Bridge long-form architectural essays with high-resolution gallery plates and fluid scroll-choreographed transitions.',
        creativeApproach:
          'Built a custom modular Swiss-meets-classical typographic grid anchored by warm parchment tones and restrained motion cues.',
        process: [
          'Editorial pacing blueprint & reading-time rhythm mapping',
          'Interactive tablet & desktop spread prototypes',
          'Accessible semantic typography scale and image lazy-loading',
          'Cross-browser scroll performance tuning',
        ],
        outcome:
          'Published an expandable digital anthology system supporting multi-issue curation and effortless author updates.',
        layoutVariant: 'offset-right',
        handwrittenNote: 'Pages that breathe',
      },
      {
        id: 'flora-and-verse',
        chapterTag: 'PLATE III',
        title: 'Flora & Verse',
        subtitle: 'Cultural Exhibition Identity & Interactive Audio Guide',
        category: 'Art Direction & Experience',
        year: '2024',
        role: '[Exhibition Visual Designer]',
        tools: ['Figma', 'Motion Design', 'Typography', 'Print'],
        coverImage: '/images/project-chronicle.jpg',
        galleryImages: ['/images/project-chronicle.jpg', '/images/film-flower.jpg'],
        summary:
          'Visual direction, poster series, and companion mobile guide for a literary-botanical gallery exhibition.',
        overview:
          'Tasked with unifying physical gallery signage, printed keepsake pamphlets, and a quiet mobile companion for museum visitors.',
        objective:
          'Create an unmistakable visual voice using archival ink contrasts, botanical linework, and poetic chapter dividers.',
        creativeApproach:
          'Anchored every touchpoint around pressed-flora motifs, brass measurement accents, and warm cream museum stock.',
        process: [
          'Curatorial theme workshops & literary moodboarding',
          'Poster series and environmental wayfinding prototypes',
          'Companion web guide UX focused on calm legibility',
        ],
        outcome:
          'Created a cohesive identity kit spanning 6 exhibition rooms, print collateral, and a mobile visitor companion.',
        layoutVariant: 'editorial-tall',
        handwrittenNote: 'Poetry in archival ink',
      },
      {
        id: 'velvet-chronicle',
        chapterTag: 'PLATE IV',
        title: 'Velvet Chronicle',
        subtitle: 'Bespoke Brand Guideline System & Mobile Journal App',
        category: 'Product Design & Design System',
        year: '2025',
        role: '[Product & Design Systems Designer]',
        tools: ['Design Tokens', 'Framer Motion', 'Figma', 'React'],
        coverImage: '/images/project-velvet.jpg',
        galleryImages: ['/images/project-velvet.jpg', '/images/workspace-desk.jpg'],
        summary:
          'A cohesive digital design language and reflective journaling app concept blending deep burgundy warmth with effortless daily gestures.',
        overview:
          'Crafted a personal storytelling platform and living brand guideline book designed for calm, distraction-free creative reflection.',
        objective:
          'Replace clinical SaaS UI tropes with tactile warmth, clear hierarchy, and gentle micro-interactions.',
        creativeApproach:
          'Defined reusable color, elevation, and motion tokens shared between the printed brand manual and live React component library.',
        process: [
          'User journey sketching & low-friction writing flow tests',
          'Tokenized burgundy/cream/gold theme architecture',
          'Interactive prototype validation & accessibility contrast audit',
        ],
        outcome:
          'Produced a documented 40-component UI kit and interactive mobile concept ready for engineering handoff.',
        layoutVariant: 'wide-spread',
        handwrittenNote: 'Warmth inside software',
      },
    ] as ProjectItem[],
  },

  skills: {
    chapterNumber: 'CHAPTER 04',
    heading: 'A Little Bit of Everything.',
    intro:
      'A balanced craft spanning creative direction, front-end engineering, editorial storytelling, and collaborative leadership.',
    categories: [
      {
        id: 'creative',
        title: 'Creative Skills',
        subtitle: 'Visual storytelling, identity & sensory detail',
        accentLabel: '01 / Atelier',
        skills: [
          { name: 'Editorial & Art Direction', context: 'Lookbooks, campaign moodboards & visual pacing', tier: 'Core Craft' },
          { name: 'Brand Identity Systems', context: 'Typography pairing, colour palettes & tactile print', tier: 'Core Craft' },
          { name: 'UI / UX Experience Design', context: 'Story-driven interfaces, wireframes & prototypes', tier: 'Core Craft' },
          { name: 'Scrapbook & Illustration Direction', context: 'Collage composition, textures & ephemera curation', tier: 'Everyday Practice' },
        ],
      },
      {
        id: 'technical',
        title: 'Technical Skills',
        subtitle: 'Bringing interactive concepts cleanly to the browser',
        accentLabel: '02 / Engineering',
        skills: [
          { name: 'React & TypeScript', context: 'Modular component architecture & clean state', tier: 'Core Craft' },
          { name: 'GSAP & ScrollTrigger', context: 'Choreographed scroll-scrubbed sequences', tier: 'Core Craft' },
          { name: 'CSS 3D & Tailwind CSS', context: 'Perspective geometry, responsive craft & tokens', tier: 'Core Craft' },
          { name: 'Framer Motion & Three.js', context: 'Micro-interactions & ambient WebGL atmosphere', tier: 'Everyday Practice' },
        ],
      },
      {
        id: 'communication',
        title: 'Communication',
        subtitle: 'Shaping ideas into clear, resonant narratives',
        accentLabel: '03 / Voice',
        skills: [
          { name: 'Editorial Copy & Storytelling', context: 'Case study framing, taglines & brand voice', tier: 'Core Craft' },
          { name: 'Client & Stakeholder Presentations', context: 'Translating visual rationale with clarity', tier: 'Everyday Practice' },
          { name: 'Design Documentation', context: 'Clear handoff specs & living style guides', tier: 'Everyday Practice' },
        ],
      },
      {
        id: 'leadership',
        title: 'Leadership',
        subtitle: 'Guiding creative momentum & shared ownership',
        accentLabel: '04 / Stewardship',
        skills: [
          { name: 'Creative Project Stewardship', context: 'Owning timelines from discovery through launch', tier: 'Core Craft' },
          { name: 'Cross-Disciplinary Critique', context: 'Constructive design reviews with writers & devs', tier: 'Everyday Practice' },
          { name: 'Workshop Facilitation', context: 'Aligning teams around mood, goals & story', tier: 'Exploring' },
        ],
      },
      {
        id: 'professional',
        title: 'Professional Skills',
        subtitle: 'Reliable habits behind thoughtful creative output',
        accentLabel: '05 / Practice',
        skills: [
          { name: 'Design Systems Thinking', context: 'Scalable tokens, accessibility & reusability', tier: 'Core Craft' },
          { name: 'User Research & Synthesis', context: 'Turning qualitative insights into clear structure', tier: 'Everyday Practice' },
          { name: 'Performance & Accessibility', context: 'Reduced-motion respect, contrast & smooth UX', tier: 'Everyday Practice' },
        ],
      },
    ] as SkillCategory[],
  },

  experience: {
    chapterNumber: 'CHAPTER 05',
    heading: 'Every Chapter Made Me Better.',
    intro:
      'Replace these editable parchment entries with your roles, internships, leadership positions, awards, and accredited credentials.',
    entries: [
      {
        id: 'exp-1',
        type: 'Work Experience',
        title: '[Creative Designer & Front-End Developer]',
        organization: '[Studio / Organization Name]',
        period: '2024 — Present',
        location: '[City / Hybrid]',
        summary:
          'Led visual storytelling, interactive web builds, and cohesive design systems for editorial and lifestyle initiatives.',
        highlights: [
          'Architected modular React & motion systems for interactive brand launches.',
          'Partnered directly with founders to translate brand heritage into digital craft.',
        ],
      },
      {
        id: 'exp-2',
        type: 'Internship',
        title: '[Brand & Editorial Design Intern]',
        organization: '[Creative Agency Placeholder]',
        period: 'Summer 2023',
        location: '[City]',
        summary:
          'Supported senior art directors on campaign lookbooks, packaging mockups, and social storytelling assets.',
        highlights: [
          'Prepared print-ready layouts and tactile moodboards for three seasonal launches.',
          'Documented reusable typography and colour standards for studio handoffs.',
        ],
      },
      {
        id: 'exp-3',
        type: 'Leadership',
        title: '[Creative Director / Design Society Lead]',
        organization: '[Campus Publication or Community Collective]',
        period: '2022 — 2023',
        location: '[University / Community]',
        summary:
          'Guided a multidisciplinary team of writers, illustrators, and photographers through bi-annual print & web issues.',
        highlights: [
          'Organized critique workshops and mentored junior visual designers.',
          'Coordinated exhibition launch events and editorial production schedules.',
        ],
      },
      {
        id: 'exp-4',
        type: 'Award',
        title: '[Annual Design Excellence Recognition]',
        organization: '[Design Showcase / Jury Name]',
        period: '2024',
        summary:
          'Recognized for editorial craft and cohesive narrative pacing across print and interactive media.',
        highlights: ['Selected among featured student & emerging creative showcases.'],
        credentialCode: 'FOLIO — NO. 014',
      },
      {
        id: 'exp-5',
        type: 'Certification',
        title: '[Interactive Web & UX Foundations Certificate]',
        organization: '[Accredited Learning Platform]',
        period: '2024',
        summary:
          'Verified coursework covering human-centered design, accessibility standards, and modern front-end engineering.',
        highlights: ['Completed capstone interactive prototype and usability review.'],
        credentialCode: 'CERT — EDITABLE',
      },
      {
        id: 'exp-6',
        type: 'Competition',
        title: '[Editorial & Storytelling Design Challenge — Finalist]',
        organization: '[Creative Jam / Competition Name]',
        period: '2023',
        summary:
          '48-hour collaborative challenge crafting a cultural storytelling web concept from brief to interactive prototype.',
        highlights: ['Praised by reviewers for typographic restraint and emotional clarity.'],
        credentialCode: 'CHALLENGE — 48H',
      },
    ] as ExperienceEntry[],
  },

  beyond: {
    chapterNumber: 'CHAPTER 06',
    heading: 'More Than Just My Work.',
    intro:
      'Collected fragments outside the studio—morning lattes, sunlit walks with a 35mm camera, pressed wildflowers, and slow journeys.',
    interests: [
      '35mm Film Photography',
      'Vintage Paper & Bookbinding',
      'Café Sketchbooking',
      'Botanical Pressing',
      'Architectural Walks',
      'Curated Vinyl & Playlists',
    ],
    memories: [
      {
        id: 'mem-1',
        title: 'Golden Hour Overlooks',
        category: 'Small Moments',
        caption: 'Chasing warm sunset light above the city skyline',
        dateNote: 'October · Roll 04',
        image: '/images/portrait-sunset.jpg',
        rotation: -4,
      },
      {
        id: 'mem-2',
        title: 'Morning Studio Rituals',
        category: 'Creative Rituals',
        caption: 'Iced coffee, morning sun & quiet sketching hours',
        dateNote: 'Studio Desk · 9:15 AM',
        image: '/images/workspace-desk.jpg',
        rotation: 3,
      },
      {
        id: 'mem-3',
        title: 'Old-World Domes',
        category: 'Travel Memories',
        caption: 'Limestone arches & afternoon bells in warm light',
        dateNote: 'Summer Archive',
        image: '/images/travel-architecture.jpg',
        rotation: -2.5,
      },
      {
        id: 'mem-4',
        title: 'Meadow Wildflowers',
        category: 'Hobbies',
        caption: 'Pressed cosmos blooms tucked inside linen notebooks',
        dateNote: 'Botanical Notes',
        image: '/images/film-flower.jpg',
        rotation: 4.5,
      },
    ] as BeyondMemory[],
  },

  contact: {
    chapterNumber: 'CHAPTER 07',
    heading: 'Every Great Story Starts With a Conversation.',
    intro:
      'Whether you have a creative collaboration, studio role, editorial project, or simply want to share a note—my pages are always open.',
    ctaButton: "LET'S CREATE SOMETHING BEAUTIFUL",
    email: 'hello@ariaportfolio.example',
    /**
     * Configure a real form endpoint (e.g. Formspree, Web3Forms, or your own API URL)
     * to enable direct in-page HTTP submission. When left empty, the form validates
     * inputs and launches a pre-filled email draft via mailto: without faking a network response.
     */
    formEndpoint: '',
    socials: [
      {
        label: 'Email',
        handle: 'hello@ariaportfolio.example',
        href: 'mailto:hello@ariaportfolio.example',
      },
      {
        label: 'LinkedIn',
        handle: 'linkedin.com/in/your-handle',
        href: 'https://www.linkedin.com',
      },
      {
        label: 'Instagram',
        handle: '@aria.creative.journal',
        href: 'https://www.instagram.com',
      },
    ],
    closingLine: 'Thank you for being a part of my story.',
  },
};
