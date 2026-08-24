import type { Category } from "@/content/categories";
import type { Term } from "@/content/terms";

export type SearchFilters = {
  query?: string;
  category?: Category | null;
  tags?: string[];
  favoritesOnly?: boolean;
  favorites?: Set<string>;
};

function matchScore(term: Term, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;

  if (term.term.toLowerCase().includes(q)) return 3;
  if (term.tags?.some((tag) => tag.toLowerCase().includes(q))) return 2;
  if (
    term.definition.toLowerCase().includes(q) ||
    term.whereItMatters.toLowerCase().includes(q) ||
    term.category.toLowerCase().includes(q)
  ) {
    return 1;
  }
  return 0;
}

export function searchTerms(terms: Term[], filters: SearchFilters): Term[] {
  const { query = "", category = null, tags = [], favoritesOnly = false, favorites } = filters;

  const filtered = terms.filter((term) => {
    if (category && term.category !== category) return false;

    if (tags.length > 0) {
      const termTags = term.tags ?? [];
      const hasAllTags = tags.every((tag) => termTags.includes(tag));
      if (!hasAllTags) return false;
    }

    if (favoritesOnly && !favorites?.has(term.slug)) return false;

    if (query.trim() && matchScore(term, query) === 0) return false;

    return true;
  });

  if (!query.trim()) return filtered;

  return [...filtered].sort((a, b) => matchScore(b, query) - matchScore(a, query));
}
