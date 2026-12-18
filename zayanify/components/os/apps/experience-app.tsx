"use client";

import { projects } from "../data";
import { useOS } from "../os-provider";

export function ExperienceApp() {
  const { playClick } = useOS();
  const professional = projects.filter(
    (project) => project.category === "Professional Experience",
  );

  return (
    <div className="flex flex-col gap-4 p-5">
      <header>
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Professional experience
        </p>
        <h3 className="font-display text-2xl">Selected contributions</h3>
      </header>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Zayan has contributed to real-world products and backend systems. Employer names,
        dates and role titles are not included in the existing portfolio and are not
        inferred here.
      </p>
      <div className="flex flex-col gap-3">
        {professional.map((project) => (
          <article
            key={project.name}
            className="bevel-out flex flex-col gap-2 rounded-sm border-2 border-border p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-lg">{project.name}</h4>
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {project.category}
                </p>
              </div>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClick()}
                  className="bevel-out border-2 border-border px-2 py-1 text-xs font-bold"
                >
                  Live ↗
                </a>
              )}
            </div>
            <p className="text-sm leading-relaxed">{project.description}</p>
            <p className="text-xs text-muted-foreground">{project.technologies.join(" · ")}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
