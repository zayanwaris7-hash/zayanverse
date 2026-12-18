import {
  FileText,
  FolderOpen,
  Mail,
  Cpu,
  User,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  type LucideIcon,
} from "lucide-react";

export type AppId =
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "github"
  | "resume"
  | "contact";

export type AppDefinition = {
  id: AppId;
  title: string;
  fileName: string;
  blurb: string;
  icon: LucideIcon;
  width: number;
  height: number;
};

export const apps: AppDefinition[] = [
  {
    id: "about",
    title: "About Me",
    fileName: "about_me.txt",
    blurb: "Who I am and what I do",
    icon: User,
    width: 680,
    height: 520,
  },
  {
    id: "projects",
    title: "Projects",
    fileName: "C:\\ZAYAN\\PROJECTS",
    blurb: "7 things I've built",
    icon: FolderOpen,
    width: 860,
    height: 580,
  },
  {
    id: "skills",
    title: "Skills",
    fileName: "toolkit.sys",
    blurb: "My engineering toolkit",
    icon: Cpu,
    width: 720,
    height: 540,
  },
  {
    id: "experience",
    title: "Experience",
    fileName: "experience.txt",
    blurb: "Professional work and contributions",
    icon: BriefcaseBusiness,
    width: 720,
    height: 520,
  },
  {
    id: "education",
    title: "Education",
    fileName: "education.txt",
    blurb: "Academic and technical foundation",
    icon: GraduationCap,
    width: 620,
    height: 480,
  },
  {
    id: "github",
    title: "GitHub",
    fileName: "github.exe",
    blurb: "Code and open-source work",
    icon: Code2,
    width: 640,
    height: 520,
  },
  {
    id: "contact",
    title: "Contact",
    fileName: "mail.exe",
    blurb: "Send me a message",
    icon: Mail,
    width: 600,
    height: 560,
  },
  {
    id: "resume",
    title: "Resume",
    fileName: "resume.pdf",
    blurb: "My CV, ready to download",
    icon: FileText,
    width: 640,
    height: 600,
  },
];

export const appById = Object.fromEntries(apps.map((app) => [app.id, app])) as Record<
  AppId,
  AppDefinition
>;

export const profile = {
  name: "Zayan Waris",
  email: "zayanwaris7@gmail.com",
  location: "Lahore, Pakistan",
  roles: ["Software Engineer", "Full-Stack Developer", "Creative Developer"],
  github: "https://github.com/zayanwaris7-hash",
  linkedin: "https://www.linkedin.com/in/zayan-waris-6b31593a9",
  resume: "/resume.pdf",
  portrait: "/images/zayan.png",
};

export const aboutParagraphs = [
  "I'm Zayan Waris, a Software Engineering student and full-stack developer interested in building reliable, scalable and meaningful software products.",
  "My work spans frontend and backend engineering, from developing intuitive interfaces with React and Next.js to designing APIs, authentication systems and database architectures with Node.js and NestJS.",
  "I've contributed to real-world products including Rishta Nagar and Acendra. These experiences have strengthened my understanding of product development, problem-solving and writing maintainable code.",
  "I believe great software comes from combining strong engineering fundamentals, thoughtful design and continuous improvement.",
];

export const aboutDetails = [
  { label: "Education", value: "Software Engineering" },
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Focus", value: "Web & Backend Engineering" },
  { label: "Location", value: "Lahore, Pakistan" },
];

export const expertise = [
  {
    title: "Frontend Engineering",
    description: "Building responsive, accessible and interactive web applications.",
    technologies: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    title: "Backend Engineering",
    description: "Developing scalable APIs, authentication systems and backend architectures.",
    technologies: "Node.js · NestJS · Express · REST APIs",
  },
  {
    title: "Database & Systems",
    description: "Designing data models and managing reliable application infrastructure.",
    technologies: "PostgreSQL · MySQL · MongoDB · Redis",
  },
];

export const currentFocus =
  "Advanced backend engineering, system design, cloud technologies and AI-driven applications.";

export type ProjectFolder = "Products" | "APIs" | "Tools";

