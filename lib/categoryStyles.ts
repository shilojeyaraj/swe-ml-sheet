// Literal Tailwind class strings per accent, keyed statically so the v4 scanner
// can find every candidate class at build time (dynamic `bg-${accent}-500`
// template strings are invisible to it).
export const accentBadgeClasses: Record<string, string> = {
  slate: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30",
  amber: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  violet: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30",
  emerald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  sky: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30",
  rose: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
  orange: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30",
  lime: "bg-lime-500/10 text-lime-700 dark:text-lime-300 border-lime-500/30",
  cyan: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
  fuchsia: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30",
  blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
};

export const accentDotClasses: Record<string, string> = {
  slate: "bg-slate-400",
  amber: "bg-amber-400",
  violet: "bg-violet-400",
  emerald: "bg-emerald-400",
  sky: "bg-sky-400",
  rose: "bg-rose-400",
  orange: "bg-orange-400",
  lime: "bg-lime-400",
  cyan: "bg-cyan-400",
  fuchsia: "bg-fuchsia-400",
  blue: "bg-blue-400",
};
