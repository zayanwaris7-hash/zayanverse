"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { detectQualityProfile, type QualityProfile } from "./quality";

const UniverseScene = dynamic(() => import("./universe-scene"), {
  ssr: false,
  loading: () => <UniverseLoading />,
});

type Location = "earth" | "skills" | "projects" | "career" | "contact";

function UniverseLoading() {
  return (
    <div className="universe-loading" role="status">
      <span>CALIBRATING UNIVERSE</span>
    </div>
  );
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

const locations: { id: Location; label: string }[] = [
  { id: "earth", label: "Earth" },
  { id: "skills", label: "Technology" },
  { id: "projects", label: "Projects" },
  { id: "career", label: "Career" },
  { id: "contact", label: "Contact" },
];

export function UniverseExperience() {
  const [entered, setEntered] = useState(false);
  const [location, setLocation] = useState<Location>("earth");
  const [journeyLabel, setJourneyLabel] = useState("EARTH");
  const progressRef = useRef(0);
  const shellRef = useRef<HTMLElement>(null);
  const [quality, setQuality] = useState<QualityProfile>(() => detectQualityProfile());
  const [computerMode, setComputerMode] = useState(false);
  const [computerAvailable, setComputerAvailable] = useState(false);
  const [debug, setDebug] = useState({
    progress: 0,
    stage: "EARTH",
    camera: "0, 0, 8",
    target: "0, 0, 0",
    earth: "0, 0, 0",
    earthScale: "1",
    shellHeight: 0,
    listening: false,
  });
  const [canRender] = useState(() =>
    typeof window === "undefined" ? true : supportsWebGL(),
  );

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const shell = shellRef.current;
      if (!shell) return;
      const bounds = shell.getBoundingClientRect();
      const travel = Math.max(1, bounds.height - window.innerHeight);
      const progress = THREE_CLAMP((-bounds.top) / travel, 0, 1);
      progressRef.current = progress;
      const stage =
        progress < 0.34
          ? "EARTH"
          : progress < 0.58
            ? "PAKISTAN"
            : progress < 0.82
              ? "LAHORE"
              : "MY UNIVERSE";
      setDebug((current) => ({
        ...current,
        progress,
        stage,
        shellHeight: shell.offsetHeight,
        listening: true,
      }));
      const nextEntered = progress > 0.035;
      setEntered((current) => (current === nextEntered ? current : nextEntered));
      setComputerAvailable((current) => (current === progress >= 0.97 ? current : progress >= 0.97));

      const nextLabel =
        progress < 0.34
          ? "EARTH"
          : progress < 0.58
            ? "PAKISTAN"
            : progress < 0.82
              ? "LAHORE"
              : "MY UNIVERSE";
      setJourneyLabel((current) => (current === nextLabel ? current : nextLabel));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    const onCameraDebug = (event: Event) => {
      const detail = (event as CustomEvent<{ camera: string; target: string; earth: string; earthScale: string }>).detail;
      setDebug((current) => ({
        ...current,
        camera: detail.camera,
        target: detail.target,
        earth: detail.earth,
        earthScale: detail.earthScale,
      }));
    };
    window.addEventListener("zzayan-camera-debug", onCameraDebug);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("zzayan-camera-debug", onCameraDebug);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const enterUniverse = () => {
    const shell = shellRef.current;
    if (!shell) return;
    const bounds = shell.getBoundingClientRect();
    const travel = Math.max(1, bounds.height - window.innerHeight);
    window.scrollTo({
      top: window.scrollY + bounds.top + travel * 0.09,
      behavior: "smooth",
    });
  };

  const navigateToLocation = (nextLocation: Location) => {
    setLocation(nextLocation);
    const progressByLocation: Record<Location, number> = {
      earth: 0.12,
      skills: 0.42,
      projects: 0.62,
      career: 0.76,
      contact: 0.88,
    };
    const shell = shellRef.current;
    if (!shell) return;
    const bounds = shell.getBoundingClientRect();
    const travel = Math.max(1, bounds.height - window.innerHeight);
    window.scrollTo({
      top: window.scrollY + bounds.top + travel * progressByLocation[nextLocation],
      behavior: "smooth",
    });
  };

  if (!canRender) {
    return (
      <main className="universe-fallback">
        <div>
          <p>ZAYANVERSE</p>
          <h1>Software Engineer | Full-Stack Developer | AI/ML Enthusiast</h1>
          <p>Interactive 3D rendering is unavailable on this device.</p>
          <a href="/desktop">Enter portfolio desktop</a>
        </div>
      </main>
    );
  }

  return (
    <main ref={shellRef} className="universe-shell">
      <div className="universe-stage">
        <UniverseScene
          entered={entered}
          location={location}
          progressRef={progressRef}
          quality={quality}
          computerMode={computerMode}
        />

        {process.env.NODE_ENV === "development" && (
          <aside className="universe-debug" aria-label="Universe scroll debug">
            <b>Journey debug</b>
            <span>progress: {debug.progress.toFixed(3)}</span>
            <span>stage: {debug.stage}</span>
            <span>camera: {debug.camera}</span>
            <span>target: {debug.target}</span>
            <span>earth rotation: {debug.earth}</span>
            <span>earth scale: {debug.earthScale}</span>
            <span>shell height: {debug.shellHeight}px</span>
            <span>listener: {debug.listening ? "active" : "inactive"}</span>
          </aside>
        )}

        <AnimatePresence>
          {!entered && (
            <motion.section
              className="landing-copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
              transition={{ duration: 1 }}
            >
            <p className="landing-kicker">INTERACTIVE DEVELOPER UNIVERSE</p>
            <h1>ZZAYANVERSE</h1>
            <p className="landing-role">
              Software Engineer <span>|</span> Full-Stack Developer <span>|</span> AI/ML Enthusiast
            </p>
            <p className="landing-intro">
              I build reliable, scalable and meaningful digital products across frontend,
              backend and interactive experiences.
            </p>
            <button type="button" className="enter-button" onClick={enterUniverse}>
              ENTER MY UNIVERSE
            </button>
              <div className="scroll-cue" aria-hidden="true">
                <span>SCROLL TO TRAVEL</span>
                <i />
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {entered && (
          <motion.nav
            className="location-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            aria-label="Universe locations"
          >
            {locations.map((item) => (
              <button
                type="button"
                key={item.id}
                className={location === item.id ? "active" : ""}
                aria-pressed={location === item.id}
                onClick={() => navigateToLocation(item.id)}
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        )}

        {entered && (
          <div className="universe-controls">
            <label>
              Quality
              <select
                value={quality}
                onChange={(event) => setQuality(event.target.value as QualityProfile)}
              >
                <option value="high">High</option>
                <option value="balanced">Balanced</option>
                <option value="low">Low</option>
              </select>
            </label>
            {computerAvailable && (
              <button type="button" onClick={() => setComputerMode((current) => !current)}>
                {computerMode ? "Exit computer" : "Interact"}
              </button>
            )}
          </div>
        )}

        {entered && (
          <motion.aside
            className="location-label"
            key={journeyLabel}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span>{journeyLabel === "EARTH" ? "ORIGIN" : "APPROACHING"}</span>
            {journeyLabel}
          </motion.aside>
        )}
      </div>
    </main>
  );
}

function THREE_CLAMP(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
