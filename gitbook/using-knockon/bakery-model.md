---
description: One month of a bakery that sells one product, as a real spreadsheet.
---

# The bakery model

The model is a real Univer spreadsheet. It describes one month of a bakery that sells one product. You can change the eight inputs. Everything else is a formula, and the labels and formulas are locked.

## Inputs you can change

The inputs are the blue cells in column B.

| Cell | Input | Demo figure |
| --- | --- | --- |
| `B2` | Units sold per month | 1,000 |
| `B3` | Price per unit | £5.00 |
| `B4` | Ingredient cost per unit | £2.00 |
| `B5` | Monthly energy expense | £400 |
| `B6` | Monthly rent | £600 |
| `B7` | Monthly wages | £1,200 |
| `B8` | Other monthly expenses | £100 |
| `B9` | Monthly supplier delivery cost | £0 |

{% hint style="info" %}
The demo figures are fictional and for learning. Choose **Blank** when you create a project to start every input at zero and enter your own.
{% endhint %}

## Results the spreadsheet calculates

| Cell | Result | Formula | Demo result |
| --- | --- | --- | --- |
| `B11` | Revenue | `=B2*B3` | £5,000 |
| `B12` | Ingredient costs | `=B2*B4` | £2,000 |
| `B13` | Fixed costs | `=SUM(B5:B9)` | £2,300 |
| `B14` | Total costs | `=B12+B13` | £4,300 |
| `B15` | Profit | `=B11-B14` | £700 |
| `B16` | Profit margin | `=IF(B11=0,"",B15/B11)` | 0.14 (14.0%) |

Every figure you see comes from these formulas. The spreadsheet calculates them as you type, and again on the server each time you save. KnockOn never works out a number any other way.

The sheet shows the profit margin as a fraction (0.14). The cards above the sheet and Compare show it as a percentage (14.0%). When revenue is zero, the margin shows N/A, because there is nothing to divide by.

## What the model leaves out

* All costs are monthly except ingredient cost per unit.
* The template models one product and assumes all entered units are sold.
* Energy, rent, wages, other expenses and delivery are independent monthly inputs.
* Waste, tax, financing, seasonality, and energy changes caused by production volume are not modelled.
