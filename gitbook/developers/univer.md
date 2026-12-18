---
description: The only calculation engine in KnockOn.
---

# Univer

All Univer packages are pinned to the same release, 1.4.0.

| Use | Packages |
| --- | --- |
| Editable workbook in the browser, formula bar, cell editor | `@univerjs/sheets`, `@univerjs/sheets-ui`, `@univerjs/sheets-formula`, `@univerjs/sheets-formula-ui` |
| Headless recalculation on the server | `@univerjs/core`, `@univerjs/engine-formula`, `@univerjs/sheets`, `@univerjs/sheets-formula` |
| License | `@univerjs-pro/license`, registered only when `UNIVER_LICENSE` is set |
| Worksheet charts, saved and copied with each scenario | `@univerjs-pro/engine-chart`, `@univerjs-pro/chart-ui`, `@univerjs-pro/sheets-chart`, `@univerjs-pro/sheets-chart-ui` and the drawing plugins |
| Worksheet printing and browser Save as PDF | `@univerjs-pro/sheets-print` |
| Excel download with formulas and chart resources | `@univerjs-pro/exchange-node`, in the private conversion service |

## How KnockOn uses it

* The browser editor recalculates as the visitor types.
* On every save and fork, the server builds the same workbook headlessly, recalculates it, and stores only those results.
* Break-even and sensitivity run in a separate, temporary workbook built from the saved inputs, so they never touch the saved model. See [Break-even and sales sensitivity](../using-knockon/break-even-and-sensitivity.md).

## License

The server reads `UNIVER_LICENSE` (the contents of `license.txt`) and passes only that to the browser editor. `UNIVER_LICENSE_KEY` is never sent to the browser.

## Excel export

Excel export needs a separate conversion service (`services/univer-export/`) with persistent storage and both license values. Univer needs that storage even for unlimited licenses, so Vercel Functions can't host the converter.

* The app calls the service with a private token (`UNIVER_EXPORT_URL`, `UNIVER_EXPORT_TOKEN`).
* Export stays disabled until both are configured.
* License or service errors show an "unavailable" message. Printing keeps working.

## Further reading

* [Univer documentation](https://docs.univer.ai/)
* [Univer licensing](https://docs.univer.ai/guides/server-integration/license)
