# Chama — working agreements

## Source and commands
- Active applications live in `apps`; reusable code lives in `packages`.
- Use npm and Nx. Run typecheck, lint, test, build and check:boundaries through the root scripts as appropriate.
- Product rules: `docs/product/rules.md`. Visual direction: `docs/design/README.md`. Architecture: `docs/architecture/README.md`.
- Preserve pending work and active previews. Retired pilots are recoverable through `archive/chama-before-architecture-20261116`; do not recreate their scaffolding.

## Code ownership
- Applications own routing, providers and feature composition. No cross-app imports.
- UI owns presentation, primitives and forms, without data services or fixtures.
- Data owns React Query and depends on the domain service interface, never on the demo implementation.
- Domain owns contracts and validation, without React or transport. Assets owns approved fonts, vectors and tokens.
- Mock owns the React-free memory store and fixtures. Transport owns HTTP/SSE and wire schemas. API owns one shared in-memory operation per process (public and private previews remain separate); browser apps never import the server or mock core directly.
- Normal app entrypoints use the shared API. Explicit scenario URLs select isolated local review runtimes; network failures never switch implementations.
- Organize features with components, hooks, pages, schemas and an explicit public entry point. One component per file; separate types and variants when needed.

## React and styling
- No any or suppressed TypeScript errors. Use schema-derived types, React Hook Form and Zod.
- Fetch with React Query. Derive values during render and handle actions in event handlers. Effects are reserved for external systems.
- Use semantic Tailwind tokens and CVA variants. Keep recipes beside components in styles.ts; avoid global screen selectors and runtime class inspection.
- Reuse accessible Radix primitives and Phosphor icons. Preserve focus, error descriptions and reduced motion.
- Adapt B-Boss patterns; do not copy its product rules, credentials or tooling wholesale.

## Verification
- Test behavior and architectural boundaries. Use Chrome sandboxing under an unprivileged user.
- Distinguish automated checks, visual inspection and user research. Keep generated output ignored and reviewed evidence in docs/evidence.
