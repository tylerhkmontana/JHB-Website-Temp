import Image from "next/image";
import type { Project } from "@/lib/projects";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  compact?: boolean;
  neutralLogoPreview?: boolean;
  showCaption?: boolean;
  logoOnly?: boolean;
};

export function ProjectVisual({
  project,
  className = "",
  compact = false,
  neutralLogoPreview = false,
  showCaption = true,
  logoOnly = false
}: ProjectVisualProps) {
  const mock = getProjectMock(project);
  const isHappyTuna = project.slug === "project-one";
  const isBeauty = project.slug === "project-two" || project.slug === "project-three";
  const isGrace = project.slug === "project-three";
  const logoOnlyBackground = getLogoOnlyBackground(project.slug);

  return (
    <div
      aria-label={project.heroImage}
      className={`relative overflow-hidden rounded-[8px] ${
        logoOnly ? logoOnlyBackground : `bg-gradient-to-br ${project.palette.background}`
      } ${className}`}
      role="img"
    >
      {logoOnly ? null : (
        <div className="absolute inset-0 opacity-70">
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
      <div className="absolute inset-0 flex items-center justify-center px-6 py-12">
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
          <div className="relative h-[72%] w-full max-w-[760px]">
            <div className="absolute left-0 top-8 hidden h-[70%] w-[34%] rounded-[8px] border border-white/20 bg-white/15 p-4 shadow-2xl backdrop-blur-md md:block">
              <div className="mb-5 h-2 w-16 rounded-full bg-white/60" />
              <div className="space-y-3">
                {mock.sideItems.map((item) => (
                  <div
                    className="flex items-center justify-between rounded-[8px] bg-white/15 px-3 py-2 text-[11px] text-white/80"
                    key={item}
                  >
                    {item}
                    <span className={`size-2 rounded-full ${project.palette.accent}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute left-1/2 top-1/2 h-full w-[78%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-[8px] border border-white/25 bg-white/90 p-4 text-zinc-950 shadow-2xl md:w-[58%]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="mb-2 h-2 w-20 rounded-full bg-zinc-900/80" />
                  <div className="h-2 w-32 rounded-full bg-zinc-300" />
                </div>
                <span className={`size-3 rounded-full ${project.palette.accent}`} />
              </div>
              <div className="grid h-[calc(100%-2.25rem)] grid-rows-[1fr_auto] gap-4">
                <div className="rounded-[8px] bg-zinc-100 p-3">
                  <div
                    className={`mb-3 flex h-24 items-center justify-center overflow-hidden rounded-[8px] md:h-32 ${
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
                  <div className="space-y-2">
                    <div className="h-2 w-3/4 rounded-full bg-zinc-900/80" />
                    <div className="h-2 w-1/2 rounded-full bg-zinc-300" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {mock.primaryItems.map((item) => (
                    <div
                      className="rounded-[8px] bg-zinc-100 px-2 py-3 text-center text-[10px] font-medium leading-tight text-zinc-600"
                      key={item}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute bottom-3 right-0 hidden w-[30%] rounded-[8px] border border-white/25 bg-zinc-950/70 p-4 text-white shadow-2xl backdrop-blur-md lg:block">
              <div className="mb-4 h-2 w-14 rounded-full bg-white/70" />
              <div className="space-y-2">
                {mock.statusItems.map((item) => (
                  <div className="rounded-[8px] bg-white/10 px-3 py-2 text-[11px]" key={item}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {showCaption ? (
        <div className="absolute inset-x-0 bottom-6 px-4 md:px-5">
          <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/70">
                {project.projectType}
              </p>
              <p
                className={`font-display text-white ${
                  compact ? "text-3xl" : "text-5xl"
                }`}
              >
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
    const isHappyTuna = project.slug === "project-one";

    return (
      <div
        className={`relative h-20 w-20 md:h-24 md:w-24 ${
          isHappyTuna && !neutralLogoPreview ? "logo-spin-slow" : ""
        }`}
      >
        <Image
          alt={logo.alt}
          className="object-contain"
          fill
          sizes="96px"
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
            project.slug === "project-two" || project.slug === "project-three"
              ? "border-[#e6c9c3] bg-white/85"
              : "border-white bg-white/90"
          }`}
          key={logo.src}
        >
          <Image
            alt={logo.alt}
            className="object-contain"
            fill
            sizes="128px"
            src={logo.src}
          />
        </div>
      ))}
    </div>
  );
}

function getProjectMock(project: Project) {
  if (project.slug === "project-one") {
    return {
      sideItems: ["Menu", "Checkout", "Orders"],
      primaryItems: ["Cart", "Payment", "Delivery"],
      statusItems: ["Paid", "Preparing", "Ready"]
    };
  }

  if (project.slug === "project-two") {
    return {
      sideItems: ["Home", "Services", "Booking"],
      primaryItems: ["Treatments", "Promos", "Contact"],
      statusItems: ["Brand", "Care", "Studio"]
    };
  }

  if (project.slug === "project-three") {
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
  if (slug === "project-one") {
    return "bg-[#EE2C4D]";
  }

  if (slug === "project-two") {
    return "bg-[#efe1dd]";
  }

  if (slug === "project-three") {
    return "bg-[#4F7F6C]";
  }

  if (slug === "project-four") {
    return "bg-[#67e8f9]";
  }

  return "bg-zinc-200";
}
