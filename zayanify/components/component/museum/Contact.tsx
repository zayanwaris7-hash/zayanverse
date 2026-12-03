"use client";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

const socialLinks = [
  {
    name: "GitHub",
    username: "zayanwaris7-hash",
    href: "https://github.com/zayanwaris7-hash",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "LinkedIn",
    username: "Connect professionally",
    href: "https://www.linkedin.com/in/zayan-waris-6b31593a9",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const email = "zayanwaris7@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-32 text-[#e8e4dc] md:px-16 lg:px-[9%]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-20">
          <p className="mb-6 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a58e70]">
            <span className="h-px w-8 bg-[#a58e70]" />
            05 / GET IN TOUCH
          </p>

          <h2 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Have an idea?
            <br />
            <span className="text-[#a58e70]">Let's build it.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#a69d90] md:text-base">
            I'm always open to meaningful conversations, interesting
            projects and opportunities to create something impactful.
          </p>
        </div>

        {/* Main contact area */}
        <div className="grid gap-16 border-y border-white/10 py-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Email */}
          <div>
            <p className="mb-8 text-[10px] tracking-[0.25em] text-[#a58e70]">
              START A CONVERSATION
            </p>

            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-4 text-xl font-light transition-colors hover:text-[#a58e70] md:text-3xl"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#a58e70]/30 bg-[#a58e70]/[0.06] transition-all duration-300 group-hover:border-[#a58e70] group-hover:bg-[#a58e70]/10">
                <Mail size={25} strokeWidth={1.3} />
              </span>

              <span className="break-all">{email}</span>

              <ArrowUpRight
                size={22}
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <button
              onClick={copyEmail}
              className="mt-6 inline-flex items-center gap-2 text-xs tracking-wider text-[#928b80] transition-colors hover:text-[#a58e70]"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "EMAIL COPIED" : "COPY EMAIL ADDRESS"}
            </button>

            <div className="mt-16">
              <a
                href={`mailto:${email}?subject=Let's%20work%20together`}
                className="group inline-flex items-center gap-4 border border-[#a58e70] bg-[#a58e70] px-7 py-4 text-xs font-medium tracking-[0.15em] text-[#090807] transition-all duration-300 hover:bg-transparent hover:text-[#e8e4dc]"
              >
                <Send size={16} />
                LET'S WORK TOGETHER
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Social links */}
          <div>
            <p className="mb-8 text-[10px] tracking-[0.25em] text-[#a58e70]">
              FIND ME ELSEWHERE
            </p>

            <div className="space-y-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-[#a58e70]/50 hover:bg-[#a58e70]/[0.05]"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-white/10 bg-white/[0.04] p-3 transition-all duration-300 group-hover:border-[#a58e70]/40 group-hover:bg-[#a58e70]/10">
                      <img
                        src={social.logo}
                        alt={`${social.name} logo`}
                        className="h-10 w-10 object-contain"
                      />
                    </div>

                    <div>
                      <h3 className="text-lg font-medium">
                        {social.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#928b80]">
                        {social.username}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[#746d63] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#a58e70]"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Location and availability */}
        <div className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <MapPin size={16} className="text-[#a58e70]" />
            <span className="text-xs tracking-wider text-[#928b80]">
              LAHORE, PAKISTAN
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a58e70] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a58e70]" />
            </span>
            <span className="text-xs tracking-wider text-[#928b80]">
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-32 border-t border-white/10 pt-10">
          <p className="text-[10px] tracking-[0.3em] text-[#746d63]">
            UNTIL THE NEXT CREATION
          </p>

          <h3 className="mt-5 text-4xl font-semibold tracking-tight text-[#a58e70] md:text-6xl">
            Stay curious.
          </h3>
        </div>
      </div>
    </section>
  );
}
