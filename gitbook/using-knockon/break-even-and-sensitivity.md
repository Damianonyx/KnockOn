---
description: How many units you need to sell, and what profit looks like across a range of sales.
---

# Break-even and sales sensitivity

Below **Compare**, enter **Minimum monthly sales (units)** and **Maximum monthly sales (units)**, then select **Run analysis**. Use whole units from 0 to 1,000,000,000, with the maximum greater than the minimum.

![Break-even for all four demo scenarios, and profit for "Energy £600/month" from 500 to 1,500 units, crossing zero at 834](../images/break-even.jpg)

## Break-even

Each saved scenario shows the minimum whole units needed to cover its costs. Univer calculates it in a separate analysis sheet:

| Cell | Meaning | Formula |
| --- | --- | --- |
| `B13` | Monthly overheads | `=SUM(B5:B9)` |
| `B18` | Contribution per unit (price minus ingredient cost) | `=ROUND(B3-B4,9)` |
| `B19` | Break-even units | `=IF(B18>0,ROUNDUP(ROUND(B13/B18,6),0),IF(B13=0,0,""))` |

With a positive contribution per unit, monthly overheads are divided by the contribution, then rounded up to a whole unit. The app explains the special cases: when no sales volume can cover costs, and when zero overheads mean zero units.

{% hint style="info" %}
The two `ROUND` calls stop tiny floating-point errors from adding a unit. Without them, `4.35 − 4.05` comes out as `0.2999999999999998` in any spreadsheet, and 50 units that exactly cover costs would round up to 51.
{% endhint %}

When a scenario's break-even falls inside your chosen range, the chart marks it.

## Sales sensitivity

Select a scenario to see its profit across up to eleven sales volumes, with the baseline as a dashed line for comparison. The table shows exact units, revenue, total costs and profit for each volume:

* Revenue: `units × price`
* Total costs: `units × ingredient cost per unit + monthly overheads`
* Profit: `revenue − total costs`

Select a chart point or profit value, or **Inspect break-even**, to see the formulas and saved inputs.

![Inspect formulas and inputs: overheads £2,500, contribution £3 a unit, break-even 834 units, with every input behind them](../images/inspect-break-even.jpg)

## What this analysis is, and isn't

* The sales volumes are hypothetical, not a demand forecast.
* Price, ingredient cost per unit and monthly overheads stay fixed within each scenario.
* The model does not change energy usage, production capacity or customer behaviour as sales change.

The analysis uses your saved inputs in a separate, temporary Univer workbook. It never changes the baseline, your workbooks, your assumptions or the saved revision. Unsaved edits are excluded. After a new save or a range change, the old results are hidden until you run the analysis again.

## Print or export the report

After running the analysis, choose:

* **Print analysis / PDF** opens a separate, read-only report in Univer's print preview. Select **NEXT**, then choose **Save as PDF** or a printer in your browser. The printed report shows the figures as tables, without the chart.
* **Export analysis Excel** downloads the report with working formulas, supporting sheets and a line chart, when the Excel service is available.

The report includes every scenario's break-even, the selected scenario's sensitivity table, the baseline comparison, source inputs, recorded assumptions, currency and saved revision.
