// Portfolio data - Edit this file to update content across the site

export const personal = {
  name: "Sergio Alejandro Romero Rivera",
  headline: "Full-Stack Engineer",
  tagline: "Go • React • TypeScript • NestJS • AWS",
  description: "Building production systems with 40k+ active users",
  email: "aljndr911@gmail.com",
  social: {
    github: "https://github.com/xstaked",
    linkedin: "https://linkedin.com/in/xstaked",
  },
};

export const about = {
  paragraphs: [
    "Full-stack software engineer with 3+ years building and scaling production systems end-to-end.",
    "Currently at MagicLog architecting a multi-tenant logistics platform. Also building consumer apps serving 40k+ registered users.",
    "I work across the entire stack—backend (NestJS, Go), frontend (React/Next.js, React Native), cloud infrastructure (AWS)—because understanding the whole picture makes you better at every layer.",
  ],
  currentFocus: [
    "Migrating production systems to Go for performance",
    "Mastering data structures & algorithms",
    "Improving English to B2 for international collaboration",
  ],
};

export interface Project {
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "Live" | "In Production" | "Development";
  featured?: boolean;
  image?: string;
}

export const featuredProjects: Project[] = [
  {
    title: "Pichasafio",
    description:
      "Multi-platform health & fitness application serving 40k+ registered users with 1-2k daily active users. Web app + mobile app with freemium model and ad-based monetization.",
    tech: ["React", "React Native", "NestJS", "Go", "PostgreSQL", "AWS"],
    liveUrl: "#",
    status: "Live",
    featured: true,
    image: "/projects/pichasafio.png",
  },
  {
    title: "MagicLog Platform",
    description:
      "Multi-tenant logistics platform handling payments, authentication, and real-time booking features for multiple agencies. Built with serverless architecture on AWS.",
    tech: ["React", "NestJS", "AWS Lambda", "DynamoDB", "OpenPay"],
    status: "In Production",
    featured: true,
    image: "/projects/magiclog.png",
  },
  {
    title: "ganaconorlandofox.com",
    description:
      "Live raffle/giveaway platform with payment integration, real-time draws, and user management system.",
    tech: ["React", "NestJS", "PostgreSQL", "Payment Gateway"],
    liveUrl: "https://ganaconorlandofox.com",
    status: "Live",
    featured: true,
    image: "/projects/ganaconorlandofox.png",
  },
];

export const otherProjects: Project[] = [
  {
    title: "landisco.co",
    description: "Ticketing system for events",
    tech: ["React", "NestJS", "PostgreSQL"],
    liveUrl: "https://landisco.co",
    status: "Live",
  },
  {
    title: "Health Tracking App",
    description: "Mobile app with statistics, maps, and social features",
    tech: ["React Native", "NestJS", "PostgreSQL"],
    status: "Live",
  },
  {
    title: "Lambda Clone",
    description: "Serverless function executor built from scratch",
    tech: ["Go", "Docker", "gRPC"],
    githubUrl: "#",
    status: "Development",
  },
  {
    title: "WhatsApp Automation",
    description: "Order processing automation system",
    tech: ["Evolution API", "n8n", "Redis", "Node.js"],
    status: "In Production",
  },
  {
    title: "N8N Workflows",
    description: "Business process automation for clients",
    tech: ["n8n", "REST APIs", "Webhooks"],
    status: "In Production",
  },
];

export interface Experience {
  company: string;
  role: string;
  duration: string;
  achievements: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    company: "MagicLog",
    role: "Full-Stack Developer",
    duration: "Nov 2024 - Present",
    achievements: [
      "Architecting multi-tenant logistics platform from scratch",
      "Building NestJS backend services and React frontends",
      "Managing AWS infrastructure (Lambda, DynamoDB, S3)",
      "Implementing payment systems and real-time features",
    ],
    tech: ["React", "NestJS", "AWS", "PostgreSQL"],
  },
  {
    company: "POLITTAN",
    role: "Full-Stack Developer",
    duration: "Feb 2023 - Nov 2024",
    achievements: [
      "Developed and maintained full-stack applications",
      "Built scalable backend services and responsive frontends",
    ],
    tech: ["React", "NestJS", "PostgreSQL", "AWS"],
  },
  {
    company: "Kaba Law Group, P.L.L.C.",
    role: "Frontend Developer",
    duration: "Aug 2022 - Feb 2023",
    achievements: [
      "Built client-facing legal tech application",
      "Implemented responsive UI components",
    ],
    tech: ["React", "TypeScript"],
  },
  {
    company: "app3ar",
    role: "Frontend Developer",
    duration: "Nov 2021 - Mar 2022",
    achievements: [
      "Developed interactive frontend applications",
      "Collaborated with design team on UI/UX implementation",
    ],
    tech: ["React", "JavaScript", "CSS"],
  },
];

export interface TechCategory {
  name: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    name: "Frontend",
    items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "Zustand"],
  },
  {
    name: "Backend",
    items: ["NestJS", "Node.js", "Go", "Express", "REST APIs"],
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "MongoDB", "DynamoDB", "Redis"],
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS", "Lambda", "S3", "Docker", "Git", "CI/CD"],
  },
  {
    name: "Tools & Integrations",
    items: ["N8N", "Evolution API", "OpenPay", "Stripe"],
  },
];
