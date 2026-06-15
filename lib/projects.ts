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
  highlights?: {
    sectionLabel: string;
    title: string;
    description: string;
    items: {
      eyebrow: string;
      title: string;
      description: string;
      bullets: string[];
      image?: {
        src?: string;
        alt: string;
        hint: string;
      };
      layout?: "feature" | "standard";
    }[];
  };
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
    title: "Happy Tuna",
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
    highlights: {
      sectionLabel: "Platform Highlights",
      title:
        "A custom restaurant ordering platform built for customer checkout, staff operations, and delivery workflows.",
      description:
        "Happy Tuna is a full-stack web platform that brings ordering, branch management, delivery coordination, and customer retention tools into one system.",
      items: [
        {
          eyebrow: "01",
          title: "Customer Ordering Experience",
          description:
            "The ordering flow supports menu browsing, guest checkout, saved account paths, phone verification, and payment handling without breaking the purchase journey.",
          bullets: [
            "Guest and signed-in checkout paths",
            "Address and recipient phone verification",
            "Stripe payment flow across web ordering"
          ],
          image: {
            alt: "Placeholder for Happy Tuna checkout experience",
            hint: "Checkout or cart flow screenshot"
          },
          layout: "feature"
        },
        {
          eyebrow: "02",
          title: "Smart Delivery and Scheduling",
          description:
            "The platform handles pickup or delivery, scheduled ordering, ETA support, and branch selection logic that adapts to the customer's address and cart compatibility.",
          bullets: [
            "Scheduled orders and timing validation",
            "Delivery ETA and quote support",
            "Nearest-branch matching with compatibility checks"
          ],
          image: {
            alt: "Placeholder for Happy Tuna scheduling and delivery tools",
            hint: "Delivery timing or order scheduling screenshot"
          }
        },
        {
          eyebrow: "03",
          title: "Branch-Aware Menu Control",
          description:
            "Managers can control what is visible and available at each branch, including sold-out states, modifier overrides, and operating-hour rules that affect ordering.",
          bullets: [
            "Per-branch menu assignments",
            "Sold-out and modifier override controls",
            "Branch hours and operational status management"
          ],
          image: {
            alt: "Placeholder for Happy Tuna branch and menu management",
            hint: "Menu CMS or branch settings screenshot"
          }
        },
        {
          eyebrow: "04",
          title: "Real-Time Order Operations",
          description:
            "The admin side includes live order handling, scheduled order tabs, prep-time settings, refunds, and native-app support for faster restaurant-side execution.",
          bullets: [
            "Pending, scheduled, and completed order views",
            "Prep-time controls and auto-accept support",
            "Refund and order action workflows"
          ],
          image: {
            alt: "Placeholder for Happy Tuna operations dashboard",
            hint: "Order dashboard screenshot"
          },
          layout: "feature"
        },
        {
          eyebrow: "05",
          title: "Retention and Marketing Tools",
          description:
            "Beyond transactions, the system includes campaigns, memberships, and gift card management so repeat-purchase mechanics live inside the same platform.",
          bullets: [
            "Campaign and promotion management",
            "Membership-based pricing and benefits",
            "Gift card purchase and overview tools"
          ],
          image: {
            alt: "Placeholder for Happy Tuna marketing dashboard",
            hint: "Campaign or gift card dashboard screenshot"
          }
        }
      ]
    },
    screenshots: [],
    palette: {
      background: "from-zinc-950 via-red-900 to-amber-400",
      foreground: "text-white",
      accent: "bg-amber-300"
    }
  },
  {
    title: "iAesthetic",
    slug: "project-two",
    industry: "Beauty, skincare, and wellness",
    clientType: "Beauty service brand",
    problem:
      "The brand needed a website that could present treatments clearly, support service discovery, and guide visitors toward booking or contact without losing the premium feel of the business.",
    solution:
      "JHB built a service-focused website with branded landing pages, treatment details, booking entry points, and supporting admin-facing structure.",
    workflowImprovement:
      "Treatment details, promotions, booking paths, and staff follow-up moved into clearer digital flows that are easier for customers to understand and easier for the team to manage.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
    result:
      "The website gives the brand a more polished digital presence while supporting service discovery, appointment interest, and internal booking management.",
    projectType: "Brand website",
    stage: "Built",
    deliverables: [
      "Brand website",
      "Service pages",
      "Booking flow",
      "Admin tools"
    ],
    summary:
      "A beauty website built around brand presentation, service discovery, booking, and admin support.",
    heroImage: "Placeholder image area for iAesthetic website",
    logos: [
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
    title: "Grace Rest Skin Studio",
    slug: "project-three",
    industry: "Skincare and wellness",
    clientType: "Skincare studio",
    problem:
      "The studio needed a clearer online presence that could explain services, reflect the brand atmosphere, and make it easier for visitors to move toward booking or contact.",
    solution:
      "JHB created a skincare studio website with service pages, brand-led presentation, booking entry points, and supporting administrative structure.",
    workflowImprovement:
      "Service discovery, booking paths, and client follow-up moved into a clearer digital flow that is easier for visitors to understand and easier for the studio to manage.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Firebase"],
    result:
      "The site establishes a more polished digital presence for the studio while creating a stronger foundation for service discovery and booking conversion.",
    projectType: "Brand website",
    stage: "Built",
    deliverables: ["Brand website", "Service pages", "Booking flow", "Admin tools"],
    summary:
      "A skincare studio website built around brand atmosphere, service discovery, booking, and admin support.",
    heroImage: "Placeholder image area for Grace Rest Skin Studio website",
    logos: [
      {
        src: "/work/beauty/grace-logo.png",
        alt: "Grace Rest Skin Studio logo",
        label: "Grace Rest Skin Studio"
      }
    ],
    screenshots: [],
    palette: {
      background: "from-[#1f3b30] via-[#3d6656] to-[#4F7F6C]",
      foreground: "text-white",
      accent: "bg-[#4F7F6C]"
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
