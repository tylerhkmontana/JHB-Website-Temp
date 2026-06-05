import type { Project } from "@/lib/projects";

type ProjectVisualProps = {
  project: Project;
  className?: string;
  compact?: boolean;
  showCaption?: boolean;
};

export function ProjectVisual({
  project,
  className = "",
  compact = false,
  showCaption = true
}: ProjectVisualProps) {
  return (
    <div
      aria-label={project.heroImage}
      className={`relative overflow-hidden rounded-[8px] bg-gradient-to-br ${project.palette.background} ${className}`}
      role="img"
    >
      <div className="absolute inset-0 opacity-70">
        <div className="absolute left-[8%] top-[18%] h-[42%] w-[18%] rotate-[24deg] rounded-full bg-white/35 blur-xl" />
        <div className="absolute right-[10%] top-[10%] h-[74%] w-[22%] -rotate-[28deg] rounded-full bg-black/35 blur-2xl" />
        <div className="absolute bottom-[12%] left-[20%] h-[18%] w-[70%] -rotate-[12deg] rounded-full bg-white/25 blur-lg" />
      </div>
      {showCaption ? (
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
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
      ) : null}
    </div>
  );
}
