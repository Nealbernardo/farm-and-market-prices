# Farm and Market Prices

**[▶ Live demo](https://nealbernardo.github.io/Nueva-Ecija-crop-price/)**

![Farm and Market Prices price board](screenshot.png)

Farm and Market Prices is a one-page price board for farm produce in Nueva Ecija. It shows what traders pay farmers for palay and what shoppers pay for rice, vegetables, fruit, fish, meat and eggs. It also lists national average market prices, so you can compare local prices with the rest of the country.

Every price comes from a published report, and each one links to that report.

## Who it's for

Farmers deciding whether to sell their palay now or wait, and anyone in the province who wants to know if the price at the palengke is fair.

## What's on the page

Each product gets one row with its place (Nueva Ecija, Central Luzon or the national average), the latest price, a small trend line, and how much it went up or down since the last report. Nueva Ecija rows are listed first in each category.

You can search by crop or town, or filter by category: Rice and palay, Vegetables, Fruits, Fish and meat, and Other. Tap a row to see up to ten past prices, each with a link to its source.

Prices are in pesos per kilo unless the row says otherwise. "Farmgate" is what traders pay farmers. "Retail" is what shoppers pay at the market.

## Files

| File | What it holds |
|---|---|
| `index.html` | The whole app: layout, search, filters, trend lines, the history pop-up, and every price in `window.PRICES` |

To update prices, edit the price list near the bottom of `index.html` (the `window.PRICES` block). The page sorts by date and builds each product's history on its own, so the order of lines doesn't matter.

## Adding a price

Copy an existing line in the price list in `index.html`, change the values and save. Each line has these fields:

| Field | Meaning |
|---|---|
| `product` | Name shown on the page |
| `category` | `"Rice and palay"`, `"Vegetables"`, `"Fruits"`, `"Fish and meat"` or `"Other"` |
| `price` | Price in pesos. For a range, put the low value here and the high value in `to` |
| `unit` | `"kilo"`, `"piece"`, `"bundle"`, `"cavan"` or `"sack"` |
| `place` | Town, market or area |
| `kind` | `"Farmgate"` or `"Retail"` |
| `date` | Date of the report, `YYYY-MM-DD` |
| `period` | Optional. Shown instead of the date for monthly or multi-day averages |
| `source` | Who published the price |
| `url` | Link to the report |

Spell `product` and `place` exactly as the older lines do. A row's history is built from lines that share both, so "Palay (dry)" and "Palay (Dry)" would show up as two separate products.

National averages from DA Bantay Presyo are added as a block: one `.map(...)` list that shares a date, period and source link. When a new batch comes out, copy the block and change the prices, date, period and link. Keep the old block so the page can show the change.

## Where the prices come from

- Philippine Statistics Authority (PSA) monthly farmgate prices for palay, usually through news reports in The Manila Times, GMA, Philstar, Inquirer or BusinessWorld
- DA Bantay Presyo national average retail prices, from bantaypresyo.da.gov.ph or sites that publish its averages, such as FarmyHub
- Market reports from Nueva Ecija and Central Luzon

## How updates work

A scheduled task checks for new reports and adds prices to the price list in `index.html`. It only adds a price when:

- the number is written in the source
- the price is for Nueva Ecija, Central Luzon or a national average
- the report's date is known and newer than the last price for that product and place
- there's a working link to the report

It never estimates, converts or averages numbers itself. It doesn't delete or change older lines either, so the history stays intact. If it finds nothing new, the file stays as it is.

## Keep in mind

These are reported averages. What you get for your palay or pay at the market depends on quality, moisture, volume and the day. Check the linked report when a decision depends on the price.

PSA releases come out a few weeks after the month ends, so the latest palay price is usually last month's average.
