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

      <ProjectVisual
        className="h-[62vh] rounded-none md:h-[78vh]"
        project={project}
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-8 md:px-5">
        <dl className="grid grid-cols-2 gap-4 border-b border-zinc-200 pb-5">
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Project Type</dt>
            <dd className="text-sm text-zinc-500">{project.projectType}</dd>
          </div>
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Deliverables</dt>
            <dd className="text-sm text-zinc-500">
              {project.deliverables.join(", ")}
            </dd>
          </div>
        </dl>
      </section>

      <ProjectOverview project={project} />

      <section className="mx-auto grid w-full max-w-6xl gap-10 border-t border-zinc-100 px-4 py-20 md:px-5">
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

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-[8px] bg-zinc-100 p-6">
      <h2 className="mb-4 text-sm text-zinc-500">{label}</h2>
      <p className="text-lg leading-relaxed">{value}</p>
    </article>
  );
}

function ProjectOverview({
  project
}: {
  project: NonNullable<ReturnType<typeof getProject>>;
}) {
  const highlights = getProjectHighlights(project);
  const overviewDescription = highlights?.description ?? project.solution;

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-20 px-4 py-20 md:px-5">
      <div>
        <p className="text-sm text-zinc-500">Overview</p>
        <div className="mt-10 max-w-4xl">
          <h2 className="font-display text-4xl leading-tight md:text-6xl">
            {project.summary}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-zinc-600 md:text-lg">
            {overviewDescription}
          </p>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <InfoBlock label="Customer / industry" value={project.industry} />
          <InfoBlock label="Client type" value={project.clientType} />
        </div>
      </div>

      {highlights ? (
        <div>
          <div className="border-t border-zinc-100 pt-20">
            <p className="text-sm text-zinc-500">
              {highlights.sectionLabel}
            </p>
            <div className="mt-10 grid gap-24 md:gap-28">
              {highlights.items.map((item) => (
                <HighlightRow item={item} key={item.title} />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function getProjectHighlights(
  project: NonNullable<ReturnType<typeof getProject>>
) {
  if (project.highlights) {
    return project.highlights;
  }

  return {
    sectionLabel: "Highlights",
    title: project.summary,
    description: project.solution,
    items: [
      {
        eyebrow: "01",
        title: "Problem Context",
        description: project.problem,
        bullets: [
          project.industry,
          project.clientType,
          project.projectType
        ],
        image: {
          alt: `${project.title} problem context placeholder`,
          hint: "Hero or product context screenshot"
        }
      },
      {
        eyebrow: "02",
        title: "Provided Solution",
        description: project.solution,
        bullets: [
          project.deliverables[0] ?? "Primary deliverable",
          project.deliverables[1] ?? "Supporting deliverable",
          project.deliverables[2] ?? "Implementation deliverable"
        ],
        image: {
          alt: `${project.title} solution placeholder`,
          hint: "Core workflow or experience screenshot"
        }
      },
      {
        eyebrow: "03",
        title: "Workflow Improvement",
        description: project.workflowImprovement,
        bullets: [
          project.technologies[0] ?? "Technology",
          project.technologies[1] ?? "Platform",
          project.technologies[2] ?? "Implementation detail"
        ],
        image: {
          alt: `${project.title} workflow improvement placeholder`,
          hint: "Process or dashboard screenshot"
        }
      },
      {
        eyebrow: "04",
        title: "Result and Direction",
        description: project.result,
        bullets: [
          project.deliverables[project.deliverables.length - 1] ?? "Result area",
          project.technologies[project.technologies.length - 1] ?? "Delivery stack",
          project.projectType
        ],
        image: {
          alt: `${project.title} result placeholder`,
          hint: "Outcome or supporting interface screenshot"
        }
      }
    ]
  };
}

function HighlightRow({
  item
}: {
  item: NonNullable<
    NonNullable<ReturnType<typeof getProject>>["highlights"]
  >["items"][number];
}) {
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <HighlightMedia item={item} />

      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.18em] text-zinc-500">
          {item.eyebrow}
        </p>
        <h3 className="font-display text-4xl leading-tight md:text-5xl">
          {item.title}
        </h3>
        <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">
          {item.description}
        </p>
        <ul className="mt-8 grid gap-3 text-base leading-relaxed text-zinc-700">
          {item.bullets.map((bullet) => (
            <li className="grid grid-cols-[12px_1fr] gap-3" key={bullet}>
              <span
                aria-hidden="true"
                className="mt-[0.62em] size-1.5 rounded-full bg-zinc-950"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function HighlightMedia({
  item
}: {
  item: NonNullable<
    NonNullable<ReturnType<typeof getProject>>["highlights"]
  >["items"][number];
}) {
  return (
    <div className="w-full overflow-hidden rounded-[8px] border border-zinc-200 bg-zinc-50">
      {item.image?.src ? (
        <div className="relative aspect-[612/424] w-full">
          <Image
            alt={item.image.alt}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            src={item.image.src}
          />
        </div>
      ) : (
        <div className="aspect-[612/424] min-h-[260px] w-full p-5 md:min-h-[360px] md:p-8">
          <div className="grid h-full grid-rows-[1fr_auto] gap-6 rounded-[8px] border border-dashed border-zinc-300 bg-white p-5 md:p-7">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">
                Image Placeholder
              </p>
              <p className="mt-4 max-w-xs text-2xl leading-tight text-zinc-950 md:text-3xl">
                {item.image?.hint ?? "Future product screenshot"}
              </p>
            </div>
            <div className="grid gap-3">
              <div className="h-3 w-24 rounded-full bg-zinc-200" />
              <div className="grid gap-3 md:grid-cols-3">
                <div className="h-20 rounded-[8px] bg-zinc-100" />
                <div className="h-20 rounded-[8px] bg-zinc-100" />
                <div className="h-20 rounded-[8px] bg-zinc-100" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
