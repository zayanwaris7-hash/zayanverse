"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Power, ScanLine } from "lucide-react";
import { apps, profile } from "./data";
import { useOS } from "./os-provider";
import { GithubIcon } from "./brand-icons";

export function StartMenu({ onRestart }: { onRestart: () => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { openApp, playClick, scanlinesOn, toggleScanlines } = useOS();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const itemClass =
    "flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-none";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="start-menu"
        onClick={() => {
          playClick();
          setOpen((v) => !v);
        }}
        className={`flex h-8 items-center gap-2 rounded-sm border-2 border-border px-3 font-display text-sm ${
          open ? "bevel-in bg-muted" : "bevel-out bg-primary text-primary-foreground"
        }`}
      >
        <span className="grid size-3.5 grid-cols-2 gap-px" aria-hidden="true">
          <span className="bg-card-foreground" />
          <span className="bg-card-foreground/60" />
          <span className="bg-card-foreground/60" />
          <span className="bg-card-foreground" />
        </span>
        Start
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="start-menu"
            role="menu"
            aria-label="Start menu"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-11 left-0 flex w-64 overflow-hidden rounded-sm border-2 border-border bg-card shadow-[5px_5px_0_0_rgb(0_0_0/0.45)]"
          >
            <div className="flex w-8 shrink-0 items-end justify-center bg-primary pb-3">
              <span className="rotate-180 font-display text-sm tracking-widest text-primary-foreground [writing-mode:vertical-rl]">
                ZayanVerse OS
              </span>
            </div>
            <div className="flex flex-1 flex-col py-1">
              {apps.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpen(false);
                      openApp(app.id);
                    }}
                    className={itemClass}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {app.title}
                  </button>
                );
              })}
              <div className="my-1 h-px bg-border/30" role="separator" />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => {
                  playClick();
                  setOpen(false);
                }}
                className={itemClass}
              >
                <GithubIcon className="size-4" />
                GitHub ↗
              </a>
              <button
                type="button"
                role="menuitemcheckbox"
                aria-checked={scanlinesOn}
                onClick={toggleScanlines}
                className={itemClass}
              >
                <ScanLine className="size-4" aria-hidden="true" />
                Scanlines: {scanlinesOn ? "On" : "Off"}
              </button>
              <div className="my-1 h-px bg-border/30" role="separator" />
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onRestart();
                }}
                className={itemClass}
              >
                <Power className="size-4" aria-hidden="true" />
                Restart
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
