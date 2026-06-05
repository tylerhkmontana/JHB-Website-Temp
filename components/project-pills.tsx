import Link from "next/link";
import type { Project } from "@/lib/projects";

type ProjectPillsProps = {
  projects: Project[];
  activeSlug?: string;
  onPreview?: (slug: string) => void;
  onReset?: () => void;
  inverted?: boolean;
  mobileDirect?: boolean;
};

export function ProjectPills({
  projects,
  activeSlug,
  onPreview,
  onReset,
  inverted = false,
  mobileDirect = false
}: ProjectPillsProps) {
  const baseClass = inverted
    ? "bg-white/15 text-white hover:bg-white/25"
    : "bg-zinc-100 text-zinc-950 hover:bg-zinc-200";

  const activeClass = inverted ? "bg-white/30" : "bg-zinc-950 text-white";

  return (
    <nav aria-label="Project links" className="flex flex-col items-start gap-2">
      {projects.map((project) => (
        <Link
          className={`focus-ring rounded-full px-4 py-2 text-sm leading-none transition ${
            activeSlug === project.slug ? activeClass : baseClass
          }`}
          href={`/work/${project.slug}`}
          key={project.slug}
          onBlur={mobileDirect ? undefined : onReset}
          onFocus={mobileDirect ? undefined : () => onPreview?.(project.slug)}
          onMouseEnter={mobileDirect ? undefined : () => onPreview?.(project.slug)}
          onMouseLeave={mobileDirect ? undefined : onReset}
        >
          {project.title}
        </Link>
      ))}
      <Link
        className={`focus-ring rounded-full px-4 py-2 text-sm leading-none transition ${baseClass}`}
        href="/#work"
        onBlur={mobileDirect ? undefined : onReset}
        onMouseLeave={mobileDirect ? undefined : onReset}
      >
        All Work
      </Link>
    </nav>
  );
}
