export type Category =
  | "Foundations"
  | "Caching & Performance"
  | "Training & Post-training"
  | "Retrieval & Context"
  | "Agents & Orchestration"
  | "Ops, Eval & Reliability"
  | "Infrastructure"
  | "Git & Version Control"
  | "CI/CD"
  | "Testing"
  | "Containers & Deployment";

export type CategoryMeta = {
  name: Category;
  accent: string; // Tailwind text/bg color token suffix, e.g. "indigo"
};

export const categories: CategoryMeta[] = [
  { name: "Foundations", accent: "slate" },
  { name: "Caching & Performance", accent: "amber" },
  { name: "Training & Post-training", accent: "violet" },
  { name: "Retrieval & Context", accent: "emerald" },
  { name: "Agents & Orchestration", accent: "sky" },
  { name: "Ops, Eval & Reliability", accent: "rose" },
  { name: "Infrastructure", accent: "orange" },
  { name: "Git & Version Control", accent: "lime" },
  { name: "CI/CD", accent: "cyan" },
  { name: "Testing", accent: "fuchsia" },
  { name: "Containers & Deployment", accent: "blue" },
];
