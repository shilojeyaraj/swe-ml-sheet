@AGENTS.md

# CLAUDE.md

Project instructions for building and maintaining a personal engineering cheat sheet site. Claude Code reads this file on every session. Keep it current as the project evolves.

## Project

A fast, searchable, single-purpose reference site: a personal cheat sheet of AI, ML, and software engineering concepts. Each entry is a term with a plain definition and a short note on where it matters in practice. This is a solo tool optimized for quick lookup, not a blog or a course.

Goals, in priority order:
1. Find any term in under two seconds (instant client-side search).
2. Scannable. Dense but readable, dark by default.
3. Trivial to extend. Adding a term means adding one data entry, nothing else.
4. Zero backend. Static site, cheap or free to host.

## Tech stack

- Next.js (App Router) + TypeScript.
- Tailwind CSS for styling.
- Static export (`output: 'export'` in `next.config.ts`) so it deploys anywhere.
- Content as typed data (`content/terms.ts`), not a CMS. Search and filtering run client-side over that array.
- Package manager: pnpm.
- Deploy target: Vercel (or GitHub Pages via static export). Assume Vercel unless told otherwise.

Do not add a database, auth, or server routes. If a feature seems to need a backend, it does not belong here.

## Features

Must have:
- Instant client-side search over term, definition, category, and tags. Substring match is fine; fuzzy is a bonus.
- Category navigation (sidebar on desktop, collapsible on mobile) that filters the list.
- One card per term showing: term, category badge, definition, "where it matters" line, optional external links.
- Anchor links per term (`#slug`) so any entry is directly shareable and linkable.
- Dark mode by default, with a light toggle. Persist the choice.
- Fully responsive. Single column on mobile.

Nice to have:
- Keyboard shortcuts: `/` focuses search, `Esc` clears it, arrow keys move through results.
- Copy-to-clipboard button per card (copies "Term: definition").
- Favorites, persisted in `localStorage`, with a "favorites only" filter.
- Tag filter chips.
- A count of visible terms next to the search box.

## Content model

All content lives in `content/terms.ts` as a typed array. Categories live in `content/categories.ts`.

```ts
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

export type Term = {
  slug: string;            // url-safe, unique, e.g. "kv-cache"
  term: string;            // display name, e.g. "KV cache"
  category: Category;
  definition: string;      // one or two sentences, plain language
  whereItMatters: string;  // one sentence on the practical payoff
  links?: { label: string; url: string }[]; // optional "learn more"
  tags?: string[];         // optional, for filtering, e.g. ["llm", "serving"]
};
```

## Project structure

```
/
  CLAUDE.md
  package.json
  next.config.ts       # output: 'export'
  app/
    layout.tsx        # theme provider (dark-by-default init script), fonts, metadata
    page.tsx          # the whole cheat sheet: search + nav + list
    globals.css        # Tailwind v4 import, class-based dark mode, color tokens
  components/
    SearchBar.tsx
    CategoryNav.tsx
    TermCard.tsx
    ThemeToggle.tsx
  content/
    terms.ts          # the source of truth for all entries
    categories.ts     # category order + display metadata
  lib/
    search.ts             # filtering logic, kept pure and testable
    search.test.ts        # vitest unit tests for search.ts
    useLocalStorage.ts    # shared localStorage-backed state hook (favorites)
    categoryStyles.ts     # literal Tailwind class maps per category accent
```

Tailwind v4 has no `tailwind.config.ts`; theme config lives in `app/globals.css` (`@theme inline`, `@custom-variant dark`).

## Commands

- `pnpm dev` runs the dev server.
- `pnpm build` builds and static-exports to `out/`.
- `pnpm lint` runs eslint.
- `pnpm test` runs unit tests (search logic at minimum).

Always run `pnpm lint` and `pnpm build` before considering a change done.

## Conventions

- Content voice: concise, engineer-to-self. No marketing tone.
- No em dashes anywhere in content or copy. Use colons, parentheses, "vs", or two sentences.
- Definitions stay under ~40 words. If a term needs more, it is probably two terms.
- Slugs are lowercase, hyphenated, and never change once published (they are anchor URLs).
- Keep components small and typed. No `any`.
- Search logic stays in `lib/search.ts` and stays pure so it can be unit tested.

## Content catalog

Everything below should be present as `Term` entries. Definitions for the AI/ML categories already exist in the source reference doc and can be reused; the software engineering categories include short definitions here since they are new. Fill `whereItMatters` for every entry.

### Foundations
Model inference, LLM call, Tokens / tokenization, Context window, SDK, API vs self-hosted.

### Caching & Performance
Caching, KV cache, Prompt caching, Batching / continuous batching, Speculative decoding, Latency vs throughput (TTFT, tokens/sec), Cold start, Streaming, Temperature / top-p / top-k.

