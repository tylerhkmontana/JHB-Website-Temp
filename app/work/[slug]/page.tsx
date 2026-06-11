import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/project-visual";
import { SiteHeader } from "@/components/site-header";
import { getProject, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({
  params
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | JHB`,
      description: project.summary
    }
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-white text-zinc-950">
      <SiteHeader />

      <section className="relative px-4 pb-0 pt-28 md:px-5 md:pt-36">
        <h1 className="font-display text-[clamp(4.5rem,13vw,14rem)] leading-[0.9]">
          {project.title}
        </h1>

        <dl className="mt-24 grid grid-cols-3 gap-4 border-b border-zinc-200 pb-5 md:max-w-4xl">
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Project Type</dt>
            <dd className="text-sm text-zinc-500">{project.projectType}</dd>
          </div>
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Stage</dt>
            <dd className="text-sm text-zinc-500">{project.stage}</dd>
          </div>
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Deliverables</dt>
            <dd className="text-sm text-zinc-500">
              {project.deliverables.join(", ")}
            </dd>
          </div>
        </dl>
      </section>

      <ProjectVisual
        className="h-[62vh] rounded-none md:h-[78vh]"
        project={project}
      />

      {project.logos?.length ? <BrandMarks project={project} /> : null}

      <section className="grid gap-10 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5">
        <p className="text-sm text-zinc-500">Overview</p>
        <div className="max-w-4xl">
          <p className="font-display text-4xl leading-tight md:text-6xl">
            {project.summary}
          </p>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            <InfoBlock label="Customer / industry" value={project.industry} />
            <InfoBlock label="Client type" value={project.clientType} />
          </div>
        </div>
      </section>

      <section className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5">
        <p className="text-sm text-zinc-500">Case Study</p>
        <div className="grid gap-4 md:grid-cols-2">
          <InfoBlock label="Problem" value={project.problem} />
          <InfoBlock label="Provided solution" value={project.solution} />
          <InfoBlock
            label="Improved workflow"
            value={project.workflowImprovement}
          />
          <InfoBlock label="Result or impact" value={project.result} />
        </div>
      </section>

      <section className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5">
        <p className="text-sm text-zinc-500">Technologies</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              className="rounded-full bg-zinc-100 px-4 py-2 text-sm"
              key={technology}
            >
              {technology}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}

function BrandMarks({ project }: { project: NonNullable<ReturnType<typeof getProject>> }) {
  const logos = project.logos ?? [];
  const isCollection = logos.length > 1;

  return (
    <section className="grid gap-10 border-b border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5">
      <p className="text-sm text-zinc-500">Brand Marks</p>
      <div
        className={`grid max-w-5xl gap-4 ${
          isCollection ? "md:grid-cols-2 md:items-center" : "md:grid-cols-[minmax(280px,420px)_1fr]"
        }`}
      >
        {logos.map((logo) => (
          <article
            className="relative min-h-[220px] overflow-hidden rounded-[8px] border border-zinc-200 bg-zinc-50 p-6"
            key={logo.src}
          >
            <div className="absolute right-4 top-4 text-xs uppercase tracking-[0.18em] text-zinc-400">
              {logo.label}
            </div>
            <div className="flex min-h-[172px] items-center justify-center">
              <div
                className={`relative ${isCollection ? "h-28 w-56" : "h-36 w-36"}`}
              >
                <Image
                  alt={logo.alt}
                  className="object-contain"
                  fill
                  sizes={isCollection ? "224px" : "144px"}
                  src={logo.src}
                />
              </div>
            </div>
          </article>
        ))}

        {!isCollection ? (
          <div className="flex items-end rounded-[8px] bg-zinc-950 p-6 text-white">
            <p className="max-w-sm text-lg leading-relaxed text-white/80">
              A brand-led ordering platform built around customer checkout,
              admin operations, payment capture, and delivery coordination.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-[8px] bg-zinc-100 p-6">
      <h2 className="mb-4 text-sm text-zinc-500">{label}</h2>
      <p className="text-lg leading-relaxed">{value}</p>
    </article>
  );
}
