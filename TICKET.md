# Bug Ticket Template (Jira)

Use this template to write up anything you find while testing this app. It
matches the fields a real Jira bug ticket asks for, so the habit transfers
directly to a real job. Copy the section below into a new ticket for each
bug you report — one bug per ticket, even if two bugs feel related.

A good bug report lets someone who has never seen the app reproduce the
problem without asking you a single follow-up question. If you find
yourself unsure how to fill in a field, that's usually a sign you need to
retest the bug more precisely before filing it.

---

## Template

```
Title:
[Component/Area] Short, specific description of the problem

Type: Bug
Priority: Blocker / High / Medium / Low
Severity: Critical / Major / Minor / Trivial
Component: e.g. Add Task / Edit Task / Filters / Footer Count / Reset / Accessibility
Labels: e.g. boundary-value, negative-testing, keyboard-nav, a11y

Environment:
- Browser + version:
- OS:
- Screen size / viewport (if relevant):
- Build/commit or date tested:

Preconditions:
(State the app before you start, e.g. "Reset clicked, task list empty")

Steps to Reproduce:
1.
2.
3.

Expected Result:
(What should happen — cite the rule number from README.md's Product Rules
if one applies, e.g. "Per R4, input over 200 characters should be rejected
with a visible message")

Actual Result:
(What actually happens — be literal, don't interpret)

Evidence:
(Screenshot, screen recording, or console output — attach or link)

Reproducibility: Always / Intermittent (X out of Y attempts) / Once, could
not reproduce

QA Technique Used:
(e.g. boundary value analysis, equivalence partitioning, exploratory
testing, state-transition testing, keyboard-only navigation, accessibility
audit — see README.md's "What to Test" section)

Additional Notes:
(Anything else relevant — related tickets, workarounds, whether it happens
on every filter tab, etc.)
```

---

## Field Guide

- **Title** — specific enough that someone scanning a list of 30 tickets
  knows what this one is about without opening it. Bad: "Filter doesn't
  work." Good: "[Filters] Switching from Active to All does not restore
  completed tasks to the list."
- **Priority vs. Severity** — these are two different questions. *Severity*
  is how bad the bug is on its own (does it corrupt data? crash the app?
  cosmetic only?). *Priority* is how urgently it should be fixed, which can
  depend on factors beyond severity (how many users hit it, is there a
  workaround, etc.). A low-severity bug can still be high-priority, and
  vice versa — don't assume they're always the same value.
- **Steps to Reproduce** — numbered, one action per step, starting from a
  known state (say what state you started in under *Preconditions*).
  Someone should be able to follow them exactly and land on your *Actual
  Result* without guessing.
- **Expected vs. Actual Result** — write these as plain statements of fact,
  not as an accusation or an explanation of why you think it's wrong. Save
  interpretation for *Additional Notes* if you have a theory.
- **Reproducibility** — always fill this in. A bug that only happens 1 in
  10 tries is a different (and often harder) kind of problem than one that
  happens every time, and it changes how someone should investigate it.

## What Makes a Bug Report Weak

Avoid these — they're the most common reasons a real bug ticket bounces
back to the reporter for clarification:

- Missing steps to reproduce, or steps that skip a step you thought was
  "obvious"
- Expected result left implicit ("it should work") instead of stated
  explicitly
- Multiple unrelated bugs crammed into one ticket
- No environment info, so no one can tell if it's browser-specific
- Vague title that doesn't distinguish this ticket from others in the list
