/* ============================================================================
 * SINGLE SOURCE OF TRUTH — edit this file to update the entire site.
 * Images: drop files into /public/images/... and reference them as
 * "/images/your-file.png". Leave empty ("") to render a placeholder frame.
 * ========================================================================== */

/* ---------- Types ---------- */

export const PROJECT_CATEGORIES = ['Web Platform', 'Mobile App'] as const;
/** Personal projects are kept out of the UI/UX filters and get their own block on /projects. */
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number] | 'Personal Project';

export type SocialIcon =
  | 'mail'
  | 'linkedin'
  | 'phone'
  | 'github'
  | 'dribbble'
  | 'instagram'
  | 'figma'
  | 'globe'
  | 'file';

export interface SiteMeta {
  title: string;
  description: string;
  /** Single accent color used for interactive / active states. */
  accentColor: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  affiliation: string;
  motto?: string;
  location: string;
  origin: string;
  /** Path to portrait image (Hero Slot 1). Empty string = placeholder. */
  avatar: string;
  /** Path to secondary portrait image (Hero Slot 2). Empty string = placeholder. */
  secondaryAvatar?: string;
  bio: string[];
  availability: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
}

export interface SocialLink {
  label: string;
  value?: string;
  href: string;
  icon: SocialIcon;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ApproachPhase {
  phase: string;
  title: string;
  detail: string;
}

export interface CaseStudy {
  context: string;
  challenge: string;
  approach: ApproachPhase[];
  deliverables: string[];
  outcome: string;
  metrics?: { value: string; label: string }[];
  gallery: { src: string; caption: string }[];
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  role: string;
  scope: string[];
  tools: string[];
  summary: string;
  thumbnail: string;
  featured?: boolean;
  links?: { label: string; href: string }[];
  caseStudy: CaseStudy;
}

export type ExperienceGroup = 'Experience' | 'Leadership & Organizations';

export interface Experience {
  group: ExperienceGroup;
  organization: string;
  role: string;
  start: string;
  end: string; // use "Present" for ongoing roles
  location?: string;
  image?: string;
  imageCaption?: string;
  description?: string;
  responsibilities: string[];
}

export interface Education {
  institution: string;
  shortName?: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  expectedGraduation?: string;
  gpa?: string;
  logo?: string;
  image?: string;
  imageCaption?: string;
  coursework: string[];
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EnglishScore {
  test: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
}

export interface PortfolioData {
  meta: SiteMeta;
  profile: Profile;
  heroCollageImages: string[];
  socials: SocialLink[];
  highlights: Highlight[];
  navigation: NavItem[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skills: SkillGroup[];
  englishScores: EnglishScore[];
  certifications: Certification[];
}

/* ---------- Content ---------- */

export const portfolioData: PortfolioData = {
  meta: {
    title: 'Rakha Anargya Wibowo, UI/UX designer',
    description:
      'Rakha Anargya Wibowo, a UI/UX designer and Informatics student at Telkom University in Bandung. Case studies for a journal platform, a bank wallet, a study-abroad tool and a train app for Japan.',
    accentColor: '#805232', // Marina Chestnut accent.
  },

  profile: {
    name: 'Rakha Anargya Wibowo',
    shortName: 'Rakha',
    role: 'UI/UX Enthusiast',
    affiliation: 'Telkom University',
    motto: 'Life is a movie, create your own story',
    location: 'Bandung, Indonesia',
    origin: 'North Jakarta, Indonesia',
    avatar: '/images/profile-portrait.jpg',
    secondaryAvatar: '/images/hanyang-exchange.jpg',
    bio: [
      'Informatics undergraduate (International Class) at Telkom University with a 3.55 GPA. I design screens for products with a lot of information on them: a journal platform, a multi-bank wallet and a study-abroad tool.',
      'I teach 60+ students as an Operating Systems Practicum Assistant and work as a Cinematography Lab Assistant at the Multimedia Laboratory. I interned as a UI/UX Designer at COE Humic Engineering and studied in South Korea on two summer programs.',
    ],
    availability: 'Open to UI/UX opportunities',
    email: 'rakhaanargyawibowo@student.telkomuniversity.ac.id',
    phone: '+62 813-1597-6614',
    resumeUrl: '/cv-rakha-anargya-wibowo.pdf',
  },

  heroCollageImages: [
    '/images/hero/hero-1-japan-snow.jpg',
    '/images/hero/hero-2-seoul-tower.jpg',
    '/images/hero/hero-3-city-grass.jpg',
    '/images/hero/hero-4-fushimi-inari.jpg',
  ],

  socials: [
    {
      label: 'Email',
      value: 'rakhaanargyawibowo@student.telkomuniversity.ac.id',
      href: 'mailto:rakhaanargyawibowo@student.telkomuniversity.ac.id',
      icon: 'mail',
    },
    {
      label: 'LinkedIn',
      value: 'in/rakha-anargya-wibowo-a38b05326',
      href: 'https://www.linkedin.com/in/rakha-anargya-wibowo-a38b05326',
      icon: 'linkedin',
    },
    {
      label: 'Phone',
      value: '+62 813-1597-6614',
      href: 'tel:+6281315976614',
      icon: 'phone',
    },
  ],

  highlights: [
    { value: '3.55', label: 'GPA / 4.00 (Intl. Class)' },
    { value: '60+', label: 'Students taught in OS Lab' },
    { value: '04', label: 'UI/UX Case Studies' },
  ],

  navigation: [
    { label: 'Overview', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' },
    { label: 'Education', path: '/education' },
  ],

  projects: [
    {
      slug: 'science-for-humanity-press',
      title: 'Science for Humanity Press',
      client: 'COE Humic Engineering, Telkom University',
      tagline:
        'An open-access journal platform for four research tracks, on web and mobile.',
      category: 'Web Platform',
      year: '2026',
      role: 'UI/UX Designer Intern',
      scope: ['UI/UX Design', 'Information Architecture', 'Responsive Web & Mobile', 'WordPress Handoff'],
      tools: ['Figma', 'WordPress'],
      summary:
        'Science for Humanity Press (SHP), built for COE Humic Engineering at Telkom University, lets researchers and readers publish, search, and filter peer-reviewed journals across four tracks (INSyP, ReCon, SciCon, and ComPax), with its publishing ethics laid out in full.',
      thumbnail: '/images/projects/shp-hero.jpg',
      featured: true,
      caseStudy: {
        context:
          'COE Humic Engineering at Telkom University—a research center focused on health and well-being technology—launched Science for Humanity Press (SHP) as an independent, open-access publisher. The center needed a clear, credible site that works on desktop, tablet, and mobile.',
        challenge:
          'Journal portals often bury readers in dense menus and inconsistent filters. SHP had to fit four research tracks (INSyP, ReCon, SciCon, and ComPax), multi-criteria search, and full COPE/WAME/ICMJE ethics guidelines into an interface that was easy to use and easy for WordPress engineers to build.',
        approach: [
          {
            phase: '01',
            title: 'Multi-Track Catalogue & Discovery Architecture',
            detail:
              'Organized the SHP Catalogue by research track: Information Systems Practice (INSyP), Resilient Connectivity (ReCon), Science Confluence (SciCon), and Community Praxis (ComPax). Added a large search bar up top and a filter modal for Publication Date, Article Type, and Subject/Field.',
          },
          {
            phase: '02',
            title: 'Readable Publishing Ethics',
            detail:
              'Turned dense governance standards into a Publishing Ethics page you can scan, with sticky "On This Page" navigation for Publisher, Editor, Reviewer, and Author duties. Referenced organizations (COPE, WAME, ICMJE, CONSORT) and guidelines (PEMS, DORA) are called out.',
          },
          {
            phase: '03',
            title: 'Mobile Layouts & WordPress Handoff',
            detail:
              'Designed mobile and tablet layouts with subject cards, bottom tab navigation (Home, Ethics, Journal, Profile), and touch-friendly filter drawers. Worked with WordPress engineers and center leadership to build them.',
          },
        ],
        deliverables: [
          'Desktop landing page, journal catalogue, filter modal, and article detail views',
          'Publishing Ethics page with duties broken down by role',
          'Mobile & tablet screens (Home, Ethics, Journal, Filters, Profile)',
          'Reusable UI components and design assets handed off to WordPress engineers',
        ],
        outcome:
          'COE Humic Engineering got one publishing site that works the same on desktop and mobile, where readers find a journal by track, date or subject.',
        metrics: [
          { value: '4 Tracks', label: 'INSyP · ReCon · SciCon · ComPax' },
          { value: 'Web + Mobile', label: 'Responsive design system' },
        ],
        gallery: [
          {
            src: '/images/projects/shp-catalogue-filter.jpg',
            caption: 'SHP Journals catalogue by research track & multi-criteria filter modal (Date, Article Type, Subject)',
          },
          {
            src: '/images/projects/shp-ethics.jpg',
            caption: 'Publishing Ethics page with sticky section navigation and COPE/WAME/ICMJE/CONSORT references',
          },
          {
            src: '/images/projects/shp-mobile.jpg',
            caption: 'Mobile version: subject browsing, Publishing Ethics, and touch-friendly filter drawer',
          },
        ],
      },
    },
    {
      slug: 'wepay',
      title: 'WePay',
      client: 'Mobile Fintech Concept',
      tagline:
        'A mobile banking app that puts cards from several banks, bill splitting, QRIS payments, and AI spending insights in one place.',
      category: 'Mobile App',
      year: '2025',
      role: 'UI/UX Designer',
      scope: ['Mobile App Design', 'Product Flows', 'Design System', 'Fintech UX'],
      tools: ['Figma'],
      summary:
        'WePay puts personal banking in one dark-mode app. Users link cards from several banks (Mandiri, BNI, BRI), pay with Scan QRIS or Tap N Go NFC, split bills with friends, send BI-Fast or crypto transfers, and read an AI summary of their spending.',
      thumbnail: '/images/projects/wepay-hero.jpg',
      featured: true,
      caseStudy: {
        context:
          'Everyday users in Indonesia juggle separate banking apps, e-wallets, and manual calculators just to check balances, pay with QRIS, or split a dinner bill with friends. WePay brings those accounts into one app without giving up security.',
        challenge:
          'Combining multi-bank card management, QRIS scanning, NFC Tap N Go, peer-to-peer bill splitting, BI-Fast/crypto transfers, and AI analytics in one app can easily get cluttered. The goal was a fast, high-contrast app where everyday payments take as few taps as possible.',
        approach: [
          {
            phase: '01',
            title: 'One Wallet for Every Bank Card',
            detail:
              'Designed a swipeable card deck on the home screen and a "Manage Your Cards" wallet. Users link Visa/Mastercard accounts from Mandiri, BNI, and BRI, and pick which card pays directly in the transfer and QRIS flows.',
          },
          {
            phase: '02',
            title: 'QRIS Scan, Tap N Go NFC & Radial Split Bill',
            detail:
              'Put QRIS in the center of the bottom navigation, with one-tap switching between Scan QRIS, Tap N Go NFC, and Split Bill. The radial split screen calculates each friend’s share automatically and produces a detailed digital receipt.',
          },
          {
            phase: '03',
            title: 'AI Spending Analysis & Security',
            detail:
              'Built Daily, Weekly, and Monthly spending views where an AI breaks down costs (F&B, Transport, Bills) and suggests where to save. OTP verification and a 6-digit PIN protect the account.',
          },
        ],
        deliverables: [
          '40+ high-fidelity dark-mode iOS screens covering every user flow',
          'Onboarding, phone OTP verification, goal selection, and 6-digit Security PIN flows',
          'Multi-bank card management, BI-Fast & Crypto transfer, QRIS Scan/NFC, and Split Bill flows',
          'Daily/Weekly/Monthly AI Generated Spending Analysis & detailed QRIS transaction receipts',
        ],
        outcome:
          'A complete banking app design where QRIS payments, group bills, and balances from several banks share one dark-and-lime visual style.',
        metrics: [
          { value: '45+ Screens', label: 'End-to-end mobile flows' },
          { value: '3 Modes', label: 'QRIS · NFC · Split Bill' },
        ],
        gallery: [
          {
            src: '/images/projects/wepay-cards-qris.jpg',
            caption: 'Multi-bank card wallet, live QRIS camera scanner with card switcher, and Tap N Go NFC mode',
          },
          {
            src: '/images/projects/wepay-split-transfer.jpg',
            caption: 'Radial Split Bill settlement, BI-Fast transfer confirmation, and full QRIS digital receipt',
          },
          {
            src: '/images/projects/wepay-onboarding-ai.jpg',
            caption: 'Onboarding screens and the Weekly AI Spending Analysis with savings suggestions',
          },
        ],
      },
    },
    {
      slug: 'interlect',
      title: 'Interlect',
      client: 'EdTech Web Platform',
      tagline:
        'A web platform where students find scholarships abroad, compare universities side by side, and ask experts or an AI for advice.',
      category: 'Web Platform',
      year: '2025',
      role: 'UI/UX Designer',
      scope: ['Web Design', 'User Flows', 'Comparison UX', 'Conversational AI UI'],
      tools: ['Figma'],
      summary:
        'Interlect puts scholarship search across 30+ countries, side-by-side university comparison, 1-on-1 sessions with education consultants (call, video or chat) and an AI assistant on one site.',
      thumbnail: '/images/projects/interlect-hero.jpg',
      featured: true,
      caseStudy: {
        context:
          'Students planning to study internationally often bounce between dozens of scattered university portals, scholarship spreadsheets, and agencies to check admission requirements and funding. Interlect puts research and consultation in one place.',
        challenge:
          'Comparing universities involves dense academic and admission data—rankings, acceptance rates, GPA benchmarks, essays, and application fees—and students also want to talk to a person. The comparisons had to be easy to scan, with expert and AI help one click away.',
        approach: [
          {
            phase: '01',
            title: 'Landing Page & Scholarship Search',
            detail:
              'Designed a landing page that shows 200+ partner universities, 30+ countries, and student testimonials, then leads into a scholarship search where students pick a country by its flag ("Where will your next journey begin?").',
          },
          {
            phase: '02',
            title: 'Side-by-Side University Comparison',
            detail:
              'Built a 3-column comparison table (e.g., Harvard, Princeton, Yale) that groups overview stats, Academic Information (popular majors, research opportunities, graduation rate), and Admission Requirements (acceptance rate, GPA, recommendation letters, fees).',
          },
          {
            phase: '03',
            title: 'Human Consultants & Instant AI Assistant',
            detail:
              'Designed a directory of education consultants that students can reach by chat, voice call, or video call. A floating AI Assistant answers questions about programs and entry requirements at any time.',
          },
        ],
        deliverables: [
          'Landing page, authentication (Login & Sign Up), and global scholarship search UI',
          'Side-by-side comparison table for academics and admissions',
          'Consultant directory, call/chat picker, and live consultation chat',
          'Floating AI Education Consultant chat widget',
        ],
        outcome:
          'A study-abroad site where students compare universities and scholarships side by side before they apply.',
        metrics: [
          { value: '200+', label: 'Partner universities' },
          { value: '3 Core Flows', label: 'Search · Compare · Consult' },
        ],
        gallery: [
          {
            src: '/images/projects/interlect-search.jpg',
            caption: 'Global country-based scholarship availability search ("Where will your next journey begin?")',
          },
          {
            src: '/images/projects/interlect-compare.jpg',
            caption: 'Side-by-side university comparison covering rankings, academics, and admission requirements',
          },
          {
            src: '/images/projects/interlect-consult-ai.jpg',
            caption: 'Consult with Professionals directory next to the AI Education Assistant widget',
          },
        ],
      },
    },
    {
      slug: 'ekihub',
      title: 'EkiHub',
      client: 'Mobile Travel Concept',
      tagline:
        'A train app for travelling Japan without the stress: find a calm route, book the Shinkansen, follow the walk from platform to gate, and keep your Suica or ICOCA in one wallet.',
      category: 'Mobile App',
      year: '2026',
      role: 'UI/UX Designer',
      scope: ['Mobile App Design', 'Journey Guidance', 'IC Card Wallet', 'Bilingual JP/EN'],
      tools: ['Figma', 'HTML, CSS & JavaScript'],
      summary:
        'EkiHub plans a train trip around how calm it feels, not just how fast it is. It books the seat, counts down to boarding, walks you through big stations step by step, and keeps transit IC cards and their balance in the same app, in Japanese or English.',
      thumbnail: '/images/projects/ekihub-hero.jpg',
      caseStudy: {
        context:
          'Japan’s trains are fast and on time, but a first visit can still be stressful. Tokyo Station has dozens of exits, a transfer at Nagoya can leave six minutes, and route apps rank trips by speed. Travellers also juggle a separate app or machine for their Suica balance.',
        challenge:
          'Design one app that takes a nervous traveller from “where do I want to go?” to sitting in the right seat, and keeps them informed when something changes, without walls of timetable data. Every screen had to work in Japanese and English.',
        approach: [
          {
            phase: '01',
            title: 'Routes ranked by how easy they are',
            detail:
              'Search results open on an “Easy” filter next to Fastest, Cheapest, Less walking and Step-free. The recommended trip says why it is easy: no transfers, reserved seats, 18 minutes to spare. Tight changes and unreserved-only trains are flagged in amber before you book.',
          },
          {
            phase: '02',
            title: 'From the gate to the right car',
            detail:
              'After booking, the trip becomes a timeline with a boarding countdown. At the station it breaks the walk into short steps: which gates, which signs to follow, where the elevator is and how many minutes it takes. Station pages list platform to exit and facilities like toilets and lockers.',
          },
          {
            phase: '03',
            title: 'IC cards and help in the same place',
            detail:
              'The wallet holds Suica, ICOCA, PASMO and other transit cards. Hold a card to the phone to read its balance, top up in ¥1,000 steps, and see if the balance covers the next trip. Service updates say first whether your own train is affected, and a help screen starts from plain problems like “I missed my train”.',
          },
        ],
        deliverables: [
          '17 interactive mobile screens, switchable between Japanese and English',
          'Route search, results, seat selection, booking and ticket flows',
          'Journey timeline with boarding countdown, station walking steps and station info',
          'IC card wallet with card reading, top-up, explore-nearby, service updates and help',
        ],
        outcome:
          'A clickable prototype that covers a full Tokyo to Kyoto trip, from search to arrival, with the IC card wallet and help built in. Each screen answers the question a traveller has at that moment, in their own language.',
        metrics: [
          { value: '17 Screens', label: 'End-to-end trip flow' },
          { value: 'JP · EN', label: 'Every screen in both languages' },
        ],
        gallery: [
          {
            src: '/images/projects/ekihub-booking.jpg',
            caption: 'Booking review with seat choice, the confirmation screen and the ticket with its gate QR code',
          },
          {
            src: '/images/projects/ekihub-ic.jpg',
            caption: 'IC card wallet, reading a PASMO card by holding it to the phone, and a finished top-up',
          },
          {
            src: '/images/projects/ekihub-explore.jpg',
            caption: 'Places you can reach and get back from before your train, a spot page and a station guide',
          },
          {
            src: '/images/projects/ekihub-help.jpg',
            caption: 'Service updates that start with your own trip, the help screen and travel preferences',
          },
        ],
      },
    },
  ],

  experience: [
    {
      group: 'Experience',
      organization: 'Informatics Laboratory, Telkom University',
      role: 'Operating Systems Practicum Assistant',
      start: 'Sep 2026',
      end: 'Present',
      location: 'Bandung, Indonesia',
      image: '/images/informatics-lab-os.jpg',
      imageCaption: 'Operating Systems practicum cohort at Informatics Laboratory, Telkom University',
      responsibilities: [
        'Teach operating systems to 60+ students, in lectures and in the lab.',
        'Run Xinu OS lab sessions on kernel operations, memory management and concurrency.',
        'Help students debug their code and grade coursework.',
      ],
    },
    {
      group: 'Experience',
      organization: 'COE Humic Engineering, Telkom University',
      role: 'UI/UX Designer Intern',
      start: 'Apr 2026',
      end: 'Jun 2026',
      location: 'Bandung, Indonesia',
      image: '/images/projects/shp-hero.jpg', // the Science for Humanity Press screens designed here; swap for an internship photo
      responsibilities: [
        'Designed the interface for Science for Humanity Press, a journal publication platform covering multiple research tracks.',
        'Worked with WordPress engineers and center leadership to build the high-fidelity designs.',
        'Created UI components and design assets for a research center focused on health and well-being technology.',
      ],
    },
    {
      group: 'Experience',
      organization: 'Multimedia Laboratory, Telkom University',
      role: 'Laboratory Assistant, Cinematography Division',
      start: 'Jan 2025',
      end: 'Present',
      location: 'Bandung, Indonesia',
      image: '/images/multimedia-lab-cinema.jpg',
      imageCaption: 'Multimedia Laboratory — Cinematography Division, Telkom University',
      responsibilities: [
        'Demonstrated AI tools in a community service program training 40+ teachers from the Luqmanul Hakim Foundation.',
        'Ran the laboratory’s Instagram page and designed its posts.',
      ],
    },
    {
      group: 'Leadership & Organizations',
      organization: 'Telkom University',
      role: 'Liaison Officer, International Class Student Orientation',
      start: 'Sep 2026',
      end: 'Present',
      location: 'Bandung, Indonesia',
      image: '/images/international-orientation.jpg',
      imageCaption: 'International Class Student Orientation (ICOC 2026), Telkom University',
      responsibilities: [
        'Main contact for 30+ international class students, connecting them with organizers and university staff.',
        'Coordinated schedules, announcements and on-site activities, and answered admin questions.',
      ],
    },
    {
      group: 'Leadership & Organizations',
      organization: 'BPM IF, Telkom University',
      role: 'Intern Staff, Media and Communication Division',
      start: 'Aug 2025',
      end: 'Jan 2026',
      location: 'Bandung, Indonesia',
      image: '/images/bpm-if.jpg',
      imageCaption: 'BPM IF Media & Communication Division, Telkom University',
      responsibilities: [
        'Ran the official Instagram account and designed its posts for Informatics students.',
        'Collected student feedback and helped oversee the Informatics Student Association.',
      ],
    },
  ],

  education: [
    {
      institution: 'Telkom University',
      shortName: 'Telkom Univ.',
      degree: 'Bachelor of Informatics, International Class',
      location: 'Bandung, Indonesia',
      start: 'Aug 2024',
      end: 'Present',
      expectedGraduation: 'Aug 2028',
      gpa: '3.55 / 4.00',
      logo: '/images/logos/telkom-university.png',
      image: '/images/telkom-university-cohort.jpg',
      imageCaption: 'Rakha with his Informatics International Class cohort in Telkom University jackets, Bandung',
      coursework: [
        'Operating Systems (Xinu OS)',
        'Human-Computer Interaction',
        'UI/UX Design',
        'Python Programming',
        'Data Cleaning & Analysis',
      ],
      highlights: [
        'Operating Systems Practicum Assistant at Informatics Laboratory (60+ students).',
        'Laboratory Assistant in the Cinematography Division at Multimedia Laboratory.',
        'Liaison Officer for International Class Student Orientation (30+ students).',
      ],
    },
    {
      institution: 'Hanyang University',
      shortName: 'Hanyang Univ.',
      degree: 'International Summer School Exchange Program',
      location: 'Seoul, South Korea',
      start: 'Jun 2026',
      end: 'Jul 2026',
      gpa: '4.00 / 4.50',
      logo: '/images/logos/hanyang-university.png',
      image: '/images/hanyang-exchange.jpg',
      imageCaption: 'Hanyang International Summer School (HISS), Seoul, South Korea',
      coursework: [
        'Creative Computing with Python',
        'Startup Strategy with Real Startups',
      ],
      highlights: [
        'Finished the Seoul summer courses with a 4.00 / 4.50 GPA.',
      ],
    },
    {
      institution: 'Jeju National University',
      shortName: 'Jeju Natl. Univ.',
      degree: 'International Summer School Program',
      location: 'Jeju, South Korea',
      start: 'Jul 2026',
      end: 'Jul 2026',
      logo: '/images/logos/jeju-national-university.png',
      image: '/images/jeju-summer-school.jpg',
      imageCaption: 'Rakha in front of a red temple hall in Jeju during the summer school, South Korea',
      coursework: [
        'Korean Regional Culture',
        'Architecture',
        'Sustainable Tourism',
        'Sports Economics',
      ],
      highlights: [
        'Attended seminars on Korean regional culture, architecture, sustainable tourism, and sports economics.',
      ],
    },
  ],

  skills: [
    {
      category: 'Design',
      items: ['UI/UX Design', 'UI Components & Design Assets', 'Social Media Content Design'],
    },
    {
      category: 'Technical',
      items: ['Python (Data Cleaning & Analysis)', 'Xinu OS'],
    },
    {
      category: 'Creative',
      items: ['Cinematography', 'Photography'],
    },
  ],

  englishScores: [
    { test: 'EPRT', score: '560 / 677' },
    { test: 'ECCT', score: '3.5 / 4.0' },
    { test: 'ESyP Speaking Class', score: '89 / 100' },
  ],

  certifications: [
    { title: 'Data Manipulation with Pandas', issuer: 'dibimbing.id' },
    { title: 'Python Developer', issuer: 'Sololearn' },
  ],
};

/** Graphic design: event posters, shown last on /projects, after the case studies. */
export const graphicDesign = {
  title: 'Event posters for BPM HIMA IF',
  client: 'BPM IF, Telkom University · Media and Communication Division',
  year: '2025',
  tagline:
    'Instagram posters for the Informatics student council’s events: a photo in the background, the event name set large, and the date, time and room in one block a student can read at a glance.',
  role: 'Graphic Designer',
  tools: ['Figma', 'Canva'],
  scope: ['Event posters', 'Social media layout', 'Brand consistency'],
  pieces: [
    {
      src: '/images/graphics/bpm-state-to-prodi.jpg',
      alt: 'Poster for State to Prodi S1 Informatika, Tuesday 20 January 2026, 09.00–11.00, TULT 0701',
    },
    {
      src: '/images/graphics/bpm-ngopser-panitia.jpg',
      alt: 'Poster for Ngopser Panitia Kepanitiaan IF, Friday 12 December 2025, 19.00, Gedung E room 302',
    },
  ],
};

/** Personal projects: things built for my own use, shown on /projects after the UI/UX case studies. */
export const personalProjects: Project[] = [
  {
    slug: 'chottobot',
    title: 'ChottoBot',
    client: 'Personal project · Japanese study',
    tagline:
      'A voice tutor I built to practise Japanese. You talk out loud and it answers at your JLPT level with furigana, fixing slips in English. A reading mode scores you reading a passage aloud, and a listening mode has you write down what an anime or drama character just said.',
    category: 'Personal Project',
    year: '2026',
    role: 'Designer and developer',
    scope: ['Voice conversation', 'Reading practice', 'Listening practice', 'Prompt design', 'Correction UX'],
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'VOICEVOX'],
    summary:
      'ChottoBot is a web app for speaking and reading practice. Pick a JLPT level from N5 to N1, casual or polite speech and a topic, then talk, read a passage aloud and answer questions on it, or listen to a character and write down their line. Every reply comes with furigana, romaji and a translation, and every real mistake gets a short correction card.',
    thumbnail: '/images/projects/chottobot-hero.jpg',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/rkha-ux/Kuro-Sensei' }],
    caseStudy: {
      context:
        'I study Japanese on my own. Apps taught me to read and pick answers, but I had nobody to speak with, so I froze whenever I had to say a full sentence. I wanted a partner that would talk with me at my level every day and not get tired of my mistakes.',
      challenge:
        'Most chat tutors stop the talk to teach a grammar lesson, or they correct things that were already right. ChottoBot had to stay in Japanese, catch only the mistakes that matter, explain them in a line or two of English, and answer fast enough that speaking out loud still feels like a conversation.',
      approach: [
        {
          phase: '01',
          title: 'A conversation that never stops for a lesson',
          detail:
            'Each reply is structured JSON: the Japanese answer with furigana, and an optional correction with what you said, the natural version, romaji, a pitch-accent tip and a short English reason. The prompt reads your turn in context, so a correct short answer is never "fixed" into a question.',
        },
        {
          phase: '02',
          title: 'Voice in, voice out',
          detail:
            'Hands-free listening or push-to-talk on Space. Audio mode sends your actual voice to Gemini so it can check pronunciation and pitch accent. Replies are spoken by VOICEVOX, Gemini TTS or ElevenLabs in one of three voices, at 0.75x to 1.25x, with the browser voice as a fallback.',
        },
        {
          phase: '03',
          title: 'Fast enough to keep talking',
          detail:
            'A cached fast model answers first, with time limits and fallback models when one is slow, and the voice audio streams in while it is still being made. Replies stay short. Chats are saved in the browser, and a demo mode runs without an API key.',
        },
        {
          phase: '04',
          title: 'Reading practice and real-life slang',
          detail:
            'A second mode writes a short passage at your level on a topic you pick, with furigana you can hide. You read it aloud and ChottoBot marks each word as clear, nearly or missed, then asks three multiple-choice questions and short answers in Japanese that it grades. In conversation, ChottoBot now recognises slang like マジ, 草 or エモい, explains it in a note, and only corrects it when you are speaking politely.',
        },
        {
          phase: '05',
          title: 'Listening, scored sound by sound',
          detail:
            'A third mode writes one line for a made-up anime or drama character (a tsundere, a cool senpai, a villain) and voices it in a matching voice. You write what you heard in kana or kanji. Both sides are compared as hiragana, so the score counts sounds, not spelling, and a colour-coded line shows what you misheard, missed or added. Each mistake is labelled as a sound, verb, grammar, particle or word problem, with the reading, the romaji and, for verbs, the dictionary form beside the form used. Your average, best score and streak stay in the browser.',
        },
      ],
      deliverables: [
        'Tutor screen with a voice orb, furigana replies, romaji, translation and slow replay',
        'Correction cards for pronunciation, grammar, phrasing and translation, with follow-up questions in English',
        'Settings for JLPT level N5–N1, casual or polite speech, six topics or your own, voice and speed',
        'Reading practice: passages at N5–N1 in five genres or your own topic, a per-word pronunciation score and a graded quiz',
        'Listening practice: original character lines at N5–N1, an accuracy score from 0 to 100, a sound-by-sound comparison and notes on each mistake',
        'Slang notes for casual and internet Japanese, with the neutral word a textbook would use',
        'Landing page, logo, chat history sidebar and a Next.js API for chat, reading, listening, speech, explanations and health checks',
      ],
      outcome:
        'I use it to practise speaking and reading a few times a week. It gave me what the apps could not: answering out loud, in Japanese, without stopping, knowing straight away when a sentence or a word came out wrong, and training my ear on fast, casual lines like the ones in anime.',
      metrics: [
        { value: 'N5–N1', label: 'Every JLPT level' },
        { value: '3 modes', label: 'Talk · Read · Listen' },
      ],
      gallery: [
        {
          src: '/images/projects/chottobot-listen.jpg',
          caption: 'Listening practice: an N4 line from a tsundere character, scored 94, with the missed sound marked and explained',
        },
        {
          src: '/images/projects/chottobot-reading.jpg',
          caption: 'Reading practice: an N4 passage with furigana, and the read-aloud panel that scores your pronunciation',
        },
        {
          src: '/images/projects/chottobot-quiz.jpg',
          caption: 'The comprehension quiz beside the passage: main idea, detail and nuance questions',
        },
        {
          src: '/images/projects/chottobot-features.jpg',
          caption: 'Each mistake explained in English with a follow-up chat, and voice speed and JLPT level settings',
        },
        {
          src: '/images/projects/chottobot-voices.jpg',
          caption: 'Three voices and the speech engines behind them',
        },
        {
          src: '/images/projects/chottobot-tutor.jpg',
          caption: 'The tutor screen in Free Talk at N4, casual speech, with a furigana reply',
        },
      ],
    },
  },
];
