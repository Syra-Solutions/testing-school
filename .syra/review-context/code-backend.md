<!--
Copy this file to `.syra/review-context/code-backend.md` in your project root and fill in
the sections below. The `syra-sdd-review-code` phase reads that file (if present) and
applies these rules IN ADDITION to its universal backend checklist (`backend.md`).
Project-specific rules can add detail but must never override a universal principle.

This file is NOT auto-generated and is NOT filled in by interviewing the user — it's a
skeleton you edit by hand, whenever you want. Delete any section that doesn't apply. Keep
it short; this is not a full style guide.
-->

# Project-Specific Backend Review Context

## Naming & Style Conventions

<!-- Describe this project's specific naming/style conventions beyond the universal
checklist, e.g. "all repository methods return Result<T, E> instead of throwing" or
"service methods are always prefixed with the verb (CreateX, GetX, DeleteX)". -->

## Architecture & Layering Rules

<!-- Describe this project's layering rules, e.g. "handlers must never call the database
directly — always go through a repository" or "domain models must not import framework
packages". -->

## Error Handling Conventions

<!-- Describe this project's specific error-handling pattern, e.g. "always wrap errors
with fmt.Errorf(\"context: %w\", err)" or "use the shared AppError type for all
handler-facing errors". -->

## Forbidden Patterns

<!-- List patterns that are explicitly banned in this project beyond the universal
checklist, e.g. "no direct SQL string concatenation — always use the query builder" or
"no global mutable state outside the DI container". -->

## Testing Expectations

<!-- Optional: describe any project-specific expectations the review should check for,
e.g. "every new repository method needs a corresponding integration test". -->
