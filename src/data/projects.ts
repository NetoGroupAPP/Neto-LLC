import { ventures, type VentureId } from "./ventures";
import { productLinks } from "./products";

export const projectCategories = [
  "Our products",
  "Technology",
  "Digital marketing",
  "Creative production",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];
export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  approved: boolean;
};
export type Metric = {
  label: string;
  value: string;
  period: string;
  attribution: string;
  source: string;
  approved: boolean;
};
export function approvedMetrics(metrics: Metric[] = []) {
  return metrics.filter(
    (m) =>
      m.approved &&
      m.label.trim() &&
      m.value.trim() &&
      m.period.trim() &&
      m.attribution.trim() &&
      m.source.startsWith("https://"),
  );
}

export type Project = {
  id: string;
  slug: string;
  title: string;
  kind: "product" | "website" | "client";
  business: VentureId;
  client?: string;
  industry: string;
  categories: ProjectCategory[];
  summary: string;
  overview: string;
  challenge?: string;
  approach?: string;
  solution?: string;
  deliverables?: string[];
  technologies?: string[];
  images: ProjectImage[];
  metrics?: Metric[];
  sources: string[];
  clientUrl?: string;
  originalCaseUrl?: string;
  status: "draft" | "review" | "published";
  verified: boolean;
  permission: boolean;
};

function usableImage(img: ProjectImage) {
  return (
    img.approved &&
    img.src.startsWith("/images/") &&
    !img.src.includes("..") &&
    Boolean(img.alt.trim()) &&
    img.width > 0 &&
    img.height > 0
  );
}

export function publishable(p: Project) {
  return (
    p.status === "published" &&
    p.verified &&
    p.permission &&
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug) &&
    [p.id, p.title, p.industry, p.summary, p.overview].every((value) =>
      value.trim(),
    ) &&
    (p.kind !== "client" || Boolean(p.client?.trim())) &&
    p.categories.length > 0 &&
    p.sources.some((url) => url.startsWith("https://")) &&
    p.images.some(usableImage)
  );
}

export function publishedProjects(records: Project[]) {
  return records.filter(publishable).map((p) => ({
    ...p,
    images: p.images.filter(usableImage),
    metrics: approvedMetrics(p.metrics),
  }));
}

export function businessFor(id: VentureId) {
  return ventures.find((venture) => venture.id === id)!;
}

export function usefulFilters(items: Project[]) {
  // A second filter with exactly the same results adds no navigation value.
  const groups = new Set<string>();
  const filters = projectCategories.filter((category) => {
    const matches = items.filter((p) => p.categories.includes(category));
    const group = JSON.stringify(matches.map((p) => p.id));
    if (!matches.length || matches.length === items.length || groups.has(group))
      return false;
    groups.add(group);
    return true;
  });
  return items.length >= 3 && filters.length > 1 ? filters : [];
}

// The existing public platform collection. These describe the businesses
// represented by each site, without inferring a development contractor.
const records: Project[] = [
  {
    id: "group-app",
    slug: "neto-group-app",
    title: "Neto Group App",
    kind: "product",
    business: "platform",
    industry: "Education and travel",
    categories: ["Our products"],
    summary:
      "Explore universities, book a language test and plan travel from one mobile account.",
    overview:
      "A student comparing universities may also need a language test, visa documents and a flight. Neto Group puts those steps within reach of the same profile.",
    approach:
      "Start with the destination. Students can explore universities by country and get guidance on course selection and application documents. The travel section brings flights, hotels and tours together.",
    solution:
      "The Android app gives people a place to manage their details, check application updates and review their referral activity.",
    deliverables: [
      "Study and test booking",
      "Travel and visa assistance",
      "Account and referral history",
    ],
    images: [
      {
        src: "/images/products/app-home.webp",
        alt: "Neto Group home screen with education, test preparation and travel services",
        width: 516,
        height: 1024,
        approved: true,
      },
      {
        src: "/images/products/app-study.webp",
        alt: "Country selection and university search in the Neto Group App",
        width: 1024,
        height: 896,
        approved: true,
      },
    ],
    sources: [productLinks.website, productLinks.googlePlay],
    status: "published",
    verified: true,
    permission: true,
  },
  {
    id: "tech-site",
    slug: "neto-tech",
    title: "Neto Tech website",
    kind: "website",
    business: "technology",
    industry: "Software engineering",
    categories: ["Technology"],
    summary:
      "A guide to Neto Tech’s engineering work, from customer websites to the systems behind them.",
    overview:
      "A business may need a website for customers, a dashboard for staff or a system that connects both. Neto Tech’s website helps teams identify which part of their operation needs attention.",
    approach:
      "The site groups services by the task a team wants to tackle. A sales team can start with lead management, while an operations team can explore software for routing work and tracking progress.",
    solution:
      "Visitors can review examples of software capabilities and take a specific requirement to the project inquiry form.",
    deliverables: [
      "Engineering service guides",
      "Workflow and automation examples",
      "Project inquiries",
    ],
    images: [
      {
        src: "/images/projects/neto-tech.webp",
        alt: "Neto Tech’s website introducing its software development services",
        width: 1200,
        height: 833,
        approved: true,
      },
    ],
    sources: ["https://netotech.net/", "https://netotech.net/about"],
    status: "published",
    verified: true,
    permission: true,
  },
  {
    id: "digital-site",
    slug: "neto-digital",
    title: "Neto Digital website",
    kind: "website",
    business: "digital",
    industry: "Marketing and media",
    categories: ["Digital marketing", "Creative production"],
    summary:
      "A look at how Neto Digital connects search, advertising and creative production.",
    overview:
      "The Neto Digital site introduces the choices behind a campaign. Visitors can explore how people find a brand through search, what they see on social channels and where paid advertising fits.",
    approach:
      "The service pages connect marketing goals with specific formats. A team preparing a launch can compare video production, interviews and short social content before discussing a brief.",
    solution:
      "The website pairs service guides with a production gallery and a direct way to discuss campaign goals with Neto Digital.",
    deliverables: [
      "Marketing service guides",
      "Video and podcast production",
      "Creative gallery",
    ],
    images: [
      {
        src: "/images/projects/neto-digital-services.webp",
        alt: "Neto Digital’s marketing services page showing strategy, content and distribution",
        width: 1320,
        height: 830,
        approved: true,
      },
    ],
    sources: [
      "https://netodigital.co/",
      "https://netodigital.co/services/digital-marketing-services-nepal",
      "https://netodigital.co/gallery",
    ],
    status: "published",
    verified: true,
    permission: true,
  },
];
export const projects = publishedProjects(records);
export function findProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
