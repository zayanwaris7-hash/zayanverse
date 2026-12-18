"use client";

import { aboutDetails } from "../data";

export function EducationApp() {
  const education = aboutDetails.find((item) => item.label === "Education");

  return (
    <div className="flex flex-col gap-5 p-5">
      <header>
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Education
        </p>
        <h3 className="font-display text-2xl">Academic foundation</h3>
      </header>
      <section className="bevel-out flex flex-col gap-3 rounded-sm border-2 border-border p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Current field
        </p>
        <h4 className="font-display text-xl">{education?.value ?? "Software Engineering"}</h4>
        <p className="text-sm leading-relaxed">
          Zayan describes himself as a Software Engineering student. The existing portfolio
          does not list an institution name, degree status or attendance dates, so those
          details are intentionally not displayed.
        </p>
      </section>
      <section className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Technical focus
        </p>
        <p className="text-sm leading-relaxed">
          Computer Science fundamentals, software engineering, web and backend engineering,
          system design and interactive development.
        </p>
      </section>
    </div>
  );
}
