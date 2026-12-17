"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Folder, FolderOpen, HardDrive } from "lucide-react";
import { GithubIcon } from "../brand-icons";
import { profile, projects, type ProjectFolder } from "../data";
import { useOS } from "../os-provider";

const folders: ("All" | ProjectFolder)[] = ["All", "Products", "APIs", "Tools"];

export function ProjectsApp() {
  const [folder, setFolder] = useState<(typeof folders)[number]>("All");
  const { playClick } = useOS();
  const visible = folder === "All" ? projects : projects.filter((p) => p.folder === folder);
  const path = folder === "All" ? "C:\\ZAYAN\\PROJECTS" : `C:\\ZAYAN\\PROJECTS\\${folder.toUpperCase()}`;

  return (
    <div className="flex h-full min-h-full flex-col">
      <div className="flex shrink-0 items-center gap-2 border-b-2 border-border bg-muted px-3 py-2">
        <span className="text-xs text-muted-foreground">Address</span>
        <div className="bevel-in flex min-w-0 flex-1 items-center gap-2 rounded-sm border border-border bg-input px-2 py-1 text-xs">
          <HardDrive className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{path}</span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <nav
          aria-label="Project folders"
          className="flex shrink-0 gap-1 overflow-x-auto border-b-2 border-border bg-muted/60 p-2 md:w-40 md:flex-col md:border-r-2 md:border-b-0"
        >
          {folders.map((f) => {
            const active = f === folder;
            const count = f === "All" ? projects.length : projects.filter((p) => p.folder === f).length;
            const FolderIcon = active ? FolderOpen : Folder;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  playClick();
                  setFolder(f);
                }}
                className={`flex shrink-0 items-center gap-2 rounded-sm px-2 py-1.5 text-left text-xs ${
                  active ? "bg-primary text-primary-foreground" : "hover:bg-card"
                }`}
              >
                <FolderIcon className="size-4" aria-hidden="true" />
                <span className="flex-1">{f}</span>
                <span className="opacity-70">{count}</span>
              </button>
            );
          })}
        </nav>

        <ul className="grid flex-1 content-start gap-3 p-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li
              key={project.name}
              className="bevel-out flex flex-col overflow-hidden rounded-sm border-2 border-border bg-card"
            >
              <div className="desktop-wallpaper relative flex h-28 items-center justify-center border-b-2 border-border">
                <div className="relative size-16 overflow-hidden rounded-sm bg-input p-2 shadow-[3px_3px_0_0_rgb(0_0_0/0.4)]">
                  <Image
                    src={project.logo}
                    alt={`${project.name} logo`}
                    fill
                    sizes="64px"
                    className="object-contain p-1.5"
                  />
                </div>
                <span className="absolute left-2 top-2 rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  {project.type}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-display text-lg leading-tight">{project.name}</h3>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {project.category}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-pretty">{project.description}</p>
                <ul className="flex flex-wrap gap-1" aria-label="Technologies">
                  {project.technologies.map((t) => (
                    <li key={t} className="rounded-sm border border-border/40 bg-muted px-1.5 py-0.5 text-[11px]">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-2 pt-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playClick()}
                      className="bevel-out inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border-2 border-border bg-primary px-2 py-1.5 text-xs font-bold text-primary-foreground active:bevel-in"
                    >
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                      Live
                      <span className="sr-only">: {project.name} (opens in new tab)</span>
                    </a>
                  )}
                  <a
                    href={project.github ?? profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playClick()}
                    className="bevel-out inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border-2 border-border bg-card px-2 py-1.5 text-xs font-bold active:bevel-in"
                  >
                    <GithubIcon className="size-3.5" aria-hidden="true" />
                    GitHub
                    <span className="sr-only">: {project.github ? project.name : "profile"} (opens in new tab)</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t-2 border-border bg-muted px-3 py-1.5 text-[11px] text-muted-foreground">
        <span>{visible.length} object(s)</span>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
          More on GitHub ↗
        </a>
      </div>
    </div>
  );
}
