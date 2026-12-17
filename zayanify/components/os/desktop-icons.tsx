"use client";

import { motion } from "framer-motion";
import { apps } from "./data";
import { useOS } from "./os-provider";

export function DesktopIcons() {
  const { openApp, windows } = useOS();

  return (
    <nav aria-label="Desktop" className="relative z-[1] h-full">
      <ul className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:flex md:h-full md:w-32 md:flex-col md:flex-wrap md:content-start md:gap-2 md:p-3">
        {apps.map((app, i) => {
          const Icon = app.icon;
          const isOpen = windows.some((w) => w.id === app.id);
          return (
            <motion.li
              key={app.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.06, duration: 0.3, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={() => openApp(app.id)}
                className="group flex w-full items-center gap-3 rounded-sm border-2 border-border bg-card p-3 text-left text-card-foreground shadow-[3px_3px_0_0_rgb(0_0_0/0.45)] transition-transform active:translate-x-px active:translate-y-px md:flex-col md:gap-1.5 md:border-0 md:bg-transparent md:p-2 md:text-center md:text-foreground md:shadow-none"
              >
                <span className="bevel-out relative flex size-11 shrink-0 items-center justify-center rounded-sm border-2 border-border bg-card text-card-foreground transition-colors group-hover:bg-primary group-focus-visible:bg-primary md:size-12">
                  <Icon className="size-5 md:size-6" aria-hidden="true" />
                  {isOpen && (
                    <span className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-primary ring-1 ring-border" aria-hidden="true" />
                  )}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-sm leading-tight md:rounded-sm md:px-1 md:text-xs md:[text-shadow:1px_1px_0_rgb(0_0_0)] md:group-hover:bg-primary md:group-hover:text-primary-foreground md:group-hover:[text-shadow:none]">
                    {app.title}
                  </span>
                  <span className="text-xs text-muted-foreground md:hidden">{app.blurb}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}
