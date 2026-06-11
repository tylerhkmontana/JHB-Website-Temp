import { SiteHeader } from "@/components/site-header";
import { contactEmail } from "@/lib/projects";

const projectTypes = [
  "Website",
  "Web app",
  "Booking flow",
  "Ordering system",
  "Internal tool",
  "Automation"
];

export default function ContactPage() {
  return (
    <main className="min-h-dvh bg-white text-zinc-950">
      <SiteHeader />

      <section className="border-b border-zinc-100 px-4 pb-12 pt-28 md:px-5 md:pt-36">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_320px] md:items-end">
          <div>
            <p className="mb-4 text-sm text-zinc-500">Contact</p>
            <h1 className="max-w-4xl font-display text-[clamp(4rem,10vw,8rem)] leading-[0.92]">
              Tell us what needs to work better.
            </h1>
          </div>
          <div className="max-w-sm md:justify-self-end">
            <p className="text-sm leading-relaxed text-zinc-600">
              Use the form to outline the site, web app, or workflow that needs
              attention. The layout is live now, and submission handling can be
              added next.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-12 px-4 py-16 md:grid-cols-[240px_minmax(0,1fr)] md:px-5 md:py-20">
        <div>
          <p className="text-sm text-zinc-500">Inquiry</p>
          <div className="mt-8 space-y-6 text-sm text-zinc-600">
            <p className="max-w-[24ch] leading-relaxed">
              Best for early scope, redesign discussions, booking flows, online
              ordering, and operational tools.
            </p>
            <div>
              <p className="mb-2 text-zinc-950">Email</p>
              <p>{contactEmail}</p>
            </div>
            <div>
              <p className="mb-2 text-zinc-950">Typical focus</p>
              <p>Websites, web apps, internal tools, and workflow cleanup.</p>
            </div>
          </div>
        </div>

        <div className="max-w-4xl">
          <div className="rounded-[8px] border border-zinc-200 bg-zinc-50 p-5 md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-zinc-600">Name</span>
                <input
                  className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                  placeholder="Your name"
                  type="text"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-zinc-600">Email</span>
                <input
                  className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                  placeholder="name@company.com"
                  type="email"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-zinc-600">
                  Project type
                </span>
                <select className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950">
                  <option value="">Select one</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-zinc-600">Timeline</span>
                <input
                  className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
                  placeholder="This month, next quarter, flexible"
                  type="text"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm text-zinc-600">
                What needs to change?
              </span>
              <textarea
                className="min-h-[220px] w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-950 outline-none transition focus:border-zinc-950"
                placeholder="Describe the current workflow, the pain points, and what a better version should do."
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-zinc-500">
                Form submission is not wired yet.
              </p>
              <button
                className="rounded-full bg-zinc-950 px-5 py-3 text-sm text-white transition hover:bg-zinc-700"
                type="button"
              >
                Send inquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
