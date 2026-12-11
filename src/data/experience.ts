export type Experience = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  type: "Work" | "Freelance" | "Education";
  description: string;
  highlights?: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    id: "cartrabbit",
    company: "CartRabbit · Humbletree Cloud Pvt Ltd",
    role: "Full Stack Developer Intern",
    start: "Aug 2025",
    end: "Nov 2025",
    type: "Work",
    description:
      "Worked on a Shopify preorder extension SaaS using Remix, React, TypeScript, Prisma, and PostgreSQL. Implemented campaign creation, partial and full payment flows, webhook automation, metafield and metaobject integrations, and embedded admin UI with Shopify Polaris.",
    highlights: [
      "Built preorder campaign management and order tracking flows.",
      "Implemented scheduled billing, payment flows, and Shopify webhooks.",
      "Optimized the storefront script for performance and reliability.",
      "Improved code quality across complex backend workflows.",
    ],
    stack: [
      "Remix",
      "React",
      "TypeScript",
      "Shopify Polaris",
      "Prisma",
      "PostgreSQL",
      "GraphQL",
      "Webhooks",
    ],
  },
  {
    id: "freelance",
    company: "Independent",
    role: "Freelance Web Development",
    start: "20XX",
    end: "Present",
    type: "Freelance",
    description:
      "Selected freelance engagements across marketing sites, dashboards, and full-stack web applications. Work covers responsive interface development, API integration, deployment, and direct communication with clients.",
    highlights: [
      "Translate product requirements into shipped web experiences.",
      "Own frontend implementation, integration, and deployment.",
      "Work directly with clients from scope through handoff.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    id: "education",
    company: "Dr. NGP Institute of Technology",
    role: "B.E. Computer Science Engineering",
    start: "Nov 2021",
    end: "Apr 2025",
    type: "Education",
    description:
      "Computer science foundation with a focus on programming, databases, operating systems, and software engineering. Built the base that personal projects and internship work continue to extend.",
    highlights: ["7.43 CGPA", "Computer Science Engineering"],
    stack: ["Data Structures", "Databases", "Operating Systems", "Networks"],
  },
];
