
"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  MapPin,
  Sparkles,
} from "lucide-react";

import MaskedHeading from "@/components/MaskedHeading";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-transparent px-6 pb-24 pt-28 text-[#e8e4dc] md:px-12 lg:px-[7%]"
    >
      {/* Warm ambient atmosphere */}
      <div className="pointer-events-none absolute -left-40 top-[5%] h-[500px] w-[500px] rounded-full bg-[#a58e70]/[0.10] blur-[160px]" />

      <div className="pointer-events-none absolute left-[35%] top-[65%] h-[350px] w-[350px] rounded-full bg-[#c9b18d]/[0.05] blur-[150px]" />

      <div className="pointer-events-none absolute right-[5%] top-[10%] h-[250px] w-[250px] rounded-full bg-[#e8e4dc]/[0.035] blur-[130px]" />

      {/* Subtle decorative line */}
      <div className="pointer-events-none absolute left-[7%] top-0 hidden h-28 w-px bg-gradient-to-b from-transparent via-[#a58e70]/40 to-transparent lg:block" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-5xl">

        {/* Eyebrow */}
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-[#a58e70]" />

          <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#b7a58c] md:text-xs">
            Welcome to my digital universe
          </span>

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9b18d] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e8e4dc] shadow-[0_0_12px_rgba(201,177,141,0.7)]" />
          </span>
        </div>

        {/* Name */}
        <div className="relative">
          <div className="max-w-3xl">
            <MaskedHeading
              text="HEY, I'M"
              tag="h1"
              src="/images/blue-abstract.jpg"
              mediaType="image"
              align="left"
              weight={900}
              reveal="rise"
              trigger="mount"
              duration={1.2}
              stagger={0.12}
              brightness={0.85}
              saturation={0.15}
              fillScale={1.3}
              textScale={0.13}
              className="text-[#e8e4dc]"
            />
          </div>

          <h1 className="mt-3 select-none text-[clamp(5rem,13vw,11rem)] font-black leading-[0.82] tracking-[-0.095em] text-[#f2eee7]">
            ZAYAN<span className="text-[#a58e70]">.</span>
          </h1>

          {/* Divider */}
          <div className="mt-9 flex items-center gap-3">
            <div className="h-[2px] w-16 bg-[#a58e70]" />
            <div className="h-px w-28 bg-white/15" />

            <span className="text-[9px] tracking-[0.3em] text-[#928b80]">
              01 / 05
            </span>
          </div>
        </div>

        {/* Professional identity */}
        <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 text-[10px] font-medium tracking-[0.2em] text-[#b7aa98] md:text-xs">
          <span className="text-[#f2eee7]">SOFTWARE ENGINEER</span>

          <span className="text-[#a58e70]">/</span>

          <span>FULL-STACK DEVELOPER</span>

          <span className="text-[#a58e70]">/</span>

          <span>CREATIVE DEVELOPER</span>
        </div>

        {/* Description */}
        <div className="mt-7 flex items-start gap-4">
          <span className="mt-2 h-12 w-[2px] shrink-0 bg-gradient-to-b from-[#a58e70] to-transparent" />

          <p className="max-w-xl text-sm leading-8 text-[#b7aa98] md:text-base">
            I build digital experiences where engineering meets creativity.
            From scalable full-stack applications to immersive web
            interfaces, I turn ideas into meaningful products through
            thoughtful design and clean code.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-5 border border-[#a58e70]/70 bg-[#a58e70]/[0.10] px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#f2eee7] transition-all duration-300 hover:border-[#c9b18d] hover:bg-[#a58e70]/[0.18] hover:shadow-[0_0_30px_rgba(165,142,112,0.15)]"
          >
            EXPLORE MY WORK

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-4 border border-white/10 bg-white/[0.02] px-7 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#b7aa98] transition-all duration-300 hover:border-[#a58e70]/40 hover:bg-white/[0.04] hover:text-[#f2eee7]"
          >
            LET'S CONNECT

            <ArrowUpRight
              size={14}
              className="text-[#a58e70] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* Bottom information */}
        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-6 border-t border-white/[0.10] pt-7">

          <div className="flex items-center gap-3">
            <MapPin size={14} className="text-[#a58e70]" />

            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#928b80]">
                BASED IN
              </p>

              <p className="mt-1.5 text-xs tracking-wider text-[#e8e4dc]">
                LAHORE, PAKISTAN
              </p>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-white/10 sm:block" />

          <div className="flex items-center gap-3">
            <Code2 size={14} className="text-[#a58e70]" />

            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#928b80]">
                SPECIALITY
              </p>

              <p className="mt-1.5 text-xs tracking-wider text-[#e8e4dc]">
                FULL-STACK ENGINEERING
              </p>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-white/10 sm:block" />

          <div className="flex items-center gap-3">
            <Sparkles size={14} className="text-[#a58e70]" />

            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#928b80]">
                CURRENT FOCUS
              </p>

              <p className="mt-1.5 text-xs tracking-wider text-[#e8e4dc]">
                SYSTEMS & INNOVATION
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 text-[#928b80] transition-colors hover:text-[#e8e4dc] lg:flex"
      >
        <span className="text-[8px] tracking-[0.3em] [writing-mode:vertical-rl]">
          SCROLL TO EXPLORE
        </span>

        <ArrowDown
          size={15}
          className="animate-bounce text-[#a58e70]"
        />
      </a>
    </section>
  );
}
