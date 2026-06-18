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

  const isGrace = project.slug === "grace-rest-skin-studio";

  return (
    <main className="bg-white text-zinc-950">
      <SiteHeader />

      <ProjectVisual
        className="h-[62vh] rounded-none md:h-[78vh]"
        project={project}
      />

      <section className="mx-auto w-full max-w-6xl px-4 py-8 md:px-5">
        <dl
          className={`grid grid-cols-2 gap-4 border-b pb-5 md:grid-cols-3 ${
            isGrace ? "border-[#4F7F6C]/25" : "border-zinc-200"
          }`}
        >
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Project Type</dt>
            <dd className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
              {project.projectType}
            </dd>
          </div>
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Deliverables</dt>
            <dd className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
              {project.deliverables.join(", ")}
            </dd>
          </div>
          <div>
            <dt className="mb-1 text-sm text-zinc-950">Live Link</dt>
            <dd className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
              <a
                className="underline underline-offset-4 transition hover:text-zinc-950"
                href={project.externalUrl ?? ""}
                rel={project.externalUrl ? "noreferrer" : undefined}
                target={project.externalUrl ? "_blank" : undefined}
              >
                Visit site
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <ProjectOverview isGrace={isGrace} project={project} />

      <section
        className={`mx-auto grid w-full max-w-6xl gap-10 border-t px-4 py-20 md:px-5 ${
          isGrace ? "border-[#4F7F6C]/15" : "border-zinc-100"
        }`}
      >
        <p className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
          Technologies
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              className={`rounded-full px-4 py-2 text-sm ${
                isGrace
                  ? "bg-[#4F7F6C]/10 text-[#4F7F6C]"
                  : "bg-zinc-100 text-zinc-950"
              }`}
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

function InfoBlock({
  isGrace = false,
  label,
  value
}: {
  isGrace?: boolean;
  label: string;
  value: string;
}) {
  return (
    <article
      className={`rounded-[8px] p-6 ${
        isGrace ? "bg-[#4F7F6C]/8" : "bg-zinc-100"
      }`}
    >
      <h2 className={`mb-4 text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
        {label}
      </h2>
      <p className="text-lg leading-relaxed">{value}</p>
    </article>
  );
}

function ProjectOverview({
  isGrace,
  project
}: {
  isGrace: boolean;
  project: NonNullable<ReturnType<typeof getProject>>;
}) {
  const highlights = getProjectHighlights(project);
  const overviewDescription = highlights?.description ?? project.solution;

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-20 px-4 py-20 md:px-5">
      <div>
        <p className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>Overview</p>
        <div className="mt-10 max-w-4xl">
          <h2 className="font-display text-4xl leading-tight md:text-6xl">
            {project.summary}
          </h2>
          <p
            className={`mt-6 max-w-3xl text-base leading-7 md:text-lg ${
              isGrace ? "text-[#4F7F6C]/85" : "text-zinc-600"
            }`}
          >
            {overviewDescription}
          </p>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <InfoBlock
            isGrace={isGrace}
            label="Customer / industry"
            value={project.industry}
          />
          <InfoBlock isGrace={isGrace} label="Client type" value={project.clientType} />
        </div>
      </div>

      {highlights ? (
        <div>
          <div className={`border-t pt-20 ${isGrace ? "border-[#4F7F6C]/15" : "border-zinc-100"}`}>
            <p className={`text-sm ${isGrace ? "text-[#4F7F6C]" : "text-zinc-500"}`}>
              {highlights.sectionLabel}
            </p>
            <div className="mt-10 grid gap-24 md:gap-28">
              {highlights.items.map((item) => (
                <HighlightRow isGrace={isGrace} item={item} key={item.title} />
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
  isGrace = false,
  item
}: {
  isGrace?: boolean;
  item: NonNullable<
    NonNullable<ReturnType<typeof getProject>>["highlights"]
  >["items"][number];
}) {
  return (
    <article className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <HighlightMedia isGrace={isGrace} item={item} />

      <div>
        <p
          className={`mb-4 text-xs uppercase tracking-[0.18em] ${
            isGrace ? "text-[#4F7F6C]" : "text-zinc-500"
          }`}
        >
          {item.eyebrow}
        </p>
        <h3 className="font-display text-4xl leading-tight md:text-5xl">
          {item.title}
        </h3>
        <p
          className={`mt-5 max-w-xl text-lg leading-8 ${
            isGrace ? "text-[#4F7F6C]/85" : "text-zinc-600"
          }`}
        >
          {item.description}
        </p>
        <ul
          className={`mt-8 grid gap-3 text-base leading-relaxed ${
            isGrace ? "text-[#36584a]" : "text-zinc-700"
          }`}
        >
          {item.bullets.map((bullet) => (
            <li className="grid grid-cols-[12px_1fr] gap-3" key={bullet}>
              <span
                aria-hidden="true"
                className={`mt-[0.62em] size-1.5 rounded-full ${
                  isGrace ? "bg-[#4F7F6C]" : "bg-zinc-950"
                }`}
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
  isGrace = false,
  item
}: {
  isGrace?: boolean;
  item: NonNullable<
    NonNullable<ReturnType<typeof getProject>>["highlights"]
  >["items"][number];
}) {
  return (
    <div
      className={`w-full overflow-hidden rounded-[8px] border ${
        isGrace
          ? "border-[#4F7F6C]/20 bg-[#4F7F6C]/5"
          : "border-zinc-200 bg-zinc-50"
      }`}
    >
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
          <div
            className={`grid h-full grid-rows-[1fr_auto] gap-6 rounded-[8px] border border-dashed bg-white p-5 md:p-7 ${
              isGrace ? "border-[#4F7F6C]/35" : "border-zinc-300"
            }`}
          >
            <div>
              <p
                className={`text-xs uppercase tracking-[0.18em] ${
                  isGrace ? "text-[#4F7F6C]/70" : "text-zinc-400"
                }`}
              >
                Image Placeholder
              </p>
              <p className="mt-4 max-w-xs text-2xl leading-tight text-zinc-950 md:text-3xl">
                {item.image?.hint ?? "Future product screenshot"}
              </p>
            </div>
            <div className="grid gap-3">
              <div
                className={`h-3 w-24 rounded-full ${
                  isGrace ? "bg-[#4F7F6C]/25" : "bg-zinc-200"
                }`}
              />
              <div className="grid gap-3 md:grid-cols-3">
                <div
                  className={`h-20 rounded-[8px] ${
                    isGrace ? "bg-[#4F7F6C]/10" : "bg-zinc-100"
                  }`}
                />
                <div
                  className={`h-20 rounded-[8px] ${
                    isGrace ? "bg-[#4F7F6C]/10" : "bg-zinc-100"
                  }`}
                />
                <div
                  className={`h-20 rounded-[8px] ${
                    isGrace ? "bg-[#4F7F6C]/10" : "bg-zinc-100"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
