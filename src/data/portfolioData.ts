import { Project, SkillCategory, ExperienceItem, StatItem, SocialLink } from "../types/portfolio";

export const PERSONAL_INFO = {
  name: "Manikant Kumar",
  title: "Full Stack Engineer",
  company: "Appspine Technologies",
  status: "Open for collaborations",
  summary:
    "I build scalable, SEO-optimized web platforms, real-time logistics backends and GenAI-powered workflows, and own them end to end from database to deployment.",
  about:
    "Full Stack Engineer with hands-on production experience in React.js, Next.js, TypeScript, Node.js, Java Spring Boot and Python FastAPI. I work on low-latency REST APIs, Socket.IO, RBAC security, and PostgreSQL, MySQL and Redis optimization, with full end-to-end delivery ownership.",
  location: "Noida, Uttar Pradesh, India",
  email: "rajmanikant100@gmail.com",
  phone: "+91-9905959438",
  whatsappNumber: "919905959438",
  githubUrl: "https://github.com/VEDANTraj9",
  linkedinUrl: "https://www.linkedin.com/in/manikant-kumar-900158211/",
  portfolioUrl: "https://manikantportfolio-drab.vercel.app/",
  resumePdfUrl: "/Manikant_Kumar_CV.pdf",
  resumeDownloadUrl: "/api/resume?download=1",
  profileImage: "/profile1.png",
};

/** Web-sized copies of the originals. */
export const PHOTOS = {
  heroPerson: "/photos/hero-person.webp",
  heroLines: "/photos/hero-person-lines.webp",
  suit: "/photos/suit.webp",
  office: "/photos/office.webp",
  desk: "/photos/desk.webp",
  stoneWall: "/photos/stone-wall.webp",
  denim: "/photos/denim.webp",
  lobby: "/photos/lobby.webp",
  focus: "/photos/focus.webp",
  cafe: "/photos/cafe.webp",
  nightWalk: "/photos/night-walk.webp",
  hoodie: "/photos/hoodie.webp",
  blueSuit: "/photos/blue-suit.webp",
};

export const SEO_KEYWORDS = [
  "Manikant Kumar",
  "Full Stack Developer",
  "Full Stack Engineer",
  "Appspine Technologies",
  "React.js Developer",
  "Next.js 16 Developer",
  "TypeScript Engineer",
  "Node.js Backend Developer",
  "Express.js REST APIs",
  "Java Spring Boot",
  "Python FastAPI",
  "PostgreSQL",
  "MySQL Database",
  "Socket.IO Real-Time",
  "Redis Cache",
  "Razorpay Payment Gateway",
  "Microservices Architecture",
  "Full Stack Developer Noida",
  "Software Engineer India",
  "Scalable Web Applications",
];

