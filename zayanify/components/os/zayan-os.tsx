"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OSProvider, useOS } from "./os-provider";
import { BootScreen } from "./boot-screen";
import { Desktop } from "./desktop";

const BOOT_KEY = "zayanverse-booted";
const subscribeNoop = () => () => {};

function Monitor() {
  const { scanlinesOn, toggleScanlines, resetDesktop } = useOS();
  const [mode, setMode] = useState<"auto" | "boot" | "desktop">("auto");
  const [session, setSession] = useState(0);
  const bootedThisTab = useSyncExternalStore(
    subscribeNoop,
    () => sessionStorage.getItem(BOOT_KEY) === "1",
    () => false,
  );
  const booted = mode === "desktop" || (mode === "auto" && bootedThisTab);

  const finishBoot = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, "1");
    setMode("desktop");
  }, []);

  const restart = useCallback(() => {
    resetDesktop();
    setSession((s) => s + 1);
    setMode("boot");
  }, [resetDesktop]);

  return (
    <div className="relative z-[1] flex h-dvh w-full items-center justify-center md:p-6 lg:p-8">
      <div className="flex size-full max-w-[1400px] flex-col rounded-none bg-bezel p-1.5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9),inset_0_1px_0_0_var(--bezel-edge)] md:rounded-[22px] md:p-4 md:pb-0">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-sm bg-screen shadow-[inset_0_0_0_2px_rgb(0_0_0/0.8),0_0_0_1px_var(--bezel-edge)] md:rounded-xl">
          <AnimatePresence mode="wait">
            {booted ? (
              <motion.div
                key={`desktop-${session}`}
                className="size-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Desktop onRestart={restart} />
              </motion.div>
            ) : (
              <BootScreen key={`boot-${session}`} onDone={finishBoot} />
            )}
          </AnimatePresence>

          <div aria-hidden="true" className="screen-glass pointer-events-none absolute inset-0 z-[300]" />
          {scanlinesOn && (
            <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 z-[301] opacity-60" />
          )}
        </div>

        <div className="hidden h-12 shrink-0 items-center justify-between px-2 md:flex">
          <span className="font-display text-sm tracking-[0.35em] text-foreground/40">ZAYANVERSE</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleScanlines}
              aria-pressed={scanlinesOn}
              className="flex items-center gap-2 rounded-sm px-2 py-1 text-[11px] uppercase tracking-[0.2em] text-foreground/50 transition-colors hover:text-foreground"
            >
              <span
                className={`block h-2.5 w-5 rounded-full border border-foreground/40 p-px transition-colors ${scanlinesOn ? "bg-primary/60" : ""}`}
                aria-hidden="true"
              >
                <span
                  className={`block size-1.5 rounded-full bg-foreground transition-transform ${scanlinesOn ? "translate-x-2.5" : ""}`}
                />
              </span>
              Scanlines
            </button>
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-foreground/40">
              <span className="size-2 rounded-full bg-led shadow-[0_0_8px_2px_var(--led)]" aria-hidden="true" />
              Power
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ZayanOS() {
  return (
    <OSProvider>
      <main className="h-dvh w-full">
        <h1 className="sr-only">Zayan Waris — Software Engineer portfolio (ZayanVerse OS)</h1>
        <Monitor />
      </main>
    </OSProvider>
  );
}
