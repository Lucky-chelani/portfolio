export const SITE = {
  name: "Lucky Chelani",
  shortName: "Lucky",
  role: "Flutter Developer & Mobile Engineering Lead",
  tagline:
    "Building production mobile apps, real-time systems, and zero-dependency Dart packages from Bhopal, India.",
  description:
    "Portfolio of Lucky Chelani — Flutter Developer, Mobile Engineering Lead at Vet Axis, Intern at 2xCabs, 2× Hackathon Winner, and verified pub.dev publisher (160/160 pub points).",
  url: "https://luckychelani.tech",
  email: "luckychelani950@gmail.com",
  location: "Bhopal, India",
  availability: "Open to 2027 SDE & Flutter roles · Select freelance",
  links: {
    github: "https://github.com/Lucky-chelani",
    linkedin: "https://www.linkedin.com/in/lucky-chelani/",
    pubdev: "https://pub.dev/packages/indian_input_formatter",
    leetcode: "https://leetcode.com/u/luckychelani950/",
    x: "https://x.com/lucky30306",
    instagram: "https://www.instagram.com/lucky_chelani/",
    vetAxisPlayStore:
      "https://play.google.com/store/apps/details?id=com.vetappindia.vetaxis",
    veeranganaPlayStore:
      "https://play.google.com/store/apps/details?id=com.lucky.veerangana",
  },
} as const;

export interface ImpactStat {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: "cyan" | "emerald" | "indigo";
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    value: 160,
    suffix: "/160",
    label: "pub.dev Score",
    sublabel: "indian_input_formatter",
    accent: "cyan",
  },
  {
    value: 2,
    suffix: "×",
    label: "Hackathon Winner",
    sublabel: "Fibohack 1.0 & Build-a-thon",
    accent: "emerald",
  },
  {
    value: 14,
    suffix: "+",
    label: "Devs Led",
    sublabel: "TNP Software Solutions",
    accent: "indigo",
  },
  {
    value: 8.52,
    decimals: 2,
    suffix: "",
    label: "CGPA (CSBS)",
    sublabel: "SOIT, RGPV · 2027",
    accent: "cyan",
  },
];

export const MARQUEE_ROW_1 = [
  "Flutter",
  "Dart",
  "Riverpod",
  "BLoC",
  "GoRouter",
  "Provider",
  "Kotlin",
  "Jetpack Compose",
  "Google Play Console",
  "WASM",
];

