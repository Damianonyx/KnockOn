---
description: The HTTP API behind the app.
---

# API reference

The API lives under `/api` (code: `src/app/api/`). Every route is scoped to the visitor's private `ko_owner` cookie. A project that belongs to someone else returns "not found".

| Route | Does |
| --- | --- |
| `GET /api/projects` | List your projects |
| `POST /api/projects` | Create a project |
| `GET /api/projects/:id` | Open a project with its scenarios |
| `POST /api/projects/:id/scenarios` | Add a shock or response |
| `PUT /api/projects/:id/scenarios/:sid` | Save a scenario |
| `POST /api/projects/:id/scenarios/:sid/explanation` | Ask Ling to explain a saved scenario |
| `POST /api/projects/:id/scenarios/:sid/export` | Download a saved scenario as `.xlsx`, with an expected revision |
| `POST /api/projects/:id/analysis` | Read-only break-even and sales sensitivity from a saved revision |
| `POST /api/projects/:id/analysis/report` | Build a private, revision-checked report workbook for printing |
| `POST /api/projects/:id/analysis/export` | Download the analysis report as `.xlsx`, with formulas and a chart |

## Revisions and conflicts

Every project has a revision number. Saves send the revision they started from. If the project changed in the meantime, the save is refused with `409 Conflict`, and nothing is overwritten. The app then keeps the draft and offers to apply it to the latest version.

## Full contract

The complete request and response shapes, validation rules and model contract are in [`docs/API_CONTRACT.md`](https://github.com/Damianonyx/KnockOn/blob/main/docs/API_CONTRACT.md) in the repository.

To exercise the whole API against a running server:

```bash
npm run smoke:api      # set BASE_URL for a port other than 3000
```
