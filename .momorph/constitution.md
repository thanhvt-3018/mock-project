<!--
## Sync Impact Report
- Version change: N/A → 1.0.0 (initial creation)
- Added sections: Core Principles (5), Technology Stack & Constraints, Development Workflow, Governance
- Templates requiring updates:
  - `.momorph/templates/plan-template.md` ✅ aligned (Constitution Compliance Check present)
  - `.momorph/templates/spec-template.md` ✅ aligned (Dependencies reference constitution)
  - `.momorph/templates/tasks-template.md` ✅ aligned (TDD flow enforced)
- Follow-up TODOs: None
-->

# Agentic Coding Hands-on Constitution

## Core Principles

### I. Clean Code & Simplicity

All code MUST be clean, readable, and maintainable. Follow the YAGNI (You Aren't Gonna Need It) principle — implement only what is required by the current specification. Avoid premature abstractions, unnecessary wrappers, and over-engineering.

- Functions MUST do one thing and do it well
- Names MUST be descriptive and self-documenting
- Files MUST be kept small and focused on a single responsibility
- Dead code MUST be removed immediately — no commented-out blocks
- Prefer composition over inheritance

### II. Test-First Development (NON-NEGOTIABLE)

TDD is mandatory for all feature development. Tests MUST be written before implementation code.

- Red-Green-Refactor cycle MUST be strictly followed:
  1. Write a failing test that defines the expected behavior
  2. Write the minimum code to make the test pass
  3. Refactor while keeping tests green
- Unit tests MUST cover business logic and utility functions
- Integration tests MUST cover API routes, database operations, and authentication flows
- All tests MUST pass before code is merged

### III. Responsive Design & Accessibility

The application MUST be fully responsive and support multiple screen sizes: mobile (≥320px), tablet (≥768px), and desktop (≥1024px).

- Use TailwindCSS responsive utilities (`sm:`, `md:`, `lg:`, `xl:`) for breakpoint-based layouts
- All interactive elements MUST be keyboard-accessible
- Semantic HTML MUST be used for proper screen reader support
- Images MUST include meaningful `alt` attributes
- Forms MUST have proper `label` associations

### IV. Security First (OWASP Compliance)

All code MUST adhere to OWASP secure coding practices. Security is not optional — it is built into every layer.

- All user input MUST be validated and sanitized on both client and server
- Authentication MUST use Supabase Auth — no custom auth implementations
- API routes MUST verify authentication before processing requests
- Environment variables MUST never be committed — use `.env` files excluded via `.gitignore`
- CSRF, XSS, and SQL injection protections MUST be in place
- Sensitive data MUST never be logged or exposed in error messages
- Row Level Security (RLS) MUST be enabled on all Supabase tables

### V. Type Safety & Strict Mode

TypeScript strict mode is enabled and MUST remain enabled. Type safety prevents entire categories of runtime errors.

- `any` type is PROHIBITED — use `unknown` with type guards when type is uncertain
- All function parameters and return types MUST be explicitly typed
- Shared types MUST be defined in `src/types/` and reused across the codebase
- Zod schemas SHOULD be used for runtime validation of external data (API responses, form inputs)
- Database types MUST be generated from Supabase schema

## Technology Stack & Constraints

### Approved Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 15.x |
| Language | TypeScript (strict mode) | 5.x |
| Runtime | React | 19.x |
| Styling | TailwindCSS | 4.x |
| Backend | Supabase (Auth, Database, Realtime) | Latest |
| Deployment | Cloudflare Workers (via OpenNext) | Latest |
| Package Manager | Yarn | 1.22.x |

### Folder Structure

```
src/
├── app/                    # Next.js App Router pages and layouts
│   ├── (auth)/             # Auth-related routes (login, register)
│   ├── (protected)/        # Authenticated routes
│   ├── api/                # API route handlers
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/             # Reusable UI components
│   ├── ui/                 # Base UI primitives (Button, Input, etc.)
│   └── [feature]/          # Feature-specific components
├── hooks/                  # Custom React hooks
├── libs/                   # Third-party library configurations
│   └── supabase/           # Supabase client setup
├── services/               # API service functions
├── types/                  # Shared TypeScript type definitions
└── utils/                  # Pure utility functions
```

### Constraints

- Server Components MUST be the default — use `"use client"` only when client-side interactivity is required
- All data fetching MUST happen in Server Components or API routes — no client-side fetching for initial data
- Environment variables accessed in client code MUST use the `NEXT_PUBLIC_` prefix
- No new dependencies MUST be added without justification — prefer built-in Next.js and Supabase capabilities
- All Supabase client instantiation MUST go through `src/libs/supabase/` — no direct `createClient` calls elsewhere

## Development Workflow

### Code Quality Gates

1. **TypeScript**: `strict: true` — zero type errors allowed
2. **ESLint**: `next lint` MUST pass with zero warnings
3. **Tests**: All tests MUST pass before merge
4. **Build**: `next build` MUST succeed without errors

### Commit Convention

Follow Conventional Commits format:

```
<type>(<scope>): <description>

Types: feat, fix, refactor, test, docs, chore, style, perf
```

### File Naming Conventions

- Components: `PascalCase.tsx` (e.g., `LoginForm.tsx`)
- Hooks: `camelCase.ts` with `use` prefix (e.g., `useAuth.ts`)
- Utilities: `camelCase.ts` (e.g., `formatDate.ts`)
- Types: `camelCase.ts` (e.g., `auth.ts`)
- API routes: `route.ts` inside App Router directory structure

### Error Handling Pattern

- Use try/catch at API route boundaries
- Return structured error responses: `{ error: string, code?: string }`
- Client-side errors MUST show user-friendly messages — never raw error objects
- Log server errors with context but without sensitive data

## Governance

This constitution is the authoritative reference for all development decisions in this project. All code reviews, implementation plans, and AI-generated code MUST comply with these principles.

### Amendment Process

1. Propose changes with clear rationale
2. Document the amendment in this file
3. Update version number following semantic versioning
4. Update dependent templates if principles change

### Compliance

- All PRs MUST be verified against these principles before merge
- Implementation plans (`plan.md`) MUST include a Constitution Compliance Check
- Any deviation MUST be documented with justification in the relevant plan or task file
- AI agents MUST reference this constitution when generating code

**Version**: 1.0.0 | **Ratified**: 2026-03-06 | **Last Amended**: 2026-03-06
