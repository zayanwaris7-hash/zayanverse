"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { AppId } from "./data";
import { useOS } from "./os-provider";
import { useIsMobile } from "./use-media-query";
import { DesktopIcons } from "./desktop-icons";
import { OSWindow, type Bounds } from "./os-window";
import { Taskbar } from "./taskbar";
import { AboutApp } from "./apps/about-app";
import { ProjectsApp } from "./apps/projects-app";
import { SkillsApp } from "./apps/skills-app";
import { ContactApp } from "./apps/contact-app";
import { ResumeApp } from "./apps/resume-app";
import { ExperienceApp } from "./apps/experience-app";
import { EducationApp } from "./apps/education-app";
import { GithubApp } from "./apps/github-app";

function AppContent({ id, isMobile }: { id: AppId; isMobile: boolean }) {
  switch (id) {
    case "about":
      return <AboutApp />;
    case "projects":
      return <ProjectsApp />;
    case "skills":
      return <SkillsApp />;
    case "contact":
      return <ContactApp />;
    case "resume":
      return <ResumeApp isMobile={isMobile} />;
    case "experience":
      return <ExperienceApp />;
    case "education":
      return <EducationApp />;
    case "github":
      return <GithubApp />;
  }
}

export function Desktop({ onRestart }: { onRestart: () => void }) {
  const { windows, openApp } = useOS();
  const isMobile = useIsMobile();
  const areaRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState<Bounds>({ w: 0, h: 0 });
  const openedOnce = useRef(false);

  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const measure = () => setBounds({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (openedOnce.current || bounds.w === 0) return;
    openedOnce.current = true;
    if (!window.matchMedia("(max-width: 767px)").matches) openApp("about");
  }, [bounds.w, openApp]);

  return (
    <div className="desktop-wallpaper flex size-full flex-col">
      <div ref={areaRef} className="relative min-h-0 flex-1 overflow-hidden">
        <div className="retro-scroll absolute inset-0 overflow-y-auto md:overflow-visible">
          <div className="flex flex-col gap-1 px-4 pt-5 md:hidden">
            <p className="font-display text-2xl text-foreground">
              ZayanVerse <span className="text-primary">OS</span>
            </p>
            <p className="text-xs text-foreground/60">Tap a program to open it.</p>
          </div>
          <DesktopIcons />
        </div>

        <p className="pointer-events-none absolute bottom-3 right-4 hidden font-display text-xs text-foreground/30 md:block">
          ZayanVerse OS v1.0 — drag windows by their title bar
        </p>

        {bounds.w > 0 && (
          <AnimatePresence>
            {windows.map((w, i) => (
              <OSWindow
                key={w.id}
                id={w.id}
                index={i}
                minimized={w.minimized}
                isMobile={isMobile}
                bounds={bounds}
                boundsRef={areaRef}
              >
                <AppContent id={w.id} isMobile={isMobile} />
              </OSWindow>
            ))}
          </AnimatePresence>
        )}
      </div>
      <Taskbar onRestart={onRestart} />
    </div>
  );
}
