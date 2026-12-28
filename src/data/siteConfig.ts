/**
 * ============================================================================
 * SASMITHA NIMESH — SITE CONFIGURATION DASHBOARD
 * ============================================================================
 * This single file controls all the text, names, titles, links, quotes, and
 * settings across the entire website.
 *
 * Simply edit the values below to customize any part of the site.
 * Save the file, and your changes will update instantly!
 * ============================================================================
 */

export interface StudioLocation {
  city: string;
  code: string; // e.g. "IST", "GMT", "JST"
  timeZone: string; // IANA timezone string e.g. "Asia/Colombo"
  area: string;
  coordinates: string;
}

export interface ClientInstitution {
  name: string;
  location: string;
}

export interface SocialLink {
  label: string;
  url: string;
  handle?: string;
}

export interface TechnicalStudy {
  src: string;
  label: string;
  detail: string;
  tag: string;
}

export interface SiteConfig {
  // ── 1. IDENTITY & BRAND ──────────────────────────────────────────
  name: string;
  formalName: string;
  initials: string;
  role: string;
  distinction: string;
  brandName: string;
  heroImage: string;
  heroImageAlt: string;
  resumeUrl: string;

  // ── 2. HERO SCREEN TYPOGRAPHY & PHASES ───────────────────────────
  heroTypography: {
    part1: string; // Top-left big letters (e.g. 'SAS')
    part2: string; // Center big letters (e.g. 'MI')
    part3: string; // Bottom-right big letters (e.g. 'THA')
  };
  heroPhases: Array<{
    num: string;
    label: string;
    highlight: string;
    signal: number;
  }>;
  marqueeTickerText: string; // Large scrolling kinetic banner text

  // ── 3. CONTACT & SOCIALS ─────────────────────────────────────────
  email: string;
  availabilityStatus: string;
  socials: SocialLink[];

  // ── 4. MANIFESTO & PHILOSOPHY ────────────────────────────────────
  manifesto: {
    heroHeadlinePart1: string; // Big green headline
    heroHeadlinePart2: string;
    heroHeadlinePart3: string;
    quote: string;
    statement: string;
  };

  principles: Array<{
    title: string;
    description: string;
  }>;

  // ── 5. EDITORIAL SECTIONS COPY ───────────────────────────────────
  sections: {
    // Green "Neural Systems" Section
    neuralSystems: {
      headline: string;
      subTag: string;
      title: string;
      quote: string;
      statement: string;
      badgeText: string; // Frosted glass 3D badge (e.g. "[AUTONOMY]")
      studies: TechnicalStudy[];
    };

    // Conceptual Revision Section
    conceptual: {
      tag1: string;
      tag2: string;
      bottomQuote: string;
    };

    // Embracing The Unknown Section
    embracingUnknown: {
      statusText: string;
      headline: string;
      subStatement: string;
      quote1: string;
      quote2: string;
    };
  };

  // ── 6. STUDIO COORDINATES & SYNCHRONIZED CLOCKS ──────────────────
  locations: StudioLocation[];

  // ── 7. ACADEMIC & INSTITUTIONAL AFFILIATIONS ─────────────────────
  clients: ClientInstitution[];

