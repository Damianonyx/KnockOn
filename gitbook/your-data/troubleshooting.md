---
description: What a message means, and what to do about it.
---

# Troubleshooting

## Saving

<details>

<summary>"This project was changed elsewhere."</summary>

A newer version was saved, for example in another tab. Nothing was overwritten, and your draft is still there. Choose one:

* **Apply my edits to the latest version** keeps your changes on top of the newer save.
* **Discard my draft and reload** throws your changes away and shows the latest version.

</details>

<details>

<summary>The Save button says "Retry save"</summary>

The last save didn't go through. The message beside it says why:

* "Could not reach the server" or "The server did not respond in time": check your connection, then select **Retry save**. Your draft is kept.
* "Something went wrong on the server": your draft has not been saved. Try again in a moment.

</details>

<details>

<summary>"Expected monthly sales needed"</summary>

You changed the price on a shock or response. KnockOn never guesses how customers react, so enter the units you expect to sell at the new price, then select **Confirm expected sales** and save.

</details>

## Using the spreadsheet

<details>

<summary>I can't type in a cell</summary>

Only the eight blue input cells (`B2` to `B9`) can change. Labels and formulas are locked. The baseline also becomes read-only once you add the first shock. To change it, start a new project.

</details>

<details>

<summary>The profit margin shows N/A</summary>

Revenue is zero, so there is nothing to divide by.

</details>

<details>

<summary>A watermark says "Univer Office License Required", or printing stops at 3 pages</summary>

The site's Univer license is missing or has expired, so Univer falls back to its free version. Your figures are still calculated correctly. If you run KnockOn yourself, renew the license with Univer, update `UNIVER_LICENSE` in your hosting settings, and redeploy. See [Univer](../developers/univer.md#license).

</details>

## Compare and analysis

<details>

<summary>A scenario's latest figures are missing from Compare</summary>

Compare uses saved results only. Save the scenario to include your edits.

</details>

<details>

<summary>The break-even results disappeared</summary>

The message "The saved project or sales range changed" means the results no longer match what's saved. Select **Run analysis** again. Unsaved edits are never included, so save first if you want them counted.

</details>

<details>

<summary>A break-even threshold is blank</summary>

That scenario's costs can't be covered at any sales volume. Usually the price is at or below the ingredient cost per unit, so each extra sale doesn't add anything towards the overheads.

</details>

## Explain

<details>

<summary>"You've used your 10 explanations for this hour."</summary>

Each browser can ask for 10 explanations an hour. The message tells you how many minutes are left. There's also a limit for each network ("Too many explanations from this network this hour") and for the whole site ("KnockOn has reached today's limit for explanations").

</details>

<details>

<summary>"Ling is busy", "Ling took too long" or "Ling's answer was cut short"</summary>

Ling couldn't finish this time. Your scenario is saved and every figure still works. Select **Explain** again in a moment. KnockOn never shows a reply that was cut short.

</details>

<details>

<summary>"Explanations are not set up yet."</summary>

The server has no Ant Ling key. If you run KnockOn yourself, add `ANTLING_API_KEY` to the server environment. See [Configuration](../developers/configuration.md).

</details>

<details>

<summary>The explanation is marked out of date</summary>

You saved a change after it was written, so it may no longer match the figures. Select **Explain again**.

</details>

## Printing and Excel

<details>

<summary>"Excel export is temporarily unavailable."</summary>

Excel export needs a separate conversion service, and it isn't available right now. Printing and **Save as PDF** still work. If you run KnockOn yourself, see [Univer](../developers/univer.md#excel-export) for setting up the service.

</details>

<details>

<summary>"Print preview could not open."</summary>

Try again. If it keeps happening, reload the page. Your saved work isn't affected.

</details>

## Your projects

<details>

<summary>My projects are gone</summary>

Projects belong to the browser that made them. Check that you're in the same browser and haven't cleared its cookies. Projects can't be recovered from another browser or device. See [Privacy](privacy.md).

</details>

<details>

<summary>"Project not found."</summary>

The link belongs to a project made in a different browser, or the address is wrong. Projects are private, so links don't work for anyone else.

</details>
