# Security Review Context — Frontend

<!--
Copy this file to `.syra/review-context/security-frontend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your client-side guard
mechanism or session handling changes. `syra-sdd-review-security` reads it
(if present) and applies it IN ADDITION TO the universal frontend checklist
in `frontend.md`. If this file does not exist, the review runs with the
universal checklist only, and the report will explicitly flag that gap —
security review benefits the most from project-specific context of any
review dimension.
-->

## Client-side guard mechanism

<!-- Describe your client-side routing guard/middleware/proxy (if any) and name the file(s) that implement it. Remember: this is a UX layer, not a security boundary — the checklist treats it that way regardless of what you write here. -->

- Mechanism:
- File(s):
- Public-route allowlist location (if separate from the guard itself):

## Session / token handling

<!-- Where do tokens/session data live client-side, if anywhere? Cookie name(s) and flags expected. -->

-

## Public env var prefix convention

<!-- e.g. Next.js NEXT_PUBLIC_*, Vite VITE_*, or your own convention -->

- Prefix:

## HTML sanitization library

<!-- Which library sanitizes HTML before rendering (e.g. DOMPurify), and are there any known call sites intentionally exempt? -->

-

## Third-party sinks

<!-- Known, already-reviewed third-party telemetry/monitoring/analytics sinks, so new ones stand out. -->

-

## Project-specific conventions

<!--
Any security conventions specific to this project that the universal
checklist does not know about (e.g. "this page intentionally renders
public data pre-auth, verified against endpoint X").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