### Training & Post-training
Pretraining, Post-training, SFT (supervised fine-tuning), RLHF / RLAIF / DPO, LoRA / QLoRA / PEFT, Quantization, Distillation, Mixture of Experts (MoE), Checkpoints / model weights.

### Retrieval & Context
RAG, Embeddings, Vector database / semantic search, Chunking, Reranking, Context management, Context switching.

### Agents & Orchestration
Multi-agent architecture, MCP (Model Context Protocol), Tool use / function calling, Agentic loop / orchestration, ReAct, Memory (short vs long term), Guardrails, Planning / task decomposition.

### Ops, Eval & Reliability
Evals / benchmarks, Observability / tracing, Hallucination vs grounding, Structured outputs / JSON mode, Prompt engineering / system prompt, Rate limiting, Idempotency, Async / concurrency.

### Infrastructure
GPU / TPU / VRAM, Parallelism (data / tensor / pipeline / model).

### Git & Version Control
- Version control: System that tracks changes to files over time so you can review history, revert, and collaborate.
- Repository (repo): The tracked project plus its full change history.
- Commit: A saved snapshot of staged changes with a message.
- Staging area (index): Where you assemble changes before committing them.
- Branch: An independent line of work that diverges from the main history.
- Merge: Combining one branch's changes into another, preserving both histories.
- Rebase: Replaying your commits on top of another branch for a linear history.
- Merge conflict: When two branches change the same lines and Git needs you to resolve it.
- Pull request (PR): A proposal to merge a branch, with review and discussion.
- Remote / origin / upstream: Hosted copies of the repo you push to and pull from.
- Fork vs clone: Fork copies a repo into your own account; clone downloads a repo locally.
- Stash: Temporarily shelve uncommitted changes so you can switch context.
- Reset vs revert: Reset moves pointers and can discard history; revert adds a new commit that undoes a previous one.
- Cherry-pick: Apply one specific commit from another branch onto yours.
- Squash: Combine several commits into one.
- Tag: A named marker for a specific commit, often a release version.
- HEAD: Pointer to your current commit or branch.
- .gitignore: File listing paths Git should not track.
- Trunk-based vs Git Flow: Branching strategies; trunk-based favors short-lived branches off main, Git Flow uses long-lived develop and release branches.

### CI/CD
- Continuous Integration (CI): Automatically building and testing every change as it merges, to catch problems early.
- Continuous Delivery / Deployment (CD): Automatically preparing (delivery) or releasing (deployment) changes to production.
- Pipeline: The defined sequence a change runs through, usually build then test then deploy.
- Stage / job / step: The nested units a pipeline is broken into.
- Runner / agent: The machine that executes pipeline jobs.
- Build: Compiling and packaging code into a runnable or deployable form.
- Artifact: The output of a build (binary, image, bundle) passed between stages or stored.
- GitHub Actions / GitLab CI: Platforms that run pipelines defined as YAML workflows in your repo.
- Deployment strategies (blue-green, canary, rolling): Ways to release changes with minimal risk and downtime.
- Rollback: Reverting a deployment to a previous known-good version.
- Environments (dev / staging / prod): Separate deployment targets with rising stability requirements.
- Secrets management: Securely storing and injecting credentials and tokens into pipelines and apps.
- Infrastructure as Code (IaC): Defining infrastructure in version-controlled config (Terraform and similar) instead of manual setup.

### Testing
- Unit test: Tests a single function or module in isolation.
- Integration test: Tests that multiple components work together.
- End-to-end (e2e) test: Tests a full user flow through the running system.
- Test coverage: Share of code exercised by the test suite.
- Mocking / stubbing: Replacing real dependencies with fakes to isolate what you test.
- TDD (test-driven development): Writing tests before the code that makes them pass.
- Regression test: A test that guards against a previously fixed bug returning.
- Fixture: A fixed, known dataset or state a test runs against.

### Containers & Deployment
- Container: A lightweight, isolated package of an app plus its dependencies.
- Docker / image / Dockerfile: Docker builds an image from a Dockerfile; a running image is a container.
- Kubernetes (K8s): System for orchestrating containers across a cluster: scheduling, scaling, and self-healing.
- Pod / cluster: A pod is the smallest deployable unit in K8s; a cluster is the set of machines running them.
- Orchestration: Automating deployment, scaling, and management of containers and services.
- Serverless: Running code without managing servers, paying per execution.
- Load balancing: Distributing incoming traffic across multiple instances.
- Horizontal vs vertical scaling: Add more instances (horizontal) vs bigger instances (vertical).
- Environment variables / config: External settings injected at runtime rather than hardcoded.

## Extending

To add a term: append one `Term` object to `content/terms.ts` with a unique slug and a category from the union type. Nothing else needs to change. To add a category: extend the `Category` union and add it to `content/categories.ts` in the order it should appear.
