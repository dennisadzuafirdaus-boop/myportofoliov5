import {
  siReact,
  siJavascript,
  siTypescript,
  siHtml5,
  siTailwindcss,
  siNextdotjs,
  siPhp,
  siLaravel,
  siNodedotjs,
  siMysql,
  siMongodb,
  siExpress,
  siSupabase,
  siGit,
  siGithub,
  siVite,
} from "simple-icons";

export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  icon: typeof siReact;
  description: string;
  featured?: boolean;
}

export const skills: Skill[] = [
  // =========================
  // FRONTEND
  // =========================

  {
    id: "react",
    name: "React",
    category: "Frontend",
    icon: siReact,
    description:
      "Learning the fundamentals of building reusable user interfaces with components.",
    featured: true,
  },

  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    icon: siJavascript,
    description:
      "Practicing JavaScript basics to add dynamic behavior to web pages.",
    featured: true,
  },

  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    icon: siTypescript,
    description:
      "Learning how types can make JavaScript code easier to understand and maintain.",
  },

  {
    id: "html",
    name: "HTML5",
    category: "Frontend",
    icon: siHtml5,
    description:
      "Learning to structure web pages with clear and meaningful HTML.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    icon: siTailwindcss,
    description:
      "Practicing responsive styling with Tailwind CSS utility classes.",
    featured: true,
  },

  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    icon: siNextdotjs,
    description:
      "Exploring Next.js fundamentals, including routing and rendering React pages.",
  },

  // =========================
  // BACKEND
  // =========================

  {
    id: "php",
    name: "PHP",
    category: "Backend",
    icon: siPhp,
    description:
      "Learning PHP basics for handling server-side logic in web applications.",
    featured: true,
  },

  {
    id: "laravel",
    name: "Laravel",
    category: "Backend",
    icon: siLaravel,
    description:
      "Exploring Laravel fundamentals for organizing backend application features.",
    featured: true,
  },

  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    icon: siNodedotjs,
    description:
      "Learning to run JavaScript on the server and create simple backend features.",
  },

  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    icon: siExpress,
    description:
      "Learning the basics of building routes and APIs with Express.js.",
  },

  // =========================
  // DATABASE
  // =========================

  {
    id: "mysql",
    name: "MySQL",
    category: "Database",
    icon: siMysql,
    description:
      "Practicing relational database basics, including tables and simple queries.",
    featured: true,
  },

  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    icon: siMongodb,
    description:
      "Learning how to store and work with document-based data in MongoDB.",
  },

  {
    id: "supabase",
    name: "Supabase",
    category: "Database",
    icon: siSupabase,
    description:
      "Exploring Supabase basics for working with hosted databases and backend features.",
  },

  // =========================
  // TOOLS
  // =========================

  {
    id: "git",
    name: "Git",
    category: "Tools",
    icon: siGit,
    description:
      "Learning everyday Git commands to track changes in my projects.",
  },

  {
    id: "github",
    name: "GitHub",
    category: "Tools",
    icon: siGithub,
    description:
      "Practicing how to store and manage project repositories on GitHub.",
  },

  {
    id: "vite",
    name: "Vite",
    category: "Tools",
    icon: siVite,
    description:
      "Using Vite to start and build frontend projects while learning its workflow.",
  },

];

export const skillCategories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
] as const;

export type SkillFilter = (typeof skillCategories)[number];
