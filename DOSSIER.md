# DealFinder — Black Friday 2026 (dossier)

## 1. Summary

DealFinder is a static deal finder for Black Friday 2026 shoppers. It lists **32 unique, checked deals** from **5 stores** (Amazon 13, Target 7, Walmart 6, Best Buy 5, Creality 1) across **5 categories** (Electronics 10, Home & Kitchen 7, Toys & Games 6, Beauty 5, Fashion 4). Every card shows the product, store, category, sale price, usual price, discount %, a quality badge with its evidence, when the price was checked (UTC), the source, and a link to the product at the store. The audit line in the header and footer is computed from the same data, so its numbers always match the site: **3 NEW LOW · 24 STRONG · 4 ROUTINE · 1 INFLATED**. All prices were checked Nov 27, 2026 15:26–15:50 UTC.

## 2. How each deal was verified

Every deal was read from a deals source that names the store, or from the store's own Black Friday announcement, on 27 Nov 2026. Sources: Best Buy's official sale announcement (Business Wire) and ad; Walmart's Black Friday Top 100 (DealNews) and sale coverage (9to5Toys); Amazon Black Friday Week trackers (WIRED, 9to5Mac, Product Bible, PC Guide, Good Housekeeping); Target's Black Friday deals (Passion for Savings, Drivepedia/InfoTopix ranking, DealNews); and the Creality K2 Combo price history from DealForecast (20 days of readings, Nov 8–27). No deal was taken from the starter kit's 25 Nov roundup. The full per-deal source list is in VERIFIKASI.md. The "was" price shown is the one the source showed; the discount % is computed from the two prices, so the numbers always add up.

## 3. Audit signals

Each deal carries a badge that says whether it is really a deal. NEW LOW (3): the lowest price a tracker has seen for a new unit — Sony WH-1000XM5 ($169.99, DealNews: "best deal we've ever seen"), AirPods Pro 3 at Walmart ($149, cheapest anywhere), Beats Studio Pro at Walmart ($99, $200 under Apple's list). STRONG (24): 30% or more off, a deep Black Friday cut. ROUTINE (4): a normal sale, 9–29% off (iPad 16%, Switch 2 bundle 9%, Dyson hair tools 23%). INFLATED (1): the Creality K2 Combo 3D Printer — the seller's "was" price is $699, but DealForecast's 20 days of readings show a 90-day range of $449–$549 and a typical price of $549, and the $699 was "never seen selling near it". The real cut vs typical is 18%, not the claimed 36%. Showing a bad deal is the point: the site audits prices instead of just listing discounts.

## 4. Functionality

Real-time search (product, store, category); filter chips for category, store and deal quality; sort by biggest discount %, biggest saving $, lowest/highest price, or best deals first; a "Showing X of 32 deals" count and an empty state. The audit line and the store count are computed from the data, so they stay correct under any filter. A filter state can be opened from the URL (`#/?status=NEW+LOW&category=Electronics`), so any filtered view is reproducible. Desktop is a 3-column grid at 1280×800; the phone layout is a single column at 390×844 with a full-width sticky search bar and horizontally scrolling filter chips. No network requests: all content is local files under app/ (index.html, styles.css, data.js, app.js); product thumbnails are inline SVG category icons. No framework, no build step, no placeholder content.

## 5. Limitations

Prices can change or sell out during Black Friday week; the site says so and tells shoppers to verify the live price at the store before buying. The 30-day median behind STRONG is inferred from deal-tracker reporting (trackers follow these prices year-round), not from a price-history database query — except for the Creality K2 Combo, whose 90-day range comes from DealForecast's recorded readings. Store links go to the store's search page for the product (Best Buy/Amazon/Walmart/Target search, Creality product page), not to a per-SKU page, so the shopper may need to pick the exact variant. Deal data is static (a snapshot from Nov 27, 2026); it does not refresh live.
