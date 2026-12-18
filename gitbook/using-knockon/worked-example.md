---
description: The fictional demo bakery, knocked by an energy price rise, with two responses.
---

# A worked example

These are the fictional demo figures. Profit is per month.

| Scenario | What changed | Profit | vs baseline |
| --- | --- | --- | --- |
| **Baseline** | Nothing has changed yet | £700 | — |
| **Shock** | Energy rises from £400 to £600 | £500 | −£200 |
| **Response 1** | Price rises from £5 to £5.50, and you expect to sell 950 instead of 1,000 | £825 | +£125 |
| **Response 2** | New supplier at £1.80 a unit, with £100 a month for delivery | £600 | −£100 |

## Following the knock-on

The energy shock travels through the sheet one cell at a time:

1. **Shock:** energy (`B5`) rises by £200, from £400 to £600.
2. **Costs:** fixed costs (`B13`) rise to £2,500, so total costs (`B14 = B12 + B13`) become £4,500.
3. **Profit:** profit (`B15 = B11 − B14`) falls from £700 to £500.
4. **Break-even:** the units needed to cover costs rise from 767 to 834 a month.

## Reading the responses

Both responses start from the shock, so they both include the higher energy cost.

Response 1 beats the baseline, but only because you expect to keep 950 of your 1,000 sales. The result depends on that estimate, which is why KnockOn asks you for it.

![Compare: a table and chart of all four scenarios, with profit against the baseline](../images/compare.jpg)