export type Project = {
  name: string;
  category: string;
  type: string;
  folder: ProjectFolder;
  description: string;
  technologies: string[];
  logo: string;
  live?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    name: "Rishta Nagar",
    category: "Professional Experience",
    type: "Production Platform",
    folder: "Products",
    description:
      "A production matrimonial platform featuring profile discovery, real-time chat, authentication, payment integration and administrative tools.",
    technologies: ["Next.js", "React", "TypeScript", "NestJS", "PostgreSQL", "MongoDB", "Redis", "Socket.IO"],
    logo: "/projects/rishta-nagar.png",
    live: "https://rishtanagar.com/",
  },
  {
    name: "C1 Services",
    category: "Company Website",
    type: "Company Website",
    folder: "Products",
    description:
      "A professional company website showcasing C1 Services' digital presence and services.",
    technologies: ["Web Development", "Frontend", "Responsive Design"],
    logo: "/projects/c1.png",
    live: "https://www.c1services.com.au/",
  },
  {
    name: "Acendra",
    category: "Full-Stack Application",
    type: "Communication Platform",
    folder: "Products",
    description:
      "A communication platform with OTP-based authentication, real-time features, WebRTC integration and billing functionality.",
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "React", "Redis", "WebRTC"],
    logo: "/projects/acendra.png",
    github: "https://github.com/zayanwaris7-hash/Acendra",
  },
  {
    name: "Control1 Security API",
    category: "Backend Engineering",
    type: "Backend API",
    folder: "APIs",
    description:
      "Backend API infrastructure supporting Control1 Security's digital services and application integrations.",
    technologies: ["Backend", "REST API", "API Integration"],
    logo: "/projects/c1.png",
    live: "https://api.control1security.com.au/",
  },
  {
    name: "Rishta Nagar API",
    category: "Backend Engineering",
    type: "Backend API",
    folder: "APIs",
    description:
      "Backend API powering application services, frontend integrations and core platform functionality for Rishta Nagar.",
    technologies: ["NestJS", "Node.js", "REST API", "PostgreSQL", "MongoDB", "Redis"],
    logo: "/projects/rishta-nagar.png",
    live: "https://api.rishtanagar.com/",
  },
  {
    name: "BrowserCodeApp",
    category: "Developer Tool",
    type: "Online Code Compiler",
    folder: "Tools",
    description:
      "An online code compiler with Docker-powered isolated execution environments and server-side input/output handling.",
    technologies: ["JavaScript", "Node.js", "Express.js", "Docker"],
    logo: "/projects/browser-code.svg",
    live: "https://zayanwaris7-hash.github.io/BrowserCodeApp/",
  },
  {
    name: "FullStack Ecommerce",
    category: "Full-Stack Development",
    type: "E-commerce Application",
    folder: "Tools",
    description:
      "A full-stack e-commerce application with frontend and backend integration, application state management and core shopping functionality.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js"],
    logo: "/projects/logo-stacked.svg",
    github: "https://github.com/zayanwaris7-hash/FullStack-Ecommerce-WebApp",
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    description: "The languages I use to build, solve problems and understand computer systems.",
    skills: ["JavaScript", "TypeScript", "C++", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend Engineering",
    description: "Building responsive interfaces, interactive experiences and modern web applications.",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Zustand", "Context API", "Responsive Design", "Framer Motion"],
  },
  {
    title: "Backend Engineering",
    description: "Developing APIs, server-side logic, authentication and scalable application services.",
    skills: ["Node.js", "NestJS", "Express.js", "REST APIs", "Authentication", "Authorization", "Socket.IO", "WebSockets"],
  },
  {
    title: "Databases & Data",
    description: "Working with relational, NoSQL and in-memory data storage.",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "TypeORM", "Database Design"],
  },
  {
    title: "Development Tools",
    description: "Tools and workflows I use throughout the development lifecycle.",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Linux", "npm", "Swagger"],
  },
  {
    title: "Real-Time & Integrations",
    description: "Building interactive systems, communication features and external integrations.",
    skills: ["Socket.IO", "WebSockets", "WebRTC", "Firebase", "FCM", "OAuth", "Google Authentication", "API Integration"],
  },
];

export const currentlyLearning = [
  {
    title: "Advanced Backend Engineering",
    skills: ["NestJS Architecture", "Advanced API Design", "Microservices", "Scalable Backend Systems"],
  },
  {
    title: "Computer Science Fundamentals",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "System Design", "Problem Solving"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "CI/CD", "Deployment", "Linux Administration", "Docker", "Infrastructure"],
  },
  {
    title: "AI & Machine Learning",
    skills: ["Artificial Intelligence", "Machine Learning", "Deep Learning Fundamentals", "AI Integration", "LLMs"],
  },
  {
    title: "3D Web & Creative Development",
    skills: ["Three.js", "React Three Fiber", "Drei", "GSAP", "3D Web Experiences"],
  },
  {
    title: "Mobile Development",
    skills: ["Flutter", "Dart", "Cross-Platform Development"],
  },
];

export const skillIcons: Record<string, string> = {
  JavaScript: "javascript/javascript-original",
  TypeScript: "typescript/typescript-original",
  "C++": "cplusplus/cplusplus-original",
  HTML5: "html5/html5-original",
  CSS3: "css3/css3-original",
  "React.js": "react/react-original",
  "Next.js": "nextjs/nextjs-original",
  "Tailwind CSS": "tailwindcss/tailwindcss-original",
  "Framer Motion": "framermotion/framermotion-original",
  "Node.js": "nodejs/nodejs-original",
  NestJS: "nestjs/nestjs-original",
  "Express.js": "express/express-original",
  PostgreSQL: "postgresql/postgresql-original",
  MySQL: "mysql/mysql-original",
  MongoDB: "mongodb/mongodb-original",
  Redis: "redis/redis-original",
  Git: "git/git-original",
  GitHub: "github/github-original",
  Docker: "docker/docker-original",
  Linux: "linux/linux-original",
  "VS Code": "vscode/vscode-original",
  npm: "npm/npm-original-wordmark",
  Firebase: "firebase/firebase-plain",
  AWS: "amazonwebservices/amazonwebservices-original-wordmark",
  Flutter: "flutter/flutter-original",
  Dart: "dart/dart-original",
  "Three.js": "threejs/threejs-original",
  "React Three Fiber": "react/react-original",
  Drei: "react/react-original",
  GSAP: "gsap/gsap-original",
};
