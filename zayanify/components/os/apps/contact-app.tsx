"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../brand-icons";
import { profile } from "../data";
import { useOS } from "../os-provider";

const fieldClass =
  "bevel-in w-full rounded-sm border border-border bg-input px-2 py-1.5 text-sm text-card-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-0";

export function ContactApp() {
  const { playClick } = useOS();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const copyEmail = async () => {
    playClick();
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const input = document.createElement("textarea");
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("from") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim() || `Hello from ${name}`;
    const message = String(data.get("message") ?? "").trim();
    const body = `${message}\n\n— ${name} (${from})`;
    playClick("open");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b-2 border-border bg-muted px-3 py-2">
        <button
          type="submit"
          form="mail-form"
          className="bevel-out inline-flex items-center gap-1.5 rounded-sm border-2 border-border bg-primary px-3 py-1 text-xs font-bold text-primary-foreground active:bevel-in"
        >
          <Send className="size-3.5" aria-hidden="true" />
          Send
        </button>
        <button
          type="button"
          onClick={copyEmail}
          className="bevel-out inline-flex items-center gap-1.5 rounded-sm border-2 border-border bg-card px-3 py-1 text-xs font-bold active:bevel-in"
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          {copied ? "Copied!" : "Copy Email"}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>

      <form id="mail-form" onSubmit={onSubmit} className="flex flex-col gap-3 p-4">
        <div className="grid grid-cols-[4.5rem_1fr] items-center gap-x-2 gap-y-2 text-sm">
          <span className="text-xs text-muted-foreground">To:</span>
          <div className="flex min-w-0 items-center gap-1.5 truncate rounded-sm bg-muted px-2 py-1.5 text-sm">
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{profile.email}</span>
          </div>

          <label htmlFor="mail-name" className="text-xs text-muted-foreground">
            Name:
          </label>
          <input id="mail-name" name="name" required maxLength={80} autoComplete="name" placeholder="Your name" className={fieldClass} />

          <label htmlFor="mail-from" className="text-xs text-muted-foreground">
            From:
          </label>
          <input
            id="mail-from"
            name="from"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />

          <label htmlFor="mail-subject" className="text-xs text-muted-foreground">
            Subject:
          </label>
          <input id="mail-subject" name="subject" maxLength={120} placeholder="Let's build something" className={fieldClass} />
        </div>

        <label htmlFor="mail-message" className="sr-only">
          Message
        </label>
        <textarea
          id="mail-message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          placeholder="Have an idea, opportunity or project? I'd love to hear about it."
          className={`${fieldClass} min-h-32 resize-y leading-relaxed`}
        />

        <p role="status" aria-live="polite" className="text-xs text-muted-foreground">
          {status === "sent"
            ? "Your mail app should open with the message ready to send. If it didn't, use Copy Email above."
            : "Pressing Send opens your email app with this message pre-filled."}
        </p>
      </form>

      <div className="flex flex-col gap-2 border-t-2 border-border bg-muted p-4">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Elsewhere</p>
        <div className="grid gap-2 sm:grid-cols-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick()}
            className="bevel-out flex items-center gap-3 rounded-sm border-2 border-border bg-card p-2.5 active:bevel-in"
          >
            <GithubIcon className="size-5" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm font-bold">GitHub</span>
              <span className="text-xs text-muted-foreground">zayanwaris7-hash</span>
            </span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClick()}
            className="bevel-out flex items-center gap-3 rounded-sm border-2 border-border bg-card p-2.5 active:bevel-in"
          >
            <LinkedinIcon className="size-5" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm font-bold">LinkedIn</span>
              <span className="text-xs text-muted-foreground">Connect professionally</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
