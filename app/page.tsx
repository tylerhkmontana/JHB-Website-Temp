import Link from "next/link";
import { HomeHero } from "@/components/home-hero";
import { ProjectVisual } from "@/components/project-visual";
import { contactEmail, externalFormUrl, projects } from "@/lib/projects";

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      <section
        className="grid gap-10 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5"
        id="work"
      >
        <div>
          <p className="text-sm text-zinc-500">Selected Work</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              className="focus-ring group block rounded-[8px]"
              href={`/work/${project.slug}`}
              key={project.slug}
            >
              <ProjectVisual
                className="aspect-[4/3] transition duration-300 group-hover:scale-[0.99]"
                compact
                project={project}
                logoOnly
                showCaption={false}
              />
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-medium">{project.title}</h2>
                  <p className="mt-1 max-w-[44ch] text-sm leading-relaxed text-zinc-600">
                    {project.summary}
                  </p>
                </div>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                  {project.projectType}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5"
        id="services"
      >
        <p className="text-sm text-zinc-500">Services</p>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Business websites",
            "Booking and reservation flows",
            "Order workflow systems",
            "Customer dashboards",
            "Internal automation",
            "Existing tool integrations"
          ].map((service) => (
            <div className="rounded-[8px] bg-zinc-100 p-5" key={service}>
              {service}
            </div>
          ))}
        </div>
      </section>

      <section
        className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5"
        id="approach"
      >
        <p className="text-sm text-zinc-500">Approach</p>
        <div className="max-w-4xl">
          <h2 className="font-display text-5xl leading-none md:text-7xl">
            Strategy, design, and development for workflows that need less
            manual effort.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-zinc-600">
            JHB helps diagnose how work moves through a business, then builds
            focused websites, apps, internal tools, and integrations around the
            flow that matters most.
          </p>
        </div>
      </section>

      <section
        className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5"
        id="about"
      >
        <p className="text-sm text-zinc-500">About</p>
        <p className="max-w-3xl text-2xl leading-snug">
          JHB is a New York-based development studio working with local
          businesses, independent teams, and early-stage startups. Remote
          projects are welcome.
        </p>
      </section>

      <section
        className="grid gap-10 border-t border-zinc-100 px-4 py-20 md:grid-cols-[240px_1fr] md:px-5"
        id="contact"
      >
        <p className="text-sm text-zinc-500">Contact</p>
        <div>
          <h2 className="font-display text-5xl leading-none md:text-7xl">
            Start with the workflow that feels too manual.
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="focus-ring inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm !text-white transition hover:bg-zinc-700 hover:!text-white"
              href={externalFormUrl}
            >
              Start a project
            </Link>
            <Link
              className="focus-ring px-1 py-3 text-sm text-zinc-700 underline underline-offset-4 transition hover:text-zinc-950"
              href="/#work"
            >
              View work
            </Link>
          </div>
          <p className="mt-4 text-sm text-zinc-500">{contactEmail}</p>
        </div>
      </section>
    </main>
  );
}
