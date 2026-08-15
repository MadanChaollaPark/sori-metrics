# Sori

Improved remake of the public [soridata.com](https://soridata.com/) surface: Circle Digital, Melon, Billboard, music-show awards, physical sales, artist/MV pages, trending, and a documented score library.

**Not affiliated** with soridata, Circle, Melon, Billboard, or YouTube. Seed data is representative, not a scrape of their database. Non-organic view estimates are **not** remade.

## Run

```bash
pnpm install
pnpm test
pnpm dev
```

Open http://localhost:3000

## What’s better than the original

- One implementation of every score (`src/lib/scoring.ts`) — Circle 3rd is **97**, Billboard 3rd is **197**
- Shareable `/mvs/[id]` URLs instead of `javascript:vpd(...)`
- Star / mainstream / trending breakdowns on the page
- Server-rendered, paginated lists
- Working `/news` (original 404’d)
- Locales `/en` `/pt` `/ko` `/jp` with `hreflang` including Japanese
- Server **scrypt** passwords, not client MD5
- No IP-ban-on-404

See [PLAN.md](./PLAN.md) for the full parity map.

## Tests

`pnpm test` drives the **shipped** scoring and store — the same functions the pages import — and checks every catalog route has a `page.tsx`.
