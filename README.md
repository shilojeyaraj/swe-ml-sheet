# SWE / ML Cheat Sheet

A fast, searchable, single-purpose reference site: a personal cheat sheet of AI, ML, and software engineering concepts. Zero backend, dark by default, instant client-side search over ~100 terms.

See `CLAUDE.md` for the full project spec and conventions.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

- `pnpm dev` runs the dev server.
- `pnpm build` builds and static-exports to `out/`.
- `pnpm lint` runs eslint.
- `pnpm test` runs unit tests for the search logic.

## Adding a term

Append one `Term` object to `content/terms.ts` with a unique slug and a category from the `Category` union in `content/categories.ts`. Nothing else needs to change.
