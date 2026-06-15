"use client";

import Link from "next/link";
import { useState } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { MenuOverlay } from "@/components/menu-overlay";
import { ProjectPills } from "@/components/project-pills";
import { ProjectVisual } from "@/components/project-visual";
import { projects } from "@/lib/projects";

const defaultHero = {
  title: "Workflows Made Simple",
  copy:
    "JHB is a New York-based development studio building custom websites and web apps for brands, services, and local businesses."
};

export function HomeHero() {
  const [activeSlug, setActiveSlug] = useState<string | undefined>();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeProject = projects.find((project) => project.slug === activeSlug);

  return (
    <>
      <section className="relative flex min-h-dvh overflow-hidden bg-white text-zinc-950">
        <div
          className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-500 ease-out md:block ${
            activeProject ? "opacity-100" : "opacity-0"
          }`}
        >
          {activeProject ? (
            <ProjectVisual
              className="h-full w-full rounded-none"
              project={activeProject}
              showCaption={false}
            />
          ) : null}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <header
          className={`absolute inset-x-0 top-0 z-20 grid grid-cols-3 items-center px-4 py-3 md:px-5 ${
            activeProject ? "text-white" : "text-zinc-950"
          }`}
        >
          <button
            className={`focus-ring justify-self-start rounded-full px-4 py-2 text-sm leading-none transition ${
              activeProject
                ? "bg-white/15 hover:bg-white/25"
                : "bg-zinc-100 hover:bg-zinc-200"
            }`}
            onClick={() => setMenuOpen(true)}
            type="button"
          >
            Menu
          </button>
          <Link
            className="focus-ring justify-self-center text-sm font-medium uppercase tracking-[0.24em]"
            href="/"
          >
            jhb web studio
          </Link>
          <div className="justify-self-end">
            <ContactIcon inverted={Boolean(activeProject)} />
          </div>
        </header>

        <div className="relative z-10 min-h-dvh w-full px-4 pb-6 pt-20 md:px-5">
          <div className="hidden md:absolute md:left-5 md:top-1/2 md:block md:-translate-y-1/2">
            <ProjectPills
              activeSlug={activeSlug}
              inverted={Boolean(activeProject)}
              onPreview={setActiveSlug}
              onReset={() => setActiveSlug(undefined)}
              projects={projects}
            />
          </div>

          <div className="pointer-events-none flex min-h-[calc(100dvh-5rem)] flex-col justify-end md:hidden">
            <h1
              className={`font-display text-[clamp(3.4rem,13vw,4.8rem)] leading-[0.9] ${
                activeProject ? "text-white" : "text-zinc-950"
              }`}
              key={`headline-mobile-${activeProject?.slug ?? "default"}`}
            >
              <span className="preview-fade-in-up block">
                {activeProject ? activeProject.title : defaultHero.title}
              </span>
            </h1>
            <div
              className={`preview-fade-in-up mt-4 text-base leading-relaxed ${
                activeProject ? "text-white" : "text-zinc-800"
              }`}
              key={`copy-mobile-${activeProject?.slug ?? "default"}`}
            >
              {activeProject?.summary ?? defaultHero.copy}
            </div>
          </div>

          {!activeProject ? (
            <div className="pointer-events-none hidden md:absolute md:inset-x-5 md:top-1/2 md:grid md:min-h-0 md:-translate-y-1/2 md:grid-cols-4 md:items-center md:gap-8">
              <h1
                className="font-display text-zinc-950 md:col-start-3 md:row-start-1 md:self-center md:justify-self-end md:text-right md:text-[clamp(4.4rem,6.9vw,7.2rem)] md:leading-[0.9] md:tracking-tight"
                key="headline-default"
              >
                <span className="preview-fade-in-up block">{defaultHero.title}</span>
              </h1>
              <div
                className="preview-fade-in-up hidden max-w-[17rem] text-base leading-relaxed text-zinc-800 md:col-start-4 md:row-start-1 md:block md:self-center md:justify-self-start lg:max-w-[18rem]"
                key="copy-default"
              >
                {defaultHero.copy}
              </div>
            </div>
          ) : (
            <div className="pointer-events-none hidden md:absolute md:inset-x-0 md:bottom-10 md:block md:px-5">
              <div className="mx-auto flex w-full max-w-5xl items-end justify-center gap-8 text-center">
                <h1
                  className="font-display text-[clamp(4.4rem,6.9vw,7.2rem)] leading-[0.9] tracking-tight text-white"
                  key={`headline-preview-${activeProject.slug}`}
                >
                  <span className="preview-fade-in-up block">{activeProject.title}</span>
                </h1>
                <div
                  className="preview-fade-in-up max-w-[24rem] pb-3 text-left text-base leading-relaxed text-white lg:max-w-[28rem]"
                  key={`copy-preview-${activeProject.slug}`}
                >
                  {activeProject.summary}
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 self-end md:hidden">
            <p className="mb-6 max-w-[32ch] text-sm leading-relaxed text-zinc-700">
              {defaultHero.copy}
            </p>
            <ProjectPills mobileDirect projects={projects} />
          </div>
        </div>
      </section>

      <MenuOverlay onClose={() => setMenuOpen(false)} open={menuOpen} />
    </>
  );
}
