# Performance Review Context — Backend

<!--
Copy this file to `.syra/review-context/performance-backend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your backend stack or hot paths
change. `syra-sdd-review-performance` reads it (if present) and applies it
IN ADDITION TO the universal backend checklist in `backend.md`. If this
file does not exist, the review runs with the universal checklist only.
-->

## Stack

<!-- Name your actual ORM/query layer (e.g. Prisma, TypeORM, Drizzle, SQLAlchemy, raw driver) -->

- ORM / query layer:

<!-- Name your actual database engine -->

- Database:

<!-- Name your actual cache layer (e.g. Redis, Memcached, in-process cache) -->

- Cache layer:

<!-- Name your actual job/queue system, if any (e.g. BullMQ, Sidekiq, Celery) -->

- Background job / queue system:

<!-- Name your actual web framework (e.g. Express, Fastify, NestJS, FastAPI, Rails) -->

- Web framework:

## Hot paths

<!--
List endpoints/routes/jobs with unusual latency budgets, unusually high
traffic, or known scaling constraints. This tells the reviewer which
findings deserve extra scrutiny.
-->

-

## Project-specific conventions

<!--
Any performance conventions specific to this project that the universal
checklist does not know about (e.g. "all list endpoints must use cursor
pagination", "this cache namespace prefix is reserved", "this table has
no indexes on purpose because it's append-only and read via a materialized
view").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
