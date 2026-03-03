# CLAUDE.md — contentFlow

This file provides guidance for AI assistants (Claude and others) working in this repository.

## Project Overview

**contentFlow** is a content platform for marketers. The project is in its initial stage — only a README and git history exist. This file establishes the conventions, workflows, and structural expectations to follow as the codebase grows.

**Repository:** `emmyxjay/contentFlow`
**Primary author:** Jaitto-Jeffrey Emmanuel <jaittoemmanuel@gmail.com>
**First commit:** November 21, 2025

---

## Repository State (as of 2026-03-03)

The repository is at a very early scaffold stage:

```
contentFlow/
├── .git/
├── README.md     # Minimal project description
└── CLAUDE.md     # This file
```

No technology stack, source code, dependencies, tests, or configuration has been committed yet. All conventions below represent the intended future structure.

---

## Development Branch Protocol

All AI-assisted development must follow this branching convention:

- **Feature branches** must start with `claude/` and include the session ID suffix
- **Never push directly to `master`** without explicit user permission
- Branch naming: `claude/<task-slug>-<session-id>`
- Always use `git push -u origin <branch-name>` when pushing

---

## Intended Project Structure

As the project develops, organize code as follows:

```
contentFlow/
├── src/                  # Application source code
│   ├── components/       # Reusable UI components
│   ├── pages/            # Page-level components or routes
│   ├── api/              # API routes or server handlers
│   ├── lib/              # Shared utilities and helpers
│   ├── hooks/            # Custom React hooks (if React-based)
│   ├── styles/           # Global and component styles
│   └── types/            # TypeScript type definitions
├── tests/                # Test files mirroring src/ structure
├── public/               # Static assets
├── docs/                 # Project documentation
├── .env.example          # Example environment variables (never commit .env)
├── package.json          # Dependencies and scripts
├── README.md
└── CLAUDE.md
```

Adjust this structure once the actual technology stack is decided.

---

## Technology Stack (TBD)

The stack has not been defined yet. When setting it up:

- **Document the choice here** in this section
- **Add to README.md** with setup instructions
- **Create `.env.example`** listing all required environment variables with placeholder values
- **Add a `package.json`** (or equivalent) with dependency and script definitions

Likely candidates for a content marketing platform:
- **Frontend:** Next.js or React + Vite
- **Backend:** Node.js (Express/Fastify) or Python (FastAPI/Django)
- **Database:** PostgreSQL or MongoDB
- **Auth:** NextAuth.js, Clerk, or Auth.js

---

## Coding Conventions

### General

- Keep functions small and focused — one responsibility per function
- Prefer explicit over implicit (clear variable names, no magic numbers)
- Do not add comments for self-evident code; only comment non-obvious logic
- Do not add unnecessary error handling for impossible scenarios
- Avoid premature abstractions — three similar lines > one wrong abstraction
- No feature flags unless explicitly requested by the user

### Naming

- **Files:** `kebab-case` for source files (e.g., `content-editor.tsx`)
- **Components:** `PascalCase` (e.g., `ContentEditor`)
- **Functions/variables:** `camelCase` (e.g., `fetchContentItems`)
- **Constants:** `SCREAMING_SNAKE_CASE` (e.g., `MAX_UPLOAD_SIZE`)
- **Types/Interfaces:** `PascalCase` with no `I` prefix (e.g., `ContentItem`, not `IContentItem`)
- **Test files:** Mirror source path with `.test.ts` / `.spec.ts` suffix

### TypeScript (when adopted)

- Strict mode enabled (`"strict": true` in tsconfig)
- Prefer `type` over `interface` for simple shapes; use `interface` for extendable contracts
- Avoid `any` — use `unknown` and narrow types instead
- Export types from a central `types/` directory when shared across modules

### CSS/Styling (when adopted)

- Prefer utility-first CSS (Tailwind) or CSS Modules
- No global style overrides except in a dedicated `global.css`
- Component styles live alongside component files (co-located)

---

## Development Workflow

### Starting Work

1. Confirm you are on the correct feature branch (not `master`)
2. Pull the latest changes: `git pull origin <branch-name>`
3. Install dependencies if a package manager is configured

### Making Changes

- Make the minimum change necessary to fulfill the request
- Do not refactor surrounding code unless explicitly asked
- Do not add docstrings, extra comments, or type annotations to code you didn't change
- Do not introduce new dependencies without checking if an existing one covers the need

### Committing

- Write clear, descriptive commit messages in the imperative mood:
  - Good: `Add content editor component`
  - Bad: `added stuff`, `fix`, `WIP`
- Stage specific files — avoid `git add .` or `git add -A` without reviewing
- Do not commit `.env` files, secrets, or credentials
- Do not amend published commits — create a new commit instead

### Pushing

```bash
git push -u origin claude/<branch-name>
```

If push fails due to network error, retry with exponential backoff (2s, 4s, 8s, 16s). Do not retry on 403 errors (wrong branch name).

---

## Testing

When tests are added:

- All new features must include tests
- Tests live in `tests/` mirroring `src/` structure
- Test command: (to be defined in `package.json` — e.g., `npm test`)
- Never skip or mock tests to make them pass
- Fix failing tests before marking a task complete

---

## Environment Variables

- All environment variables must be listed in `.env.example` with placeholder values
- Never commit actual `.env` files
- Document each variable's purpose in `.env.example` as a comment
- Validate required env vars at application startup

---

## Security Guidelines

- Validate all user input at system boundaries (API routes, form handlers)
- Never expose secrets, API keys, or credentials in source code
- Avoid SQL injection by using parameterized queries or ORM methods
- Avoid XSS by sanitizing any user-generated content before rendering
- Use HTTPS-only endpoints for production

---

## AI Assistant Instructions

When working in this repository:

1. **Read before editing** — always read a file fully before modifying it
2. **Stay minimal** — make only the changes requested; avoid scope creep
3. **Check the branch** — confirm you are on a `claude/` feature branch before committing
4. **No assumptions** — if the tech stack or conventions are unclear, ask the user before implementing
5. **Update this file** — if new conventions, dependencies, or structural decisions are made, update `CLAUDE.md` to reflect them
6. **No generated boilerplate** — do not scaffold entire frameworks unless explicitly asked
7. **Preserve intent** — honor the existing structure and patterns when extending code

---

## Updating This File

Whenever a significant architectural decision is made (new framework, database, auth system, deploy target, test runner), update the relevant section in this file. This file is the source of truth for how AI assistants should behave in this codebase.
