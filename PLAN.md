# Plan: Sori — improved remake of soridata.com

## Goal

Ship a working public app with **feature parity** against the live public surface of [soridata.com](https://soridata.com/) (mapped 2026-08-16), plus the improvements from that reverse-engineering pass. Push to GitHub with tests that lock scoring and parity.

This is **not** a scrape of their database and **not** a restoration of retired product (non-organic views, public wiki-edit, AdSense, Discord).

## Product name

**Sori** — independent remake. Repo: `sori-metrics`.

## Feature-parity map

| Original | Remake | Notes |
|---|---|---|
| `/` homepage modules | `/` | News, latest MVs, 24h likes, awards, Circle Digital, Melon, sales, most-visited |
| `/en/artists/index.html` | `/artists` | Filters + sorts; server-rendered + paginated |
| `/artists/<slug>.html` | `/artists/[slug]` | Identity, metrics, stars breakdown, members, MVs |
| `/mvs.html` | `/mvs` | Filters; list is rendered, not empty until JS |
| MV pop-in `/mv.ajax?id=` | `/mvs/[id]` | **Shareable URL** (improvement) |
| `/awards/` | `/awards` | Week × show grid, year filter, artist rank |
| `/streaming/` | `/streaming` | Week chart + artist scores |
| `/sales/` | `/sales` | Monthly physical + artist rank |
| `/billboard/` | `/billboard` | Global 200 K-pop subset |
| `/yearlyawards/` | `/yearly-awards` | Annual awards ranking |
| `/paks.html` | `/paks` | Perfect All Kill list |
| `/latest_in_kpop.html` | `/trending` | Daily blend + “why trending” |
| `/kpop_statistics.html` | `/statistics` | Aggregates |
| `/plot_graph.html` | `/plot` | Artist comparison bubbles |
| `/timeline.html` | `/timeline` | Release/award timeline |
| `/en/database.html` | `/database` | Counts + search |
| `/en/database_download.html` | `/download` | JSON export of public seed (no captcha theater) |
| `/en/account/index.html` | `/account` | Register/login; **server scrypt**, not client MD5 |
| `/contact.html` | `/contact` | Subjects from original; English + others accepted |
| `/changelog.html` | `/changelog` | Remake changelog |
| `/transparency.html` | `/transparency` | Same formulas, one canonical implementation |
| `/en/promoted_mvs.html` | `/history/non-organic` | Historical note only |
| `/news/` (404 on original) | `/news` | Working news timeline |
| Search `index_search.ajax` | `/api/search` + `/search` | MV / audio / artist |
| Locales `/en` `/pt` `/ko` `/jp` | same prefixes | Chrome translated; catalog in EN |
| Favourites | cookie + highlight | Logged-in |
| Dark mode | class + cookie | No full reload required |
| Compare `/compare.html` | `/compare` | Two artists |
| Popular / birthdays / disbanded / deceased / killing voices / deleted / latest | matching routes | Seed-filtered lists |

**Explicitly out of parity (retired on the original):** non-organic view estimates, public wiki-edit, RSS, AdSense, Discord, CSV-of-everything dump of *their* live DB.

## Scoring (canonical, tested)

Implemented once in `src/lib/scoring.ts`, documented on `/transparency`:

- Circle Digital: 1→200, 2→150, 3–100→`100-rank` (97…1)
- Billboard: 1→400, 2→300, 3–200→`200-rank` (197…1)
- Collab artist share: 50% (entity itself 100%)
- Trending: 30 / 25 / 20 / 15 / 10 percentile blend
- Time to Success: first of award, PAK, 100k units, Circle #1
- Mainstream L1–3 + sales/views/family upgrades
- Success stars: five meters (500k / 700 / 5 / 250M / 7)

Help text and UI **must** call these functions — no second copy of the formula.

## Improvements baked in

1. One score implementation (fixes original off-by-one help text)
2. Shareable MV routes
3. Star + mainstream + trending breakdowns visible
4. Server-rendered lists (no empty `#mvscontent`)
5. Paginated artist index
6. Working `/news`
7. Accessible nav/buttons/labels
8. Real `hreflang` including Japanese
9. Modern password hashing
10. No IP-ban-on-404

## Architecture

```
Next.js 16 (App Router) + TypeScript + Tailwind 4
  src/lib/scoring.ts      pure formulas (vitest)
  src/lib/features.ts     original → remake catalog (vitest)
  src/lib/types.ts        entities
  src/lib/store.ts        queries over seed (what pages call)
  src/lib/seed.ts         representative catalog (not a scrape)
  src/app/**/page.tsx     every remake route
  src/app/api/search      search endpoint
tests/*.test.ts           scoring + parity + store
```

No live scrape of soridata. Seed data is original representative records sufficient to exercise every page and formula.

## Tests (feature parity)

- `tests/scoring.test.ts` — every formula against transparency numbers
- `tests/feature-parity.test.ts` — every catalog entry has a `page.tsx`; pages import `store`/`scoring` (not a restated formula)
- `tests/store.test.ts` — artist/MV/chart fields and list filters from the **shipped** store
- `tests/pages-exist.test.ts` — filesystem check of remake routes

A test that hard-codes a page’s expected HTML without calling scoring/store is not allowed.

## Delivery

1. Implement app + tests
2. `pnpm test` and `pnpm build` green
3. Create `MadanChaollaPark/sori-metrics` and push `main`
