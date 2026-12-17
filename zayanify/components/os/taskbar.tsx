"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { appById } from "./data";
import { useOS } from "./os-provider";
import { StartMenu } from "./start-menu";

function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time
      dateTime={now?.toISOString()}
      className="bevel-in flex h-8 min-w-16 items-center justify-center rounded-sm border border-border bg-muted px-2 text-xs tabular-nums"
      suppressHydrationWarning
    >
      {now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--"}
    </time>
  );
}

export function Taskbar({ onRestart }: { onRestart: () => void }) {
  const { windows, focusedId, toggleFromTaskbar, soundOn, toggleSound } = useOS();

  return (
    <footer className="relative z-[200] flex h-12 shrink-0 items-center gap-2 border-t-2 border-border bg-card px-2 text-card-foreground">
      <StartMenu onRestart={onRestart} />

      <div className="h-7 w-px bg-border/30" aria-hidden="true" />

      <ul className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto" aria-label="Open windows">
        {windows.map((w) => {
          const app = appById[w.id];
          const Icon = app.icon;
          const active = focusedId === w.id && !w.minimized;
          return (
            <li key={w.id} className="shrink-0">
              <button
                type="button"
                onClick={() => toggleFromTaskbar(w.id)}
                aria-pressed={active}
                aria-label={`${app.title}${w.minimized ? " (minimized)" : ""}`}
                className={`flex h-8 items-center gap-2 rounded-sm border-2 border-border px-2.5 text-xs font-bold ${
                  active ? "bevel-in bg-muted" : "bevel-out bg-card"
                } ${w.minimized ? "opacity-70" : ""}`}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                <span className="hidden max-w-28 truncate sm:inline">{app.title}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
        title={soundOn ? "Sound on" : "Sound off"}
        className="flex size-8 shrink-0 items-center justify-center rounded-sm hover:bg-muted"
      >
        {soundOn ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
      </button>

      <Clock />
    </footer>
  );
}
