/* Builds one page per route guide (both directions) in guides/, plus sitemap.xml.
   Each page is the normal one-page site with that guide already showing, its own title and
   description, so search engines can list it. Run after editing routes.js, guide-render.js, index.html or tools/old-look.html:
     node tools/build-guides.js
*/
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const SITE = "https://hambakahleroads.co.za";

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["routes.js", "guide-render.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox);
const ROUTES = sandbox.window.HKR_ROUTES;
const { esc, slug, orient, tollList, kmText, guide, roadGuide, ROAD, isRoad } = sandbox.window.HKR_GUIDE;   // guide-render.js, the same code visitors get

/* Two looks while the new one (Road) goes live in steps. guide-render.js says which pages have it. */
const cut = (html, re) => { if (!re.test(html)) throw new Error("Template changed; update build-guides.js (" + re + ")"); return html.replace(re, ""); };
/* The homepage's list of every guide, both directions, goes into index.html itself, so search engines see it without scripts. */
const listRe = /<div id="guide-list">[\s\S]*?<\/div>/;
const guideList = ROUTES.flatMap(r => [false, true].map(rev => ({ id: r.id, rev, t: orient(r, rev).title }))).sort((x, y) => x.t.localeCompare(y.t))
  .map(({ id, rev, t }) => `<li><a href="guides/${esc(slug(t))}" data-g="${esc(id)}" data-rev="${rev ? 1 : ""}">${esc(t)}</a></li>`).join("\n");
const oldHome = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
if (!listRe.test(oldHome)) throw new Error("Template changed; update build-guides.js (guide list)");
const home = oldHome.replace(listRe, () => `<div id="guide-list"><ul>\n${guideList}\n</ul></div>`);
// Guides don't need the homepage's own parts: planner, trips, route lists, search, map and feed.
const roadTemplate = [/\s*<div class="home-only" id="account"><\/div>/, /<section class="hero home-only">[\s\S]*?<\/section>\s*/, /<main class="home-only">[\s\S]*?<\/main>\s*/,
  /<!-- Shown once[\s\S]*?<section class="reports home-only"[\s\S]*?<\/section>\s*/, /<span class="home-only" id="no-reports"[\s\S]*?<\/span>/, /\s*<div class="follow home-only">[\s\S]*?<\/div>/,
  /<link rel="stylesheet" href="[^"]*leaflet.css">\s*/, /<script src="[^"]*leaflet.js"><\/script>\s*/].reduce(cut, home)
  .replace('<body data-view="home">', '<body data-view="guide">')
  .replace(/<section id="briefing" hidden>\s*<div id="briefing-body"><\/div>\s*<\/section>/, '<main id="briefing">\n  <div id="briefing-body"><!-- guide --></div>\n</main>');
if (!roadTemplate.includes("<!-- guide -->") || /home-only/.test(roadTemplate)) throw new Error("Template changed; update build-guides.js (Road)");
const oldTemplate = fs.readFileSync(path.join(__dirname, "old-look.html"), "utf8")
  .replace(/<section class="briefing-band" id="briefing" hidden aria-live="polite">\s*<div class="wrap" id="briefing-body"><\/div>/,
    '<section class="briefing-band" id="briefing" aria-live="polite">\n  <div class="wrap" id="briefing-body"><!-- guide --></div>');
/* Search listing test (started 30 Nov 2026): these pages get short, number-first titles and
   descriptions; every other page keeps the old style as a comparison. Compare click rates in
   Search Console after 2 weeks, then roll out or remove. */
const NUMBERS_FIRST = new Set(["mbombela-nelspruit-to-johannesburg", "cape-town-to-johannesburg"]);
/* 6 Dec 2026: Search Console showed 8 of the 10 test pages dropping (e.g. Durban to Johannesburg 10 -> 22,
   Johannesburg to Durban 13 -> 38), so they were reverted to the old style. These two improved and stay. */
const shortTime = t => String(t).replace(/minutes/g, "min").replace(/hours?/g, "hrs").replace(/ to /g, "–").replace(/^About /, "about ");
function numbersTitle(g, r) {
  const head = `${g.title}: ${kmText(g)} km, ${shortTime(g.driveTime)}`;
  if (r.commute) return `${head}, best route`;
  return g.tollTotal ? `${head}, ${g.tollTotal}${r.roads.length === 1 ? " " + r.roads[0] : ""} tolls (2026)` : `${head}, no toll plazas`;
}
function numbersDesc(g, r) {
  const plazas = tollList(g);
  const fuel = g.legs.some(l => l.items.some(it => it.kind === "fuel"));
  let d = `${kmText(g)} km on the ${r.roads.slice(0, 2).join(" and ")}, ${g.driveTime}.`;
  if (g.tollTotal) d += plazas.length ? ` ${plazas.length} toll${plazas.length > 1 ? "s" : ""}, ${g.tollTotal} for a car in 2026: ${plazas.join(", ")}.` : ` Tolls ${g.tollTotal} for a car in 2026.`;
  d += r.commute ? " Best lanes, peak times, hazards and recent driver reports." : ` When to leave${fuel ? ", fuel stops" : ""}, risky stretches and recent driver reports.`;
  return d;
}
function pageTitle(g, r) {
  if (NUMBERS_FIRST.has(slug(g.title))) return numbersTitle(g, r);
  const roads = r.roads.slice(0, 2).join("/");
  return r.commute ? `${g.title} commute guide: ${roads} traffic, lanes and hazards | Hamba Kahle Roads`
    : `${g.title} road trip guide: ${roads} ${g.tollTotal ? "toll fees" : "tolls"}, hazards and stops | Hamba Kahle Roads`;
}
function pageDesc(g, r) {
  if (r && NUMBERS_FIRST.has(slug(g.title))) return numbersDesc(g, r);
  // r.summary and r.driveTime, not g's: return pages with their own wording keep the search description they've always had.
  // Guides added since then (newPages) use the return wording in the description too.
  const from = r.newPages ? g : r;
  const d = `${g.title}: ${from.summary} About ${g.distanceKm} km, ${from.driveTime}${g.tollTotal ? `, ${g.tollTotal} in tolls for a car (2026)` : ""}. Tolls, risky stretches, best lanes, fuel stops and recent driver reports.`;
  return d.length > 300 ? d.slice(0, 297) + "…" : d;
}

/* The words on each page before this run, so sitemap.xml only gives a new date to pages whose words changed.
   The "Other guides" links don't count: they can change when another guide does. */
const read = f => { try { return fs.readFileSync(path.join(ROOT, f), "utf8"); } catch (_) { return ""; } };
const words = html => html.replace(/<div class="more-guides">[\s\S]*?<\/div>/, " ").replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const fileOf = loc => { const p = loc.slice(SITE.length + 1); return p === "" ? "index.html" : p.endsWith("/") ? p + "index.html" : p.endsWith(".html") ? p : p + ".html"; };
const before = {};
for (const [, loc, date] of read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)</g)) before[loc] = { date, words: words(read(fileOf(loc))) };
fs.writeFileSync(path.join(ROOT, "index.html"), home);

