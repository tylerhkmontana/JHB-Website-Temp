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

export const projects: Project[] = [
  {
    title: "Happy Tuna",
    slug: "happy-tuna",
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
      sectionLabel: "Highlights",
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
            src: "/work/happytuna/highlight-01-customer-ordering.png",
            alt: "Happy Tuna campaigns, memberships, gift cards, retention, and activity dashboard",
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
            src: "/work/happytuna/highlight-02-smart-delivery.png",
            alt: "Happy Tuna desktop ordering page and mobile scheduled order summary",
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
            src: "/work/happytuna/highlight-03-branch-menu.png",
            alt: "Happy Tuna smart delivery and scheduling system illustration",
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
            src: "/work/happytuna/highlight-04-order-operations.png",
            alt: "Happy Tuna branch menu controls and ordering availability dashboard",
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
            src: "/work/happytuna/highlight-05-retention-marketing.png",
            alt: "Happy Tuna order operations dashboard with pending, scheduled, and completed orders",
            hint: "Campaign or gift card dashboard screenshot"
          }
        }
      ]
    },
    screenshots: [],
    externalUrl: "https://order.happytuna.com/",
    palette: {
      background: "from-[#7f1026] via-[#EE2C4D] to-[#ff8aa0]",
      foreground: "text-white",
      accent: "bg-[#EE2C4D]"
    }
  },
  {
    title: "iAesthetic",
    slug: "iaesthetic",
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
    highlights: {
      sectionLabel: "Highlights",
      title:
        "A polished beauty service platform built for presentation, purchase, booking, search, and promotion.",
      description:
        "iAesthetic combines a fully custom aesthetic website with Stripe-powered service purchases, booking flows tied to purchases, SEO foundations, and built-in promotion tools.",
      items: [
        {
          eyebrow: "01",
          title: "Custom Aesthetic Website",
          description:
            "JHB designed and built a custom website that gives the brand a polished beauty-focused presence while keeping services clear and easy to browse.",
          bullets: [
            "Fully custom visual design",
            "Beauty and skincare-focused presentation",
            "Service pages built for clear discovery"
          ],
          image: {
            src: "/work/beauty/iaesthetic-highlight-01-custom-website.png",
            alt: "iAesthetic desktop and mobile website homepage mockups",
            hint: "Homepage or service landing page"
          },
          layout: "feature"
        },
        {
          eyebrow: "02",
          title: "Stripe Service Purchase and Booking",
          description:
            "Customers can purchase services online through Stripe, then move into a booking flow based on the service they bought.",
          bullets: [
            "Online service purchase flow",
            "Stripe payment integration",
            "Booking path connected to purchased services"
          ],
          image: {
            src: "/work/beauty/iaesthetic-highlight-02-booking-flow.png",
            alt: "iAesthetic appointment booking modal with service, date, and time selection",
            hint: "Checkout or booking flow"
          }
        },
        {
          eyebrow: "03",
          title: "SEO Traffic Foundation",
          description:
            "SEO structure gives the site a stronger foundation for search visibility, helping the brand reach more people looking for beauty and skincare services.",
          bullets: [
            "SEO-ready site structure",
            "Service content organized for search",
            "Metadata support for traffic growth"
          ],
          image: {
            src: "/work/beauty/iaesthetic-highlight-03-seo-foundation.png",
            alt: "iAesthetic search, product, analytics, and growth illustration",
            hint: "Search visibility or analytics view"
          }
        },
        {
          eyebrow: "04",
          title: "Built-In Promotion Tools",
          description:
            "Promotion tools give the team a practical way to feature offers, campaigns, and service pushes without rebuilding the website.",
          bullets: [
            "Promotion management support",
            "Featured offers for services",
            "Marketing-ready content workflow"
          ],
          image: {
            src: "/work/beauty/iaesthetic-highlight-04-promotion-tools.png",
            alt: "iAesthetic promotion tools dashboard illustration with campaigns, gifts, and analytics",
            hint: "Promotion dashboard or offer layout"
          },
          layout: "feature"
        }
      ]
    },
    screenshots: [],
    externalUrl: "https://iaesthetic-v2.web.app/",
    palette: {
      background: "from-[#8c6f68] via-[#d8b7ae] to-[#efe1dd]",
      foreground: "text-white",
      accent: "bg-[#efe1dd]"
    }
  },
  {
    title: "Grace Rest Skin Studio",
    slug: "grace-rest-skin-studio",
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
    highlights: {
      sectionLabel: "Highlights",
      title:
        "A polished skincare web system built for presence, booking, search, and retention.",
      description:
        "Grace Rest Skin Studio combines an aesthetic custom website with SEO setup, Google profile support, native-app-style admin tools, and customer data foundations for future marketing.",
      items: [
        {
          eyebrow: "01",
          title: "Custom Aesthetic Website",
          description:
            "JHB designed and built the site from scratch to reflect the calm, refined atmosphere of the skincare studio while making services easier to understand.",
          bullets: [
            "Custom brand-led website design",
            "Service-focused page structure",
            "Visual direction tailored to skincare and wellness"
          ],
          image: {
            src: "/work/beauty/grace-highlight-01-custom-website.png",
            alt: "Grace Rest Skin Studio desktop and mobile homepage mockups",
            hint: "Homepage or service page design"
          },
          layout: "feature"
        },
        {
          eyebrow: "02",
          title: "SEO and Google Profile Setup",
          description:
            "Search visibility work and Google profile setup gave the studio a stronger local discovery foundation, helping the business move toward twice the traffic.",
          bullets: [
            "SEO-ready page structure and metadata",
            "Google Business Profile setup support",
            "Local discovery improvements for service searches"
          ],
          image: {
            src: "/work/beauty/grace-highlight-02-seo-google-profile.png",
            alt: "Grace Rest Skin Studio local search, map, business profile, and growth illustration",
            hint: "Search profile or local SEO view"
          }
        },
        {
          eyebrow: "03",
          title: "CMS and Native-App Booking",
          description:
            "A custom CMS and booking workflow let the studio manage content and appointments through an app-like operational experience.",
          bullets: [
            "Custom CMS for service and site content",
            "Booking system tailored to studio operations",
            "Native-app-style management workflow"
          ],
          image: {
            src: "/work/beauty/grace-highlight-03-cms-booking.png",
            alt: "Grace Rest Skin Studio admin dashboard and mobile booking confirmation mockups",
            hint: "CMS dashboard or booking management"
          }
        },
        {
          eyebrow: "04",
          title: "Customer Retention Foundation",
          description:
            "Customer information is retained in a structured way so the studio can support follow-up, segmentation, and future marketing tools.",
          bullets: [
            "Customer information capture",
            "Marketing-ready customer records",
            "Foundation for follow-up and retention campaigns"
          ],
          image: {
            src: "/work/beauty/grace-highlight-04-retention.png",
            alt: "Grace Rest Skin Studio customer retention and marketing workflow illustration",
            hint: "Customer records or marketing tools"
          },
          layout: "feature"
        }
      ]
    },
    screenshots: [],
    externalUrl: "https://gracerestskinstudio.com/",
    palette: {
      background: "from-[#1f3b30] via-[#3d6656] to-[#4F7F6C]",
      foreground: "text-white",
      accent: "bg-[#4F7F6C]"
    }
  },
  {
    title: "goyohisgoyoh",
    slug: "goyohisgoyoh",
    industry: "Graphic design and illustration",
    clientType: "Independent designer / illustrator",
    problem:
      "The designer needed a portfolio site that could present visual work with a simple but distinctive brand system, while making it easy to publish new work and writing over time.",
    solution:
      "JHB built a Next.js portfolio and blog backed by Contentful, using a subtly unique brand system, custom typography choices, SEO optimization, and a zen-style layout that focuses on the beauty of emptiness.",
    workflowImprovement:
      "The designer can manage portfolio entries and blog content through Contentful while the public site keeps the work organized, branded, and easy to browse.",
    technologies: ["Next.js", "TypeScript", "Contentful", "Tailwind CSS"],
    result:
      "The site gives the designer a more memorable digital home, with a CMS foundation that can grow alongside future projects, writing, and portfolio updates.",
    projectType: "CMS portfolio website",
    stage: "Built",
    deliverables: [
      "Portfolio website",
      "Contentful CMS",
      "Blog structure",
      "Brand-led layout system"
    ],
    summary:
      "A subtle, zen-inspired CMS portfolio and blog for a graphic designer and illustrator.",
    heroImage: "Placeholder image area for goyohisgoyoh portfolio website",
    logos: [
      {
        src: "/work/goyohisgoyoh/logo.png",
        alt: "goyohisgoyoh keycap logo",
        label: "goyohisgoyoh"
      }
    ],
    highlights: {
      sectionLabel: "Highlights",
      title:
        "A quiet but distinctive portfolio system for a graphic designer and illustrator.",
      description:
        "goyohisgoyoh uses quiet uniqueness, generous empty space, specific typography, SEO-conscious structure, and a CMS-backed workflow to keep the designer's work clear, memorable, and easy to update.",
      items: [
        {
          eyebrow: "01",
          title: "Subtly Unique Visual System",
          description:
            "The site uses a space gray color theme, deliberate type choices, and spacious composition to create a distinct identity without competing with the work itself.",
          bullets: [
            "Space gray palette across cards and detail pages",
            "Typography chosen to reinforce the designer's tone",
            "Simple surfaces that keep illustration and design work central"
          ],
          image: {
            src: "/work/goyohisgoyoh/highlight-01-brand-system.png",
            alt: "goyohisgoyoh desktop and mobile portfolio mockups showing navigation and poster work",
            hint: "Brand system and homepage direction"
          },
          layout: "feature"
        },
        {
          eyebrow: "02",
          title: "Zen Portfolio Structure",
          description:
            "The portfolio is structured around the beauty of emptiness, giving each project room to breathe while still carrying the designer's quiet point of view.",
          bullets: [
            "Project-first browsing flow",
            "Flexible layouts for design and illustration work",
            "Reduced interface noise around visual assets"
          ],
          image: {
            src: "/work/goyohisgoyoh/highlight-02-portfolio-structure.png",
            alt: "goyohisgoyoh portfolio grid with posters, typography, and illustration work",
            hint: "Portfolio grid or project detail view"
          }
        },
        {
          eyebrow: "03",
          title: "Contentful CMS Publishing Flow",
          description:
            "Contentful gives the designer a practical editing workflow for adding portfolio entries and blog posts without touching the codebase.",
          bullets: [
            "CMS-managed portfolio content",
            "Blog publishing model",
            "Reusable content fields for future growth"
          ],
          image: {
            src: "/work/goyohisgoyoh/highlight-03-contentful-flow.png",
            alt: "CMS editing interface flowing into a published website layout",
            hint: "CMS model or publishing workflow"
          }
        },
        {
          eyebrow: "04",
          title: "SEO-Ready Blog and Portfolio Foundation",
          description:
            "The build creates a durable SEO-optimized foundation for a living portfolio, giving the designer room to expand the site with new work, process writing, and future editorial sections.",
          bullets: [
            "Next.js front end",
            "Contentful-backed content structure",
            "SEO-minded portfolio and blog architecture"
          ],
          image: {
            src: "/work/goyohisgoyoh/highlight-04-seo-foundation.png",
            alt: "Search result and upward arrow illustration representing SEO growth",
            hint: "Blog index or expandable content system"
          },
          layout: "feature"
        }
      ]
    },
    screenshots: [],
    externalUrl: "https://goyohisgoyoh.com",
    palette: {
      background: "from-[#1f2329] via-[#555962] to-[#a4a5a9]",
      foreground: "text-white",
      accent: "bg-[#a4a5a9]"
    }
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
