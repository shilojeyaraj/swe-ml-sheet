import type { Category } from "./categories";

export type Term = {
  slug: string;
  term: string;
  category: Category;
  definition: string;
  whereItMatters: string;
  links?: { label: string; url: string }[];
  tags?: string[];
};

export const terms: Term[] = [
  // Foundations
  {
    slug: "model-inference",
    term: "Model inference",
    category: "Foundations",
    definition:
      "Running a trained model on new input to produce output, as opposed to training it. For LLMs, this means generating a response token by token.",
    whereItMatters:
      "Inference cost and latency, not training cost, dominate the economics of running an LLM product in production.",
    tags: ["llm", "serving"],
  },
  {
    slug: "llm-call",
    term: "LLM call",
    category: "Foundations",
    definition:
      "A single request-response round trip to a language model: you send a prompt (and config), the model returns a completion.",
    whereItMatters:
      "Each call has its own latency, cost, and token budget, so counting and batching calls matters for both UX and spend.",
    tags: ["llm", "api"],
  },
  {
    slug: "tokens-tokenization",
    term: "Tokens / tokenization",
    category: "Foundations",
    definition:
      "Splitting text into subword units (tokens) that a model actually processes. Not the same as words or characters.",
    whereItMatters:
      "Pricing, context limits, and latency are all measured in tokens, so token count drives both cost and what fits in a prompt.",
    tags: ["llm", "tokenization"],
  },
  {
    slug: "context-window",
    term: "Context window",
    category: "Foundations",
    definition:
      "The maximum number of tokens (prompt plus completion) a model can attend to in a single call.",
    whereItMatters:
      "Exceeding it truncates or rejects input, so it caps how much history, retrieved context, or document you can pass in at once.",
    tags: ["llm", "context"],
  },
  {
    slug: "sdk",
    term: "SDK",
    category: "Foundations",
    definition:
      "A vendor-provided library that wraps an API's HTTP calls into typed functions, handling auth, retries, and response parsing for you.",
    whereItMatters:
      "Using the official SDK instead of raw HTTP saves you from reimplementing retry and error handling the vendor already solved.",
    tags: ["tooling"],
  },
  {
    slug: "api-vs-self-hosted",
    term: "API vs self-hosted",
    category: "Foundations",
    definition:
      "Calling a model over a hosted API (pay per token, no infra) versus running the weights yourself (pay for compute, full control).",
    whereItMatters:
      "Self-hosting trades convenience and elasticity for cost control, data locality, and the ability to fine-tune or modify the model.",
    tags: ["infra", "deployment"],
  },

  // Caching & Performance
  {
    slug: "caching",
    term: "Caching",
    category: "Caching & Performance",
    definition:
      "Storing the result of an expensive operation so a repeated request can be served from storage instead of recomputed.",
    whereItMatters:
      "Cuts latency and cost for repeated or similar LLM calls, at the price of staleness risk if inputs change silently.",
    tags: ["performance"],
  },
  {
    slug: "kv-cache",
    term: "KV cache",
    category: "Caching & Performance",
    definition:
      "The stored key/value attention tensors for tokens already processed, reused so the model doesn't recompute attention over the full prefix each new token.",
    whereItMatters:
      "It's why generation speeds up after the prompt is processed, and why long contexts consume a lot of GPU memory.",
    tags: ["llm", "serving", "gpu"],
  },
  {
    slug: "prompt-caching",
    term: "Prompt caching",
    category: "Caching & Performance",
    definition:
      "A provider feature that caches the processed representation of a repeated prompt prefix, like a system prompt, across calls.",
    whereItMatters:
      "Cuts latency and cost significantly for apps that reuse the same long system prompt or context on every call.",
    tags: ["llm", "performance", "cost"],
  },
  {
    slug: "batching-continuous-batching",
    term: "Batching / continuous batching",
    category: "Caching & Performance",
    definition:
      "Grouping multiple inference requests to run together on a GPU. Continuous batching adds and removes requests from the batch as they arrive and finish, instead of waiting for a fixed group.",
    whereItMatters:
      "Raises GPU throughput and utilization for a serving fleet, which is how providers keep per-token cost down.",
    tags: ["serving", "gpu", "throughput"],
  },
  {
    slug: "speculative-decoding",
    term: "Speculative decoding",
    category: "Caching & Performance",
    definition:
      "A small draft model proposes several next tokens, which the large model verifies in parallel and accepts or rejects, in one pass.",
    whereItMatters:
      "Speeds up generation latency without changing output quality, since the large model's output distribution is preserved exactly.",
    tags: ["llm", "performance", "serving"],
  },
  {
    slug: "latency-vs-throughput",
    term: "Latency vs throughput (TTFT, tokens/sec)",
    category: "Caching & Performance",
    definition:
      "Latency (time to first token, TTFT) is how fast a response starts. Throughput (tokens/sec) is how fast it streams once started.",
    whereItMatters:
      "A chat UI cares most about TTFT; a batch summarization job cares most about total throughput. Optimizing one can hurt the other.",
    tags: ["performance", "serving"],
  },
  {
    slug: "cold-start",
    term: "Cold start",
    category: "Caching & Performance",
    definition:
      "The extra latency incurred the first time a model or function is invoked after being idle, while it loads into memory.",
    whereItMatters:
      "Serverless and autoscaled LLM deployments can add seconds of cold-start latency to the first request after scale-to-zero.",
    tags: ["performance", "infra", "serverless"],
  },
  {
    slug: "streaming",
    term: "Streaming",
    category: "Caching & Performance",
    definition:
      "Sending a model's output incrementally, token by token, instead of waiting for the full completion before responding.",
    whereItMatters:
      "Drops perceived latency for chat UIs since users see text appear immediately instead of staring at a spinner.",
    tags: ["llm", "api", "ux"],
  },
  {
    slug: "temperature-top-p-top-k",
    term: "Temperature / top-p / top-k",
    category: "Caching & Performance",
    definition:
      "Sampling parameters that control randomness: temperature scales the probability distribution, top-p keeps the smallest token set above a cumulative probability, top-k keeps only the k most likely tokens.",
    whereItMatters:
      "Lower values give more deterministic, focused output; higher values give more varied, creative output. Tune per use case.",
    tags: ["llm", "generation"],
  },

  // Training & Post-training
  {
    slug: "pretraining",
    term: "Pretraining",
    category: "Training & Post-training",
    definition:
      "Training a model from scratch on a large, broad corpus to learn general language patterns, before any task-specific tuning.",
    whereItMatters:
      "It's the expensive, foundational phase that determines a model's base capability; nearly no one outside major labs does this from zero.",
    tags: ["training"],
  },
  {
    slug: "post-training",
    term: "Post-training",
    category: "Training & Post-training",
    definition:
      "The umbrella term for everything done to a pretrained base model to make it useful and aligned: SFT, RLHF/DPO, and similar steps.",
    whereItMatters:
      "This is what turns a raw next-token predictor into a model that follows instructions and refuses harmful requests.",
    tags: ["training"],
  },
  {
    slug: "sft",
    term: "SFT (supervised fine-tuning)",
    category: "Training & Post-training",
    definition:
      "Further training a pretrained model on curated (prompt, ideal response) pairs so it learns to follow instructions in that format.",
    whereItMatters:
      "The standard first post-training step; usually cheaper and more stable than RL-based methods and gets most of the behavior change.",
    tags: ["training", "fine-tuning"],
  },
  {
    slug: "rlhf-rlaif-dpo",
    term: "RLHF / RLAIF / DPO",
    category: "Training & Post-training",
    definition:
      "Alignment methods: RLHF uses human-labeled preference data with reinforcement learning, RLAIF substitutes AI-generated preferences, DPO optimizes directly on preference pairs without a separate reward model.",
    whereItMatters:
      "These are how labs push a model's behavior toward being more helpful and less harmful beyond what SFT alone achieves.",
    tags: ["training", "alignment"],
  },
  {
    slug: "lora-qlora-peft",
    term: "LoRA / QLoRA / PEFT",
    category: "Training & Post-training",
    definition:
      "Parameter-efficient fine-tuning (PEFT) methods that train small added weight matrices instead of the full model. LoRA does this in full precision, QLoRA on a quantized base model.",
    whereItMatters:
      "Lets you fine-tune large models on modest hardware, producing small, swappable adapter files instead of a full new checkpoint.",
    tags: ["training", "fine-tuning", "efficiency"],
  },
  {
    slug: "quantization",
    term: "Quantization",
    category: "Training & Post-training",
    definition:
      "Reducing the numerical precision of model weights, for example 16-bit to 4-bit, to shrink memory footprint and speed up inference.",
    whereItMatters:
      "Makes it possible to run large models on smaller GPUs or edge devices, usually with a small, tunable accuracy tradeoff.",
    tags: ["inference", "efficiency", "deployment"],
  },
  {
    slug: "distillation",
    term: "Distillation",
    category: "Training & Post-training",
    definition:
      "Training a smaller 'student' model to mimic the outputs of a larger 'teacher' model, transferring most of its capability.",
    whereItMatters:
      "Produces cheaper, faster models for production when the full-size model's quality isn't strictly necessary.",
    tags: ["training", "efficiency"],
  },
  {
    slug: "mixture-of-experts",
    term: "Mixture of Experts (MoE)",
    category: "Training & Post-training",
    definition:
      "An architecture where each input is routed to a subset of specialized 'expert' sub-networks instead of the full model, via a learned router.",
    whereItMatters:
      "Lets total parameter count scale up while keeping compute cost per token close to that of a much smaller dense model.",
    tags: ["architecture", "efficiency"],
  },
  {
    slug: "checkpoints-model-weights",
    term: "Checkpoints / model weights",
    category: "Training & Post-training",
    definition:
      "The saved numerical parameters of a model at a point in training. A checkpoint is a snapshot you can resume from or deploy.",
    whereItMatters:
      "What you actually download, version, and serve; checkpoint size and format determine storage, load time, and hardware needs.",
    tags: ["training", "deployment"],
  },

  // Retrieval & Context
  {
    slug: "rag",
    term: "RAG",
    category: "Retrieval & Context",
    definition:
      "Retrieval-augmented generation: fetching relevant documents at query time and inserting them into the prompt so the model can ground its answer in them.",
    whereItMatters:
      "Lets a model answer from up-to-date or private data it wasn't trained on, without retraining, and reduces hallucination.",
    tags: ["rag", "retrieval"],
  },
  {
    slug: "embeddings",
    term: "Embeddings",
    category: "Retrieval & Context",
    definition:
      "A fixed-length vector representation of text, or other data, where semantic similarity corresponds to vector closeness.",
    whereItMatters:
      "The foundation of semantic search, clustering, and RAG retrieval; how well embeddings capture meaning determines retrieval quality.",
    tags: ["rag", "embeddings"],
  },
  {
    slug: "vector-database-semantic-search",
    term: "Vector database / semantic search",
    category: "Retrieval & Context",
    definition:
      "A database optimized to store embeddings and find the nearest vectors to a query embedding, enabling search by meaning rather than keyword.",
    whereItMatters:
      "The retrieval backbone of most RAG systems; index type and distance metric choices directly affect recall and latency.",
    tags: ["rag", "infra"],
  },
  {
    slug: "chunking",
    term: "Chunking",
    category: "Retrieval & Context",
    definition:
      "Splitting long documents into smaller pieces before embedding and indexing them, since embeddings work best over bounded spans of text.",
    whereItMatters:
      "Chunk size and overlap directly trade off retrieval precision against losing context that spans chunk boundaries.",
    tags: ["rag", "retrieval"],
  },
  {
    slug: "reranking",
    term: "Reranking",
    category: "Retrieval & Context",
    definition:
      "Running a second, more precise (often cross-encoder) model over an initial set of retrieved candidates to reorder them by true relevance.",
    whereItMatters:
      "Cheap first-pass retrieval casts a wide net; reranking fixes its ordering mistakes before the top results reach the prompt.",
    tags: ["rag", "retrieval"],
  },
  {
    slug: "context-management",
    term: "Context management",
    category: "Retrieval & Context",
    definition:
      "Deciding what to include, summarize, or drop from a growing conversation or task history so it fits the context window and stays relevant.",
    whereItMatters:
      "Poor context management causes agents to lose track of earlier instructions or blow past the token budget mid-task.",
    tags: ["context", "agents"],
  },
  {
    slug: "context-switching",
    term: "Context switching",
    category: "Retrieval & Context",
    definition:
      "A model or agent shifting between unrelated subtasks or topics within the same session, losing continuity of the prior thread.",
    whereItMatters:
      "Frequent context switching degrades coherence in long agent runs; systems often isolate subtasks to avoid it.",
    tags: ["context", "agents"],
  },

  // Agents & Orchestration
  {
    slug: "multi-agent-architecture",
    term: "Multi-agent architecture",
    category: "Agents & Orchestration",
    definition:
      "A system where multiple specialized model-driven agents, each with a distinct role or tool set, collaborate or hand off work to complete a task.",
    whereItMatters:
      "Splits complex work into narrower, more reliable subtasks, at the cost of added coordination and failure-mode complexity.",
    tags: ["agents", "architecture"],
  },
  {
    slug: "mcp",
    term: "MCP (Model Context Protocol)",
    category: "Agents & Orchestration",
    definition:
      "An open protocol that standardizes how models connect to external tools, data sources, and services through a common client-server interface.",
    whereItMatters:
      "Lets you plug a model into new tools without writing custom integration code for each one, and reuse tool servers across clients.",
    tags: ["agents", "tooling", "protocol"],
  },
  {
    slug: "tool-use-function-calling",
    term: "Tool use / function calling",
    category: "Agents & Orchestration",
    definition:
      "A model output format where the model requests a specific function be called with specific arguments, instead of only returning text.",
    whereItMatters:
      "The core mechanism that lets a model take real actions, like querying a database or calling an API, rather than just describing them.",
    tags: ["agents", "tooling"],
  },
  {
    slug: "agentic-loop-orchestration",
    term: "Agentic loop / orchestration",
    category: "Agents & Orchestration",
    definition:
      "The repeating cycle where a model reasons, calls a tool, observes the result, and decides the next step, until the task is done.",
    whereItMatters:
      "This loop is what turns a single LLM call into an agent capable of multi-step tasks; its stopping conditions matter for cost and safety.",
    tags: ["agents", "orchestration"],
  },
  {
    slug: "react",
    term: "ReAct",
    category: "Agents & Orchestration",
    definition:
      "A prompting pattern where the model interleaves explicit reasoning ('thought') steps with actions (tool calls), each informed by the last observation.",
    whereItMatters:
      "A common, simple pattern for building agents that improves reliability over having the model act without stating its reasoning first.",
    tags: ["agents", "prompting"],
  },
  {
    slug: "memory-short-vs-long-term",
    term: "Memory (short vs long term)",
    category: "Agents & Orchestration",
    definition:
      "Short-term memory is the current context window; long-term memory is information persisted outside it, in a database, file, or vector store, and retrieved when needed.",
    whereItMatters:
      "Long-term memory lets an agent recall facts across sessions without needing them all in the prompt at once.",
    tags: ["agents", "memory"],
  },
  {
    slug: "guardrails",
    term: "Guardrails",
    category: "Agents & Orchestration",
    definition:
      "Checks, such as input filtering, output validation, or policy rules, placed around a model call to catch unsafe, off-topic, or malformed behavior.",
    whereItMatters:
      "Reduces the blast radius of a model doing the wrong thing, especially important once a model can take real-world actions via tools.",
    tags: ["agents", "safety"],
  },
  {
    slug: "planning-task-decomposition",
    term: "Planning / task decomposition",
    category: "Agents & Orchestration",
    definition:
      "Having a model break a complex goal into an ordered sequence of smaller subtasks before executing them.",
    whereItMatters:
      "Improves success rate on multi-step tasks by making each step small enough for the model to execute reliably.",
    tags: ["agents", "planning"],
  },

  // Ops, Eval & Reliability
  {
    slug: "evals-benchmarks",
    term: "Evals / benchmarks",
    category: "Ops, Eval & Reliability",
    definition:
      "Structured tests that score a model's or system's output against a rubric, reference answers, or another model acting as judge.",
    whereItMatters:
      "The main way to catch quality regressions before shipping a prompt, model, or pipeline change.",
    tags: ["eval", "quality"],
  },
  {
    slug: "observability-tracing",
    term: "Observability / tracing",
    category: "Ops, Eval & Reliability",
    definition:
      "Capturing structured logs of every model call, tool call, and intermediate step in a pipeline or agent run, so behavior can be inspected after the fact.",
    whereItMatters:
      "Without tracing, debugging why an agent produced a bad output means guessing; with it, you can replay the exact sequence of steps.",
    tags: ["ops", "observability"],
  },
  {
    slug: "hallucination-vs-grounding",
    term: "Hallucination vs grounding",
    category: "Ops, Eval & Reliability",
    definition:
      "Hallucination is a model stating something false or unsupported as fact. Grounding is anchoring its output in retrieved or provided source material.",
    whereItMatters:
      "Grounding techniques like RAG and citations are the main defense against hallucination in production systems.",
    tags: ["quality", "rag"],
  },
  {
    slug: "structured-outputs-json-mode",
    term: "Structured outputs / JSON mode",
    category: "Ops, Eval & Reliability",
    definition:
      "Constraining a model's output to conform to a specific schema, often JSON, enforced by the API rather than just requested in the prompt.",
    whereItMatters:
      "Removes the need for fragile output parsing and retry logic when downstream code expects a predictable format.",
    tags: ["api", "reliability"],
  },
  {
    slug: "prompt-engineering-system-prompt",
    term: "Prompt engineering / system prompt",
    category: "Ops, Eval & Reliability",
    definition:
      "Prompt engineering is designing input text to reliably get the behavior you want. The system prompt is a persistent instruction set applied to every call in a session.",
    whereItMatters:
      "Often the highest-leverage, lowest-cost lever for improving output quality, before reaching for fine-tuning or architecture changes.",
    tags: ["prompting"],
  },
  {
    slug: "rate-limiting",
    term: "Rate limiting",
    category: "Ops, Eval & Reliability",
    definition:
      "Capping how many requests or tokens a client can send in a given time window, enforced by the API provider or your own service.",
    whereItMatters:
      "Hitting a rate limit means requests get rejected or queued, so production systems need backoff and retry logic to handle it gracefully.",
    tags: ["api", "reliability"],
  },
  {
    slug: "idempotency",
    term: "Idempotency",
    category: "Ops, Eval & Reliability",
    definition:
      "A property of an operation where running it multiple times with the same input has the same effect as running it once.",
    whereItMatters:
      "Critical for retry logic: if a call might have partially succeeded, retrying it safely requires the operation to be idempotent.",
    tags: ["reliability", "api"],
  },
  {
    slug: "async-concurrency",
    term: "Async / concurrency",
    category: "Ops, Eval & Reliability",
    definition:
      "Async lets a program continue other work while waiting on a slow operation like an API call. Concurrency runs multiple such operations in overlapping time.",
    whereItMatters:
      "Since LLM calls are high-latency, running them concurrently (with a bounded pool) is usually necessary to keep pipeline throughput reasonable.",
    tags: ["performance", "engineering"],
  },

  // Infrastructure
  {
    slug: "gpu-tpu-vram",
    term: "GPU / TPU / VRAM",
    category: "Infrastructure",
    definition:
      "GPUs and TPUs are the specialized chips that run model training and inference in parallel. VRAM is the memory on that chip holding weights and activations.",
    whereItMatters:
      "VRAM capacity is usually the hard limit on how large a model you can load or how big a batch you can serve.",
    tags: ["infra", "hardware"],
  },
  {
    slug: "parallelism",
    term: "Parallelism (data / tensor / pipeline / model)",
    category: "Infrastructure",
    definition:
      "Ways to split a training or inference workload across multiple devices: data parallelism splits the batch, tensor parallelism splits individual layers' math, pipeline parallelism splits layers across devices in sequence.",
    whereItMatters:
      "Required once a model or batch no longer fits on a single GPU; the choice of parallelism strategy affects both speed and communication overhead.",
    tags: ["infra", "training", "scaling"],
  },

  // Git & Version Control
  {
    slug: "version-control",
    term: "Version control",
    category: "Git & Version Control",
    definition:
      "System that tracks changes to files over time so you can review history, revert, and collaborate.",
    whereItMatters:
      "Without it, coordinating changes across more than one person, or even your own past self, becomes error-prone and undocumented.",
    tags: ["git"],
  },
  {
    slug: "repository-repo",
    term: "Repository (repo)",
    category: "Git & Version Control",
    definition: "The tracked project plus its full change history.",
    whereItMatters:
      "The unit you clone, branch, and push to; everything else in Git operates relative to a repo.",
    tags: ["git"],
  },
  {
    slug: "commit",
    term: "Commit",
    category: "Git & Version Control",
    definition: "A saved snapshot of staged changes with a message.",
    whereItMatters:
      "The atomic unit of history; a clear message and scoped diff make review and later debugging, like git blame or bisect, far easier.",
    tags: ["git"],
  },
  {
    slug: "staging-area-index",
    term: "Staging area (index)",
    category: "Git & Version Control",
    definition: "Where you assemble changes before committing them.",
    whereItMatters:
      "Lets you build a commit from only part of your working changes, keeping commits focused instead of dumping everything at once.",
    tags: ["git"],
  },
  {
    slug: "branch",
    term: "Branch",
    category: "Git & Version Control",
    definition: "An independent line of work that diverges from the main history.",
    whereItMatters:
      "Isolates work in progress from the stable main line, so you can experiment or build a feature without breaking anyone else.",
    tags: ["git"],
  },
  {
    slug: "merge",
    term: "Merge",
    category: "Git & Version Control",
    definition: "Combining one branch's changes into another, preserving both histories.",
    whereItMatters:
      "The standard way to bring a finished branch's work back into main while keeping a record that it happened.",
    tags: ["git"],
  },
  {
    slug: "rebase",
    term: "Rebase",
    category: "Git & Version Control",
    definition: "Replaying your commits on top of another branch for a linear history.",
    whereItMatters:
      "Produces cleaner, easier-to-follow history than merge commits, but rewrites commit hashes, so avoid it on shared or published branches.",
    tags: ["git"],
  },
  {
    slug: "merge-conflict",
    term: "Merge conflict",
    category: "Git & Version Control",
    definition: "When two branches change the same lines and Git needs you to resolve it.",
    whereItMatters:
      "Requires manually choosing which changes to keep; frequent conflicts often signal branches living too long before integrating.",
    tags: ["git"],
  },
  {
    slug: "pull-request-pr",
    term: "Pull request (PR)",
    category: "Git & Version Control",
    definition: "A proposal to merge a branch, with review and discussion.",
    whereItMatters:
      "The main checkpoint for code review, CI checks, and team discussion before code lands in a shared branch.",
    tags: ["git", "collaboration"],
  },
  {
    slug: "remote-origin-upstream",
    term: "Remote / origin / upstream",
    category: "Git & Version Control",
    definition: "Hosted copies of the repo you push to and pull from.",
    whereItMatters:
      "'Origin' is conventionally your own remote, 'upstream' the original repo you forked from; mixing these up is a common source of confused pushes.",
    tags: ["git"],
  },
  {
    slug: "fork-vs-clone",
    term: "Fork vs clone",
    category: "Git & Version Control",
    definition: "Fork copies a repo into your own account; clone downloads a repo locally.",
    whereItMatters:
      "You fork when you don't have push access to the original repo and need your own remote to work against.",
    tags: ["git"],
  },
  {
    slug: "stash",
    term: "Stash",
    category: "Git & Version Control",
    definition: "Temporarily shelve uncommitted changes so you can switch context.",
    whereItMatters:
      "Lets you switch branches or pull updates without committing half-finished work or losing it.",
    tags: ["git"],
  },
  {
    slug: "reset-vs-revert",
    term: "Reset vs revert",
    category: "Git & Version Control",
    definition:
      "Reset moves pointers and can discard history; revert adds a new commit that undoes a previous one.",
    whereItMatters:
      "Revert is safe on shared branches since it preserves history; reset rewriting published history can break collaborators' clones.",
    tags: ["git"],
  },
  {
    slug: "cherry-pick",
    term: "Cherry-pick",
    category: "Git & Version Control",
    definition: "Apply one specific commit from another branch onto yours.",
    whereItMatters:
      "Useful for pulling a single fix into a release branch without merging in everything else from the source branch.",
    tags: ["git"],
  },
  {
    slug: "squash",
    term: "Squash",
    category: "Git & Version Control",
    definition: "Combine several commits into one.",
    whereItMatters:
      "Keeps main history readable by collapsing a branch's messy work-in-progress commits into one clean commit at merge time.",
    tags: ["git"],
  },
  {
    slug: "tag",
    term: "Tag",
    category: "Git & Version Control",
    definition: "A named marker for a specific commit, often a release version.",
    whereItMatters:
      "Gives a stable, human-readable name, like v1.2.0, to point at instead of a commit hash; used for releases and deploys.",
    tags: ["git"],
  },
  {
    slug: "head",
    term: "HEAD",
    category: "Git & Version Control",
    definition: "Pointer to your current commit or branch.",
    whereItMatters:
      "What most Git commands act relative to; 'detached HEAD', pointing at a commit instead of a branch, is a common source of confusion.",
    tags: ["git"],
  },
  {
    slug: "gitignore",
    term: ".gitignore",
    category: "Git & Version Control",
    definition: "File listing paths Git should not track.",
    whereItMatters:
      "Keeps build output, secrets, and local config out of version control so they never get accidentally committed or pushed.",
    tags: ["git"],
  },
  {
    slug: "trunk-based-vs-git-flow",
    term: "Trunk-based vs Git Flow",
    category: "Git & Version Control",
    definition:
      "Branching strategies. Trunk-based favors short-lived branches off main; Git Flow uses long-lived develop and release branches.",
    whereItMatters:
      "Trunk-based fits fast-moving CI/CD teams; Git Flow's extra structure fits projects with scheduled releases and longer stabilization periods.",
    tags: ["git", "workflow"],
  },

  // CI/CD
  {
    slug: "continuous-integration-ci",
    term: "Continuous Integration (CI)",
    category: "CI/CD",
    definition: "Automatically building and testing every change as it merges, to catch problems early.",
    whereItMatters:
      "Catches breakages within minutes of a change instead of days later, when the cause is much harder to track down.",
    tags: ["ci-cd"],
  },
  {
    slug: "continuous-delivery-deployment-cd",
    term: "Continuous Delivery / Deployment (CD)",
    category: "CI/CD",
    definition: "Automatically preparing (delivery) or releasing (deployment) changes to production.",
    whereItMatters:
      "Delivery keeps every change release-ready; deployment goes further and ships it automatically, shrinking time from merge to production.",
    tags: ["ci-cd"],
  },
  {
    slug: "pipeline",
    term: "Pipeline",
    category: "CI/CD",
    definition: "The defined sequence a change runs through, usually build then test then deploy.",
    whereItMatters:
      "The single source of truth for what has to pass before code ships, encoded as config instead of a manual checklist.",
    tags: ["ci-cd"],
  },
  {
    slug: "stage-job-step",
    term: "Stage / job / step",
    category: "CI/CD",
    definition: "The nested units a pipeline is broken into.",
    whereItMatters:
      "Breaking a pipeline into stages and jobs lets independent parts run in parallel and fail in isolation, instead of one monolithic script.",
    tags: ["ci-cd"],
  },
  {
    slug: "runner-agent",
    term: "Runner / agent",
    category: "CI/CD",
    definition: "The machine that executes pipeline jobs.",
    whereItMatters:
      "Runner availability and specs (CPU, GPU, OS) directly determine pipeline speed and what kinds of jobs you can even run.",
    tags: ["ci-cd", "infra"],
  },
  {
    slug: "build",
    term: "Build",
    category: "CI/CD",
    definition: "Compiling and packaging code into a runnable or deployable form.",
    whereItMatters:
      "A failing build is the earliest and cheapest signal that something is broken, before tests or deploy even run.",
    tags: ["ci-cd"],
  },
  {
    slug: "artifact",
    term: "Artifact",
    category: "CI/CD",
    definition: "The output of a build (binary, image, bundle) passed between stages or stored.",
    whereItMatters:
      "Building once and passing the same artifact through test and deploy stages guarantees what you tested is exactly what ships.",
    tags: ["ci-cd"],
  },
  {
    slug: "github-actions-gitlab-ci",
    term: "GitHub Actions / GitLab CI",
    category: "CI/CD",
    definition: "Platforms that run pipelines defined as YAML workflows in your repo.",
    whereItMatters:
      "Version-controls your pipeline definition alongside your code, so pipeline changes go through the same review process as everything else.",
    tags: ["ci-cd", "tooling"],
  },
  {
    slug: "deployment-strategies",
    term: "Deployment strategies (blue-green, canary, rolling)",
    category: "CI/CD",
    definition: "Ways to release changes with minimal risk and downtime.",
    whereItMatters:
      "Blue-green and canary let you catch a bad release on a fraction of traffic before it reaches everyone; rolling avoids full downtime during the switch.",
    tags: ["ci-cd", "deployment"],
  },
  {
    slug: "rollback",
    term: "Rollback",
    category: "CI/CD",
    definition: "Reverting a deployment to a previous known-good version.",
    whereItMatters:
      "The fastest way to stop a bad release from causing more damage while you investigate the actual fix.",
    tags: ["ci-cd", "reliability"],
  },
  {
    slug: "environments-dev-staging-prod",
    term: "Environments (dev / staging / prod)",
    category: "CI/CD",
    definition: "Separate deployment targets with rising stability requirements.",
    whereItMatters:
      "Lets you validate a change in a realistic setting before it touches real users and real data.",
    tags: ["ci-cd", "deployment"],
  },
  {
    slug: "secrets-management",
    term: "Secrets management",
    category: "CI/CD",
    definition: "Securely storing and injecting credentials and tokens into pipelines and apps.",
    whereItMatters:
      "Hardcoding secrets into source or config gets them committed to history; a secrets manager keeps them out of version control entirely.",
    tags: ["ci-cd", "security"],
  },
  {
    slug: "infrastructure-as-code-iac",
    term: "Infrastructure as Code (IaC)",
    category: "CI/CD",
    definition:
      "Defining infrastructure in version-controlled config, such as Terraform, instead of manual setup.",
    whereItMatters:
      "Makes infrastructure changes reviewable, repeatable, and reversible the same way code changes are, instead of undocumented console clicks.",
    tags: ["infra", "ci-cd"],
  },

  // Testing
  {
    slug: "unit-test",
    term: "Unit test",
    category: "Testing",
    definition: "Tests a single function or module in isolation.",
    whereItMatters:
      "Fast and precise; failures point directly at the broken unit, making them the cheapest layer of the test pyramid to write and run.",
    tags: ["testing"],
  },
  {
    slug: "integration-test",
    term: "Integration test",
    category: "Testing",
    definition: "Tests that multiple components work together.",
    whereItMatters:
      "Catches bugs at the boundaries between modules that unit tests, which isolate each piece, can't see.",
    tags: ["testing"],
  },
  {
    slug: "end-to-end-e2e-test",
    term: "End-to-end (e2e) test",
    category: "Testing",
    definition: "Tests a full user flow through the running system.",
    whereItMatters:
      "Closest to what a real user experiences, but slower and more brittle, so used sparingly for critical paths.",
    tags: ["testing"],
  },
  {
    slug: "test-coverage",
    term: "Test coverage",
    category: "Testing",
    definition: "Share of code exercised by the test suite.",
    whereItMatters:
      "A useful signal for untested code paths, but high coverage doesn't guarantee correctness, only that lines were executed.",
    tags: ["testing"],
  },
  {
    slug: "mocking-stubbing",
    term: "Mocking / stubbing",
    category: "Testing",
    definition: "Replacing real dependencies with fakes to isolate what you test.",
    whereItMatters:
      "Lets you test code that depends on slow, flaky, or costly external systems, like APIs or databases, deterministically and fast.",
    tags: ["testing"],
  },
  {
    slug: "tdd",
    term: "TDD (test-driven development)",
    category: "Testing",
    definition: "Writing tests before the code that makes them pass.",
    whereItMatters:
      "Forces you to define expected behavior up front, which tends to produce more testable, better-scoped code.",
    tags: ["testing", "workflow"],
  },
  {
    slug: "regression-test",
    term: "Regression test",
    category: "Testing",
    definition: "A test that guards against a previously fixed bug returning.",
    whereItMatters:
      "Turns every bug fix into permanent protection against that exact failure mode recurring silently later.",
    tags: ["testing"],
  },
  {
    slug: "fixture",
    term: "Fixture",
    category: "Testing",
    definition: "A fixed, known dataset or state a test runs against.",
    whereItMatters:
      "Gives tests predictable, reproducible inputs so failures are due to the code under test, not random data variation.",
    tags: ["testing"],
  },

  // Containers & Deployment
  {
    slug: "container",
    term: "Container",
    category: "Containers & Deployment",
    definition: "A lightweight, isolated package of an app plus its dependencies.",
    whereItMatters:
      "Makes 'works on my machine' largely go away, since the container carries its runtime environment with it wherever it runs.",
    tags: ["containers"],
  },
  {
    slug: "docker-image-dockerfile",
    term: "Docker / image / Dockerfile",
    category: "Containers & Deployment",
    definition: "Docker builds an image from a Dockerfile; a running image is a container.",
    whereItMatters:
      "The Dockerfile is the reproducible recipe for the environment; the image is the built artifact you actually ship and run.",
    tags: ["containers", "tooling"],
  },
  {
    slug: "kubernetes-k8s",
    term: "Kubernetes (K8s)",
    category: "Containers & Deployment",
    definition:
      "System for orchestrating containers across a cluster: scheduling, scaling, and self-healing.",
    whereItMatters:
      "Handles restarting failed containers, scaling replicas, and load balancing automatically, which matters once you're running more than a few containers.",
    tags: ["containers", "orchestration"],
  },
  {
    slug: "pod-cluster",
    term: "Pod / cluster",
    category: "Containers & Deployment",
    definition: "A pod is the smallest deployable unit in K8s; a cluster is the set of machines running them.",
    whereItMatters:
      "Pods, not containers directly, are what Kubernetes schedules, scales, and restarts, so most K8s operations target the pod level.",
    tags: ["containers", "orchestration"],
  },
  {
    slug: "orchestration",
    term: "Orchestration",
    category: "Containers & Deployment",
    definition: "Automating deployment, scaling, and management of containers and services.",
    whereItMatters:
      "Removes the need to manually SSH in and restart failed processes; the orchestrator keeps running state matching declared state.",
    tags: ["containers", "orchestration"],
  },
  {
    slug: "serverless",
    term: "Serverless",
    category: "Containers & Deployment",
    definition: "Running code without managing servers, paying per execution.",
    whereItMatters:
      "Removes infrastructure management for spiky or low-traffic workloads, at the cost of cold starts and less control over the runtime.",
    tags: ["infra", "deployment"],
  },
  {
    slug: "load-balancing",
    term: "Load balancing",
    category: "Containers & Deployment",
    definition: "Distributing incoming traffic across multiple instances.",
    whereItMatters:
      "Prevents any single instance from being overwhelmed and lets you add capacity horizontally without a single point of failure.",
    tags: ["infra", "scaling"],
  },
  {
    slug: "horizontal-vs-vertical-scaling",
    term: "Horizontal vs vertical scaling",
    category: "Containers & Deployment",
    definition: "Add more instances (horizontal) vs bigger instances (vertical).",
    whereItMatters:
      "Horizontal scaling has a much higher ceiling and better fault tolerance; vertical scaling is simpler but hits hardware limits and creates a single point of failure.",
    tags: ["infra", "scaling"],
  },
  {
    slug: "environment-variables-config",
    term: "Environment variables / config",
    category: "Containers & Deployment",
    definition: "External settings injected at runtime rather than hardcoded.",
    whereItMatters:
      "Lets the same build run correctly across dev, staging, and prod by changing config, not code.",
    tags: ["infra", "config"],
  },
];
