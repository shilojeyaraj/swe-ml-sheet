"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import SearchBar from "@/components/SearchBar";
import CategoryNav from "@/components/CategoryNav";
import TermCard from "@/components/TermCard";
import ThemeToggle from "@/components/ThemeToggle";
import { categories, type Category } from "@/content/categories";
import { terms } from "@/content/terms";
import { searchTerms } from "@/lib/search";
import { useLocalStorage } from "@/lib/useLocalStorage";

const categoryAccent: Record<Category, string> = Object.fromEntries(
  categories.map((c) => [c.name, c.accent])
) as Record<Category, string>;

const allTags = Array.from(new Set(terms.flatMap((t) => t.tags ?? []))).sort();

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useLocalStorage<string[]>("favorites", []);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

  const resultsIgnoringCategory = useMemo(
    () =>
      searchTerms(terms, {
        query,
        tags: activeTags,
        favoritesOnly,
        favorites: favoritesSet,
      }),
    [query, activeTags, favoritesOnly, favoritesSet]
  );

  const counts = useMemo(() => {
    const tally: Record<string, number> = {};
    for (const t of resultsIgnoringCategory) {
      tally[t.category] = (tally[t.category] ?? 0) + 1;
    }
    return tally;
  }, [resultsIgnoringCategory]);

  const results = useMemo(
    () =>
      activeCategory
        ? resultsIgnoringCategory.filter((t) => t.category === activeCategory)
        : resultsIgnoringCategory,
    [resultsIgnoringCategory, activeCategory]
  );

  const filterKey = `${query}|${activeCategory}|${activeTags.join(",")}|${favoritesOnly}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setActiveIndex(-1);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isSearchFocused = target === searchInputRef.current;
      const isTypingElsewhere =
        !isSearchFocused && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");

      if (e.key === "/" && !isTypingElsewhere) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (e.key === "Escape" && isSearchFocused) {
        setQuery("");
        return;
      }

      if (isSearchFocused && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        setActiveIndex((prev) => {
          const max = results.length - 1;
          if (max < 0) return -1;
          const next = e.key === "ArrowDown" ? prev + 1 : prev - 1;
          const clamped = Math.max(0, Math.min(max, next));
          const slug = results[clamped]?.slug;
          if (slug) document.getElementById(slug)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
          return clamped;
        });
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [results]);

  function toggleFavorite(slug: string) {
    setFavorites((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }

  function toggleTag(tag: string) {
    setActiveTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 md:px-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-foreground">SWE / ML Cheat Sheet</h1>
          <p className="text-xs text-muted">Quick reference for AI, ML, and software engineering terms.</p>
        </div>
        <ThemeToggle />
      </header>

      <SearchBar ref={searchInputRef} value={query} onChange={setQuery} resultCount={results.length} />

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFavoritesOnly((v) => !v)}
          aria-pressed={favoritesOnly}
          className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
            favoritesOnly
              ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
              : "border-border text-muted hover:text-foreground"
          }`}
        >
          ★ Favorites only
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggleTag(tag)}
            aria-pressed={activeTags.includes(tag)}
            className={`rounded-full border px-2.5 py-1 text-xs transition-colors ${
              activeTags.includes(tag)
                ? "border-accent/50 bg-accent/15 text-foreground"
                : "border-border text-muted hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-6 md:flex-row">
        <CategoryNav
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          counts={counts}
        />

        <main className="min-w-0 flex-1">
          {results.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted">No terms match your filters.</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((term, i) => (
                <TermCard
                  key={term.slug}
                  term={term}
                  accent={categoryAccent[term.category]}
                  isFavorite={favoritesSet.has(term.slug)}
                  onToggleFavorite={toggleFavorite}
                  isActive={i === activeIndex}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
