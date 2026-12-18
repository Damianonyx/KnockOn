---
description: How KnockOn is checked, from formulas to a real browser on a phone.
---

# Testing

| Check | Command |
| --- | --- |
| Calculations, storage, scenarios, privacy, limits and explanations | `npm test` |
| TypeScript | `npm run typecheck` |
| The HTTP API against a running server | `npm run smoke:api` |
| The whole interface in a real browser, including a phone layout | `npm run e2e` |
| Licensed charts, print preview, Excel download and export access checks | `npm run e2e:pro` |
| Break-even and sales sensitivity in a real browser, including stale results and a phone layout | `npm run e2e:analysis` |
| Analysis print preview, PDF handoff and licensed Excel report download | `npm run e2e:analysis-export` |

`npm test` needs no server or API key. The browser and API checks need the app running (`npm run dev`, or `npm run build` then `npm start`).

* Set `BASE_URL` to test another port or server.
* `npm run e2e` uses Playwright with Chromium. On a fresh machine, run `npx playwright install chromium` once first.
* `E2E_SCREENSHOTS=1` saves screenshots, and `E2E_HEADED=1` shows the browser while it runs.
* The browser and API checks create a demo project in your database.

`npm run e2e` drives the full bakery workflow: create, edit in the sheet and in the inputs list, save, add a shock, price and supplier responses, the frozen baseline, inspect, compare and reload. It also covers validation, zero revenue, a loss, a network failure, a save conflict and the phone layout.
