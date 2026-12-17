"use client";

import Image from "next/image";
import { FileText, MapPin, Mail } from "lucide-react";
import { aboutDetails, aboutParagraphs, currentFocus, expertise, profile } from "../data";
import { useOS } from "../os-provider";

export function AboutApp() {
  const { openApp } = useOS();

  return (
    <div className="flex flex-col gap-6 p-5 md:p-6">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="bevel-in relative size-28 shrink-0 overflow-hidden rounded-sm border-2 border-border bg-muted">
          <Image
            src={profile.portrait}
            alt="Portrait of Zayan Waris"
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Hello, world. I&apos;m
          </p>
          <h3 className="font-display text-4xl leading-none text-balance">{profile.name}</h3>
          <p className="text-sm text-muted-foreground">{profile.roles.join(" / ")}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {profile.location}
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-3 text-sm leading-relaxed">
        {aboutParagraphs.map((p) => (
          <p key={p} className="text-pretty">
            {p}
          </p>
        ))}
      </div>

      <dl className="bevel-in grid grid-cols-2 gap-px overflow-hidden rounded-sm border-2 border-border bg-border">
        {aboutDetails.map((d) => (
          <div key={d.label} className="flex flex-col gap-0.5 bg-input p-3">
            <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{d.label}</dt>
            <dd className="text-sm font-medium">{d.value}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-col gap-3" aria-labelledby="expertise-heading">
        <h4 id="expertise-heading" className="font-display text-lg">
          Technical Expertise
        </h4>
        <ul className="flex flex-col gap-2">
          {expertise.map((item) => (
            <li key={item.title} className="bevel-out flex flex-col gap-1 rounded-sm border-2 border-border bg-card p-3">
              <p className="text-sm font-bold">{item.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              <p className="text-xs text-card-foreground/80">{item.technologies}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-col gap-1 rounded-sm border-2 border-dashed border-border/40 p-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Currently focused on</p>
        <p className="text-sm leading-relaxed">{currentFocus}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => openApp("resume")}
          className="bevel-out inline-flex items-center gap-2 rounded-sm border-2 border-border bg-primary px-4 py-2 text-sm font-bold text-primary-foreground active:bevel-in"
        >
          <FileText className="size-4" aria-hidden="true" />
          View Resume
        </button>
        <button
          type="button"
          onClick={() => openApp("contact")}
          className="bevel-out inline-flex items-center gap-2 rounded-sm border-2 border-border bg-card px-4 py-2 text-sm font-bold active:bevel-in"
        >
          <Mail className="size-4" aria-hidden="true" />
          Get in touch
        </button>
      </div>
    </div>
  );
}