  // ── 8. COLOPHON & FOOTER ─────────────────────────────────────────
  colophon: {
    version: string;
    artDirection: string;
    techStack: string;
    copyrightYears: string;
    tagline: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  // ── 1. IDENTITY & BRAND ──────────────────────────────────────────
  // Your public name shown in titles, headers, and metadata
  name: 'SASMITHA NIMESH',

  // Your full legal/formal name
  formalName: 'R.M. SASMITHA NIMESH',

  // Your 2-letter monogram (used in index badges e.g. IDX/SN)
  initials: 'SN',

  // Your primary professional role & title
  role: 'AI ENGINEER & FULL-STACK DEVELOPER',

  // Your current academic stage and key distinction
  distinction: 'HND Computer Science (AI) • Currently Studying • 4.00/4.00 GPA',

  // The site-wide brand name displayed in the navbar and footer (e.g. 'sasmitha')
  brandName: 'SASMITHA',

  // Path to your hero image
  heroImage: '/assets/hero_adam_enhanced.jpg',
  heroImageAlt: 'Sasmitha Nimesh — AI Engineer & Full-Stack Developer',

  // Direct link to your resume / CV PDF
  resumeUrl: 'https://sasmithanimesh.github.io/New-Portfolio/assets/resume.pdf',

  // ── 2. HERO SCREEN TYPOGRAPHY & PHASES ───────────────────────────
  // The 3 giant floating typography syllables on the home screen
  heroTypography: {
    part1: 'NIM',
    part2: 'E',
    part3: 'SH',
  },

  // The 4 architectural phase columns across the top hero
  heroPhases: [
    { num: '001', label: 'PHASE/', highlight: 'RESEARCH', signal: 1 },
    { num: '002', label: 'PHASE/', highlight: 'ARCHITECT', signal: 2 },
    { num: '003', label: 'PHASE/', highlight: 'PROTOTYPE', signal: 3 },
    { num: '004', label: 'PHASE/', highlight: 'DEPLOY', signal: 4 },
  ],

  // Text that scrolls infinitely across the kinetic vertical banner
  marqueeTickerText: 'NIMESH',

  // ── 3. CONTACT & SOCIALS ─────────────────────────────────────────
  // Contact email (used in direct mail links & one-click copy button)
  email: 'rmsasmithanimesh@gmail.com',

  // Real-time availability indicator shown in the contact modal & footer
  availabilityStatus: 'OPEN FOR SELECT ROLES & GLOBAL COLLABORATIONS // 2026',

  // Social & professional profiles
  socials: [
    { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/sasmitha-nimesh-rathnayaka/', handle: 'sasmitha-nimesh-rathnayaka' },
    { label: 'GITHUB', url: 'https://github.com/SasmithaNimesh', handle: 'SasmithaNimesh' },
    { label: 'PORTFOLIO', url: 'https://sasmithanimesh.github.io/New-Portfolio/', handle: 'Live Portfolio' },
    { label: 'EMAIL', url: 'mailto:rmsasmithanimesh@gmail.com', handle: 'rmsasmithanimesh@gmail.com' },
  ],

  // ── 4. MANIFESTO & PHILOSOPHY ────────────────────────────────────
  manifesto: {
    heroHeadlinePart1: 'ENGINEERING INTELLIGENCE',
    heroHeadlinePart2: 'BUILDING SMARTER SYSTEMS &',
    heroHeadlinePart3: 'DIGITAL FUTURES',
    quote: '"ENGINEERING AI-POWERED SOLUTIONS, SCALABLE SOFTWARE PLATFORMS & AUTONOMOUS SYSTEMS FOR A SMARTER FUTURE."',
    statement:
      'Operating at the convergence of Artificial Intelligence models, autonomous robotics, deep learning architectures, and high-throughput web systems. I bridge deep theoretical rigor with tangible, production-grade engineering execution.',
  },

  principles: [
    {
      title: 'Observation over assumption',
      description: 'Empirical telemetry and verified benchmarks must precede algorithmic hypotheses.',
    },
    {
      title: 'Friction creates intelligence',
      description: 'Resilient neural models and physical robotic loops are forged through stress testing and failure modes.',
    },
    {
      title: 'Disciplined architectures',
      description: 'Modular microservices and mathematical foundations provide the quiet against which algorithms perform.',
    },
  ],

  // ── 5. EDITORIAL SECTIONS COPY ───────────────────────────────────
  sections: {
    // Green section with 3D floating badge and technical studies
    neuralSystems: {
      headline: 'NEURAL\nSYSTEMS',
      subTag: 'STUDY — 04.13 // APPLIED INTELLIGENCE',
      title: 'SELECTED ARCHITECTURE',
      quote: 'DATA BECOMES DECISION.\nSIGNALS BECOME AUTONOMY.',
      statement: 'THEORETICAL RIGOR COUPLED WITH TACTILE EXECUTION. ALGORITHMS SET THE PACE. PRECISION HOLDS THE GROUND.',
      badgeText: '[AUTONOMY]',
      studies: [
        {
          src: '/assets/thumb1.jpg',
          label: 'TENSOR STUDY // 01',
          detail: 'Studies in high-dimensional neural loss surfaces and empirical convergence.',
          tag: '04.13A',
        },
        {
          src: '/assets/thumb2.jpg',
          label: 'EDGE TELEMETRY // 02',
          detail: 'Real-time sensor debouncing, sub-second polling, and cloud sync loops.',
          tag: '04.13B',
        },
        {
          src: '/assets/thumb3.jpg',
          label: 'CLOSED LOOPS // 03',
          detail: 'Dual-verification hardware interrupts and automated actuator control.',
          tag: '04.13C',
        },
      ],
    },

    // Conceptual Revision Section
    conceptual: {
      tag1: 'I WORK BETWEEN THEORY AND EXECUTION. WHERE MATHEMATICAL PROOF MEETS REAL-TIME TELEMETRY. WHERE ALGORITHMS CONVERGE INTO RELIABLE AUTONOMY.',
      tag2: 'SASMITHA IS THE STATE I BUILD IN— TURNING RAW DATA INTO PREDICTIVE LOGIC, PHYSICAL ROBOTICS, AND RESILIENT FULL-STACK ARCHITECTURES.',
      bottomQuote: 'MODELS BECOME DECISION ENGINES WORTH TRUSTING, AND CODE BECOMES SCALABLE INFRASTRUCTURE PEOPLE RELY ON.',
    },

    // Embracing The Unknown Section
    embracingUnknown: {
      statusText: 'NEURAL SIGNALS • SENSOR TELEMETRY • AUTONOMOUS SYSTEMS',
      headline: 'PATTERNS EMERGE.\nFRICTION CREATES\nMEANING.',
      subStatement: 'SIGNALS FORM.\nCIRCUITS RESPOND.',
      quote1: 'OBSERVATION OVER ASSUMPTION.',
      quote2: 'PRODUCTION CODE OVER SPECULATION.',
    },
  },

  // ── 6. STUDIO COORDINATES & CLOCKS ───────────────────────────────
  // Displayed in the footer synchronized world clocks and about modal
  locations: [
    {
      city: 'COLOMBO',
      code: 'IST',
      timeZone: 'Asia/Colombo',
      area: 'SRI LANKA',
      coordinates: '6.9271° N, 79.8612° E',
    },
    {
      city: 'LONDON',
      code: 'GMT',
      timeZone: 'Europe/London',
      area: 'UNITED KINGDOM',
      coordinates: '51.5074° N, 0.1278° W',
    },
    {
      city: 'TOKYO',
      code: 'JST',
      timeZone: 'Asia/Tokyo',
      area: 'JAPAN',
      coordinates: '35.6762° N, 139.6503° E',
    },
  ],

  // ── 7. CLIENTS & COMMISSIONS ─────────────────────────────────────
  clients: [
    { name: 'IEEE MEMBER', location: 'PROFESSIONAL MEMBERSHIP' },
    { name: 'IEEE INSL 2026', location: 'GRAND FINALS TOP 5 FINALIST' },
    { name: 'NIBMCODEX', location: 'PARTICIPANT' },
    { name: 'KIC ROBO-INVENT', location: 'MEMBER' },
    { name: 'SASNAKA SANSADA', location: 'ONGOING VOLUNTEER / DISTRICT COORDINATOR' },
  ],

  // ── 8. COLOPHON & FOOTER ─────────────────────────────────────────
  colophon: {
    version: 'SASMITHA NIMESH SYSTEM v7.6',
    artDirection: 'SASMITHA NIMESH',
    techStack: 'REACT + FRAMER ENGINE + TYPESCRIPT',
    copyrightYears: '2024—2026',
    tagline: 'ENGINEERING INTELLIGENCE BUILDING SMARTER SYSTEMS & DIGITAL FUTURES',
  },
};