export const MARQUEE_ROW_2 = [
  "Go (Golang)",
  "PostgreSQL",
  "Firebase",
  "React 19",
  "TypeScript",
  "Next.js",
  "Socket.IO",
  "Express 5",
  "MongoDB",
  "AWS",
  "Razorpay",
  "Solidity",
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "work" | "leadership" | "opensource" | "award";
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "vet-axis",
    role: "Team Lead & Flutter Developer",
    organization: "Vet Axis",
    period: "Apr 2026 – Present",
    location: "Remote",
    type: "work",
    current: true,
    summary:
      "Leading Flutter mobile development for a production veterinary management platform shipped on Google Play.",
    highlights: [
      "Built end-to-end mobile workflows covering authentication, prescriptions, drug inventory, billing, staff operations, and field-task management.",
      "Integrated Go/PostgreSQL REST APIs on AWS and coordinated delivery across mobile and backend contributors as Team Lead.",
    ],
    tags: ["Flutter", "Go", "REST APIs", "PostgreSQL", "AWS"],
  },
  {
    id: "2xcabs",
    role: "Flutter Developer Intern",
    organization: "2xCabs",
    period: "Feb 2026 – Present",
    location: "Bangalore (Hybrid/Remote)",
    type: "work",
    current: true,
    summary:
      "Engineering scalable Flutter cab-management experiences for riders and drivers.",
    highlights: [
      "Implemented real-time ride tracking, booking workflows, and driver communication features.",
      "Collaborated closely with backend teams to integrate APIs, tighten reliability, and optimize runtime frame performance.",
    ],
    tags: ["Flutter", "Dart", "Real-Time", "REST APIs"],
  },
  {
    id: "tnp-solutions",
    role: "Administrator & Flutter Contributor",
    organization: "TNP Software Solutions",
    period: "Nov 2024 – Dec 2025",
    location: "Bhopal, India",
    type: "work",
    summary:
      "Led a 14-member student engineering team building the centralized TNP-RGPV placement platform.",
    highlights: [
      "Owned sprint planning, task allocation, code reviews, and cross-functional coordination across mobile and backend tracks.",
      "Directly contributed to the Flutter application's authentication, dashboards, notifications, and recruiter workflows.",
    ],
    tags: ["Team Leadership", "Flutter", "Golang", "Firebase"],
  },
  {
    id: "the-persona",
    role: "Executive Coordinator",
    organization: "The Persona · SOIT-RGPV",
    period: "Sep 2024 – Mar 2026",
    location: "Bhopal, India",
    type: "leadership",
    summary:
      "Coordinated campus technical initiatives, events, and cross-team operations at SOIT-RGPV.",
    highlights: [
      "Managed scheduling, student outreach, and execution across multi-track college programs and workshops.",
    ],
    tags: ["Leadership", "Community", "Operations"],
  },
  {
    id: "reeplayer",
    role: "Flutter Developer",
    organization: "Reeplayer Global Service Pvt. Ltd.",
    period: "Mar 2025 – Apr 2025",
    location: "Bhopal, India",
    type: "work",
    summary:
      "Short-term engagement contributing to the real-time RGS Grocery mobile application.",
    highlights: [
      "Enhanced Flutter UI components and integrated backend REST APIs for catalog browsing and real-time order flows.",
    ],
    tags: ["Flutter", "UI Engineering", "API Integration"],
  },
  {
    id: "tnp-cell",
    role: "Student Coordinator",
    organization: "Training & Placement Cell · UIT-RGPV",
    period: "Jun 2024 – Sep 2025",
    location: "Bhopal, India",
    type: "leadership",
    summary:
      "Bridged recruiters and student cohorts across campus placement drives and coordination.",
    highlights: [
      "Streamlined communication pipelines and helped organize pre-placement logistics alongside faculty.",
    ],
    tags: ["Coordination", "Student Council"],
  },
  {
    id: "fibohack",
    role: "Winner — Fibohack 1.0",
    organization: "Team Quantum Coders",
    period: "Nov 2024",
    location: "Hackathon",
    type: "award",
    summary:
      "Won 1st place building Veerangana, a women's safety mobile app focused on instant emergency response.",
    highlights: [
      "Shipped one-tap Panic Mode, silent SOS live-location SMS, helpline dialing, and emergency audio/video recording — later published on Google Play.",
    ],
    tags: ["Winner", "Flutter", "Firebase", "Android"],
  },
  {
    id: "buildathon",
    role: "Winner — Build-a-thon (Web3)",
    organization: "Team Novatech",
    period: "Oct 2024",
    location: "Hackathon",
    type: "award",
    summary:
      "Won the Web3 Build-a-thon with a decentralized blockchain healthcare record management prototype.",
    highlights: [
      "Architected wallet-backed patient record flows under tight hackathon constraints.",
    ],
    tags: ["Winner", "Web3", "Blockchain"],
  },
  {
    id: "gssoc-ssoc",
    role: "Open Source Contributor",
    organization: "GirlScript Summer of Code & Social Summer of Code",
    period: "May 2024 – Aug 2024",
    location: "Remote",
    type: "opensource",
    summary:
      "Contributed features, bug fixes, and PR reviews across community open-source repositories.",
    highlights: [
      "Earned verified GSSoC contributor certification collaborating in public Git workflows.",
    ],
    tags: ["Open Source", "Git", "PR Reviews"],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  score: string;
  activities: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech. in Computer Science & Business Systems",
    institution: "School of Information Technology (SOIT), RGPV",
    period: "2023 – 2027",
    location: "Bhopal, Madhya Pradesh",
    score: "8.52 CGPA",
    activities: [
      "Student Council Member",
      "Training & Placement Student Coordinator",
      "Executive Coordinator — The Persona",
    ],
  },
  {
    degree: "Senior Secondary (Class XII · PCM)",
    institution: "First Step Senior Secondary School (CBSE)",
    period: "2020 – 2022",
    location: "Bhopal, Madhya Pradesh",
    score: "Completed",
    activities: [],
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  url?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Google Play Store Listing Certificate",
    issuer: "Google Play Academy",
    category: "Mobile Distribution",
    url: "https://www.credential.net/04587027-9462-4868-9974-34c2d6b1c7a9#acc.mheE7B8l",
  },
  {
    title: "Fibohack 1.0 — Winner",
    issuer: "Team Quantum Coders · Veerangana",
    category: "Hackathon",
    url: "https://drive.google.com/file/d/1BMbS9amojQRHi4d1AgTuVsUBSW8-NznB/view",
  },
  {
    title: "GirlScript Summer of Code Contributor",
    issuer: "GSSoC",
    category: "Open Source",
    url: "https://certificate.givemycertificate.com/c/06226cbf-752e-4b33-81c5-3258aa343104",
  },
  {
    title: "Introducing Generative AI with AWS",
    issuer: "AWS",
    category: "Cloud & AI",
  },
  {
    title: "AI Blueprint for Bharat — Round 2 Finalist",
    issuer: "Case Study Challenge",
    category: "AI Strategy",
  },
];

