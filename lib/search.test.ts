import { describe, expect, it } from "vitest";
import type { Term } from "@/content/terms";
import { searchTerms } from "./search";

const terms: Term[] = [
  {
    slug: "kv-cache",
    term: "KV cache",
    category: "Caching & Performance",
    definition: "Stored attention keys and values reused across generation steps.",
    whereItMatters: "Speeds up long-context generation.",
    tags: ["llm", "serving"],
  },
  {
    slug: "rag",
    term: "RAG",
    category: "Retrieval & Context",
    definition: "Retrieval-augmented generation grounds answers in fetched documents.",
    whereItMatters: "Reduces hallucination.",
    tags: ["rag", "retrieval"],
  },
  {
    slug: "commit",
    term: "Commit",
    category: "Git & Version Control",
    definition: "A saved snapshot of staged changes with a message.",
    whereItMatters: "The atomic unit of history.",
    tags: ["git"],
  },
];

describe("searchTerms", () => {
  it("returns all terms for an empty query", () => {
    expect(searchTerms(terms, {})).toHaveLength(3);
  });

  it("filters by category", () => {
    const result = searchTerms(terms, { category: "Git & Version Control" });
    expect(result.map((t) => t.slug)).toEqual(["commit"]);
  });

  it("filters by tag", () => {
    const result = searchTerms(terms, { tags: ["rag"] });
    expect(result.map((t) => t.slug)).toEqual(["rag"]);
  });

  it("filters by favorites only", () => {
    const result = searchTerms(terms, {
      favoritesOnly: true,
      favorites: new Set(["kv-cache"]),
    });
    expect(result.map((t) => t.slug)).toEqual(["kv-cache"]);
  });

  it("matches by substring across term, definition, and tags, ranking term-name matches first", () => {
    const result = searchTerms(terms, { query: "cache" });
    expect(result.map((t) => t.slug)).toEqual(["kv-cache"]);
  });

  it("matches a query found only in the definition", () => {
    const result = searchTerms(terms, { query: "fetched documents" });
    expect(result.map((t) => t.slug)).toEqual(["rag"]);
  });

  it("matches a query found only in whereItMatters", () => {
    const result = searchTerms(terms, { query: "atomic unit of history" });
    expect(result.map((t) => t.slug)).toEqual(["commit"]);
  });

  it("combines category, tag, and query filters", () => {
    const result = searchTerms(terms, {
      category: "Retrieval & Context",
      tags: ["rag"],
      query: "grounds",
    });
    expect(result.map((t) => t.slug)).toEqual(["rag"]);
  });

  it("excludes results that fail a combined filter", () => {
    const result = searchTerms(terms, {
      category: "Retrieval & Context",
      tags: ["git"],
    });
    expect(result).toHaveLength(0);
  });
});
