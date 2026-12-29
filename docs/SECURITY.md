# HKR safety page

What to protect, who to trust, and what needs Van's yes. It's for anyone changing the site, Claude included. "(guess)" marks something the code doesn't settle, so Van can correct it.

This repo is public, so never write a weakness, private link or visitor number here. If you find a hole, tell Van privately and don't put it in a commit, a pull request or an issue.

## What we protect

1. **Drivers' safety.** A wrong exit, time or toll can hurt someone or cost them money. Never promise that a road is safe or clear, and never nudge anyone to use the site while driving. When reports can't load, the site must say so, never look empty.
2. **People's details:** the email they sign in with or leave with feedback, who posted which report, and where they are. Report locations are rounded to about 100 m, by the page and again by the database, before anyone can see them.
3. **What we promise on `privacy.html`.** "Your trips" and the last road typed stay on that person's device, unless they post that road in a report. Guide stats never say who someone is. If a change collects, sends or keeps something new, that page changes with it.
4. **How Google finds the guides:** the addresses, titles and descriptions of pages, and `sitemap.xml`.

## Who we trust

| Who | What they may do |
| --- | --- |
| Any visitor | Read guides and reports. Send feedback, "was this useful?" votes and guide stats, but never read those back. |
| A signed-in driver | Post reports, vote and flag, only as themselves. Delete only their own reports. |
| Van, in Supabase | Everything else, such as reading feedback and removing a bad report. |

**The site has no server of its own.** Anyone can skip `app.js` and talk to the database directly, so a check in `app.js` is only there to be helpful. The rules in `supabase/schema.sql` are what protect the data.

**Don't trust** anything a driver typed (road, note, name, comment) or that a link brought in. It goes through `esc()` before it reaches the page. Treat road names from OpenStreetMap the same way.

## The real risks

- Text from a driver put on the page without `esc()`. It could run as code on every visitor's phone.
- A policy or grant that lets the public read feedback, votes, flags, guide stats or who wrote a report.
- Old driver reports shown as if they're live, or one person's private data left in the browser for the next.
- A guide line that's right one way and wrong on the return trip.
- Sending a location somewhere new, or more exactly than about 100 m.
- Putting a private file in `hamba-kahle-roads 2/`. Everything in there can go online.
- A real vote, report or feedback sent while testing. Previews use the live database.

## What isn't a risk here

Don't add work or warnings for these.

- **The key in `config.js` is meant to be public.** It's the "anon" key, and the database's rules decide what it can do. The `service_role` key is the secret one, and must never be in this repo.
- **Anyone can read reports without signing in.** That's the point.
- **The contact email and WhatsApp channel are public** on purpose.
- **Guides are written by us,** in `routes.js`, so they aren't untrusted text. They still go through `esc()`.
- **Spam votes on guides.** The database caps them, and they only inform us (guess).

## Safe to change without asking first

Still on a branch, and the merge still needs Van's yes. Until January 2027, leave out anything that changes a guide page, even a part only Google sees. Guides are made from `index.html`, `styles.css`, `app.js`, `routes.js` and the builder.

- Tests, notes and comments.
- Spacing, sizes and layout, with yellow as the only accent.
- Tidying code that behaves the same afterwards, in `app.js` and the builder together.

## Always needs Van's yes

- Every merge.
- Anything run on the live database: new tables, rules, fixes by hand or deleting data. That's a separate yes from the merge, because `schema.sql` changes nothing by itself.
- How people sign in, and what they may see, post or delete.
- What we collect or keep, or what `privacy.html` and `terms.html` say.
- Guide words, tolls and times, and page titles, descriptions and addresses.
- Settings and keys in Vercel, Supabase or the domain.
- Switching on AI briefings, or any new paid service or outside script (guess).
- Loosening a limit or a check.
