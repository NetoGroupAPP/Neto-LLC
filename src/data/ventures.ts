export const ventures = [
  {
    id: "technology",
    name: "Neto Tech",
    color: "#91b5d6",
    title: "Engineering the Digital Future.",
    description:
      "Neto Tech builds websites, mobile apps and software that helps teams manage customer relationships and automate daily work.",
    capabilities: [
      "Websites & mobile apps",
      "Custom software & CRM",
      "AI & automation",
      "Dashboards & UI/UX",
      "Optimization & support",
    ],
    url: "https://netotech.net/",
    cta: "Explore Neto Tech",
    world: "Engineering World",
  },
  {
    id: "digital",
    name: "Neto Digital",
    color: "#c4a6be",
    title: "Turning Creativity Into Growth.",
    description:
      "Neto Digital helps brands reach customers through search and paid campaigns, with video, podcasts and content for social channels.",
    capabilities: [
      "SEO & search visibility",
      "Social media & paid ads",
      "Video production",
      "Podcasts & interviews",
      "Personal branding & content",
    ],
    url: "https://netodigital.co/",
    cta: "Explore Neto Digital",
    world: "Creative World",
  },
  {
    id: "platform",
    name: "Neto Group App",
    color: "#9bbfb0",
    title: "Your World. Connected.",
    description:
      "Explore universities, book a language test and plan a trip with the Neto Group App. One profile keeps your services and referrals together.",
    capabilities: [
      "Study abroad & test preparation",
      "Flights, hotels & tours",
      "Visa assistance",
      "Referrals & rewards",
      "Profile management",
    ],
    url: "https://netogroup.ai/",
    cta: "Explore the Platform",
    world: "Connected World",
  },
] as const;
export type VentureId = (typeof ventures)[number]["id"];
