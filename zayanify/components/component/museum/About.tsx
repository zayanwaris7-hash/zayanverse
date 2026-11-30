
"use client";

const expertise = [
  {
    number: "01",
    title: "Frontend Engineering",
    description: "Building responsive, accessible and interactive web applications.",
    technologies: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    number: "02",
    title: "Backend Engineering",
    description: "Developing scalable APIs, authentication systems and backend architectures.",
    technologies: "Node.js · NestJS · Express · REST APIs",
  },
  {
    number: "03",
    title: "Database & Systems",
    description: "Designing data models and managing reliable application infrastructure.",
    technologies: "PostgreSQL · MySQL · MongoDB · Redis",
  },
];

const details = [
  { label: "EDUCATION", value: "Software Engineering" },
  { label: "ROLE", value: "Full-Stack Developer" },
  { label: "FOCUS", value: "Web & Backend Engineering" },
  { label: "LOCATION", value: "Lahore, Pakistan" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 py-28 text-[#e8e4dc] md:px-16 lg:px-[9%]"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* Section Header */}
        <div className="mb-16">
          <p className="mb-6 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a58e70]">
            <span className="h-px w-8 bg-[#a58e70]" />
            01 / ABOUT
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Engineering digital
            <br />
            experiences with
            <span className="text-[#a58e70]"> purpose.</span>
          </h2>
        </div>

        {/* Introduction */}
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">

          <div>
            <p className="mb-6 text-xs font-medium tracking-[0.2em] text-[#a58e70]">
              THE PERSON BEHIND THE CODE
            </p>

            <div className="max-w-2xl space-y-5 text-sm leading-8 text-[#a69d90] md:text-base">
              <p>
                I'm <span className="font-medium text-[#e8e4dc]">Zayan Waris</span>,
                a Software Engineering student and full-stack developer
                interested in building reliable, scalable and meaningful
                software products.
              </p>

              <p>
                My work spans frontend and backend engineering, from
                developing intuitive interfaces with React and Next.js
                to designing APIs, authentication systems and database
                architectures with Node.js and NestJS.
              </p>

              <p>
                I've contributed to real-world products including
                <span className="text-[#e8e4dc]"> Rishta Nagar </span>
                and <span className="text-[#e8e4dc]">Acendra</span>.
                These experiences have strengthened my understanding
                of product development, problem-solving and writing
                maintainable code.
              </p>

              <p>
                I believe great software comes from combining strong
                engineering fundamentals, thoughtful design and
                continuous improvement.
              </p>
            </div>

            {/* Profile Details */}
            <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/10 pt-8 sm:grid-cols-2">
              {details.map((item) => (
                <div key={item.label}>
                  <p className="mb-2 text-[9px] tracking-[0.2em] text-[#746d63]">
                    {item.label}
                  </p>
                  <p className="text-sm text-[#d6d0c5]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group mt-10 inline-flex items-center gap-5 border-b border-[#a58e70]/50 pb-3 text-xs tracking-[0.2em] text-[#e8e4dc] transition hover:border-[#e8e4dc]"
            >
              VIEW MY RESUME
              <span className="text-[#a58e70] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>

          {/* Technical Expertise */}
          <div>
            <p className="mb-8 text-[10px] tracking-[0.3em] text-[#a58e70]">
              TECHNICAL EXPERTISE
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {expertise.map((item) => (
                <div key={item.number} className="py-7">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.2em] text-[#746d63]">
                      {item.number}
                    </span>
                    <span className="h-px w-8 bg-[#a58e70]/50" />
                  </div>

                  <h3 className="text-xl font-medium text-[#e8e4dc]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#928b80]">
                    {item.description}
                  </p>

                  <p className="mt-4 text-[10px] leading-6 tracking-wide text-[#a58e70]">
                    {item.technologies}
                  </p>
                </div>
              ))}
            </div>

            {/* Current Focus */}
            <div className="mt-8 flex items-start gap-4">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#a58e70]" />

              <div>
                <p className="text-[10px] tracking-[0.2em] text-[#a58e70]">
                  CURRENTLY FOCUSED ON
                </p>
                <p className="mt-3 text-sm leading-7 text-[#a69d90]">
                  Advanced backend engineering, system design,
                  cloud technologies and AI-driven applications.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
