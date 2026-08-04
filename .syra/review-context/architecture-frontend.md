# Architecture Review Context — Frontend

<!--
Copy this file to `.syra/review-context/architecture-frontend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your frontend feature/folder
conventions change. `syra-sdd-review-architecture` reads it (if present)
and applies the universal decision framework and layering principles in
`frontend.md` using THIS project's actual naming instead of the generic
example names. If this file does not exist, the review infers your
structure from the existing codebase layout instead.
-->

## Feature root

<!-- Name where feature directories actually live in this project (e.g. features/<feature>/, src/modules/<module>/, or your project's equivalent) -->

- Feature root:

## Feature-level folders

<!-- Name your actual feature-level folder structure (e.g. components/hooks/schemas/services/store, or your project's equivalent) -->

- Components:
- Logic-extraction layer (hooks / composables / equivalent):
- Schemas / validation:
- Services (API access):
- Store (state management):
- Utils / helpers:
- Types:

## Framework terminology

<!-- Name your framework and its logic-extraction primitive term (e.g. React → hooks, Vue → composables, Svelte → stores/runes, or your framework's equivalent) -->

- Framework:
- Logic-extraction primitive term:

## Global / shared location

<!-- Name where global/reusable (non-feature-specific) code lives (e.g. shared/, common/, lib/, or your project's equivalent) -->

- Global/shared root:

## Design system location

<!-- Name where shared UI components actually live (e.g. components/ui/, a design-system package, or your project's equivalent) and which library, if any, backs it (e.g. shadcn/ui) -->

- Design-system location:
- Design-system library (if any):

## Project-specific placement rules

<!--
Any placement rules specific to this project that the universal decision
framework does not know about (e.g. "cross-feature shared hooks must live
in shared/hooks/, not inside any single feature", "this legacy screen is
exempt from the component-first rule until it's migrated").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
