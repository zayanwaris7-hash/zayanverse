
"use client";

import { useState } from "react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description:
      "The languages I use to build, solve problems and understand computer systems.",
    skills: [
      "JavaScript",
      "TypeScript",
      "C++",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    number: "02",
    title: "Frontend Engineering",
    description:
      "Building responsive interfaces, interactive experiences and modern web applications.",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Zustand",
      "Context API",
      "Responsive Design",
      "Framer Motion",
    ],
  },
  {
    number: "03",
    title: "Backend Engineering",
    description:
      "Developing APIs, server-side logic, authentication and scalable application services.",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Authorization",
      "Socket.IO",
      "WebSockets",
    ],
  },
  {
    number: "04",
    title: "Databases & Data",
    description:
      "Working with relational, NoSQL and in-memory data storage.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "TypeORM",
      "Database Design",
      "SQL",
    ],
  },
  {
    number: "05",
    title: "Development Tools",
    description:
      "Tools and workflows I use throughout the development lifecycle.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "VS Code",
      "Linux",
      "npm",
      "Swagger",
    ],
  },
  {
    number: "06",
    title: "Real-Time & Integrations",
    description:
      "Building interactive systems, communication features and external integrations.",
    skills: [
      "Socket.IO",
      "WebSockets",
      "WebRTC",
      "Firebase",
      "FCM",
      "OAuth",
      "Google Authentication",
      "API Integration",
    ],
  },
];

const currentlyLearning = [
  {
    title: "Advanced Backend Engineering",
    skills: [
      "NestJS Architecture",
      "Advanced API Design",
      "Microservices",
      "Scalable Backend Systems",
    ],
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "Problem Solving",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "CI/CD",
      "Deployment",
      "Linux Administration",
      "Docker",
      "Infrastructure",
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning Fundamentals",
      "AI Integration",
      "LLMs",
    ],
  },
  {
    title: "3D Web & Creative Development",
    skills: [
      "Three.js",
      "React Three Fiber",
      "Drei",
      "GSAP",
      "3D Web Experiences",
    ],
  },
  {
    title: "Mobile Development",
    skills: [
      "Flutter",
      "Dart",
      "Cross-Platform Development",
    ],
  },
];

/**
 * Devicon technology logo slugs.
 * Concepts without official technology logos are intentionally omitted.
 */
const skillIcons: Record<string, string> = {
  JavaScript: "javascript/javascript-original",
  TypeScript: "typescript/typescript-original",
  "C++": "cplusplus/cplusplus-original",
  HTML5: "html5/html5-original",
  CSS3: "css3/css3-original",

  "React.js": "react/react-original",
  React: "react/react-original",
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
  AWS: "amazonwebservices/aws-original",

  Flutter: "flutter/flutter-original",
  Dart: "dart/dart-original",

  "Three.js": "threejs/threejs-original",
  "React Three Fiber": "react/react-original",
  Drei: "react/react-original",
  GSAP: "gsap/gsap-original",
};

/**
 * Technology badge with graceful text fallback
 * when a Devicon image is unavailable.
 */
