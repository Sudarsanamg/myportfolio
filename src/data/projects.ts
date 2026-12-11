export type Project = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  overview: string;
  problem: string;
  implementation: string;
  challenge: string;
  highlights: string[];
  stack: string[];
  visual: "healthyscreen" | "auraweb" | "preorder";
  status: string;
  links: {
    github?: string;
    live?: string;
  };
  repoNote?: string;
};

export const projects: Project[] = [
  {
    id: "healthyscreen",
    index: "01",
    name: "HealthyScreen",
    kicker: "Chrome extension",
    tagline: "Healthier YouTube habits, by design.",
    overview:
      "A Chrome extension that gives people control over how much attention YouTube takes from them. It combines scheduled blocking, daily limits, and recommendation filtering in a small React surface that runs alongside the site.",
    problem:
      "Infinite feeds, Shorts, and autoplay recommendations make intentional viewing difficult. Existing blockers are either too blunt or too easy to switch off in the moment.",
    implementation:
      "A Manifest V3 extension built with React, TypeScript, and Vite. Content scripts inject controls into YouTube, storage-backed rules track daily usage, and a classifier evaluates recommendations before they reach the feed. The popup and background worker share a typed message contract.",
    challenge:
      "YouTube is a single-page application, so persistence mattered: filters had to survive route changes, stay in sync across tabs, and re-apply without fighting the site’s own rendering.",
    highlights: [
      "Scheduled content blocking",
      "Daily usage limits",
      "YouTube Shorts blocking",
      "Recommendation filtering",
      "AI-powered content classification",
    ],
    stack: ["React", "TypeScript", "Vite", "Manifest V3"],
    visual: "healthyscreen",
    status: "Personal project",
    links: {},
    repoNote: "Source available on request",
  },
  {
    id: "auraweb",
    index: "02",
    name: "ConfinementCares / AuraWeb",
    kicker: "Directory platform",
    tagline: "A location-aware directory that makes discovery feel local.",
    overview:
      "A full-stack directory platform for care and confinement services. Listings are structured, searchable by location, and protected behind a real authentication flow, with a stack chosen for fast iteration and a clean data model.",
    problem:
      "Finding nearby providers often means scattered listings, stale information, and phone calls. AuraWeb centralizes discovery into one structured, searchable directory.",
    implementation:
      "Next.js serves the application while Prisma models the directory on MySQL. Geospatial queries power location-based search, Auth0 handles identity, and Cloudflare provides DNS, caching, and edge protection. API routes keep listing logic server-side and typed.",
    challenge:
      "The hard part was balancing flexible listing data with relational integrity — and designing location queries and cache rules that stay fast without returning stale results.",
    highlights: [
      "Location-based listings",
      "Geospatial search",
      "Authentication with Auth0",
      "Database query optimization",
      "API development",
    ],
    stack: ["Next.js", "Auth0", "Prisma", "MySQL", "Cloudflare"],
    visual: "auraweb",
    status: "Full-stack product",
    links: {},
    repoNote: "Source available on request",
  },
  {
    id: "shopify-preorder",
    index: "03",
    name: "Shopify Preorder SaaS",
    kicker: "Internship project",
    tagline: "Preorder campaigns that handle real money and real edge cases.",
    overview:
      "A Shopify application built during my internship at CartRabbit. Merchants can create preorder campaigns, collect partial or full payments, schedule billing, and track orders from an embedded admin experience.",
    problem:
      "Merchants launching products before inventory exists need a reliable way to sell preorders without breaking checkout, billing, or post-purchase communication.",
    implementation:
      "Remix and React power the embedded app, Shopify Polaris keeps the admin UI native, and Prisma with PostgreSQL stores campaign and order state. Webhooks reconcile Shopify events, while scheduled billing and payment integrations handle the money path.",
    challenge:
      "Billing, webhooks, and partial payments all mutate the same order state. Making those flows idempotent and keeping the embedded UI responsive through Shopify API limits was the core engineering challenge.",
    highlights: [
      "Preorder campaign management",
      "Scheduled billing",
      "Partial and full payment integrations",
      "Webhook automation",
      "Order tracking",
    ],
    stack: [
      "Remix",
      "React",
      "TypeScript",
      "Shopify Polaris",
      "Prisma",
      "PostgreSQL",
    ],
    visual: "preorder",
    status: "Internship · Aug — Nov 2025",
    links: {},
    repoNote: "Private during internship",
  },
];