export interface StackLayer {
  id: string;
  title: string;
  subtitle: string;
  accent: "cyan" | "emerald" | "indigo";
  items: { name: string; usage: string }[];
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "mobile",
    title: "Cross-Platform Mobile",
    subtitle: "Primary craft — Play Store & pub.dev shipped",
    accent: "cyan",
    items: [
      { name: "Flutter & Dart", usage: "Vet Axis, 2xCabs, Veerangana, JGS, scribble" },
      { name: "Riverpod / BLoC / Provider", usage: "Predictable async state & feature isolation" },
      { name: "GoRouter & WASM", usage: "Deep links & cross-platform web packages" },
      { name: "MVVM & Clean Architecture", usage: "Testable separation of UI, state & data" },
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Real-Time",
    subtitle: "End-to-end ownership beyond the client",
    accent: "emerald",
    items: [
      { name: "Go (Golang) & REST APIs", usage: "Vet Axis & TNP-RGPV backend integration" },
      { name: "Node.js / Express 5 / Socket.IO", usage: "scribble real-time rooms & ThePersona API" },
      { name: "PostgreSQL & MongoDB", usage: "Relational billing data & document stores" },
      { name: "Firebase Suite", usage: "Auth, Firestore, Cloud Functions & Storage" },
    ],
  },
  {
    id: "web",
    title: "Modern Full-Stack Web",
    subtitle: "Responsive products & developer tooling",
    accent: "indigo",
    items: [
      { name: "React 19 & Next.js", usage: "Trovia commerce platform & this portfolio" },
      { name: "TypeScript & Tailwind CSS", usage: "Type-safe UIs & design systems" },
      { name: "Framer Motion & shadcn/ui", usage: "Accessible, fluid product interfaces" },
      { name: "Razorpay & QR/PDF Pipelines", usage: "Checkout verification & instant ticketing" },
    ],
  },
  {
    id: "foundations",
    title: "Native Android, Web3 & CS Core",
    subtitle: "Strong fundamentals under the hood",
    accent: "cyan",
    items: [
      { name: "Kotlin & Jetpack Compose", usage: "FlimX, AIBuddy, early Veerangana" },
      { name: "Solidity & ethers.js", usage: "TrustFiRemote on-chain scoring dApp" },
      { name: "Python & scikit-learn", usage: "Applied ML & Streamlit predictors" },
      { name: "DSA, OS, DBMS, OOP & CN", usage: "8.52 CGPA · Git, Postman, AWS" },
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "Flutter"
  | "Full-Stack"
  | "Open Source"
  | "AI & Web3"
  | "Android";

export interface ArchiveProject {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tech: string[];
  year: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    slug: "jgs",
    title: "JGS Commerce",
    subtitle: "Cross-Platform Flutter Storefront",
    category: "Flutter",
    description:
      "Full cross-platform Flutter commerce application featuring GoRouter navigation, Provider state management, geolocation, and Cloud Firestore + Functions backend.",
    tech: ["Flutter", "GoRouter", "Provider", "Firebase", "Vercel"],
    year: "2026",
    githubUrl: "https://github.com/Lucky-chelani/JGS",
    liveUrl: "https://jgs-three.vercel.app",
  },
  {
    slug: "farmer-ai",
    title: "Farmer AI",
    subtitle: "Voice-Assisted Smart Agriculture App",
    category: "AI & Web3",
    description:
      "Accessible Flutter app combining speech-to-text voice queries, geolocation-aware regional schemes, and Firebase Authentication for farmers.",
    tech: ["Flutter", "Speech-to-Text", "Geolocator", "Firebase Auth", "Provider"],
    year: "2026",
    githubUrl: "https://github.com/Lucky-chelani/farmer_ai",
  },
  {
    slug: "trustfi",
    title: "TrustFiRemote",
    subtitle: "Decentralized Credit & Trust Scoring dApp",
    category: "AI & Web3",
    description:
      "Web3 interface connecting Solidity smart contracts (TrustScore.sol, creditscore.sol) and ethers.js v6 with a TypeScript + shadcn/ui + Recharts dashboard.",
    tech: ["Solidity", "TypeScript", "React", "ethers.js", "Recharts"],
    year: "2025",
    githubUrl: "https://github.com/Lucky-chelani/TrustFiRemote",
  },
  {
    slug: "persona-backend",
    title: "ThePersona Auth API",
    subtitle: "Hardened REST Authentication Service",
    category: "Full-Stack",
    description:
      "Production Node.js & Express REST API with JWT auth, bcrypt hashing, Helmet headers, Joi schema validation, MongoDB persistence, and Nodemailer flows.",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "Helmet", "Joi"],
    year: "2025",
    githubUrl: "https://github.com/Lucky-chelani/Backend_for_ThePersona",
    liveUrl: "https://backendforthepersona.vercel.app/",
  },
  {
    slug: "flimx",
    title: "FlimX",
    subtitle: "Native Android Movie Encyclopedia",
    category: "Android",
    description:
      "Declarative Kotlin + Jetpack Compose app aggregating film metadata, search, and details from movie APIs.",
    tech: ["Kotlin", "Jetpack Compose", "Retrofit", "Material 3"],
    year: "2024",
    githubUrl: "https://github.com/Lucky-chelani/FlimX",
  },
  {
    slug: "aibuddy",
    title: "AIBuddy Gemini",
    subtitle: "Native Android AI Assistant",
    category: "Android",
    description:
      "All-in-one Gemini-powered conversational Android assistant built with Kotlin and Jetpack Compose.",
    tech: ["Kotlin", "Jetpack Compose", "Gemini API"],
    year: "2024",
    githubUrl: "https://github.com/Lucky-chelani/AIBuddyGemnini",
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "End-to-End ML Web App",
    category: "AI & Web3",
    description:
      "Regression pipeline trained in Jupyter Notebook with scikit-learn, serialized and served through an interactive Streamlit interface.",
    tech: ["Python", "scikit-learn", "Jupyter", "Streamlit"],
    year: "2025",
    githubUrl: "https://github.com/Lucky-chelani/house_price_prediction",
  },
];
