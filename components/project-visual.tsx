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
  const showPrimaryItems = !hasMeasuredMockup || mockupHeight >= minPrimaryItemsHeight;
  const showSidePanel = !hasMeasuredMockup || mockupHeight >= minSidePanelHeight;
  const showStatusPanel = !hasMeasuredMockup || mockupHeight >= minStatusPanelHeight;

  return (
    <div
      aria-label={project.heroImage}
      className={`relative overflow-hidden rounded-[8px] ${
        logoOnly ? logoOnlyBackground : backgroundClassName
      } ${className}`}
      role="img"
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
              compactMockup ? "h-[53%] min-h-[18rem] -translate-y-[10%]" : "h-[60%]"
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

            <div
              className={`absolute left-1/2 top-1/2 w-[78%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[8px] border border-white/25 bg-white/90 text-zinc-950 shadow-2xl md:w-[58%] ${
                compactMockup ? "h-full p-3" : "h-full p-4"
              }`}
            >
              <div className={compactMockup ? "mb-3 flex items-center justify-between" : "mb-4 flex items-center justify-between"}>
                <div>
                  <div
                    className={`rounded-full bg-zinc-900/80 ${
                      compactMockup ? "mb-1.5 h-2 w-[4.5rem]" : "mb-2 h-2 w-20"
                    }`}
                  />
                  <div className={`rounded-full bg-zinc-300 ${compactMockup ? "h-2 w-28" : "h-2 w-32"}`} />
                </div>
                <span className={`size-3 rounded-full ${project.palette.accent}`} />
              </div>
              <div
                className={`grid h-[calc(100%-2.25rem)] ${
                  showPrimaryItems ? "grid-rows-[1fr_auto]" : "grid-rows-1"
                } ${compactMockup ? "gap-3" : "gap-4"}`}
              >
                <div className={`rounded-[8px] bg-zinc-100 ${compactMockup ? "p-2.5" : "p-3"}`}>
                  <div
                    className={`mb-3 flex items-center justify-center overflow-hidden rounded-[8px] ${
                      compactMockup ? "h-20 md:h-28" : "h-24 md:h-32"
                    } ${
                      isHappyTuna && !neutralLogoPreview
                        ? "bg-[#EE2C4D]"
                        : isGrace
                          ? "bg-[#4F7F6C]"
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
                      <div className="h-2 w-3/4 rounded-full bg-zinc-900/80" />
                      <div className="h-2 w-1/2 rounded-full bg-zinc-300" />
                    </div>
                  ) : null}
                </div>
                {showPrimaryItems ? (
                  <div className={compactMockup ? "grid grid-cols-3 gap-1.5" : "grid grid-cols-3 gap-2"}>
                    {mock.primaryItems.map((item) => (
                      <div
                        className={`rounded-[8px] bg-zinc-100 text-center text-[10px] font-medium leading-tight text-zinc-600 ${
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
            </div>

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
    return "bg-slate-800";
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
