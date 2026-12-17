"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { motion, useDragControls, useMotionValue } from "framer-motion";
import { Minus, X } from "lucide-react";
import { appById, type AppId } from "./data";
import { useOS } from "./os-provider";

type OSWindowProps = {
  id: AppId;
  index: number;
  minimized: boolean;
  isMobile: boolean;
  bounds: Bounds;
  boundsRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
};

export type Bounds = { w: number; h: number };

const MARGIN = 12;
const ICON_COLUMN = 128;

function computeLayout(id: AppId, index: number, { w, h }: Bounds) {
  const app = appById[id];
  const width = Math.min(app.width, w - MARGIN * 2);
  const height = Math.min(app.height, h - MARGIN * 2);
  const cascade = (index % 5) * 28;
  const x = Math.max(MARGIN, Math.min(ICON_COLUMN + 24 + cascade, w - width - MARGIN));
  const y = Math.max(MARGIN, Math.min(18 + cascade, h - height - MARGIN));
  return { width, height, x, y };
}

export function OSWindow({ id, index, minimized, isMobile, bounds, boundsRef, children }: OSWindowProps) {
  const app = appById[id];
  const Icon = app.icon;
  const { focusedId, zIndexOf, focusApp, closeApp, minimizeApp } = useOS();
  const dragControls = useDragControls();
  const [layout] = useState(() => computeLayout(id, index, bounds));
  const x = useMotionValue(layout.x);
  const y = useMotionValue(layout.y);
  const isFocused = focusedId === id;

  useEffect(() => {
    if (isMobile || bounds.w === 0) return;
    x.set(Math.max(0, Math.min(x.get(), bounds.w - Math.min(layout.width, bounds.w))));
    y.set(Math.max(0, Math.min(y.get(), bounds.h - 40)));
  }, [isMobile, bounds.w, bounds.h, layout.width, x, y]);

  const titleBar = (
    <div
      onPointerDown={(e) => {
        if (!isMobile && (e.target as HTMLElement).closest("button") === null) {
          dragControls.start(e);
        }
      }}
      className={`flex h-9 shrink-0 select-none items-center justify-between gap-2 border-b-2 border-border px-2 ${
        isFocused ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      } ${isMobile ? "" : "cursor-grab active:cursor-grabbing"}`}
      style={{ touchAction: "none" }}
    >
      <div className="flex min-w-0 items-center gap-2">
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        <h2 className="truncate font-display text-sm leading-none tracking-wide">
          {app.title}
          <span className="ml-2 hidden font-mono text-[11px] opacity-70 sm:inline">{app.fileName}</span>
        </h2>
      </div>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => minimizeApp(id)}
          aria-label={`Minimize ${app.title}`}
          className="bevel-out flex size-6 items-center justify-center rounded-sm border border-border bg-card text-card-foreground transition-transform active:translate-y-px active:bevel-in"
        >
          <Minus className="size-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => closeApp(id)}
          aria-label={`Close ${app.title}`}
          className="bevel-out flex size-6 items-center justify-center rounded-sm border border-border bg-card text-card-foreground transition-transform hover:bg-destructive hover:text-input active:translate-y-px active:bevel-in"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  const body = (
    <div className="retro-scroll min-h-0 flex-1 overflow-y-auto bg-card text-card-foreground">{children}</div>
  );

  if (isMobile) {
    return (
      <motion.section
        role="dialog"
        aria-label={app.title}
        initial={{ y: "100%", opacity: 0.6 }}
        animate={minimized ? { y: "100%", opacity: 0 } : { y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 36 }}
        onPointerDown={() => focusApp(id)}
        style={{ zIndex: zIndexOf(id), pointerEvents: minimized ? "none" : "auto" }}
        aria-hidden={minimized}
        className="absolute inset-0 flex flex-col overflow-hidden border-2 border-border bg-card shadow-2xl"
      >
        {titleBar}
        {body}
      </motion.section>
    );
  }

  return (
    <motion.section
      role="dialog"
      aria-label={app.title}
      aria-hidden={minimized}
      drag
      dragListener={false}
      dragControls={dragControls}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={boundsRef}
      onPointerDown={() => focusApp(id)}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={minimized ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      style={{
        x,
        y,
        width: Math.min(layout.width, bounds.w - MARGIN * 2),
        height: Math.min(layout.height, bounds.h - MARGIN * 2),
        zIndex: zIndexOf(id),
        pointerEvents: minimized ? "none" : "auto",
        transformOrigin: "50% 100%",
      }}
      className={`absolute left-0 top-0 flex flex-col overflow-hidden rounded-md border-2 border-border bg-card ${
        isFocused
          ? "shadow-[6px_6px_0_0_rgb(0_0_0/0.45)]"
          : "shadow-[4px_4px_0_0_rgb(0_0_0/0.3)]"
      }`}
    >
      {titleBar}
      {body}
    </motion.section>
  );
}