const outDir = path.join(ROOT, "guides");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir);
const urls = [];
for (const r of ROUTES) for (const rev of [false, true]) {
  const g = orient(r, rev), s = slug(g.title), url = `${SITE}/guides/${s}`;
  const title = pageTitle(g, r), desc = pageDesc(g, r);
  const road = isRoad(s);
  const html = (road ? roadTemplate : oldTemplate)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(g.title)} | Hamba Kahle Roads">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace("<!-- guide -->", () => road ? roadGuide(g, r.id) : guide(g, r.id));
  if (!html.includes(`canonical" href="${url}"`) || !html.includes(`>${esc(g.title)}</h2>`) || html.includes("<!-- guide -->")) throw new Error("Template changed; update build-guides.js (" + s + ")");
  fs.writeFileSync(path.join(outDir, s + ".html"), html);
  urls.push(url);
}

/* Toll fee pages, one per highway, built from the same fees as the guides (routes.js). */
const FEE = {};
for (const r of ROUTES) for (const l of r.legs) for (const it of l.items) if (it.kind === "toll" && it.fee && /^R[\d.]+$/.test(it.fee)) FEE[it.title] = it.fee;
const randNum = f => Number(String(f).replace(/[^0-9.]/g, ""));
const randStr = n => "R" + n.toFixed(2);
const TOLL_PAGES = [
  { slug: "n3-toll-fees-johannesburg-to-durban", road: "N3", from: "Johannesburg", to: "Durban",
    h1: "N3 toll fees 2026: Johannesburg to Durban",
    title: "N3 toll fees 2026: all 5 toll gates, Johannesburg to Durban (R347.50)",
    intro: "There are five mainline toll plazas on the N3 between Johannesburg and Durban. A normal car pays the same at each plaza in both directions.",
    plazas: [["De Hoek Toll Plaza", "Just past Heidelberg, heading south"], ["Wilge Toll Plaza", "Between Villiers and Harrismith"], ["Tugela Toll Plaza", "Near Ladysmith"], ["Mooi Toll Plaza", "Near Mooi River"], ["Mariannhill Toll Plaza", "Near Pinetown"]],
    extra: ["Some on- and off-ramps are tolled too, such as the Mooi River ramps. You only pay those if you use them.", "Coming from Pretoria? There are no plazas on the N1 or R21 before you join the N3, so the total is the same."],
    faq: [["How many toll gates are there between Johannesburg and Durban?", "Five mainline plazas on the N3: De Hoek, Wilge, Tugela, Mooi and Mariannhill."],
          ["How much are the tolls from Durban to Johannesburg?", "The same: TOTAL for a car one way, or RETURN for a return trip."]] },
  { slug: "n1-toll-fees-johannesburg-to-cape-town", road: "N1", from: "Johannesburg", to: "Cape Town",
    h1: "N1 toll fees 2026: Johannesburg to Cape Town",
    title: "N1 toll fees 2026: Johannesburg to Bloemfontein and Cape Town (R252.00)",
    intro: "There are three toll plazas on the N1 between Johannesburg and Bloemfontein, and one more at the Huguenot Tunnel near Paarl. There are no plazas through the Karoo.",
    plazas: [["Grasmere Toll Plaza", "South of Joburg, near Ennerdale"], ["Vaal Toll Plaza", "Near Parys, just before the Vaal River"], ["Verkeerdevlei Toll Plaza", "Between Winburg and Bloemfontein, near Brandfort"], ["Huguenot Tunnel", "Near Paarl. The free Du Toitskloof Pass goes over the mountain instead, but it's slower and steep"]],
    extra: ["Joburg to Bloemfontein is SUBTOTAL3 for the first three plazas.", "Skip the Huguenot Tunnel by taking Du Toitskloof Pass and the total drops to SUBTOTAL3."],
    faq: [["How many toll gates are there between Johannesburg and Cape Town?", "Three toll plazas plus the Huguenot Tunnel: Grasmere, Vaal, Verkeerdevlei and the tunnel."],
          ["How much are the tolls from Johannesburg to Bloemfontein?", "SUBTOTAL3 for a car one way."]] },
  { slug: "n1-toll-fees-pretoria-to-polokwane-and-beitbridge", road: "N1", from: "Pretoria", to: "Beitbridge",
    h1: "N1 North toll fees 2026: Pretoria to Polokwane and Beitbridge",
    title: "N1 North toll fees 2026: Pretoria to Polokwane (R232.50) and Beitbridge (R357.50)",
    intro: "There are six toll plazas on the N1 between Pretoria and the Beitbridge border: four to Polokwane, then two more to the border.",
    plazas: [["Pumulani Toll Plaza", "Just north of Pretoria"], ["Carousel Toll Plaza", "Between Hammanskraal and Bela-Bela"], ["Kranskop Toll Plaza", "Between Bela-Bela and Modimolle"], ["Nyl Toll Plaza", "Between Modimolle and Mokopane"], ["Capricorn Toll Plaza", "Between Polokwane and Makhado (Louis Trichardt)"], ["Baobab Toll Plaza", "Between Makhado and Musina"]],
    extra: ["Pretoria to Polokwane is SUBTOTAL4 for the first four plazas."],
    faq: [["How many toll gates are there between Pretoria and Polokwane?", "Four: Pumulani, Carousel, Kranskop and Nyl, SUBTOTAL4 for a car."],
          ["How much are the tolls from Johannesburg to Beitbridge?", "TOTAL for a car one way, across six plazas."]] },
  { slug: "n4-toll-fees-pretoria-to-mbombela-and-kruger", road: "N4", from: "Pretoria", to: "Komatipoort",
    h1: "N4 toll fees 2026: Pretoria to Mbombela, Kruger and the Lebombo border",
    title: "N4 toll fees 2026: Pretoria to Mbombela, Kruger and Komatipoort (R356.00)",
    intro: "There are four toll plazas on the N4 east of Pretoria. From Joburg, most people join the N4 via the N12 at eMalahleni and skip Diamond Hill.",
    plazas: [["Diamond Hill Toll Plaza", "Between Pretoria and Bronkhorstspruit (not on the N12 route from Joburg)"], ["Middelburg Toll Plaza", "Just before the first Middelburg off-ramp"], ["Machado Toll Plaza", "Near eNtokozweni (Machadodorp)"], ["Nkomazi Toll Plaza", "Just east of Kaapmuiden, past Mbombela"]],
    extra: ["Joburg to Mbombela (Middelburg and Machado) is R210.00.", "Joburg to Malelane or Komatipoort (Middelburg, Machado and Nkomazi) is R305.00."],
    faq: [["How many toll gates are there between Pretoria and Kruger?", "Four: Diamond Hill, Middelburg, Machado and Nkomazi."],
          ["How much are the tolls from Johannesburg to Nelspruit?", "R210.00 for a car one way, at the Middelburg and Machado plazas."]] }
];
const TOLL_LINKS = sandbox.window.HKR_TOLL_PAGES;
for (const t of TOLL_PAGES) { if (!TOLL_LINKS[t.slug]) throw new Error("No HKR_TOLL_PAGES entry for " + t.slug); t.guides = TOLL_LINKS[t.slug].guides; }
const tollDir = path.join(ROOT, "tolls");
fs.rmSync(tollDir, { recursive: true, force: true });
fs.mkdirSync(tollDir);
const template = ROAD.tolls ? home : oldTemplate;
const headMatch = template.match(/<link rel="preconnect"[\s\S]*?<link rel="stylesheet" href="(?:styles|road).css">/);
if (ROAD.tolls && headMatch) headMatch[0] = headMatch[0].replace(/<link rel="stylesheet" href="[^"]*leaflet.css">\s*/, "");
const tollHeader = ROAD.tolls ? `<header class="bar"><div class="wrap"><a class="logo" href="./"><img src="icons/logo-mark.svg" alt="" width="36" height="36"><span>Hamba Kahle <b>Roads</b></span></a></div></header>`
  : `<header class="mast"><div class="wrap"><div class="topbar"><a class="brand" href="./"><img class="brand-mark" src="icons/logo-mark.svg" alt="" width="44" height="44"><span class="brand-text">Hamba Kahle <span>Roads</span></span></a></div></div></header>`;
