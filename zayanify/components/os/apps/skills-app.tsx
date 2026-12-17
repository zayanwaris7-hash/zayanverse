"use client";

import { useState } from "react";
import { currentlyLearning, skillGroups, skillIcons } from "../data";
import { useOS } from "../os-provider";

function SkillBadge({ skill }: { skill: string }) {
  const [failed, setFailed] = useState(false);
  const path = skillIcons[skill];

  return (
    <li className="flex items-center gap-1.5 rounded-sm border border-border/40 bg-input px-2 py-1 text-xs">
      {path && !failed && (
        // eslint-disable-next-line @next/next/no-img-element -- remote devicon SVGs with an error fallback
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`}
          alt=""
          width={14}
          height={14}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-3.5"
        />
      )}
      {skill}
    </li>
  );
}

const tabs = [
  { id: "toolkit", label: "Toolkit" },
  { id: "learning", label: "Currently Learning" },
] as const;

export function SkillsApp() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("toolkit");
  const { playClick } = useOS();

  return (
    <div className="flex flex-col">
      <div role="tablist" aria-label="Skill categories" className="flex gap-1 border-b-2 border-border bg-muted px-3 pt-2">
        {tabs.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => {
                playClick();
                setTab(t.id);
              }}
              className={`-mb-0.5 rounded-t-sm border-2 border-border px-3 py-1.5 text-xs font-bold ${
                active ? "border-b-card bg-card" : "border-transparent bg-transparent text-muted-foreground hover:text-card-foreground"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "toolkit" ? (
        <div role="tabpanel" id="panel-toolkit" aria-labelledby="tab-toolkit" className="grid gap-3 p-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <section key={group.title} className="bevel-out flex flex-col gap-2 rounded-sm border-2 border-border bg-card p-3">
              <h3 className="font-display text-base">{group.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{group.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <SkillBadge key={s} skill={s} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div role="tabpanel" id="panel-learning" aria-labelledby="tab-learning" className="flex flex-col gap-3 p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Expanding my engineering knowledge, exploring new technologies and strengthening my fundamentals.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {currentlyLearning.map((group) => (
              <section key={group.title} className="flex flex-col gap-2 rounded-sm border-2 border-dashed border-border/50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base">{group.title}</h3>
                  <span className="shrink-0 rounded-sm bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase text-primary-foreground">
                    In progress
                  </span>
                </div>
                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((s) => (
                    <SkillBadge key={s} skill={s} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <blockquote className="border-l-4 border-primary pl-3 text-sm italic leading-relaxed">
            {"\u201CThe goal isn't to know every technology. It's to understand the fundamentals, build meaningful things and never stop learning.\u201D"}
          </blockquote>
        </div>
      )}
    </div>
  );
}