export const STATS: StatItem[] = [
  { value: "10,000+", label: "Monthly users", subtext: "on e-commerce platforms at Mojija" },
  { value: "99.9%", label: "Uptime", subtext: "on real-time logistics backends" },
  { value: "92+", label: "Core Web Vitals", subtext: "on Next.js and React platforms" },
  { value: "8.10", label: "CGPA", subtext: "B.Tech CSE, KK University" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: "Languages", skills: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "SQL", "HTML5", "CSS3"] },
  {
    title: "Frontend and SEO",
    skills: ["React.js", "Next.js (SSR/SSG)", "Svelte", "Tailwind CSS", "Core Web Vitals", "Technical SEO", "JSON-LD"],
  },
  {
    title: "Backend and APIs",
    skills: ["Node.js", "Express.js", "Java Spring Boot", "Python FastAPI", "REST APIs", "Microservices", "Socket.IO"],
  },
  {
    title: "GenAI and databases",
    skills: ["Claude AI", "LLM Workflows", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Prisma", "Hibernate"],
  },
  {
    title: "Security, cloud and DevOps",
    skills: ["JWT", "OAuth 2.0", "RBAC", "Razorpay", "Git", "CI/CD", "Docker", "AWS (EC2, S3)", "Jest", "Postman", "Vercel"],
  },
  {
    title: "Engineering practices",
    skills: ["System Design", "Logistics and E-Commerce Workflows", "Debugging", "Unit Testing", "Code Reviews", "Agile"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "onlinemart",
    title: "OnlineMart – E-Commerce Web Application",
    description:
      "Modular storefront with structured categories, instant filtering, a dynamic cart, wishlist persistence and order tracking, built from reusable mobile-first components.",
    details: [
      "Built a modular e-commerce storefront with structured product categories, instant filtering and responsive navigation.",
      "Implemented end-to-end client-side state management for the dynamic shopping cart, wishlist persistence and order tracking flows.",
      "Engineered reusable UI components with Tailwind CSS and mobile-first optimization.",
    ],
    techStack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://online-mart-pi.vercel.app/",
    category: "Frontend & UI",
    metrics: "95+ Lighthouse performance",
  },
  {
    id: "royal-wheels-delhi",
    title: "Royal Wheels Delhi",
    description:
      "SEO-optimized vehicle rental and fleet booking platform with responsive fleet catalogs, interactive booking inquiries, dynamic metadata and clean URL routing.",
    details: [
      "Developed the platform using Next.js (SSR/SSG) and TypeScript with dynamic metadata.",
      "Built responsive fleet catalogs, interactive booking inquiry workflows and clean SEO-compliant URL routing for higher search visibility.",
      "Optimized asset delivery, lazy-loaded images and semantic HTML markup, deployed on Vercel.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO", "Vercel"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://royal-wheels-delhi-aill.vercel.app/",
    category: "Full Stack",
    metrics: "95+ Core Web Vitals",
  },
  {
    id: "leadyfy-os",
    title: "Leadyfy OS – UGC Agency Operations Platform",
    description:
      "Full-stack agency operations platform built with Next.js App Router and TypeScript, implementing role-based access control (RBAC) and Kanban production workflows.",
    details: [
      "Engineered with Next.js App Router, TypeScript, PostgreSQL, and Prisma ORM.",
      "Built Kanban-based video production pipelines with client feedback tracking, structured task workflows, and responsive UI deployed on Vercel.",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "Vercel"],
    githubUrl: "https://github.com/VEDANTraj9",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    category: "Full Stack",
    metrics: "Next.js App Router & RBAC Security",
  },
  {
    id: "navambhaw-platform",
    title: "NAVAMBHAW - Real-Time Consultation Platform",
    description:
      "Production consultation platform handling live audio calls and real-time chat for 5,000+ active users with a per-minute wallet billing engine.",
    details: [
      "Architected with React.js, Node.js, Express.js, MySQL, Python FastAPI, and Socket.IO achieving sub-150ms latency.",
      "Implemented ACID SQL transaction billing engine for per-minute deductions with zero billing leakage and Razorpay gateway integration.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "FastAPI", "Socket.IO", "Redis", "Razorpay"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://navambhaw.com/",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    category: "Full Stack",
    metrics: "5,000+ active users, sub-150ms latency",
  },
  {
    id: "ai-email-writer",
    title: "AI Email Writer Assistant",
    description:
      "Intelligent AI productivity web application using OpenAI GPT & Google Gemini APIs to dynamically generate context-aware business emails, cutting drafting time by 80%.",
    details: [
      "Scalable Java Spring Boot REST API backend with environment-level API key management, request rate throttling, and responsive React.js UI with custom tone adjustments and instant copy workflows.",
    ],
    techStack: ["React.js", "Java Spring Boot", "OpenAI GPT", "Google Gemini", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://email-writer-assistant.netlify.app/",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=1000&q=80",
    category: "AI & Cloud",
    metrics: "80% drafting turnaround reduction",
  },
  {
    id: "weekend-getaways-travel",
    title: "Weekend Getaways – Travel Discovery Platform",
    description:
      "Interactive travel discovery web app featuring curated destination cards, dynamic itinerary filtering, modular UI, and automated CI/CD deployment pipelines.",
    details: [
      "Built with React.js, JavaScript, and custom CSS3 responsive design.",
      "Configured GitHub Actions and Netlify CI/CD pipeline for automated test builds, linting, and zero-downtime production deployments.",
    ],
    techStack: ["React.js", "JavaScript", "CSS3", "GitHub Actions", "Netlify CI/CD"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://weekendstravel.netlify.app/",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80",
    category: "Frontend & UI",
    metrics: "Automated CI/CD zero-downtime builds",
  },
  {
    id: "digital-kharidi-ecommerce",
    title: "Digital Kharidi - Full-Stack E-Commerce",
    description:
      "Feature-rich e-commerce platform with indexed SQL search filters, persistent cart management, and sub-second catalog navigation.",
    details: [
      "Engineered backend REST endpoints in Express.js & MySQL with Redis caching, boosting page load speeds by 35% with 99.9% API uptime across heavy catalog browsing.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MySQL", "Redis", "REST APIs"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://digitalkharidi.com/",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    category: "Full Stack",
    metrics: "35% faster load speed, 99.9% uptime",
  },
  {
    id: "kaira-jewellery-erp",
    title: "Kaira Jewellery ERP & Billing System",
    description:
      "Enterprise ERP and website billing software developed using Svelte and ASP.NET Core, cutting manual invoice generation time by 40%.",
    details: [
      "Built modular inventory calculation components, automated tax and discount modules, and secure transaction receipts with C# and ASP.NET Core backend services.",
    ],
    techStack: ["Svelte", "C#", "ASP.NET Core", "SQL Server", "MVC Architecture"],
    githubUrl: "https://github.com/VEDANTraj9",
    liveUrl: "https://kskairajewellers.com/",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
    category: "Full Stack",
    metrics: "40% faster invoice generation",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-appspine",
    role: "Full Stack Engineer",
    company: "Appspine Technologies Private Limited",
    period: "September 2026 – Present",
    location: "Noida Sector-4, Uttar Pradesh, India",
    type: "Work",
    current: true,
    achievements: [
      "Architected production real-time logistics backend systems using Node.js, TypeScript, Socket.IO and PostgreSQL, powering live shipment tracking, dispatch workflows and event-driven APIs with 99.9% uptime.",
      "Integrated GenAI and Claude AI into real-time production pipelines for automated data processing, intelligent workflow automation and accelerated feature engineering, boosting delivery speed by 40%.",
      "Engineered SEO-optimized Next.js (SSR/SSG) and React.js platforms with dynamic metadata, canonical URLs, JSON-LD schema and cached REST APIs, lifting Core Web Vitals above 92 and cutting API latency by 35%.",
    ],
    technologies: ["Node.js", "TypeScript", "Socket.IO", "PostgreSQL", "Claude AI", "Next.js", "React.js"],
  },
  {
    id: "exp-mojija",
    role: "Full Stack Engineer",
    company: "Mojija E-Commerce Private Limited",
    period: "August 2025 – September 2026",
    note: "Intern August to October 2025, full-time from November 2025",
    location: "Noida, Uttar Pradesh, India",
    type: "Work",
    achievements: [
      "Promoted from intern to full-time engineer; engineered high-concurrency multi-vendor e-commerce platforms serving 10,000+ monthly users using React.js, Node.js, Express.js, Python FastAPI and MySQL.",
      "Architected distributed Redis caching, indexed catalog search and real-time Socket.IO order notifications, reducing database query overhead by 45% and accelerating checkout API throughput by 40%.",
      "Secured commerce workflows with JWT authentication, role-based access control, transactional wallet ledgers and idempotent Razorpay payment webhooks at 99.8% transaction reliability.",
      "Refactored 15+ legacy backend modules and implemented automated API test suites, reducing regression defects and production bug turnaround time by 40%.",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "Python FastAPI", "MySQL", "Redis", "Socket.IO", "Razorpay", "JWT"],
  },
  {
    id: "exp-education",
    role: "Bachelor of Technology in Computer Science and Engineering",
    company: "KK University",
    period: "2022 – May 2026",
    location: "Nalanda, Bihar, India",
    type: "Education",
    achievements: ["CGPA 8.10 / 10.0"],
    technologies: [],
  },
  {
    id: "exp-ducat",
    role: "Java Full Stack Development Program",
    company: "Ducat School of AI",
    period: "February 2025 – January 2026",
    location: "Noida, Uttar Pradesh, India",
    type: "Education",
    achievements: ["Certification. Built 5+ enterprise 3-tier MVC web apps using Java, Spring Boot, Hibernate, JavaScript and MySQL."],
    technologies: ["Java", "Spring Boot", "Hibernate", "JavaScript", "MySQL"],
  },
];

/** Shown one at a time in the pinned section. Real client quotes can go here in the same shape. */
export const RESULTS = [
  {
    source: "Appspine Technologies",
    text: "Live shipment tracking and dispatch that stays up 99.9% of the time.",
    detail: "Full Stack Engineer, Node.js and Socket.IO",
  },
  {
    source: "Mojija E-Commerce",
    text: "Online stores serving 10,000+ monthly users, with 40% more checkout throughput.",
    detail: "Intern to Full Stack Engineer, React.js and Redis",
  },
  {
    source: "NAVAMBHAW",
    text: "Live calls and chat for 5,000+ active users, billed by the minute.",
    detail: "Consultation platform, FastAPI and Razorpay",
  },
  {
    source: "Kaira Jewellery",
    text: "Stock, tax and billing in one place, with invoices made 40% faster.",
    detail: "ERP and billing system, Svelte and ASP.NET Core",
  },
];

export const SERVICES = [
  {
    id: "web",
    title: "Web platforms",
    text: "Fast, search-friendly sites and dashboards, from the first screen to the database.",
    tools: ["React.js", "Next.js", "TypeScript", "PostgreSQL"],
  },
  {
    id: "realtime",
    title: "Real-time systems",
    text: "Live tracking, chat and notifications that update the moment something happens.",
    tools: ["Node.js", "Socket.IO", "Redis"],
  },
  {
    id: "ai",
    title: "GenAI workflows",
    text: "AI built into everyday work: drafting, data processing and automation.",
    tools: ["Claude AI", "LLM Workflows", "Python FastAPI"],
  },
  {
    id: "secure",
    title: "Payments and access",
    text: "Checkout, billing and logins where every role sees only what it should.",
    tools: ["Razorpay", "JWT", "OAuth 2.0", "RBAC"],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/VEDANTraj9",
    icon: "Github",
    username: "VEDANTraj9",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/manikant-kumar-900158211/",
    icon: "Linkedin",
    username: "in/manikant-kumar",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/vedantsingh_8/",
    icon: "Instagram",
    username: "vedantsingh_8",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/919905959438",
    icon: "MessageCircle",
    username: "+91-9905959438",
  },
  {
    name: "Email",
    url: "mailto:rajmanikant100@gmail.com",
    icon: "Mail",
    username: "rajmanikant100@gmail.com",
  },
];
