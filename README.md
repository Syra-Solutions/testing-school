# To-Do QA Practice App

A small to-do list app built for hands-on manual QA practice: exploratory
testing, boundary value analysis, equivalence partitioning, state-transition
testing, negative testing, keyboard-only navigation, and accessibility
audits.

There is no fixed list of "known issues" published anywhere in this
repository or its documentation. Treat the app as you would any real feature
under test: verify it against the rules below using your own QA judgment and
technique choice.

## Getting Started

Don't have Node.js installed yet? See [`SETUP.md`](./SETUP.md) for a
from-zero walkthrough (installing Node.js, getting the project files, and
running it), organized by operating system.

If you already have Node.js 20.9.0+ installed, install dependencies and
start the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The app is a single page. All task data is stored locally in your browser
(`localStorage`) — nothing is sent to a server, and nothing is shared between
browsers or devices.

## Resetting Your Session

Click the **Reset** button (top-right of the page) at any time to return the
app to its pristine first-visit state: an empty task list with the "All"
filter selected. Use this freely between test passes — it does not require
opening browser devtools.

## Product Rules (the specification to test against)

The following rules define expected behavior. Use them as your oracle —
anything that contradicts one of these rules, without crashing or throwing a
console error, is worth investigating and reporting.

- **R1** — Task text is required. Submitting empty or whitespace-only text
  must not create a task.
- **R2** — Task titles are stored trimmed (no leading/trailing whitespace).
- **R3** — Duplicate task text is allowed. Two tasks with identical text are
  independent items — completing, editing, or deleting one must never affect
  the other.
- **R4** — Task text has a maximum length of 200 characters. Exactly 200
  characters is valid; 201 or more is rejected with a visible message.
- **R5** — New tasks are added to the end of the list. The list order only
  changes when a task is added or deleted — editing or completing a task
  must not reorder the list.
- **R6** — The footer shows an accurate count of active (incomplete) tasks:
  "1 item left" when exactly one task is active, "N items left" otherwise
  (including when N is 0).
- **R7** — The filter tabs (All / Active / Completed) only change which
  tasks are *displayed* — they never modify the underlying task data. The
  selected filter is not remembered across a reload; it always starts at
  "All".
- **R8** — "Clear completed" removes every completed task, regardless of
  which filter tab is currently selected.
- **R9** — Reset returns the app to the exact state of a first-ever visit:
  an empty task list and the "All" filter selected.
- **R10** — Every change (add, edit, delete, toggle, clear completed) is
  saved and must still be present after reloading the page.
- **R11** — A task can be submitted with the Enter key or the Add button.
  After a successful add, the input field is cleared and ready for the next
  task.
- **R12** — A task can be edited by double-clicking it (or using the
  keyboard to focus it and press Enter). While editing: pressing Enter or
  clicking outside the field commits the change; pressing Escape cancels it.
  Submitting empty/whitespace-only text while editing cancels the edit and
  keeps the task's previous text — it does not delete the task.
- **R13** — Every interactive control (add, filter tabs, task checkbox, edit
  trigger, delete, clear completed, reset) is operable using only the
  keyboard, and has an accessible name that a screen reader can announce.

## What to Test

This app is intentionally a target for practicing several QA techniques.
Some starting angles:

- **Exploratory testing** — use the app the way a real user would; add,
  edit, complete, filter, and delete tasks in different orders and
  combinations.
- **Boundary value analysis** — pay attention to the exact edges of any
  stated limit (see R4).
- **Equivalence partitioning / negative testing** — try invalid, empty,
  whitespace-only, and duplicate inputs, not just "happy path" values.
- **State-transition testing** — check that actions behave consistently
  across every relevant state (e.g. every filter tab, not just the default
  one).
- **Regression across reload** — after any action, reload the page and
  confirm the state you expect is still there (see R10).
- **Keyboard-only navigation** — unplug your mouse (mentally or literally)
  and confirm every control in R13 is still fully usable.
- **Accessibility audit** — check accessible names and roles using your
  browser's accessibility tree inspector, an automated tool (e.g. axe), or a
  screen reader.

Report anything that contradicts a rule above (R1–R13) with clear
reproduction steps, expected vs. actual behavior, and the technique you used
to find it.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS
- Browser `localStorage` for persistence (no backend)

## Project Structure

```
app/
  layout.tsx / page.tsx        Root layout and page shell
  globals.css                  Global styles
  components/                  UI components
  hooks/useTodos.ts            Task state, filtering, and persistence
lib/
  types.ts                     Shared types
  storage.ts                   localStorage read/write/clear
  validation.ts                Input validation rules
```

## Scripts

```bash
pnpm dev      # start the dev server
pnpm lint     # run ESLint
pnpm build    # production build + typecheck
```