const htmlTag = ROAD.tolls ? '<html lang="en-ZA" class="road">' : '<html lang="en-ZA">';
const statsScript = (template.match(/<script>\/\* Visitor stats[\s\S]*?<\/script>/) || [""])[0];
const footMatch = template.match(/<footer class="foot">[\s\S]*?<\/footer>/);
if (!headMatch || !footMatch || !statsScript) throw new Error("Template changed; update toll page builder");
const foot = footMatch[0].replace(/\s*<button class="linkbtn" id="feedback-open"[^>]*>[^<]*<\/button>/, "").replace(/\s*<button class="linkbtn" id="install"[^>]*>[^<]*<\/button>/, "");
const guideLink = id => { const r = ROUTES.find(x => x.id === id); if (!r) throw new Error("No guide " + id); return [false, true].map(rev => { const g = orient(r, rev); return `<a href="guides/${slug(g.title)}">${esc(g.title)}</a>`; }).join(ROAD.tolls ? "</li><li>" : " · "); };
function tollPage(t) {
  let run = 0;
  const rows = t.plazas.map(([name, where]) => { const f = FEE[name]; if (!f) throw new Error("No fee for " + name); run += randNum(f);
    return `<tr><td><b>${esc(name.replace(/ Toll Plaza$/, ""))}</b></td><td>${esc(where)}</td><td class="num">${esc(f)}</td><td class="num">${randStr(run)}</td></tr>`; }).join("\n");
  const sub = n => randStr(t.plazas.slice(0, n).reduce((a, [p]) => a + randNum(FEE[p]), 0));
  // SUBTOTALn first, so TOTAL doesn't clobber it.
  const fill2 = x => x.replace(/SUBTOTAL3/g, sub(3)).replace(/SUBTOTAL4/g, sub(4)).replace(/TOTAL/g, randStr(run)).replace(/RETURN/g, randStr(run * 2));
  const url = `${SITE}/tolls/${t.slug}`, total = randStr(run);
  const desc = `Every ${t.road} toll plaza from ${t.from} to ${t.to} with 2026 fees for a car: ${t.plazas.map(([p]) => p.replace(/ Toll Plaza$/, "") + " " + FEE[p]).join(", ")}. Total ${total} one way.`;
  return `<!doctype html>
${htmlTag}
<head>
<base href="/">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#262c2a">
<link rel="icon" href="icons/logo-mark.svg" type="image/svg+xml">
<link rel="icon" href="icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta property="og:title" content="${esc(t.h1)} | Hamba Kahle Roads">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/icons/share-image.png">
<meta property="og:url" content="${url}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
${headMatch[0]}
</head>
<body>
${tollHeader}
<main class="toll-page"><div class="wrap">
  <p class="${ROAD.tolls ? "crumb" : "eyebrow"}"><a href="tolls/">Toll fees 2026</a></p>
  <h1>${esc(t.h1)}</h1>
  <p class="toll-total">${ROAD.tolls ? `<b>${t.plazas.length} toll plazas</b> <b>${total}</b> <span>one way for a normal car (Class 1)</span>` : `<b>${t.plazas.length} toll plazas · ${total}</b> one way for a normal car (Class 1)`}</p>
  <p>${esc(fill2(t.intro))}</p>
  <div class="toll-table-wrap"><table class="toll-table">
    <thead><tr><th>Plaza</th><th>Where</th><th class="num">Car fee</th><th class="num">Running total</th></tr></thead>
    <tbody>
${rows}
    </tbody>
  </table></div>
  <p class="note">${esc(window_TOLL_NOTE)} Source: SANRAL's 2026 toll tariffs. Have a card or cash ready at each plaza.</p>
  <ul>${t.extra.map(x => `<li>${esc(fill2(x))}</li>`).join("")}</ul>
  <h2>Common questions</h2>
  ${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(fill2(a))}</p>`).join("\n  ")}
  <h2>Route guides on the ${esc(t.road)}</h2>
  <p>Toll plazas, risky stretches, fuel stops, the best time to leave and recent driver reports:</p>
  <ul class="${ROAD.tolls ? "links" : "toll-guides"}">${t.guides.map(id => `<li>${guideLink(id)}</li>`).join("")}</ul>
  <p><a class="btn${ROAD.tolls ? " main" : ""}" href="./">Plan your trip on Hamba Kahle Roads</a></p>
