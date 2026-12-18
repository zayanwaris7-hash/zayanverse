"use client";

import { GithubIcon } from "../brand-icons";
import { profile, projects } from "../data";
import { useOS } from "../os-provider";

export function GithubApp() {
  const { playClick } = useOS();

  return (
    <div className="flex flex-col gap-4 p-5">
      <header className="flex items-center gap-3">
        <GithubIcon className="size-8" />
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            GitHub
          </p>
          <h3 className="font-display text-2xl">zayanwaris7-hash</h3>
        </div>
      </header>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playClick()}
        className="bevel-out rounded-sm border-2 border-border bg-primary px-4 py-2 text-center text-sm font-bold text-primary-foreground"
      >
        Open GitHub profile ↗
      </a>
      <section className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Project repositories
        </p>
        <ul className="flex flex-col gap-2">
          {projects.filter((project) => project.github).map((project) => (
            <li key={project.name} className="bevel-out rounded-sm border-2 border-border p-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick()}
                className="flex items-center justify-between gap-3 text-sm font-bold"
              >
                {project.name}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
