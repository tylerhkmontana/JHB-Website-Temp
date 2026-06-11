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
  logos?: {
    src: string;
    alt: string;
    label: string;
  }[];
  screenshots: string[];
  externalUrl?: string;
  palette: {
    background: string;
    foreground: string;
    accent: string;
  };
};

export const contactEmail = "hello@jhb.studio";
export const externalFormUrl = "/contact";

export const projects: Project[] = [
  {
    title: "Happy Tuna Ordering Platform",
    slug: "project-one",
    industry: "Restaurant and online ordering",
    clientType: "Local restaurant",
    problem:
      "The restaurant needed a complete digital ordering flow that could support customer checkout, order tracking, staff operations, and delivery coordination.",
    solution:
      "JHB built a full-stack ordering platform with a customer-facing web app, admin dashboard, order API, payment handling, and delivery integrations.",
    workflowImprovement:
      "Customers can browse products, place orders, check out, and track order history while staff manage menu items, branches, orders, customers, and marketing from admin views.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Firebase",
      "Stripe",
      "Uber Direct"
    ],
    result:
      "The project created a stronger foundation for online ordering, payment capture, delivery dispatch, scheduled orders, and restaurant-side operations.",
    projectType: "Full-stack web app",
    stage: "Built",
    deliverables: [
      "Customer ordering app",
      "Checkout",
      "Admin dashboard",
      "Order API",
      "Payment and delivery integrations"
    ],
    summary:
      "A restaurant ordering platform with customer checkout, admin operations, payment processing, and delivery coordination.",
    heroImage: "Placeholder image area for restaurant ordering web app",
    logos: [
      {
        src: "/work/happytuna/logo.avif",
        alt: "Happy Tuna logo",
        label: "Happy Tuna"
      }
    ],
    screenshots: [],
    palette: {
      background: "from-zinc-950 via-red-900 to-amber-400",
      foreground: "text-white",
      accent: "bg-amber-300"
    }
  },
  {
    title: "Beauty & Skincare Websites",
    slug: "project-two",
    industry: "Beauty, skincare, and wellness",
    clientType: "Service brands",
    problem:
      "Beauty and skincare businesses need websites that communicate services clearly, feel aligned with the brand, and make it easy for visitors to move toward booking or contact.",
    solution:
      "JHB created two service-focused website experiences with branded landing pages, treatment and service pages, booking entry points, and admin-facing support tools.",
    workflowImprovement:
      "Service details, promotions, booking paths, and staff follow-up moved into clearer digital flows that are easier for customers to understand and easier for teams to manage.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
    result:
      "The sites give each brand a more polished digital presence while supporting practical service discovery, appointment interest, and internal booking management.",
    projectType: "Website collection",
    stage: "Built",
    deliverables: [
      "Brand websites",
      "Service pages",
      "Booking flow",
      "Admin tools"
    ],
    summary:
      "A collection of beauty and skincare websites built around brand presentation, service discovery, booking, and admin support.",
    heroImage: "Placeholder image area for beauty and skincare websites",
    logos: [
      {
        src: "/work/beauty/grace-logo.png",
        alt: "Grace Rest Skin Studio logo",
        label: "Grace Rest Skin Studio"
      },
      {
        src: "/work/beauty/iaesthetic-logo.png",
        alt: "iAesthetic logo",
        label: "iAesthetic"
      }
    ],
    screenshots: [],
    palette: {
      background: "from-stone-950 via-rose-700 to-pink-200",
      foreground: "text-white",
      accent: "bg-pink-200"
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
