
"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { setMuseumStatueX } from "@/components/component/museum/museum-progrss";

import Hero from "@/components/component/museum/Hero";
import About from "@/components/component/museum/About";
import Projects from "@/components/component/museum/Projects";
import SkillsSet from "@/components/component/museum/SkillSet";
import Contact from "@/components/component/museum/Contact";

const MuseumScene = dynamic(
  () => import("@/components/component/museum/MuseumScene"),
  { ssr: false }
);

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(
        "[data-museum-panel]"
      );

      // Initial statue position: RIGHT.
      const statue = { x: 3.2 };

      setMuseumStatueX(3.2);

      panels.forEach((panel, index) => {
        const content = panel.querySelector<HTMLElement>(
          ".museum-content"
        );

        if (!content) return;

        const direction =
          panel.dataset.direction === "right" ? 1 : -1;

        // First section is already visible.
        if (index === 0) {
          gsap.set(content, {
            x: 0,
            autoAlpha: 1,
          });

          return;
        }

        // Content enters from its respective side.
        gsap.set(content, {
          x: direction * 110,
          autoAlpha: 0,
        });

        // Statue moves opposite to the content side.
        const targetStatueX =
          panel.dataset.direction === "right" ? -3.2 : 3.2;

        /*
         * IMPORTANT:
         * Content and statue use the SAME timeline
         * and the SAME ScrollTrigger.
         */
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top 85%",
            end: "top 35%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            setMuseumStatueX(statue.x);
          },
        });

        // Animate section content.
        timeline.to(
          content,
          {
            x: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "none",
          },
          0
        );

        // Move statue at exactly the same scroll progress.
        timeline.to(
          statue,
          {
            x: targetStatueX,
            duration: 1,
            ease: "none",
          },
          0
        );
      });

      // Refresh after all triggers are registered.
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, page);

    return () => {
      ctx.revert();
      setMuseumStatueX(3.2);
    };
  }, []);

  return (
    <main
      ref={pageRef}
      className="relative min-h-screen overflow-clip bg-[#080b16] text-[#e8e4dc]"
    >
      {/* Fixed 3D museum */}
      <div className="pointer-events-none fixed inset-0 z-0">
  <MuseumScene />
</div>

      {/* Atmospheric overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_45%,transparent_15%,rgba(5,8,20,0.28)_65%,rgba(5,8,20,0.8)_100%)]" />

      {/* Subtle cinematic bottom gradient */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-[#080b16] to-transparent" />

      {/* Portfolio */}
      <div className="relative z-10">

        {/* Header */}
        <header className="fixed left-0 top-0 z-50 flex h-20 w-full items-center justify-between border-b border-white/[0.04] bg-[#080b16]/20 px-6 backdrop-blur-[3px] md:px-12 lg:px-[7%]">

          <a
            href="#hero"
            className="text-xl font-bold tracking-[3px] text-[#e8e4dc]"
          >
            ZZAYAN<span className="text-[#b69a72]">VERSE.</span>
          </a>

          <a
            href="#projects"
            className="group text-xs tracking-[3px] text-[#a69d90] transition hover:text-white"
          >
            EXPLORE
            <span className="ml-2 text-[#b69a72] transition group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </header>

        {/* 01 HERO - Statue RIGHT / Content LEFT */}
        <section
          id="hero"
          data-museum-panel
          data-direction="left"
          className="museum-section flex min-h-screen items-center justify-start px-6 pt-20 md:px-12 lg:px-[7%]"
        >
          <div className="museum-content w-full max-w-[55%] max-md:max-w-full">
            <Hero />
          </div>
        </section>

        {/* 02 ABOUT - Statue LEFT / Content RIGHT */}
        <section
          id="about"
          data-museum-panel
          data-direction="right"
          className="museum-section flex min-h-screen items-center justify-end px-6 py-24 md:px-12 lg:px-[7%]"
        >
          <div className="museum-content w-full max-w-[55%] max-md:max-w-full">
            <About />
          </div>
        </section>

        {/* 03 PROJECTS - Statue RIGHT / Content LEFT */}
        <section
          id="projects"
          data-museum-panel
          data-direction="left"
          className="museum-section flex min-h-screen items-center justify-start px-6 py-24 md:px-12 lg:px-[7%]"
        >
          <div className="museum-content w-full max-w-[55%] max-md:max-w-full">
            <Projects />
          </div>
        </section>

        {/* 04 SKILLS - Statue LEFT / Content RIGHT */}
        {/* 04 SKILLS - Statue LEFT / Content RIGHT */}
        <section
          id="skills"
          data-museum-panel
          data-direction="right"
          className="museum-section flex min-h-screen items-center justify-end px-6 py-20 md:px-12 lg:px-[7%]"
        >
          <div className="museum-content w-full max-w-[55%] max-md:max-w-full">
            <SkillsSet />
          </div>
        </section>

      {/* 05 CONTACT - Statue RIGHT / Content LEFT */}
<section
  id="contact"
  data-museum-panel
  data-direction="left"
  className="museum-section relative isolate flex min-h-screen items-center justify-start overflow-visible px-6 py-24 md:px-12 lg:px-[7%]"
>
  {/* Content readability gradient */}
  <div className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full lg:w-[65%] bg-gradient-to-r from-[#080b16]/90 via-[#080b16]/60 to-transparent" />

  <div className="museum-content relative z-20 w-full max-w-[50%] max-md:max-w-full">
    <Contact />
  </div>
</section>

        {/* Footer */}
        <footer className="relative flex min-h-24 flex-wrap items-center justify-between gap-5 border-t border-white/10 bg-[#080b16]/70 px-6 py-7 text-[10px] tracking-[2px] text-[#8b8276] backdrop-blur-md md:px-12 lg:px-[7%]">

          <span>© 2026 ZZAYANVERSE</span>

          <span className="hidden sm:block">
            BUILT WITH CREATIVITY & CODE
          </span>

          <a
            href="https://github.com/zayanwaris7-hash"
            target="_blank"
            rel="noreferrer"
            className="text-[#e8e4dc] transition hover:text-[#b69a72]"
          >
            GITHUB ↗
          </a>
        </footer>

      </div>
    </main>
  );
}
