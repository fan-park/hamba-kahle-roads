# Hamba Kahle Roads

*Hamba kahle* means "go well". Drivers type their trip ("Durban to Joburg") and get a route guide of what to look out for, plus live reports from other drivers. They can report potholes and hazards with one tap.

This version runs **free**: 54 route guides (42 trips and 12 daily commutes) are written into the site, so no AI service is needed.

Toll fee pages (`tolls/`, linked from the footer) are built from the same fees in `routes.js` by `node tools/build-guides.js`, so updating FEES each March updates the guides and the toll pages together.

## What's in this folder

| File | What it does |
|---|---|
| `index.html`, `road.css`, `app.js` | The website itself, in the Road look |
| `tools/old-look.html`, `styles.css` | The old look, for guides and toll pages that haven't been switched to Road yet |
| `routes.js` | The 54 route guides. Edit this file to change or add guides |
| `guide-render.js` | How a guide is drawn. Used by the live site and by the builder, so change a guide's layout here once |
| `config.js` | Where you paste your database address and public key |
| `supabase/schema.sql` | Creates the database tables and security rules |
| `manifest.webmanifest`, `sw.js`, `icons/` | Let people add the site to their phone's home screen like an app |

## What it costs

| Service | What for | Cost |
|---|---|---|
| Supabase | Database, sign-in, live updates | Free plan |
| Vercel | Hosting the site | Free plan (Hobby) |
| Your own domain (optional) | e.g. hambakahleroads.co.za | Roughly R100–R200 a year. You can start on the free `.vercel.app` address |

Vercel's free plan is meant for non-commercial projects. If you later run ads or charge for anything, check their terms; you may need the paid plan or another host. Check each provider's current pricing before you commit.

---

## Step 1: Create accounts

1. **GitHub** (github.com): stores your code. Vercel puts it online from there.
2. **Supabase** (supabase.com): sign up and create a **New project**. Pick the region closest to South Africa that's offered. Save the database password somewhere safe.
3. **Vercel** (vercel.com): sign up using your GitHub account.

## Step 2: Set up the database

1. In Supabase, open **SQL Editor → New query**.
2. Open `supabase/schema.sql`, copy everything, paste it in, and click **Run**. You should see "Success".
3. Go to **Project Settings → API** and copy the **Project URL** and the **anon public** key.
4. Open `config.js` and paste them in place of `https://YOUR-PROJECT.supabase.co` and `YOUR-ANON-KEY`.

The anon key is meant to be public. The security rules in `schema.sql` make sure people can only post as themselves and delete only their own reports.

## Step 3: Turn on email sign-in

