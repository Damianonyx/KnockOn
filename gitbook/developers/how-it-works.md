---
description: Univer calculates, Postgres stores, Ling explains.
---

# How it works

```mermaid
flowchart TD
  A["Start a project:<br/>demo bakery or your own figures"] --> B["Edit the inputs in the<br/>Univer spreadsheet"]
  B --> C["Save: the server recalculates<br/>the workbook with Univer"]
  C --> D[("Postgres:<br/>scenarios and their results")]
  D --> E["Add a shock:<br/>the baseline is locked"]
  E --> F["Add responses:<br/>new price with your sales estimate,<br/>or a new supplier"]
  F --> G["Compare every scenario<br/>against the baseline"]
  G --> H["Inspect any result:<br/>formula and inputs"]
  G --> I["Explain: Ling 3.2 Flash reads<br/>the saved figures and formulas"]
```

KnockOn is a Next.js 16 app (App Router, React 19, TypeScript), hosted on Vercel.

## Calculation

Code: `src/lib/univer/`

Univer is the only calculation engine:

* The browser editor recalculates as you type.
* On every save and fork, the server recalculates the same workbook headlessly, and only those results are stored.
* Labels and formula cells are locked. Only the eight inputs (`B2:B9`) can change.

The cell layout lives in one place, `src/lib/templates/bakery.ts`, shared by the browser editor, the server and the documentation.

## Scenarios

Code: `src/server/projects.ts`, `src/lib/scenarios.ts`

* A project starts with one editable baseline.
* A shock is a copy of the baseline with one change. The first shock freezes the baseline, so every comparison keeps the same starting point.
* A response is a copy of a shock. A price change must come with your own sales estimate, which is recorded as a confirmed assumption.

## Storage

Code: `src/server/db.ts`, `src/server/repository.ts`

* Postgres stores workbooks, assumptions and results as JSONB: Neon on Vercel, and embedded PGlite for local runs and tests.
* The schema migrates itself on first use.
* Every save checks the project revision inside a transaction, so two edits can never silently overwrite each other.

## Privacy

Code: `src/server/visitor.ts`

Each browser gets a random private ID in an HttpOnly cookie (`ko_owner`), and projects are stored with a hash of it. Visitors only ever see their own projects. Anyone else gets "not found".

## Repository guide

| Path | What's there |
| --- | --- |
| `src/app/` | Pages (`/` landing, `/projects`, `/projects/[projectId]`) and API routes; `/docs` redirects here |
| `src/components/landing/` | The landing page and Knocky |
| `src/components/workspace/` | The workspace: spreadsheet, scenarios, comparison, inspect and Explain panels |
| `src/lib/univer/` | The browser editor adapter and the server recalculation |
| `src/lib/templates/bakery.ts` | The bakery model's cells, formulas and inputs |
| `src/server/` | Storage, scenarios, explanations, privacy and rate limits |
| `services/univer-export/` | The private Excel conversion service |
| `tests/`, `scripts/` | Unit and integration tests, the API smoke test and the browser tests |
| `gitbook/` | This documentation |
