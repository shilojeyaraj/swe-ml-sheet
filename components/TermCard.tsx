"use client";

import { useState } from "react";
import type { Term } from "@/content/terms";
import { accentBadgeClasses } from "@/lib/categoryStyles";

type TermCardProps = {
  term: Term;
  accent: string;
  isFavorite: boolean;
  onToggleFavorite: (slug: string) => void;
  isActive?: boolean;
};

export default function TermCard({ term, accent, isFavorite, onToggleFavorite, isActive }: TermCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${term.term}: ${term.definition}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable (permissions, insecure context); silently no-op
    }
  }

  return (
    <article
      id={term.slug}
      className={`flex scroll-mt-4 flex-col gap-2 rounded-lg border bg-surface p-4 transition-colors ${
        isActive ? "border-accent" : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <a href={`#${term.slug}`} className="text-sm font-semibold text-foreground hover:underline">
          {term.term}
        </a>
        <button
          type="button"
          onClick={() => onToggleFavorite(term.slug)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="shrink-0 text-muted hover:text-amber-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.75"
            className={`h-4 w-4 ${isFavorite ? "text-amber-400" : ""}`}
          >
            <path d="m12 3 2.6 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.3 2.9 1-6.1L3.3 9.5l6.1-.9Z" />
          </svg>
        </button>
      </div>

      <span
        className={`w-fit rounded-full border px-2 py-0.5 text-[11px] font-medium ${accentBadgeClasses[accent]}`}
      >
        {term.category}
      </span>

      <p className="text-sm leading-relaxed text-foreground/90">{term.definition}</p>
      <p className="text-xs leading-relaxed text-muted">
        <span className="font-medium text-muted">Where it matters:</span> {term.whereItMatters}
      </p>

      {term.tags && term.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {term.tags.map((tag) => (
            <span key={tag} className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted">
              {tag}
            </span>
          ))}
        </div>
      )}

      {term.links && term.links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {term.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent hover:underline"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleCopy}
        className="mt-1 flex w-fit items-center gap-1.5 text-xs text-muted hover:text-foreground"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-3.5 w-3.5">
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
        {copied ? "Copied" : "Copy"}
      </button>
    </article>
  );
}
