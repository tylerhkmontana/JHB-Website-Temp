export type Project = {
  title: string;
  slug: string;
  industry: string;
  clientType: string;
  problem: string;
  solution: string;
  workflowImprovement: string;
  technologies: string[];
  result: string;
  projectType: string;
  stage: string;
  deliverables: string[];
  summary: string;
  heroImage: string;
  screenshots: string[];
  externalUrl?: string;
  palette: {
    background: string;
    foreground: string;
    accent: string;
  };
};

export const contactEmail = "hello@jhb.studio";
export const externalFormUrl = `mailto:${contactEmail}?subject=Project%20inquiry%20for%20JHB`;

export const projects: Project[] = [
  {
    title: "Project One",
    slug: "project-one",
    industry: "Local service business",
    clientType: "Small business",
    problem:
      "The team relied on calls, spreadsheets, and manual follow-ups to coordinate customer requests.",
    solution:
      "JHB designed a focused intake experience and an internal workflow that made requests easier to capture, review, and complete.",
    workflowImprovement:
      "Customer information moved into one clear flow, reducing repeated handoffs and making next steps easier for staff to track.",
    technologies: ["Next.js", "TypeScript", "Workflow design"],
    result:
      "The business gained a clearer intake process and a more reliable way to manage customer follow-up without adding operational complexity.",
    projectType: "Workflow system",
    stage: "Placeholder",
    deliverables: ["Web experience", "Operational flow", "Admin handoff"],
    summary:
      "A workflow-first customer intake experience for a local service business.",
    heroImage: "Placeholder gradient visual for Project One",
    screenshots: [],
    palette: {
      background: "from-zinc-950 via-neutral-800 to-stone-500",
      foreground: "text-white",
      accent: "bg-lime-300"
    }
  },
  {
    title: "Project Two",
    slug: "project-two",
    industry: "Food and ordering",
    clientType: "Local business",
    problem:
      "Orders were tracked across disconnected messages, making it difficult to see status, timing, and customer details.",
    solution:
      "JHB mapped the ordering process and created a digital flow for order capture, status visibility, and staff coordination.",
    workflowImprovement:
      "Order details became easier to find and update, helping the team reduce confusion during busy operating windows.",
    technologies: ["Next.js", "TypeScript", "Order flow planning"],
    result:
      "The workflow became more structured and easier for staff to operate consistently.",
    projectType: "Order workflow",
    stage: "Placeholder",
    deliverables: ["Order flow", "Status model", "Customer touchpoints"],
    summary:
      "A cleaner order workflow designed to replace scattered manual tracking.",
    heroImage: "Placeholder gradient visual for Project Two",
    screenshots: [],
    palette: {
      background: "from-sky-950 via-cyan-700 to-emerald-300",
      foreground: "text-white",
      accent: "bg-cyan-200"
    }
  },
  {
    title: "Project Three",
    slug: "project-three",
    industry: "Appointments and booking",
    clientType: "Service operator",
    problem:
      "Booking requests required repeated back-and-forth communication and manual schedule checks.",
    solution:
      "JHB structured a booking flow that clarified request details, availability expectations, and confirmation steps.",
    workflowImprovement:
      "The booking process became easier for customers to start and easier for the business to respond to consistently.",
    technologies: ["Next.js", "TypeScript", "UX design"],
    result:
      "The client gained a clearer appointment request path and reduced ambiguity around follow-up.",
    projectType: "Booking flow",
    stage: "Placeholder",
    deliverables: ["Booking UX", "Request structure", "Follow-up flow"],
    summary:
      "A booking-focused experience that reduces manual back-and-forth.",
    heroImage: "Placeholder gradient visual for Project Three",
    screenshots: [],
    palette: {
      background: "from-rose-950 via-red-600 to-orange-300",
      foreground: "text-white",
      accent: "bg-orange-200"
    }
  },
  {
    title: "Project Four",
    slug: "project-four",
    industry: "Internal operations",
    clientType: "Early-stage startup",
    problem:
      "Operational information lived in several tools, making handoffs and status checks slower than necessary.",
    solution:
      "JHB organized the workflow into a lightweight internal tool concept with clearer data ownership and team-facing views.",
    workflowImprovement:
      "Team members could understand work status faster and spend less time searching across disconnected sources.",
    technologies: ["Next.js", "TypeScript", "Internal tools"],
    result:
      "The team gained a more centralized operating picture and a clearer foundation for future automation.",
    projectType: "Internal tool",
    stage: "Placeholder",
    deliverables: ["Dashboard concept", "Workflow model", "Integration plan"],
    summary:
      "A lightweight internal operations flow for clearer team handoffs.",
    heroImage: "Placeholder gradient visual for Project Four",
    screenshots: [],
    palette: {
      background: "from-indigo-950 via-blue-600 to-teal-200",
      foreground: "text-white",
      accent: "bg-teal-200"
    }
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
