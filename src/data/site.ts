export type NavItem = {
  label: string;
  href: string;
  index: string;
};

export const siteConfig = {
  name: "Sudarsanam Ganesan",
  shortName: "Sudarsanam G",
  monogram: "SG",
  role: "Full Stack Developer",
  greeting: "Hello, I'm",
  intro:
    "I build scalable web applications and meaningful digital products, combining thoughtful frontend experiences with reliable backend engineering.",
  about:
    "I'm an early-career software engineer with a Computer Science background and a product-first mindset. I enjoy taking an idea from a rough interface sketch to a deployed system, paying attention to the details that make software feel considered.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com",
  resumeUrl:
    "https://drive.google.com/file/d/1vVMgQFwx7S0mpZ9RfiMjZxTSvczZbgsl/view?usp=sharing",
  githubUrl: "https://github.com/Sudarsanamg",
  linkedinUrl: "https://www.linkedin.com/in/sudarsanam-g-79a79b253/",
  availability: "Open to full-time roles and freelance work",
  focusAreas: [
    "Product engineering",
    "Backend architecture",
    "Applied AI",
    "System design",
  ],
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about", index: "01" },
  { label: "Skills", href: "#skills", index: "02" },
  { label: "Projects", href: "#projects", index: "03" },
  { label: "Experience", href: "#experience", index: "04" },
  { label: "Engineering", href: "#engineering", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

export const education = {
  school: "Dr. NGP Institute of Technology",
  degree: "B.E. Computer Science Engineering",
  duration: "Nov 2021 — Apr 2025",
  grade: "7.43 CGPA",
  description:
    "Built my foundation in computer science here: programming fundamentals, data structures, databases, operating systems, and software engineering. The degree gave me the vocabulary; personal projects gave me the practice.",
};