1. In Supabase, go to **Authentication → Sign In / Providers** and make sure **Email** is enabled.
2. Go to **Authentication → URL Configuration**:
   - **Site URL**: your live address, e.g. `https://hamba-kahle-roads.vercel.app` (you'll get this in step 4; come back and fill it in).
   - **Redirect URLs**: add the same address.
3. Supabase's built-in email sender only allows a few emails an hour, which is fine for testing. Before launch, connect a free email service under **Authentication → Emails → SMTP Settings** (Resend, Brevo or similar have free plans).

## Step 4: Put it online

1. On GitHub, create a new repository and upload everything in this folder (drag and drop works on github.com).
2. In Vercel, click **Add New → Project**, choose the repository and click **Deploy**. No settings needed.
3. Open your `.vercel.app` address, then finish step 3 with that address.
4. Test it: open a route guide, sign in with your email, and post a quick report.

## Step 5: Add your own domain (optional)

1. Register the domain with any .co.za registrar.
2. In Vercel: **Settings → Domains → Add**, then follow the instructions to point the domain at Vercel.
3. Update the **Site URL** and **Redirect URLs** in Supabase (step 3) to the new domain.

## Later: AI briefings for other trips

The site has a switch for Claude-written briefings on trips without a guide (`AI_BRIEFINGS` in `config.js`), but the server part isn't built yet, so leave it set to `false`. It will need a small server function, a Claude API key with a monthly spending limit, and the Supabase service key kept in Vercel's environment variables (never in `config.js`).

---

## Switching pages to the Road look

The homepage, about, privacy and terms pages have the Road look. Guides and toll pages are switched on in steps, with `ROAD` at the top of `guide-render.js`:

- `guides`: the addresses that are switched on, e.g. `["johannesburg-to-durban", "durban-to-johannesburg"]`, or `"all"`.
- `tolls`: `true` switches the toll pages and the toll list together.

Change it, run `node tools/build-guides.js`, bump `CACHE` in `sw.js` and commit. Only the pages you switched should change. To go back, take the address out and build again. Once everything is on, delete `styles.css`, `tools/old-look.html` and the code that only the old look uses.

## Editing the route guides

Open `routes.js`. Each guide has:

- `a` and `b`: the two ends, using the place groups at the top of the file (`HKR_PLACES`). Add nicknames there so "Jozi" or "PE" match.
- `roads` and `places`: used to pull matching driver reports into the guide.
- `before`: the "Before you leave" checklist.
- "When to drive" tips for long-distance guides live at the bottom of `routes.js`. The December dates are for one holiday season, so update them every year (around October, once the school calendar is out).
- Toll fees are also at the bottom of `routes.js` (`FEES` and `TOTALS`). They change every March: SANRAL publishes the new list at nra.co.za in February.
- `legs`: sections of the trip, each named "Town to Town", with items. Each item has a `kind` (`hazard`, `safety`, `roadworks`, `weather`, `lane`, `toll`, `fuel` or `tip`), a short `title` and a one-line `detail`.

Write each guide in one direction only; the site reverses it automatically for the return trip. Word items so they make sense both ways ("steep pass between X and Y" rather than "climb into Y").

Where a line can't work both ways, give it return wording. It all sits in one block in `routes.js`, under "Return-trip wording": for each guide, the `route`, `summary`, `before` list and "When to drive" tips for the way back, and the items that change, listed by their title. The builder stops if a title doesn't match. A guide with return wording no longer shows the "read it the other way round" note, so check every line. (`joburg-jbay` and `joburg-beitbridge` have theirs inside the guide instead, as `back`, with tips in `W_BACK`.)

**Return wording goes live in groups.** Each group in that block has `live: true` or `live: false`. To put the next group live, change its `false` to `true`, run `node tools/build-guides.js`, bump `CACHE` in `sw.js` and commit. Only that group's pages change, and page titles, descriptions and addresses stay the same. To go back, set it to `false` and build again.

**After any change to `routes.js`, `guide-render.js`, `index.html` or `tools/old-look.html`, run `node tools/build-guides.js`** (or `npm run guides`) and commit the result. It writes one page per guide and direction into `guides/` (for example `/guides/durban-to-johannesburg`) and updates `sitemap.xml`. These pages are how Google finds each guide: each is the same one-page site, opened at that guide, with its own title and description. Don't edit the files in `guides/` by hand. In `sitemap.xml` a page only gets a new date when its words changed. The dates of the homepage, about, privacy and terms pages are changed by hand.

**Keep the guides up to date.** They were checked in October 2026 against public sources, but toll plazas, road layouts and closures change. Review them every few months, and when drivers report something that's become permanent, add it to the guide.

## Before you launch publicly

- **Map tiles and road-name lookup** use OpenStreetMap's free servers, which are fine for testing and light use. Once you have real traffic, switch to a provider with a free plan, such as MapTiler, Stadia Maps or Mapbox: change the `L.tileLayer(...)` address in `app.js` and the `nominatim.openstreetmap.org` lookup in `roadAt()`.
- **Moderation:** drivers can flag reports; 3 flags hide a report from everyone. Check flagged reports in Supabase **Table Editor → report_flags**. To remove a bad report, delete its row in **reports**.
- **Privacy:** you're collecting email addresses and locations, so add a privacy notice that covers POPIA.
- **Safety message:** the site tells people not to report while driving. Keep it prominent.

## Updating the site

Change a file on GitHub (or upload a new version) and Vercel redeploys within a minute. A test copy of the site (a Vercel preview, or your own computer) shows real reports but never saves votes, reports, feedback or reading stats. After changing `road.css`, `styles.css`, `app.js`, `guide-render.js` or `routes.js`, also bump `CACHE` in `sw.js` (e.g. `hkr-shell-v3`) so phones that installed the site pick up the change.

## How the pieces fit

- **Reading** guides and reports needs no account. **Posting and voting** need an email sign-in.
- New reports appear on everyone's screen live, without refreshing.
- "Still there / Gone now" votes are one per person per report. A report fades once more people say it's gone than still there.
- A route guide shows the written "road know-how" plus any driver reports from the last 3 days on that route's roads and towns.
