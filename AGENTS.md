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
- Mock owns the React-free memory store and fixtures. Transport owns HTTP/SSE and wire schemas. API owns server-side in-memory state; browser apps never import the server or mock core directly. The current public deployment shares one fictitious operation across visitors/devices; older visitor-room implementations are historical. Verify component revisions in docs/engineering/sources.json and docs/architecture/public-demo.md before describing a deployed consumer.
- Normal app entrypoints use the shared API. Explicit scenario URLs select isolated local review runtimes; network failures never switch implementations.
- Organize features with components, hooks, pages, schemas and an explicit public entry point. One component per file; separate types and variants when needed.

## React and styling
- No any or suppressed TypeScript errors. Use schema-derived types, React Hook Form and Zod.
- Fetch with React Query. Derive values during render and handle actions in event handlers. Effects are reserved for external systems.
- Put Tailwind utility classes directly in JSX `className`. Use `cn` for conditional composition and CVA only for reusable components with real variants; variant definitions may live beside that component. Do not create `styles.ts` objects or named strings that merely alias the classes of each element.
- Prefer semantic theme tokens and Tailwind's spacing, sizing and responsive scales. Use arbitrary values only for a concrete requirement that the existing scale cannot express; do not reproduce a stylesheet as long arbitrary-value utilities.
- Handwritten CSS is reserved for specific needs such as font registration, theme token definitions or a browser feature without an adequate utility. Keep each exception narrow and explain its purpose. Do not use CSS selectors, `@apply`, inline `style` objects or `!important` as the default way to style layouts and components.
- Use Tailwind for simple state transitions and Framer Motion for coordinated interaction and route animation. Motion-generated inline transforms are expected; preserve reduced-motion behavior.
- This agreement applies across the monorepo. Migrate existing code when it is touched for the current task; do not rewrite unrelated apps or concurrent changes.
- Reuse accessible Radix primitives and Phosphor icons. Preserve focus, error descriptions and reduced motion.
- Adapt B-Boss patterns; do not copy its product rules, credentials or tooling wholesale.

### Tailwind examples

```tsx
<section className="grid gap-6 lg:grid-cols-3">
  <article className="rounded-lg bg-card p-6 text-foreground">
    <h2 className="font-display text-2xl font-medium">Loja</h2>
  </article>
</section>
<div className={cn("grid gap-6", compact && "gap-4")} />
```

Keep these utilities at their element. Do not replace them with `styles.section`,
`styles.card` and `styles.title`. A Button with explicit size and appearance
variants is an appropriate use of CVA; a page's unrelated elements are not.

## Verification
- Test behavior and architectural boundaries. Use Chrome sandboxing under an unprivileged user.
- Distinguish automated checks, visual inspection and user research. Keep generated output ignored and reviewed evidence in docs/evidence.
