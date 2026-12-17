"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const BOOT_DURATION = 1500;

const lines = [
  "ZAYANVERSE BIOS (C) 2026 Zayan Waris",
  "CPU: Full-Stack Engine @ 4.20GHz ........ OK",
  "Memory test: 640K curiosity ............. OK",
  "Mounting C:\\ZAYAN\\PROJECTS ............... OK",
  "Starting ZayanVerse OS v1.0",
];

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const doneRef = useRef(false);
  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    const step = BOOT_DURATION / (lines.length + 1);
    const timers = lines.map((_, i) =>
      window.setTimeout(() => setVisibleLines(i + 1), step * (i + 0.5)),
    );
    const done = window.setTimeout(() => finish(), BOOT_DURATION);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") finish();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(done);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  return (
    <motion.div
      key="boot"
      role="status"
      aria-live="polite"
      aria-label="ZayanVerse OS is booting"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "brightness(2.2)" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute inset-0 z-50 flex flex-col justify-between bg-screen p-5 font-mono text-xs text-foreground md:p-10 md:text-sm"
    >
      <div className="flex flex-col gap-1.5">
        {lines.slice(0, visibleLines).map((line, i) => (
          <p
            key={line}
            className={i === lines.length - 1 ? "text-primary" : "text-foreground/80"}
          >
            {line}
          </p>
        ))}
        <span aria-hidden="true" className="mt-1 inline-block h-4 w-2 animate-pulse bg-primary" />
      </div>

      <div className="flex flex-col items-center gap-6 pb-6">
        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-3xl tracking-wide text-foreground md:text-5xl">
            ZayanVerse <span className="text-primary">OS</span>
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">
            v1.0 — Loading...
          </p>
        </div>

        <div className="h-3 w-64 max-w-full border border-foreground/40 p-0.5">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: BOOT_DURATION / 1000, ease: "linear" }}
          />
        </div>

        <button
          type="button"
          onClick={() => finish()}
          className="border border-foreground/30 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-foreground/80 transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Skip ›
        </button>
      </div>
    </motion.div>
  );
}
