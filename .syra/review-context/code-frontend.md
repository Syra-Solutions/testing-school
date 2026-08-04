<!--
Copy this file to `.syra/review-context/code-frontend.md` in your project root and fill
in the sections below. The `syra-sdd-review-code` phase reads that file (if present) and
applies these rules IN ADDITION to its universal frontend checklist (`frontend.md`).
Project-specific rules can add detail but must never override a universal principle.

This file is NOT auto-generated and is NOT filled in by interviewing the user — it's a
skeleton you edit by hand, whenever you want. Delete any section that doesn't apply. Keep
it short; this is not a full style guide.
-->

# Project-Specific Frontend Review Context

## Component Patterns

<!-- Describe this project's specific component conventions, e.g. "all components use the
container/presentational split with a `*.container.tsx` / `*.view.tsx` naming pair" or
"no default exports — always named exports". -->

## State Management Conventions

<!-- Describe this project's state-management approach and rules, e.g. "server state only
through TanStack Query, no useEffect fetching" or "global client state only through the
shared Zustand store in `src/state/`". -->

## Styling Conventions

<!-- Describe this project's styling approach, e.g. "Tailwind utility classes only, no
inline styles" or "all colors must reference design tokens from `theme.ts`". -->

## Forbidden Patterns

<!-- List patterns that are explicitly banned in this project beyond the universal
checklist, e.g. "no `any` casts to silence query-library generics" or "no direct DOM
manipulation outside refs". -->

## Testing Expectations

<!-- Optional: describe any project-specific expectations the review should check for,
e.g. "every new component needs a story and a render test". -->
