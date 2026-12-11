export type SkillCategory = {
  id: string;
  title: string;
  label: string;
  summary: string;
  icon: "frontend" | "backend" | "database" | "tools";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    label: "Interface",
    summary: "Accessible, responsive interfaces built for real product use.",
    icon: "frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    label: "Logic",
    summary: "APIs and services designed around clear domain boundaries.",
    icon: "backend",
    skills: ["Node.js", "NestJS", "REST APIs", "Prisma"],
  },
  {
    id: "database",
    title: "Database",
    label: "State",
    summary: "Relational modelling, caching, and pragmatic data access.",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "Redis", "MongoDB"],
  },
  {
    id: "tools",
    title: "Tools & Infrastructure",
    label: "Delivery",
    summary: "The tooling that turns local code into a reliable deployment.",
    icon: "tools",
    skills: ["Git", "GitHub", "Docker", "Cloudflare", "Auth0"],
  },
];

export const additionalInterests = [
  "Applied AI",
  "LLM integrations",
  "System design",
];
