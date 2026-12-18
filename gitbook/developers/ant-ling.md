---
description: Ling 3.2 Flash explains a saved scenario. It never supplies a number.
---

# Ant Ling

Ling 3.2 Flash (`Ling-3.2-flash`, through Ant Ling's OpenAI-compatible API) runs on the server for one job: explaining a saved scenario.

## What it receives

Everything comes from the saved, server-calculated revision:

* the project and scenario names
* the eight inputs with their cells
* every formula with its calculated result
* the inputs that changed from the parent scenario
* profit against the baseline
* the recorded assumptions, and what the model leaves out

## What it is told

* Use only those figures.
* Name the cells behind each point.
* Say which figures are fictional or unconfirmed.
* Say when something isn't modelled.
* Never invent customer behaviour or recommend a decision.

## Safeguards

* An explanation is tied to the revision it describes. After a later save, it is marked out of date.
* A reply that is cut off at the length limit is rejected rather than shown.
* The API key never reaches the browser.
* If Ling is unavailable, the spreadsheet and every result keep working.

## Limits

10 explanations per visitor per hour, 30 per network per hour and 300 for the whole site per day, counted in the database. A refused request is not counted. See [Configuration](configuration.md#explain-limits) to change them.

## Further reading

* [Ant Ling open platform](https://chat.ant-ling.com/open)
