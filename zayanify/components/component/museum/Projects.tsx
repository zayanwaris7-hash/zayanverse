
"use client";

import Image from "next/image";



const projects = [
  {
    number: "01",
    name: "Rishta Nagar",
    category: "PROFESSIONAL EXPERIENCE",
    description:
      "A production matrimonial platform featuring profile discovery, real-time chat, authentication, payment integration and administrative tools.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Socket.IO",
    ],
    logo: "/projects/rishta-nagar.png",
    href: "https://rishtanagar.com/",
    type: "Production Platform",
  },
  {
    number: "02",
    name: "C1 Services",
    category: "COMPANY WEBSITE",
    description:
      "A professional company website showcasing C1 Services' digital presence and services.",
    technologies: [
      "Web Development",
      "Frontend",
      "Responsive Design",
    ],
    logo: "/projects/c1.png",
    href: "https://www.c1services.com.au/",
    type: "Company Website",
  },
  {
    number: "03",
    name: "Acendra",
    category: "FULL-STACK APPLICATION",
    description:
      "A communication platform with OTP-based authentication, real-time features, WebRTC integration and billing functionality.",
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "React",
      "Redis",
      "WebRTC",
    ],
    logo: "/projects/acendra.png",
    href: "https://github.com/zayanwaris7-hash/Acendra.git",
    type: "Communication Platform",
  },
  {
    number: "04",
    name: "Control1 Security API",
    category: "BACKEND ENGINEERING",
    description:
      "Backend API infrastructure supporting Control1 Security's digital services and application integrations.",
    technologies: [
      "Backend",
      "REST API",
      "API Integration",
    ],
    logo: "/projects/c1.png",
    href: "https://api.control1security.com.au/",
    type: "Backend API",
  },
  {
    number: "05",
    name: "Rishta Nagar API",
    category: "BACKEND ENGINEERING",
    description:
      "Backend API powering application services, frontend integrations and core platform functionality for Rishta Nagar.",
    technologies: [
      "NestJS",
      "Node.js",
      "REST API",
      "PostgreSQL",
      "MongoDB",
      "Redis",
    ],
    logo: "/projects/rishta-nagar.png",
    href: "https://api.rishtanagar.com/",
    type: "Backend API",
  },
  {
    number: "06",
    name: "BrowserCodeApp",
    category: "DEVELOPER TOOL",
    description:
      "An online code compiler with Docker-powered isolated execution environments and server-side input/output handling.",
    technologies: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "Docker",
    ],
    logo: "/projects/browser-code.svg",
    href: "https://zayanwaris7-hash.github.io/BrowserCodeApp/",
    type: "Online Code Compiler",
  },
  {
    number: "07",
    name: "FullStack Ecommerce",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A full-stack e-commerce application with frontend and backend integration, application state management and core shopping functionality.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
    ],
    logo: "/projects/logo-stacked.svg",
    href: "https://github.com/zayanwaris7-hash/FullStack-Ecommerce-WebApp.git",
    type: "E-commerce Application",
  },
];



export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen px-6 py-32 text-[#e8e4dc] md:px-16 lg:px-[9%]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-20">
          <p className="mb-6 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a58e70]">
            <span className="h-px w-8 bg-[#a58e70]" />
            02 / SELECTED WORK
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Things I've
            <br />
            <span className="text-[#a58e70]">built.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#a69d90] md:text-base">
            A collection of products, experiments and engineering
            experiences I've contributed to.
          </p>
        </div>

        {/* Projects */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group grid gap-8 py-10 transition-colors duration-300 md:grid-cols-[100px_1fr_auto] md:items-center md:gap-12"
            >
              {/* Clickable Project Logo */}
              <div className="flex items-center">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#15120f] transition duration-500 group-hover:border-[#a58e70]/60 group-hover:scale-105"
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      fill
                      sizes="80px"
                      className="object-contain p-3"
                    />
                  </a>
                ) : (
                  <div
                    className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#15120f] transition duration-500 group-hover:border-[#a58e70]/60 group-hover:scale-105"
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      fill
                      sizes="80px"
                      className="object-contain p-3"
                    />
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-4">
                  <span className="text-[10px] tracking-[0.2em] text-[#a58e70]">
                    EXHIBIT {project.number}
                  </span>

                  <span className="text-[9px] tracking-[0.15em] text-[#746d63]">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#c4b39b] md:text-3xl">
                  {project.name}
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-[#928b80]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-3 py-1.5 text-[9px] tracking-wide text-[#a69d90]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Link */}
              <div className="flex items-center md:justify-end">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#a58e70] transition hover:text-[#e8e4dc]"
                  >
                    EXPLORE
                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.2em] text-[#746d63]">
            A CONTINUOUS JOURNEY OF BUILDING
          </p>

          <a
            href="https://github.com/zayanwaris7-hash"
            target="_blank"
            rel="noreferrer"
            className="text-xs tracking-widest text-[#a58e70] transition hover:text-[#e8e4dc]"
          >
            MORE ON GITHUB ↗
          </a>
        </div>
      </div>
    </section>
  );
}
