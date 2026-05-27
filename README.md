# boiler plate test

A production-ready **Next.js + TypeScript + Tailwind CSS** starter that enforces
[Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
across every source file.

The repository ships with a fully working example feature — a small "Tasks"
manager — that demonstrates how a request flows from the UI / API route, through
the use cases, into the domain, and back out via an infrastructure repository.

---

## Stack

| Concern        | Choice                                       |
| -------------- | -------------------------------------------- |
| Framework      | Next.js 14 (App Router)                      |
| Language       | TypeScript (strict)                          |
| Styling        | Tailwind CSS                                 |
| Linting        | ESLint (`next/core-web-vitals`) + layer-aware import rules |
| Formatting     | Prettier + `prettier-plugin-tailwindcss`     |
| Persistence    | In-memory repository (swap for any DB)       |

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the app
# http://localhost:3000
```

### Available scripts

| Script              | Purpose                                       |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start Next.js in development mode             |
| `npm run build`     | Production build                              |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | Run ESLint (includes layer-violation checks)  |
| `npm run format`    | Format the codebase with Prettier             |
| `npm run type-check`| Run the TypeScript compiler in `--noEmit` mode|

### Try the API

```bash
# List tasks
curl http://localhost:3000/api/tasks

# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write docs","description":"Explain the layers."}'

# Complete a task
curl -X POST http://localhost:3000/api/tasks/<id>/complete

# Delete a task
curl -X DELETE http://localhost:3000/api/tasks/<id>
```

---

## Clean Architecture layers

All source code lives in `src/` and is split into four layers. **Dependencies
must only point inward.**

```
interfaces ──▶ application ──▶ domain
                  ▲
infrastructure ───┘
```

### `src/domain/` — Enterprise business rules

Pure TypeScript. Zero third-party imports. Zero awareness of HTTP, databases,
React, or Next.js.

* **Entities** (`entities/`) — objects with identity and behavior; protect their
  own invariants. Example: `Task`.
* **Value Objects** (`value-objects/`) — immutable, equal by value. Example: `TaskId`.
* **Repository Interfaces** (`repositories/`) — describe *what* persistence
  must be possible, never *how*. Example: `TaskRepository`.
* **Domain Services** (`services/`) — logic that spans multiple entities.
  Example: `TaskCompletionPolicy`.
* **Domain Errors** (`errors/`) — typed exceptions like `TaskNotFoundError`.

> **Rule:** if a file in `domain/` ever needs `process.env`, an SDK, a `fetch`
> call, or a Next.js / React import — it's in the wrong layer.

### `src/application/` — Application business rules

Orchestrates domain objects to fulfill use cases. Knows *what* to do, not *how*.

* **Use Cases** (`use-cases/`) — one class per use case, each exposing a single
  `execute(dto)` method. Examples: `CreateTaskUseCase`, `ListTasksUseCase`,
  `CompleteTaskUseCase`, `DeleteTaskUseCase`.
* **DTOs** (`dtos/`) — input/output contracts. Use cases never return domain
  entities directly.
* **Mappers** (`mappers/`) — convert domain entities to DTOs.

> **Rule:** application code may import from `domain/` only. No SDKs, no HTTP,
> no SQL.

### `src/infrastructure/` — Frameworks & I/O

All side effects live here. This layer *implements* the abstractions defined
upstream.

* **Persistence** (`persistence/`) — concrete `TaskRepository` implementations.
  Ships with `InMemoryTaskRepository`; replace with Prisma / Drizzle / SQL /
  whatever you need.
* **Configuration** (`config/`) — the only place where `process.env` is read.
* **Composition root** (`composition/container.ts`) — wires concrete
  implementations to use cases. This is the single place where the application
  layer meets infrastructure.

> **Rule:** infrastructure may import from `domain/` and `application/`, but
> never from `interfaces/`. No business rules — only adapters.

### `src/interfaces/` — Delivery mechanisms

Entry points into the application. Translates external input (HTTP, CLI) into
use case calls and use case output into external responses.

* **HTTP Controllers** (`http/`) — thin adapters that validate request shape,
  call a use case, and serialize the response. Example: `TaskController`.
* **Web components** (`web/components/`) — React components rendered by the
  Next.js App Router; receive DTOs, never domain entities.
* **CLI** (`cli/`) — command-line entry points. Example: `seed.ts`.
* **`container-access.ts`** — the *one* shim that imports the composition root,
  isolating the boundary.

> **Rule:** interfaces may import from `application/` (and the composition root
> via `container-access.ts`). No business logic, no SQL, no direct domain
> manipulation.

### Where does Next.js's `src/app/` fit?

Next.js's App Router requires files in `src/app/`. We treat those files as
**framework convention shims**: they contain no logic, they only delegate to
controllers and components in `src/interfaces/`. Think of `src/app/` as the
"plug" and `src/interfaces/` as the "socket".

---

## Adding a new feature — the workflow

1. **Domain first.** Model the concept as an entity, value object, or domain
   service. Define any repository interface you need.
2. **Application next.** Write a use case with a single `execute(dto)` method
   that consumes the domain interface(s) via constructor injection.
3. **Infrastructure.** Implement any new repository / client interfaces.
   Register the wiring in `src/infrastructure/composition/container.ts`.
4. **Interfaces last.** Add a controller method and a Next.js route file in
   `src/app/...` (or a CLI command) that calls the use case.

If at any point you find yourself writing business logic inside a controller,
or `process.env` inside the domain, **stop** — re-read the matching
`CLAUDE.md` for that layer.

---

## Layer enforcement

ESLint is configured (in `.eslintrc.json`) with `no-restricted-imports` rules
that fail the build if:

* `src/domain/` imports anything outside `domain/`
* `src/application/` imports from `infrastructure/` or `interfaces/`
* `src/infrastructure/` imports from `interfaces/`

The architecture is also documented machine-readably in `architecture.json` and
per-layer in each `src/<layer>/CLAUDE.md`.

---

## Project structure

```
.
├── architecture.json            # machine-readable layer rules
├── CLAUDE.md                    # global architecture contract
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── src/
    ├── app/                     # Next.js convention shims (no logic)
    │   ├── api/tasks/route.ts
    │   ├── api/tasks/[id]/route.ts
    │   ├── api/tasks/[id]/complete/route.ts
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── domain/                  # Enterprise business rules
    │   ├── CLAUDE.md
    │   ├── entities/Task.ts
    │   ├── errors/DomainError.ts
    │   ├── repositories/TaskRepository.ts
    │   ├── services/TaskCompletionPolicy.ts
    │   └── value-objects/TaskId.ts
    ├── application/             # Use cases + DTOs
    │   ├── CLAUDE.md
    │   ├── dtos/TaskDTO.ts
    │   ├── mappers/TaskMapper.ts
    │   └── use-cases/
    │       ├── CompleteTaskUseCase.ts
    │       ├── CreateTaskUseCase.ts
    │       ├── DeleteTaskUseCase.ts
    │       └── ListTasksUseCase.ts
    ├── infrastructure/          # Implementations of upstream interfaces
    │   ├── CLAUDE.md
    │   ├── composition/container.ts
    │   ├── config/env.ts
    │   └── persistence/in-memory/InMemoryTaskRepository.ts
    └── interfaces/              # Entry points
        ├── CLAUDE.md
        ├── container-access.ts
        ├── cli/seed.ts
        ├── http/
        │   ├── errorHandler.ts
        │   ├── TaskController.ts
        │   └── taskControllerFactory.ts
        └── web/components/
            ├── CreateTaskForm.tsx
            └── TaskList.tsx
```

---

## License

MIT
