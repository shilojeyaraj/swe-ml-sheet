"use client";

import { useState } from "react";
import type { CategoryMeta, Category } from "@/content/categories";
import { accentDotClasses } from "@/lib/categoryStyles";

type CategoryNavProps = {
  categories: CategoryMeta[];
  activeCategory: Category | null;
  onSelect: (category: Category | null) => void;
  counts: Record<string, number>;
};

export default function CategoryNav({ categories, activeCategory, onSelect, counts }: CategoryNavProps) {
  const [open, setOpen] = useState(false);

  const list = (
    <ul className="flex flex-col gap-1">
      <li>
        <button
          type="button"
          onClick={() => {
            onSelect(null);
            setOpen(false);
          }}
          className={`flex w-full items-center justify-between rounded-md px-3 py-1.5 text-left text-sm transition-colors ${
            activeCategory === null ? "bg-accent/15 text-foreground" : "text-muted hover:bg-surface hover:text-foreground"
          }`}
        >
          <span>All categories</span>
          <span className="text-xs">{Object.values(counts).reduce((a, b) => a + b, 0)}</span>
        </button>
      </li>
      {categories.map((cat) => (
        <li key={cat.name}>
          <button
            type="button"
            onClick={() => {
              onSelect(cat.name);
              setOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-md px-3 py-1.5 text-left text-sm transition-colors ${
              activeCategory === cat.name ? "bg-accent/15 text-foreground" : "text-muted hover:bg-surface hover:text-foreground"
            }`}
          >
            <span className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentDotClasses[cat.accent]}`} />
              {cat.name}
            </span>
            <span className="text-xs">{counts[cat.name] ?? 0}</span>
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden shrink-0 md:block md:w-56" aria-label="Categories">
        {list}
      </nav>

      {/* Mobile collapsible */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground"
          aria-expanded={open}
        >
          <span>{activeCategory ?? "All categories"}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        {open && <div className="mt-2 rounded-md border border-border bg-surface p-2">{list}</div>}
      </div>
    </>
  );
}