</div></main>
${foot}
${statsScript}
</body>
</html>
`;
}
const window_TOLL_NOTE = sandbox.window.HKR_TOLL_NOTE || "";
/* Rows on /tolls/: the whole row opens that road's toll page, or the guide for a trip that has no toll page of its own.
   A road that serves a nearer town too shows both totals (ENDS), so nobody reads the full one as theirs. `last` is the last plaza before the nearer town. */
const ENDS = {
  "n1-toll-fees-pretoria-to-polokwane-and-beitbridge": { near: "Polokwane", last: "Nyl Toll Plaza", far: "Beitbridge" },
  "n4-toll-fees-pretoria-to-mbombela-and-kruger": { near: "Mbombela", last: "Machado Toll Plaza", far: "Kruger (Malelane) and the border" }
};
const tollRow = (href, name, lines) => `<li><a href="${href}"><b>${esc(name)}</b>${lines.map(l => ` <span>${l}</span>`).join("")}</a></li>`;
function tollRows() {
  const upTo = (t, n) => randStr(t.plazas.slice(0, n).reduce((a, [p]) => a + randNum(FEE[p]), 0));
  const line = (t, n, to) => `${n} plazas, <strong>${upTo(t, n)}</strong>${to ? " to " + esc(to) : ""}`;
  const rows = [];
  for (const t of TOLL_PAGES) {
    const e = ENDS[t.slug], all = t.plazas.length, near = e ? t.plazas.findIndex(([p]) => p === e.last) + 1 : 0;
    if (e && !near) throw new Error(`${e.last} is no longer on ${t.slug}; update ENDS`);
    rows.push(tollRow(`tolls/${t.slug}`, t.h1.replace(/ toll fees 2026/, ""), e ? [line(t, near, e.near), line(t, all, e.far)] : [line(t, all)]));
    if (t.slug !== "n1-toll-fees-johannesburg-to-cape-town") continue;
    // Jeffreys Bay pays only this road's plazas up to Bloemfontein.
    const jbay = orient(ROUTES.find(r => r.id === "joburg-jbay"), true), n = t.plazas.findIndex((p, k) => upTo(t, k + 1) === jbay.tollTotal) + 1;
    if (!n) throw new Error("Jeffreys Bay's toll total no longer matches the N1 plazas; update tollRows");
    rows.push(tollRow(`guides/${slug(jbay.title)}`, jbay.title, [`${n} plazas on the N1, <strong>${jbay.tollTotal}</strong>`]));
  }
  return rows.join("\n    ");
}
const tollUrls = [];
for (const t of TOLL_PAGES) { fs.writeFileSync(path.join(tollDir, t.slug + ".html"), tollPage(t)); tollUrls.push(`${SITE}/tolls/${t.slug}`); }
fs.writeFileSync(path.join(tollDir, "index.html"), `<!doctype html>
${htmlTag}
<head>
<base href="/">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>South African toll fees 2026: N3, N1 and N4 toll plazas | Hamba Kahle Roads</title>
<meta name="description" content="2026 toll fees for a car on South Africa's main long-distance routes: the N3 Joburg to Durban, the N1 to Cape Town and Beitbridge, and the N4 to Mbombela and Kruger.">
<meta name="theme-color" content="#262c2a">
<link rel="icon" href="icons/logo-mark.svg" type="image/svg+xml">
<link rel="canonical" href="${SITE}/tolls/">
${headMatch[0]}
</head>
<body>
${tollHeader}
<main class="toll-page"><div class="wrap">
  <h1>Toll fees 2026</h1>
  <p>What a normal car (Class 1) pays one way on South Africa's busiest long-distance routes. Choose yours to see the toll plazas.</p>
  <ul class="toll-rows">
    ${tollRows()}
  </ul>
  <p class="note">The totals are the same in both directions. ${esc(window_TOLL_NOTE)}</p>
  <p><a class="btn" href="./">Plan your trip on Hamba Kahle Roads</a></p>
</div></main>
${foot}
${statsScript}
</body>
</html>
`);

const today = new Date().toISOString().slice(0, 10);
// about, privacy and terms aren't made here, and only the guide list in index.html is. After any other edit to those four, change their dates by hand.
const dated = loc => before[loc] && before[loc].words === words(read(fileOf(loc))) ? before[loc].date : today;
const entry = (loc, freq, pri) => `  <url><loc>${loc}</loc><lastmod>${dated(loc)}</lastmod><changefreq>${freq}</changefreq><priority>${pri}</priority></url>`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[entry(SITE + "/", "daily", "1.0"), ...urls.map(u => entry(u, "weekly", "0.8")),
  entry(SITE + "/tolls/", "monthly", "0.7"), ...tollUrls.map(u => entry(u, "monthly", "0.8")),
  entry(SITE + "/about.html", "monthly", "0.5"), entry(SITE + "/privacy.html", "yearly", "0.3"), entry(SITE + "/terms.html", "yearly", "0.3")].join("\n")}
</urlset>
`);
console.log(`Built ${urls.length} guide pages, ${tollUrls.length} toll pages and sitemap.xml`);
