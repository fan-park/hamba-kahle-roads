# Hamba Kahle Roads (HKR)

South African road guides with driver reports, at hambakahleroads.co.za. Plain HTML, CSS and JavaScript on Vercel, with a Supabase database. Merging to `main` puts it live.

## Van's rules

- **Get his yes before every merge.** Show him the changes first. For a small fix, show the old line and the new line. For a bigger change, show it on the code map first.
- **After every merge, update the HKR code map** at its same link, small changes included. Never start a second map. The `code-map` skill has the link.
- **No changes to guide pages before January 2027.**
- **Keep page titles, descriptions and addresses as they are** when guides are edited. Google already knows them.
- **Visitor stats count South Africa only** (country ZA).
- **Yellow is the only accent colour** (`#f2b705`), and the logo goes on every graphic.

## Before you say a change is ready

From the top folder of the repo, not the site folder, run `node --test`. It takes about a second, needs no installs and can't reach the live database. Then follow the `verify` skill. Before you show Van, it has you run the `second-review` skill: a second Claude reviews the change, three rounds at most. Its pass never counts as Van's yes.

`docs/SECURITY.md` says what to protect, what's safe to change and what always needs Van's yes. Read it before touching sign-in, reports, locations or the database.

Never skip or loosen a test to get it to pass. If a test shows a wrong toll, time or link, tell Van.

## Where things are

The site is in `hamba-kahle-roads 2/` (with the space). Vercel can put anything in that folder online, so tests, notes and rules stay outside it.

- `routes.js`: all the guides, "When to drive" tips and toll fees. Each guide is written one way, and the return trip is made from it. Return wording goes in `back`, and its tips in `W_BACK`, which needs a `back` on the guide first.
- `app.js`: the live site.
- `tools/build-guides.js`: makes `guides/`, `tolls/` and `sitemap.xml`. Never edit those by hand.
- `guide-checker/`: looks for wrong tolls, plazas, directions and distances in the guides. It runs with `node --test`, and its README says how far to trust it.
- `supabase/schema.sql`: a record of the database. Changing it changes nothing live.

This repo is public on GitHub. Keep private links, visitor numbers and keys out of it.

## Things that catch you out

- **Rebuild after changing `routes.js`, `index.html` or the builder:** run `node "hamba-kahle-roads 2/tools/build-guides.js"` and commit what it makes. It sets every date in `sitemap.xml` to today, so put the old date back on pages that didn't change.
- **Each guide is drawn twice,** in `app.js` for visitors and in the builder for Google. Change both.
- **Toll fees change every March, in several places:** `FEES`, `TEXT`, `TOTALS` and `HKR_TOLL_NOTE` in `routes.js`, the titles and notes in the builder, and every "2026" beside a toll. The guide checker keeps its own list, so also change `FEES` and `FEES_UNTIL` in `guide-checker/facts.js`.
- **Stats labels in `app.js` must match `schema.sql` exactly.** The database refuses a wrong one without showing an error.
- **Previews use the live database.** Votes, reports and feedback sent from a preview are real, so don't send any.
