
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Scene from "@/components/component/three/scene";
import {
  ArrowDown,
  ArrowUpRight,

  Mail,
  Code2,
  Terminal,
  Briefcase,
} from "lucide-react";

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "C++",
  "Git",
  "Three.js",
];

const projects = [
  {
    number: "01",
    name: "Rishta Nagar",
    category: "FULL-STACK PRODUCT",
    description:
      "A modern matrimonial platform featuring profile discovery, real-time messaging, authentication, subscriptions, AI-powered bios and an administrative ecosystem.",
    stack: ["Next.js", "NestJS", "MongoDB", "Socket.IO"],
    href: "https://rishtanagar.com",
  },
  {
    number: "02",
    name: "Acendra",
    category: "COMMUNICATION PLATFORM",
    description:
      "A modern communication platform built around real-time interactions, authentication, messaging and scalable backend services.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "WebRTC"],
    href: "#",
  },
  {
    number: "03",
    name: "Creative Experiments",
    category: "EXPLORATION & ENGINEERING",
    description:
      "Experiments with interactive interfaces, animations, 3D web experiences, modern frontend architecture and creative development.",
    stack: ["React", "Three.js", "GSAP", "TypeScript"],
    href: "https://github.com",
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: Briefcase,
  },
  {
    label: "Email",
    href: "mailto:your-email@example.com",
    icon: Mail,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export default function PortfolioExperience() {
  return (
    <main className="museum">
      {/* ================= NAVIGATION ================= */}
      <nav className="nav">
        <a href="#home" className="logo" aria-label="Zayan Waris home">
          ZW<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#projects">WORK</a>
          <a href="#skills">STACK</a>
          <a href="#contact">CONTACT</a>
        </div>

        <div className="availability">
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="room hero" id="home">
        <div className="hero-background">
          <div className="glow" />
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="grid-overlay" />
        </div>

        {/* Three.js background scene */}
        <Scene />

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="hero-top"
          >
            <span>SOFTWARE ENGINEER / FULL-STACK DEVELOPER</span>
            <span>LAHORE, PAKISTAN</span>
          </motion.div>

          {/* Central portrait */}
          <motion.div
            className="portrait-container"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          >
            <div className="portrait-placeholder">
              <div className="portrait-ring" />

              <Image
                src="/images/zayan.png"
                alt="Portrait of Zayan Waris"
                fill
                priority
                className="portrait"
                sizes="(max-width: 768px) 75vw, 420px"
              />
            </div>

            <div className="portrait-caption">
              <span>THE DEVELOPER</span>
              <span>SOFTWARE ENGINEERING</span>
            </div>
          </motion.div>

          {/* Main title */}
          <motion.div
            className="hero-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <h1>
              ZAYAN
              <br />
              <span>WARIS</span>
            </h1>

            <p>
              I build digital experiences
              <br />
              where logic meets creativity.
            </p>
          </motion.div>

          <motion.a
            href="#about"
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </motion.a>

          <span className="hero-index">01 — 05</span>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="room about" id="about">
        <div className="section-number">02 / ABOUT</div>

        <motion.div
          className="about-content"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">A LITTLE ABOUT MYSELF</p>

          <h2>
            Engineering
            <span> the future,</span>
            <br />
            one experience
            <br />
            at a time.
          </h2>

          <p className="about-description">
            I'm a Software Engineering student and full-stack developer
            passionate about building meaningful digital products,
            scalable systems and interactive experiences. I enjoy
            turning complex problems into simple, elegant solutions.
          </p>

          <div className="about-stats">
            <div>
              <span className="stat-number">03+</span>
              <span className="stat-label">PROJECTS</span>
            </div>

            <div>
              <span className="stat-number">FULL</span>
              <span className="stat-label">STACK DEVELOPMENT</span>
            </div>

            <div>
              <span className="stat-number">∞</span>
              <span className="stat-label">CURIOSITY</span>
            </div>
          </div>
        </motion.div>

        <div className="section-bottom">
          <span>CURIOUS BY NATURE</span>
          <span>BUILT WITH PURPOSE</span>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="room projects" id="projects">
        <div className="section-number">03 / SELECTED WORK</div>

        <div className="projects-content">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">THE DIGITAL EXHIBITION</p>
            <h2>
              Things I've
              <br />
              built<span>.</span>
            </h2>
          </motion.div>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.a
                key={project.number}
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="project-item"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="project-number">{project.number}</span>

                <div className="project-details">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <ArrowUpRight className="project-arrow" size={24} />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="room skills" id="skills">
        <div className="section-number">04 / TOOLKIT</div>

        <motion.div
          className="skills-content"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">TOOLS OF THE TRADE</p>
          <h2>
            My playground<span>.</span>
          </h2>

          <p className="skills-description">
            Technologies I use to transform ideas into reliable,
            scalable and interactive digital products.
          </p>

          <div className="skill-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                className="skill"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="room contact" id="contact">
        <div className="section-number">05 / LET'S CONNECT</div>

        <motion.div
          className="contact-content"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">HAVE SOMETHING IN MIND?</p>

          <h2>
            Let's build
            <br />
            <span>something</span>
            <br />
            remarkable<span className="contact-dot">.</span>
          </h2>

          <p className="contact-description">
            Have an idea, opportunity or project? I'd love to hear
            about it. Let's create something meaningful together.
          </p>

          <a href="mailto:your-email@example.com" className="contact-button">
            GET IN TOUCH <ArrowUpRight size={16} />
          </a>

          <div className="social-links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
              >
                <Icon size={18} />
                <span>{label}</span>
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </motion.div>

        <footer className="footer">
          <span>© ZAYAN WARIS</span>
          <span>DESIGNED & DEVELOPED BY ME</span>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </section>
    </main>
  );
}
