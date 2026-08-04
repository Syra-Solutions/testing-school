# Performance Review Context — Frontend

<!--
Copy this file to `.syra/review-context/performance-frontend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your frontend stack or hot
paths change. `syra-sdd-review-performance` reads it (if present) and
applies it IN ADDITION TO the universal frontend checklist in
`frontend.md`. If this file does not exist, the review runs with the
universal checklist only.
-->

## Stack

<!-- Name your actual framework (e.g. Next.js App Router, Remix, Astro, plain SPA with no server/client split) -->

- Framework:

<!-- Name your actual state management library (e.g. Zustand, Redux, Pinia, plain context) -->

- State management:

<!-- Name your actual data-fetching library (e.g. SWR, TanStack Query, RTK Query, plain fetch + hooks) -->

- Data-fetching library:

<!-- Name any heavy third-party libraries this project actually ships (charts, animation, DnD, icon packs) -->

- Heavy dependencies to watch:

## Hot paths

<!--
List routes/views/components with unusual performance budgets, known
jank risk, or large data volumes. This tells the reviewer which findings
deserve extra scrutiny.
-->

-

## Project-specific conventions

<!--
Any performance conventions specific to this project that the universal
checklist does not know about (e.g. "all tables over 50 rows must be
virtualized", "this store slice is intentionally subscribed broadly
because it changes rarely").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
