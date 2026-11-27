# DealFinder — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/xfreehome/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/xfreehome/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder for shoppers: **32 unique, checked deals** from 5 stores, each with its product, store, sale price, usual price, discount, a quality badge with its evidence, when the price was checked (UTC), and a link to the store. Search and filters (category, store, deal quality) work, and the audit line is computed from the same data — **3 NEW LOW · 24 STRONG · 4 ROUTINE · 1 INFLATED**.

Built for the [make.fun bounty](https://make.fun/bounty/black-friday-deal-finder-01) ($250, deadline 29 Nov 2026).

## Run it

```bash
node serve.ts
# open http://localhost:8080
```

No build step, no framework, no network requests. Static files under `app/`:

- `app/index.html` — page structure (header, audit bar, filters, grid, footer)
- `app/styles.css` — desktop 1280×800 (3-column grid) + phone 390×844 (1 column)
- `app/data.js` — the 32 deals + audit helpers (all content lives here)
- `app/app.js` — renders the grid, search, filter chips, sort, audit line

A filter state can be opened from the URL, e.g. `#/?status=NEW+LOW&category=Electronics`.

## Why the badges matter

Most deal sites list discounts. DealFinder audits them. NEW LOW is the lowest a tracker has seen; STRONG is 30%+ off; ROUTINE is a normal sale; INFLATED means the store's "was" price is above the product's real price — the Creality K2 Combo claims 36% off a $699 "was" price that a price tracker never saw it sell near (90-day range $449–$549). Showing a bad deal is the point.

## Files

- `DOSSIER.md` — one-page dossier (summary, verification method, audit signals, functionality, limitations)
- `VERIFIKASI.md` — per-deal verification log: source and check time for all 32 deals
- `shots.json` — the 4 screenshots to take (desktop home, desktop filtered, phone home, phone INFLATED)
- `main.ts` — hands the entry in (copies `app/` + `screenshots/`, writes `dossier.json` via the kit's `vendor/makefun-frontend.ts`)
- `screenshots/` — filled in before submit (4 views, see `shots.json`)

## Verification

Every deal was read from a deals source that names the store, or from the store's own Black Friday announcement, on 27 Nov 2026 (UTC). See `VERIFIKASI.md` for the source of each deal. Prices can change; the site says so and tells shoppers to verify the live price before buying.
