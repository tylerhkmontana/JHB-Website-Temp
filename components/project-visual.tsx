"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type { Project } from "@/lib/projects";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  compact?: boolean;
  compactMockup?: boolean;
  showOverlay?: boolean;
  neutralLogoPreview?: boolean;
  showCaption?: boolean;
  logoOnly?: boolean;
  heroBackgroundClassName?: string;
};

export function ProjectVisual({
  project,
  className = "",
  compact = false,
  compactMockup = false,
  showOverlay = false,
  neutralLogoPreview = false,
  showCaption = true,
  logoOnly = false,
  heroBackgroundClassName
}: ProjectVisualProps) {
  const mock = getProjectMock(project);
  const isHappyTuna = project.slug === "happy-tuna";
  const isBeauty =
    project.slug === "iaesthetic" || project.slug === "grace-rest-skin-studio";
  const isGrace = project.slug === "grace-rest-skin-studio";
  const isGoyohisgoyoh = project.slug === "goyohisgoyoh";
  const mockupRef = useRef<HTMLDivElement | null>(null);
  const mockupHeight = useElementHeight(mockupRef);
  const logoOnlyBackground = getLogoOnlyBackground(project.slug);
  const backgroundClassName =
    heroBackgroundClassName ?? `bg-gradient-to-br ${project.palette.background}`;
  const hasMeasuredMockup = mockupHeight > 0;
  const minBodyDetailHeight = compactMockup ? 170 : 250;
  const minPrimaryItemsHeight = compactMockup ? 220 : 340;
  const minSidePanelHeight = compactMockup ? 260 : 380;
  const minStatusPanelHeight = compactMockup ? 300 : 460;
  const showBodyDetail = !hasMeasuredMockup || mockupHeight >= minBodyDetailHeight;
  const showPrimaryItems =
    !compactMockup &&
    (!hasMeasuredMockup || mockupHeight >= minPrimaryItemsHeight);
  const showSidePanel = !hasMeasuredMockup || mockupHeight >= minSidePanelHeight;
  const showStatusPanel = !hasMeasuredMockup || mockupHeight >= minStatusPanelHeight;
  const showBrowserIcon = !compactMockup;
  const browserShellClassName = isGoyohisgoyoh
    ? "border-white/35 bg-white text-[#1f2329]"
    : "border-white/35 bg-white text-zinc-950";
  const browserMutedLineClassName = isGoyohisgoyoh ? "bg-[#a4a5a9]" : "bg-zinc-300";
  const browserStrongLineClassName = isGoyohisgoyoh
    ? "bg-[#2e333a]"
    : "bg-zinc-900/80";
  const browserIconClassName = isGoyohisgoyoh ? "text-[#1f2329]" : "text-zinc-950";
  const browserTileClassName = isGoyohisgoyoh
    ? "bg-[#f1f0ec] text-[#555962]"
    : "bg-zinc-100 text-zinc-600";
  const browserIsLink = Boolean(project.externalUrl);
  const browserInteractiveClassName =
    "transition-transform duration-300 hover:scale-110";
  const BrowserFrame = browserIsLink ? "a" : "div";

  return (
    <div
      aria-label={project.heroImage}
      className={`relative overflow-hidden rounded-[8px] ${
        logoOnly ? logoOnlyBackground : backgroundClassName
      } ${className}`}
    >
      {logoOnly ? null : (
        <div className="absolute inset-0 z-0 opacity-70">
          <div
            className="absolute left-[8%] top-[18%] h-[42%] w-[18%] rotate-[24deg] rounded-full bg-white/35 blur-xl"
          />
          <div
            className="absolute right-[10%] top-[10%] h-[74%] w-[22%] -rotate-[28deg] rounded-full bg-black/35 blur-2xl"
          />
          <div
            className="absolute bottom-[12%] left-[20%] h-[18%] w-[70%] -rotate-[12deg] rounded-full bg-white/25 blur-lg"
          />
        </div>
      )}
      {showOverlay ? <div className="absolute inset-0 z-10 bg-black/20" /> : null}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-6 py-12">
        {logoOnly ? (
          <div className="flex items-center justify-center">
            <div
              className={`flex h-[112px] w-[112px] items-center justify-center rounded-[8px] border border-white/25 shadow-2xl md:h-[144px] md:w-[144px] ${
                isHappyTuna && !neutralLogoPreview
                  ? "bg-[#EE2C4D]"
                  : isGrace
                    ? "bg-[#4F7F6C]"
                  : isBeauty
                    ? "bg-[#efe1dd]"
                    : "bg-white/20"
              }`}
            >
              <ProjectLogoPreview
                neutralLogoPreview={neutralLogoPreview}
                project={project}
              />
            </div>
          </div>
        ) : (
          <div
            ref={mockupRef}
            className={`relative w-full max-w-[760px] ${
              compactMockup ? "h-[60%] -translate-y-[10%]" : "h-[60%]"
            }`}
          >
            {showSidePanel ? (
              <div
                className={`absolute left-0 hidden w-[34%] rounded-[8px] border border-white/20 bg-white/15 shadow-2xl backdrop-blur-md md:block ${
                  compactMockup ? "top-6 h-[64%] p-3" : "top-8 h-[70%] p-4"
                }`}
              >
                <div
                  className={`rounded-full bg-white/60 ${
                    compactMockup ? "mb-4 h-2 w-14" : "mb-5 h-2 w-16"
                  }`}
                />
                <div className={compactMockup ? "space-y-2.5" : "space-y-3"}>
                  {mock.sideItems.map((item) => (
                    <div
                      className={`flex items-center justify-between rounded-[8px] bg-white/15 text-[11px] text-white/80 ${
                        compactMockup ? "px-2.5 py-1.5" : "px-3 py-2"
                      }`}
                      key={item}
                    >
                      {item}
                      <span className={`size-2 rounded-full ${project.palette.accent}`} />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <BrowserFrame
              aria-label={
                browserIsLink ? `Visit ${project.title} site` : undefined
              }
              className={`absolute left-1/2 top-1/2 z-20 block w-[78%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[8px] border shadow-2xl md:w-[58%] ${browserShellClassName} ${browserInteractiveClassName} ${
                browserIsLink ? "focus-ring cursor-pointer focus-visible:scale-110" : ""
              } h-full p-4`}
              href={project.externalUrl || undefined}
              rel={browserIsLink ? "noreferrer" : undefined}
              target={browserIsLink ? "_blank" : undefined}
            >
              <div className="mb-4 flex justify-end">
                <span className={`size-3 rounded-full ${project.palette.accent}`} />
              </div>
              <div
                className={`grid h-[calc(100%-2.25rem)] ${
                  showPrimaryItems ? "grid-rows-[1fr_auto]" : "grid-rows-1"
                } gap-4`}
              >
                <div>
                  <div
                    className={`mb-3 flex h-24 items-center justify-center overflow-hidden rounded-[8px] md:h-32 ${
                      isHappyTuna && !neutralLogoPreview
                        ? "bg-[#EE2C4D]"
                        : isGrace
                          ? "bg-[#4F7F6C]"
                        : isGoyohisgoyoh
                          ? "bg-[#555962]"
                        : isBeauty
                          ? "bg-[#efe1dd]"
                        : "bg-gradient-to-br from-zinc-300 to-zinc-100"
                    }`}
                  >
                    <ProjectLogoPreview
                      neutralLogoPreview={neutralLogoPreview}
                      project={project}
                    />
                  </div>
                  {showBodyDetail ? (
                    <div className={compactMockup ? "space-y-1.5" : "space-y-2"}>
                      <div className={`h-2 w-3/4 rounded-full ${browserStrongLineClassName}`} />
                      <div className={`h-2 w-1/2 rounded-full ${browserMutedLineClassName}`} />
                    </div>
                  ) : null}
                </div>
                {showPrimaryItems ? (
                  <div className={compactMockup ? "grid grid-cols-3 gap-1.5" : "grid grid-cols-3 gap-2"}>
                    {mock.primaryItems.map((item) => (
                      <div
                        className={`rounded-[8px] text-center text-[10px] font-medium leading-tight ${browserTileClassName} ${
                          compactMockup ? "px-2 py-2.5" : "px-2 py-3"
                        }`}
                        key={item}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
              {showBrowserIcon ? (
                <span
                  aria-hidden="true"
                  className={`absolute bottom-4 right-4 inline-flex size-8 items-center justify-center ${browserIconClassName}`}
                >
                  <LiveLinkIcon />
                </span>
              ) : null}
              {browserIsLink ? (
                <span
                  className="sr-only"
                >
                  Visit {project.title} site
                </span>
              ) : null}
            </BrowserFrame>

            {showStatusPanel ? (
              <div
                className={`absolute right-0 hidden w-[30%] rounded-[8px] border border-white/25 bg-zinc-950/70 text-white shadow-2xl backdrop-blur-md lg:block ${
                  compactMockup ? "bottom-3 p-3" : "bottom-3 p-4"
                }`}
              >
                <div className={compactMockup ? "mb-3 h-2 w-12 rounded-full bg-white/70" : "mb-4 h-2 w-14 rounded-full bg-white/70"} />
                <div className={compactMockup ? "space-y-1.5" : "space-y-2"}>
                  {mock.statusItems.map((item) => (
                    <div
                      className={`rounded-[8px] bg-white/10 text-[11px] ${
                        compactMockup ? "px-2.5 py-1.5" : "px-3 py-2"
                      }`}
                      key={item}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
      {showCaption ? (
        <div className="absolute inset-x-0 bottom-6 z-20 px-4 md:px-5">
          <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/70">
                {project.projectType}
              </p>
              <p className={`font-display text-white ${compact ? "text-3xl" : "text-5xl"}`}>
                {project.title}
              </p>
            </div>
            <span className={`size-3 rounded-full ${project.palette.accent}`} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LiveLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-7"
      fill="none"
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="15"
        cy="15"
        r="11"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M4.5 15h21M15 4c-3 3.2-4.5 6.9-4.5 11s1.5 7.8 4.5 11M15 4c3 3.2 4.5 6.9 4.5 11"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.2"
      />
      <path
        d="M7.5 10h15M7.5 20h9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.2"
      />
      <path
        d="m17 17 9 4-4.1 1.4 4.1 4.1-2.5 2.5-4.1-4.1L18 29z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function ProjectLogoPreview({
  project,
  neutralLogoPreview = false
}: {
  project: Project;
  neutralLogoPreview?: boolean;
}) {
  if (!project.logos?.length) {
    return <div className="h-10 w-24 rounded-full bg-white/80" />;
  }

  if (project.logos.length === 1) {
    const [logo] = project.logos;
    const isHappyTuna = project.slug === "happy-tuna";

    return (
      <div
        className={`relative h-20 w-20 md:h-24 md:w-24 ${
          isHappyTuna && !neutralLogoPreview ? "logo-spin-slow" : ""
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={logo.alt}
          className="absolute inset-0 h-full w-full object-contain"
          decoding="async"
          loading="eager"
          src={logo.src}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      {project.logos.slice(0, 2).map((logo, index) => (
        <div
          className={`absolute top-1/2 h-16 w-28 -translate-y-1/2 rounded-[8px] border p-3 shadow-lg md:h-20 md:w-32 ${
            index === 0
              ? "left-[8%] logo-float-soft-a"
              : "right-[8%] translate-y-[-38%] logo-float-soft-b"
          } ${
            project.slug === "iaesthetic" ||
              project.slug === "grace-rest-skin-studio"
              ? "border-[#e6c9c3] bg-white/85"
              : "border-white bg-white/90"
          }`}
          key={logo.src}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={logo.alt}
            className="absolute inset-0 h-full w-full object-contain"
            decoding="async"
            loading="eager"
            src={logo.src}
          />
        </div>
      ))}
    </div>
  );
}

function getProjectMock(project: Project) {
  if (project.slug === "happy-tuna") {
    return {
      sideItems: ["Menu", "Checkout", "Orders"],
      primaryItems: ["Cart", "Payment", "Delivery"],
      statusItems: ["Paid", "Preparing", "Ready"]
    };
  }

  if (project.slug === "iaesthetic") {
    return {
      sideItems: ["Home", "Services", "Booking"],
      primaryItems: ["Treatments", "Promos", "Contact"],
      statusItems: ["Brand", "Care", "Studio"]
    };
  }

  if (project.slug === "grace-rest-skin-studio") {
    return {
      sideItems: ["Studio", "Services", "Contact"],
      primaryItems: ["Facials", "Booking", "Care"],
      statusItems: ["Brand", "Calm", "Studio"]
    };
  }

  const deliverables = project.deliverables.slice(0, 3);
  const primaryItems = project.technologies.slice(0, 3);

  return {
    sideItems:
      deliverables.length > 0 ? deliverables : ["Plan", "Build", "Launch"],
    primaryItems:
      primaryItems.length > 0 ? primaryItems : ["UX", "App", "Ops"],
    statusItems: ["Built", "Active", "Live"]
  };
}

function getLogoOnlyBackground(slug: string) {
  if (slug === "happy-tuna") {
    return "bg-[#EE2C4D]";
  }

  if (slug === "iaesthetic") {
    return "bg-[#efe1dd]";
  }

  if (slug === "grace-rest-skin-studio") {
    return "bg-[#4F7F6C]";
  }

  if (slug === "goyohisgoyoh") {
    return "bg-[#1f2329]";
  }

  return "bg-zinc-200";
}

function useElementHeight<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const updateHeight = () => {
      setHeight(element.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      updateHeight();
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return height;
}
