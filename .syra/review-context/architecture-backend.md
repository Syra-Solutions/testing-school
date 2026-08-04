# Architecture Review Context — Backend

<!--
Copy this file to `.syra/review-context/architecture-backend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your backend layer/folder
conventions change. `syra-sdd-review-architecture` reads it (if present)
and applies the universal decision framework and layering principles in
`backend.md` using THIS project's actual naming instead of the generic
example names. If this file does not exist, the review infers your
structure from the existing codebase layout instead.
-->

## Feature root

<!-- Name where feature/domain directories actually live in this project (e.g. src/features/<feature>/, src/modules/<module>/, or your project's equivalent) -->

- Feature root:

## Layer folders

<!-- Name your actual layer folders (e.g. controllers/services/repositories, or your project's equivalent) and where they live inside each feature -->

- Request-handling layer:
- Business-logic layer:
- Data-access layer:
- Validation layer:

## Shared / infra directories

<!-- Name your shared/infra directory conventions (e.g. src/shared/core/, src/shared/infra/, or your project's equivalent) and what lives under each -->

- Cross-cutting error handling:
- Dependency-inversion interfaces:
- Cross-cutting business services:
- Shared utilities:
- Infrastructure adapters (database, cache, HTTP, email, external APIs, config):

## Naming conventions

<!-- Document this project's actual naming convention for feature directories and per-layer files (e.g. camelCase feature dirs, <domain>.<layer>.ts file naming) -->

-

## Project-specific placement rules

<!--
Any placement rules specific to this project that the universal decision
framework does not know about (e.g. "cross-feature calls must go through
a dedicated facade service", "this legacy module is exempt from the
layer rules until it's migrated").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
