"use client";

import { Download, ExternalLink, FileText } from "lucide-react";
import { profile } from "../data";
import { useOS } from "../os-provider";

export function ResumeApp({ isMobile }: { isMobile: boolean }) {
  const { playClick } = useOS();

  return (
    <div className="flex h-full min-h-full flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b-2 border-border bg-muted px-3 py-2">
        <a
          href={profile.resume}
          download="Zayan-Waris-Resume.pdf"
          onClick={() => playClick()}
          className="bevel-out inline-flex items-center gap-1.5 rounded-sm border-2 border-border bg-primary px-3 py-1 text-xs font-bold text-primary-foreground active:bevel-in"
        >
          <Download className="size-3.5" aria-hidden="true" />
          Download
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playClick()}
          className="bevel-out inline-flex items-center gap-1.5 rounded-sm border-2 border-border bg-card px-3 py-1 text-xs font-bold active:bevel-in"
        >
          <ExternalLink className="size-3.5" aria-hidden="true" />
          Open in new tab
        </a>
      </div>

      {isMobile ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="bevel-out flex size-20 items-center justify-center rounded-sm border-2 border-border bg-input">
            <FileText className="size-10" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="font-display text-xl">resume.pdf</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.name} — {profile.roles[1]}. Download it or open it in a new tab to read the full CV.
            </p>
          </div>
        </div>
      ) : (
        <div className="bevel-in m-3 flex-1 overflow-hidden rounded-sm border-2 border-border bg-input">
          <iframe src={`${profile.resume}#view=FitH`} title="Zayan Waris resume" className="size-full min-h-96" />
        </div>
      )}
    </div>
  );
}
