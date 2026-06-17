"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
const defaultHeroTitleLines = ["Workflows", "Made", "Simple"];
export function HomeHero() {
  const [activeSlug, setActiveSlug] = useState<string | undefined>();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktopLayout, setIsDesktopLayout] = useState(false);
  const [isMobileLayout, setIsMobileLayout] = useState(false);
  const activeProject = projects.find((project) => project.slug === activeSlug);
  const desktopActiveProject = isDesktopLayout ? activeProject : undefined;

  useEffect(() => {
    const desktopMediaQuery = window.matchMedia("(min-width: 772px)");
    const mobileMediaQuery = window.matchMedia("(max-width: 771px)");
    const syncLayout = () => {
      setIsDesktopLayout(desktopMediaQuery.matches);
      setIsMobileLayout(mobileMediaQuery.matches);
    };

    syncLayout();

    if (typeof desktopMediaQuery.addEventListener === "function") {
      desktopMediaQuery.addEventListener("change", syncLayout);
      mobileMediaQuery.addEventListener("change", syncLayout);

      return () => {
        desktopMediaQuery.removeEventListener("change", syncLayout);
        mobileMediaQuery.removeEventListener("change", syncLayout);
      };
    }

    desktopMediaQuery.addListener(syncLayout);
    mobileMediaQuery.addListener(syncLayout);
    return () => {
      desktopMediaQuery.removeListener(syncLayout);
      mobileMediaQuery.removeListener(syncLayout);
    };
  }, []);

  useEffect(() => {
    if (!isDesktopLayout) {
      setActiveSlug(undefined);
    }
  }, [isDesktopLayout]);

  return (
    <>
      <section className="relative flex min-h-dvh overflow-hidden bg-white text-zinc-950">
        <div
          className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-500 ease-out min-[772px]:block ${
            desktopActiveProject ? "opacity-100" : "opacity-0"
          }`}
        >
          {desktopActiveProject ? (
            <ProjectVisual
              className="h-full w-full rounded-none"
              compactMockup
              project={desktopActiveProject}
              showOverlay
              showCaption={false}
            />
          ) : null}
        </div>

        <header
          className={`absolute inset-x-0 top-0 z-20 grid grid-cols-3 items-center px-4 py-3 md:px-5 ${
            desktopActiveProject ? "text-white" : "text-zinc-950"
          }`}
        >
          <button
            className={`focus-ring justify-self-start rounded-full px-4 py-2 text-sm leading-none transition ${
              desktopActiveProject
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
            <ContactIcon inverted={Boolean(desktopActiveProject)} />
          </div>
        </header>

        <div className="relative z-10 min-h-dvh w-full px-4 pb-6 pt-20 md:px-5">
          <div className="hidden min-[772px]:absolute min-[772px]:left-5 min-[772px]:top-1/2 min-[772px]:block min-[772px]:-translate-y-1/2">
            <ProjectPills
              activeSlug={desktopActiveProject?.slug}
              inverted={Boolean(desktopActiveProject)}
              onPreview={setActiveSlug}
              onReset={() => setActiveSlug(undefined)}
              projects={projects}
            />
          </div>

          {!desktopActiveProject ? (
            <div className="pointer-events-none hidden min-[772px]:absolute min-[772px]:inset-x-5 min-[772px]:top-1/2 min-[772px]:grid min-[772px]:min-h-0 min-[772px]:-translate-y-1/2 min-[772px]:grid-cols-4 min-[772px]:items-center min-[772px]:gap-8">
              <h1
                className="font-display text-zinc-950 min-[772px]:col-start-3 min-[772px]:row-start-1 min-[772px]:self-center min-[772px]:justify-self-end min-[772px]:text-right min-[772px]:text-[clamp(4.4rem,6.9vw,7.2rem)] min-[772px]:leading-[0.9] min-[772px]:tracking-tight"
                key="headline-default"
              >
                <span className="preview-fade-in-up block">{defaultHero.title}</span>
              </h1>
              <div
                className="preview-fade-in-up hidden max-w-[17rem] text-base leading-relaxed text-zinc-800 min-[772px]:col-start-4 min-[772px]:row-start-1 min-[772px]:block min-[772px]:self-center min-[772px]:justify-self-start min-[772px]:max-w-[18rem]"
                key="copy-default"
              >
                {defaultHero.copy}
              </div>
            </div>
          ) : (
            <div className="pointer-events-none hidden min-[772px]:absolute min-[772px]:inset-x-0 min-[772px]:bottom-10 min-[772px]:block min-[772px]:px-5">
              <div className="mx-auto flex w-full max-w-5xl items-end justify-center gap-8 text-center">
                <h1
                  className="font-display text-[clamp(4.4rem,6.9vw,7.2rem)] leading-[0.9] tracking-tight text-white"
                  key={`headline-preview-${desktopActiveProject.slug}`}
                >
                  <span className="preview-fade-in-up block">{desktopActiveProject.title}</span>
                </h1>
                <div
                  className="preview-fade-in-up max-w-[24rem] pb-3 text-left text-base leading-relaxed text-white min-[1020px]:max-w-[28rem]"
                  key={`copy-preview-${desktopActiveProject.slug}`}
                >
                  {desktopActiveProject.summary}
                </div>
              </div>
            </div>
          )}

          <div className="flex h-[calc(100dvh-6.5rem)] items-center justify-center min-[772px]:hidden">
            <div className="h-full w-full max-w-5xl">
              {isMobileLayout ? (
                <div className="relative h-full w-full">
                  <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-8">
                    <div className="flex w-full justify-end">
                      <h1
                        className="font-display mr-0 min-w-0 text-right text-[clamp(3rem,14vw,4.2rem)] leading-[0.9] tracking-tight text-zinc-950"
                        key="headline-responsive-mobile"
                      >
                        {defaultHeroTitleLines.map((line) => (
                          <span className="preview-fade-in-up block" key={line}>
                            {line}
                          </span>
                        ))}
                      </h1>
                    </div>

                    <div className="flex w-full justify-end">
                      <div
                        className="preview-fade-in-up ml-auto min-w-0 max-w-[16rem] text-right text-sm leading-relaxed text-zinc-800"
                        key="copy-responsive-mobile"
                      >
                        {defaultHero.copy}
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 flex w-full justify-start">
                    <ProjectPills mobileDirect projects={projects} />
                  </div>
                </div>
              ) : (
                <>
                  <div className="pointer-events-none flex w-full justify-center">
                    <div className="mx-auto grid w-full max-w-4xl grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-5 text-left">
                      <h1
                        className="font-display min-w-0 text-right text-[clamp(3.5rem,8vw,5.3rem)] leading-[0.9] tracking-tight text-zinc-950"
                        key="headline-responsive"
                      >
                        {defaultHeroTitleLines.map((line) => (
                          <span className="preview-fade-in-up block" key={line}>
                            {line}
                          </span>
                        ))}
                      </h1>
                      <div
                        className="preview-fade-in-up min-w-0 self-center text-left text-base leading-relaxed text-zinc-800"
                        key="copy-responsive"
                      >
                        {defaultHero.copy}
                      </div>
                    </div>
                  </div>

                  <div className="flex w-full justify-center">
                    <ProjectPills mobileDirect projects={projects} />
                  </div>
                </>
              )}
            </div>
          </div>

        </div>
      </section>

      <MenuOverlay onClose={() => setMenuOpen(false)} open={menuOpen} />
    </>
  );
}
