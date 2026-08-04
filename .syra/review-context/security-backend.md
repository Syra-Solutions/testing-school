# Security Review Context — Backend

<!--
Copy this file to `.syra/review-context/security-backend.md` in your
project root and fill it in by hand. This file is NOT auto-generated and
is NOT interview-driven — edit it whenever your backend auth/session
architecture changes. `syra-sdd-review-security` reads it (if present) and
applies it IN ADDITION TO the universal backend checklist in `backend.md`.
If this file does not exist, the review runs with the universal checklist
only, and the report will explicitly flag that gap — security review
benefits the most from project-specific context of any review dimension.
-->

## Authentication mechanism

<!-- Describe your auth mechanism (session cookie? JWT? API keys? a mix?) and name the file(s) that enforce it -->

- Mechanism:
- File(s) that enforce it:

## Public / unauthenticated route allowlist

<!-- Where does your public/unauthenticated route allowlist live? How is a route added to it? -->

- Allowlist location:
- How routes are added:

## API key format (if applicable)

<!-- Prefix/format convention, if any, and how keys are stored (hashed with what?) -->

- Format/prefix:
- Storage/hashing:

## Session / token handling

<!-- Cookie name(s), flags expected, token expiry, refresh mechanism -->

-

## Upload handling

<!-- Library/mechanism used for uploads, where size/MIME limits are enforced -->

- Upload library/mechanism:
- Limits enforced at:

## Object storage / presigned URLs (if applicable)

<!-- Provider (S3, GCS, R2, ...) and where presigned URL generation is gated by an ownership check -->

-

## Project-specific conventions

<!--
Any security conventions specific to this project that the universal
checklist does not know about (e.g. "all admin routes require a second
role check via X", "this internal-only route is intentionally
unauthenticated because it's not internet-reachable").
-->

-

## Known exceptions

<!--
Deliberate, already-approved deviations from the universal checklist, with
the reasoning, so the reviewer does not re-flag them every time.
-->

-
