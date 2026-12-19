/*
  Farm and Market Prices - price list
  ==================================
  To add a new price, copy one line, change the values, and save.
  Newest or oldest order does not matter; the page sorts by date.

  product   name shown on the page
  category  "Rice and palay", "Vegetables", "Fruits", "Fish and meat" or "Other"
  price     price in pesos (use "to" as well for a range, e.g. price: 22, to: 24)
  unit      "kilo", "piece", "bundle", "cavan" or "sack"
  place     town, market or area
  kind      "Farmgate" (what traders pay farmers) or "Retail" (what shoppers pay)
  date      date of the report, YYYY-MM-DD
  period    optional label shown instead of the date, e.g. "Oct 2026 average"
  source    who published the price
  url       link to the report (optional)
*/
window.PRICES = [
  // Nueva Ecija, dry palay farmgate price (PSA, monthly average, reported by The Manila Times, Nov 16, 2026)
  { product: "Palay (dry)", category: "Rice and palay", price: 18.66, unit: "kilo", place: "Nueva Ecija", kind: "Farmgate", date: "2026-09-30", period: "Sep 2026 average", source: "PSA via The Manila Times", url: "https://newswav.com/article/farmgate-price-of-dry-palay-climbs-33-9-to-p21-27-kg-A2611_YdQifb" },
  { product: "Palay (dry)", category: "Rice and palay", price: 22.16, unit: "kilo", place: "Nueva Ecija", kind: "Farmgate", date: "2026-10-31", period: "Oct 2026 average", source: "PSA via The Manila Times", url: "https://newswav.com/article/farmgate-price-of-dry-palay-climbs-33-9-to-p21-27-kg-A2611_YdQifb" },
  { product: "Palay (dry)", category: "Rice and palay", price: 19.51, unit: "kilo", place: "Central Luzon", kind: "Farmgate", date: "2026-09-30", period: "Sep 2026 average", source: "PSA via The Manila Times", url: "https://newswav.com/article/farmgate-price-of-dry-palay-climbs-33-9-to-p21-27-kg-A2611_YdQifb" },
  { product: "Palay (dry)", category: "Rice and palay", price: 21.84, unit: "kilo", place: "Central Luzon", kind: "Farmgate", date: "2026-10-31", period: "Oct 2026 average", source: "PSA via The Manila Times", url: "https://newswav.com/article/farmgate-price-of-dry-palay-climbs-33-9-to-p21-27-kg-A2611_YdQifb" },

  // National average retail prices in public markets, Nov 11 - Dec 2, 2026
  // (DA Bantay Presyo data, averaged by FarmyHub)
  ...[
    ["Regular milled rice (local)", "Rice and palay", 46.06, "kilo"],
    ["Well milled rice (local)", "Rice and palay", 50.48, "kilo"],
    ["Premium rice (local)", "Rice and palay", 54.65, "kilo"],
    ["Well milled rice (imported)", "Rice and palay", 51.25, "kilo"],
    ["Red onion", "Vegetables", 139.13, "kilo"],
    ["White onion", "Vegetables", 128.19, "kilo"],
    ["Tomato", "Vegetables", 87.31, "kilo"],
    ["Eggplant", "Vegetables", 79.16, "kilo"],
    ["Ampalaya", "Vegetables", 95.24, "kilo"],
    ["Sitao", "Vegetables", 80.51, "kilo"],
    ["Squash", "Vegetables", 45.86, "kilo"],
    ["Pechay (native)", "Vegetables", 83.41, "kilo"],
    ["Cabbage (rare ball)", "Vegetables", 98.52, "kilo"],
    ["Carrots", "Vegetables", 126.32, "kilo"],
    ["Native garlic", "Vegetables", 184.88, "kilo"],
    ["Red chili", "Vegetables", 215.35, "kilo"],
    ["Banana (saba)", "Fruits", 46.81, "kilo"],
    ["Banana (lakatan)", "Fruits", 83.37, "kilo"],
    ["Calamansi", "Fruits", 79.32, "kilo"],
    ["Mango (carabao)", "Fruits", 163.82, "kilo"],
    ["Tilapia", "Fish and meat", 171.47, "kilo"],
    ["Bangus (medium)", "Fish and meat", 213.38, "kilo"],
    ["Galunggong (local)", "Fish and meat", 212.96, "kilo"],
    ["Whole chicken", "Fish and meat", 206.65, "kilo"],
    ["Pork liempo", "Fish and meat", 323.47, "kilo"],
    ["Egg (white, medium)", "Other", 8.37, "piece"],
    ["Mungbean (monggo)", "Other", 116.87, "kilo"],
  ].map(([product, category, price, unit]) => ({ product, category, price, unit,
    place: "Philippines, national average", kind: "Retail", date: "2026-12-02", period: "Nov 11 – Dec 2, 2026",
    source: "DA Bantay Presyo, averaged by FarmyHub", url: "https://farmyhub.com/blog/rice-egg-meat-vegetable-prices-philippines" })),
];