function SkillBadge({ skill }: { skill: string }) {
  const [iconFailed, setIconFailed] = useState(false);

  const iconPath = skillIcons[skill];

  const iconUrl = iconPath
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${iconPath}.svg`
    : null;

  return (
    <span
      title={skill}
      className="group/badge inline-flex max-w-full items-center gap-2 border border-white/10 bg-white/[0.02] px-2.5 py-2 text-[10px] tracking-wide text-[#c4bdb2] transition-all duration-300 hover:border-[#a58e70]/50 hover:bg-[#a58e70]/[0.06] hover:text-[#e8e4dc]"
    >
      {iconUrl && !iconFailed ? (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.04] p-1">
          <img
            src={iconUrl}
            alt={`${skill} logo`}
            loading="lazy"
            className="h-4 w-4 object-contain transition-transform duration-300 group-hover/badge:scale-110"
            onError={() => setIconFailed(true)}
          />
        </span>
      ) : (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#a58e70]/10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a58e70]" />
        </span>
      )}

      <span className="whitespace-normal break-words">
        {skill}
      </span>
    </span>
  );
}

export default function SkillsSet() {
  return (
    <section
      id="skills-content"
      className="relative w-full py-8 text-[#e8e4dc] md:py-12"
    >
      <div className="mx-auto w-full max-w-4xl">

        {/* Section Header */}
        <div className="mb-12">
          <p className="mb-5 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a58e70]">
            <span className="h-px w-8 bg-[#a58e70]" />
            04 / TECHNICAL ARSENAL
          </p>

          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl xl:text-6xl">
            Tools of the
            <br />
            <span className="text-[#a58e70]">craft.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#a69d90]">
            Technologies, tools and engineering concepts I use,
            work with and continuously explore.
          </p>
        </div>

        {/* Core Skills */}
        <div>
          <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4">
            <h3 className="text-[11px] tracking-[0.22em] text-[#e8e4dc]">
              ENGINEERING TOOLKIT
            </h3>

            <span className="text-[9px] tracking-[0.15em] text-[#746d63]">
              CORE TECHNOLOGIES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-9">
            {skillGroups.map((group) => (
              <div key={group.number} className="group">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.2em] text-[#a58e70]">
                    {group.number}
                  </span>

                  <span className="h-px w-8 bg-[#a58e70]/40 transition-all duration-300 group-hover:w-14 group-hover:bg-[#a58e70]" />
                </div>

                <h4 className="text-lg font-medium tracking-tight md:text-xl">
                  {group.title}
                </h4>

                <p className="mt-2 max-w-lg text-xs leading-6 text-[#928b80] md:text-sm">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill} skill={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Exploring */}
        <div className="mt-20">
          <div className="mb-9">
            <p className="mb-5 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a58e70]">
              <span className="h-px w-8 bg-[#a58e70]" />
              BEYOND THE COMFORT ZONE
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Currently exploring
                <span className="text-[#a58e70]"> & learning.</span>
              </h3>

              <span className="inline-flex items-center gap-2 border border-[#a58e70]/20 bg-[#a58e70]/[0.06] px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a58e70]" />
                <span className="text-[8px] tracking-[0.15em] text-[#c4bdb2]">
                  IN PROGRESS
                </span>
              </span>
            </div>

            <p className="mt-4 max-w-lg text-xs leading-7 text-[#928b80] md:text-sm">
              Expanding my engineering knowledge, exploring new
              technologies and strengthening my fundamentals.
            </p>
          </div>

          {/* Learning Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {currentlyLearning.map((group, index) => (
              <article
                key={group.title}
                className="group relative overflow-hidden border border-white/10 bg-[#0c0a09]/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#a58e70]/40"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#a58e70]/0 blur-3xl transition-all duration-500 group-hover:bg-[#a58e70]/[0.08]" />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[9px] tracking-[0.2em] text-[#a58e70]">
                      LEARNING / 0{index + 1}
                    </span>

                    <span className="h-1.5 w-1.5 rounded-full bg-[#a58e70] transition-shadow group-hover:shadow-[0_0_10px_#a58e70]" />
                  </div>

                  <h4 className="text-base font-medium leading-snug text-[#e8e4dc]">
                    {group.title}
                  </h4>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="text-[8px] tracking-[0.15em] text-[#746d63]">
                      CONTINUOUS DEVELOPMENT
                    </span>

                    <span className="h-px w-6 bg-[#a58e70]/40 transition-all duration-300 group-hover:w-10 group-hover:bg-[#a58e70]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Engineering Philosophy */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="max-w-2xl text-lg font-light leading-8 text-[#c4bdb2] md:text-2xl md:leading-[1.6]">
            "The goal isn't to know every technology.
            It's to{" "}
            <span className="text-[#a58e70]">
              understand the fundamentals,
            </span>{" "}
            build meaningful things and never stop learning."
          </p>
        </div>

      </div>
    </section>
  );
}
