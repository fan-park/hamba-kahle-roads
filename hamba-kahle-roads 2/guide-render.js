/* How a route guide is drawn. One copy, used in two places:
   - app.js draws guides with it for visitors
   - tools/build-guides.js draws the saved pages in guides/ with it, which Google reads
   Change a guide's layout here, then run: node tools/build-guides.js */
(() => {
/* Which pages have the new look ("Road"). The rest keep the old look: styles.css and tools/old-look.html.
   To switch more on, add their addresses (or use guides: "all"), run node tools/build-guides.js and commit.
   Once everything is on, the old look can go: styles.css, tools/old-look.html, guide() below and the
   parts of app.js that check ROAD. */
const ROAD = { guides: ["johannesburg-to-durban"], tolls: false };
const isRoad = address => ROAD.guides === "all" || ROAD.guides.includes(address);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* The guide's address: "Durban to Johannesburg" is /guides/durban-to-johannesburg. */
const slug = title => title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const KINDS = { hazard: "Hazard", safety: "Safety", roadworks: "Roadworks", weather: "Weather", lane: "Lane advice", toll: "Toll", fuel: "Fuel & stops", tip: "Tip" };

/* Each guide is written one way. The return trip swaps the names and the order. */
function swapName(name) {
  const m = name.match(/^(.*) to (.*)$/);
  if (!m) return name;
  const out = m[2] + " to " + m[1];
  return out[0].toUpperCase() + out.slice(1);
}
function orient(route, reversed) {
  if (!reversed) return route;
  // Guides with their own return wording (route.back, and item.back on single lines) use it here.
  // It lives at the end of routes.js, and goes live in groups.
  const leg = name => route.back ? swapName(name).replace(/^E([A-Z])/, "e$1").replace(/ to The /, " to the ") : swapName(name);
  return { ...route, ...route.back, reversed: true, title: swapName(route.title),
    // The rest are written one way; say so, so exits and lane tips aren't taken literally on the return trip.
    reverseNote: route.back ? "" : "This guide was written for " + route.title + ". The same roads apply on your trip, but read exits, merges and lane tips the other way round.",
    legs: route.legs.slice().reverse().map(l => ({ name: leg(l.name), items: l.items.slice().reverse().map(it => ({ ...it, ...it.back })) })) };
}

/* The toll plazas on a guide, when their fees add up to its total. */
function tollList(g) {
  const rand = x => Number(String(x).replace(/[^0-9.]/g, "")) || 0, total = rand(g.tollTotal);
  const fees = []; for (const l of g.legs) for (const it of l.items) if (it.fee && !/·|^Three /.test(it.title + it.fee)) fees.push(it);
  const sum = list => Math.round(list.reduce((a, it) => a + rand(it.fee), 0) * 100) / 100;
  const plazas = fees.filter(it => /Toll Plaza$/.test(it.title));
  const pick = sum(fees) === total ? fees : sum(plazas) === total ? plazas : [];
  return pick.map(it => it.title.replace(/ Toll Plaza$/, ""));
}
const kmText = g => String(Math.round(g.distanceKm)).replace(/\B(?=(\d{3})+$)/g, ",");

/* Quick answers: the distance and toll questions people type into Google ("how far is Ballito from Durban",
   "tolls Joburg to Durban"), answered in plain words. */
function answers(g, id) {
  const m = String(g.title).match(/^(.*) to (.*)$/);
  if (!m || !g.distanceKm) return "";
  const a = m[1], b = m[2];
  const time = String(g.driveTime || "").replace(/^About /, "about ");
  const qa = [[`How far is it from ${a} to ${b}?`, esc(`About ${kmText(g)} km by road${time ? ", usually " + time : ""}.`)]];
  const pages = window.HKR_TOLL_PAGES || {};
  const tp = Object.keys(pages).find(k => pages[k].guides.includes(id));
  const link = tp ? ` <a href="tolls/${esc(tp)}" data-tollpage>${esc(pages[tp].label)}</a>` : "";
  if (g.tollTotal) {
    const pl = tollList(g);
    qa.push([`How much are the tolls from ${a} to ${b}?`, esc(`${g.tollTotal} for a car one way (2026 fees)` +
      (pl.length ? `, at ${pl.length} toll plaza${pl.length > 1 ? "s" : ""}: ${pl.length > 1 ? pl.slice(0, -1).join(", ") + " and " + pl[pl.length - 1] : pl[0]}.` : ".")) + link]);
  } else if (link) {
    qa.push([`How much are the tolls from ${a} to ${b}?`, "It depends on the route you take. Each toll plaza is listed in the guide below." + link]);
  } else if (!g.legs.some(l => l.items.some(it => it.kind === "toll" || it.fee))) {
    qa.push([`Are there tolls between ${a} and ${b}?`, "No toll plazas on the usual route."]);
  }
  return `<div class="answers"><h3>Quick answers</h3><dl>${qa.map(([q, ans]) => `<dt>${esc(q)}</dt><dd>${ans}</dd>`).join("")}</dl></div>`;
}

const item = (it, fromDriver) => `<div class="item k-${esc(it.kind)}"><div class="item-top"><span class="item-title">${esc(it.title)}</span><span class="pill">${esc(KINDS[it.kind] || "Note")}</span>${it.fee ? `<span class="pill fee">${esc(it.fee)}</span>` : ""}<span class="src ${fromDriver ? "src-drivers" : "src-general"}">${fromDriver ? "Drivers" : "Road know-how"}</span></div>${it.detail ? `<p>${esc(it.detail)}</p>` : ""}</div>`;
const when = g => g.when && g.when.length ? `<div class="when"><h3>When to drive</h3><ul>${g.when.map(w => `<li>${esc(w)}</li>`).join("")}</ul><p class="note">Typical patterns, not guarantees. Check official sources before you go.</p></div>` : "";
const leg = l => `<div class="leg${l.passed ? " passed" : ""}"><h3>${esc(l.name)}${l.here ? ` <span class="here-pill">You're here</span>` : ""}${l.passed ? ` <span class="behind">behind you</span>` : ""}</h3><div class="items">${l.items.map(it => item(it)).join("")}</div></div>`;

/* The whole guide, top to bottom. app.js fills x with the parts only a visitor's own page has (sharing, maps
   links, votes, driver reports). The saved pages leave them out. */
function guide(g, id, x = {}) {
  const live = !!x.live;
  return `
    <div class="brief-head"><div style="display:grid;gap:6px;min-width:0"><h2>${esc(g.title)}</h2>
      <div class="facts">${g.route ? `<span>Route <b>${esc(g.route)}</b></span>` : ""}${g.distanceKm ? `<span>About <b>${Math.round(g.distanceKm).toLocaleString("en-ZA")} km</b></span>` : ""}${g.driveTime ? `<span>Drive <b>${esc(g.driveTime)}</b></span>` : ""}${g.tollTotal ? `<span>Tolls <b>${esc(g.tollTotal)}</b> one way</span>` : ""}${x.count || ""}</div></div>${x.share || ""}</div>${x.roads || ""}
    ${g.summary ? `<p style="margin:0;max-width:70ch">${esc(g.summary)}</p>` : ""}
    ${g.hereNote || !id ? "" : answers(g, id)}${x.maps || ""}
    ${g.reverseNote ? `<p class="note reverse-note">${esc(g.reverseNote)}</p>` : ""}${g.hereNote ? `<p class="here-note">${esc(g.hereNote)}</p>` : ""}${x.voteTop || ""}
    ${g.hereNote ? "" : when(g)}
    <div class="live"${live ? ` id="g-live"` : ""}>${live ? x.live : `<h3>From drivers, last 3 days</h3><p class="note">Loading driver reports…</p>`}</div>
    <div class="brief-grid"><div class="before"${g.hereNote ? " hidden" : ""}><h3>Before you leave</h3><ul>${g.before.map((b, i) => live ? `<li><label><input type="checkbox" id="pre-${i}"><span>${esc(b)}</span></label></li>` : `<li>${esc(b)}</li>`).join("")}</ul></div>
      <div class="strip">${g.legs.map(leg).join("")}</div></div>${x.end || ""}`;
}

/* Links to other guides, so readers and Google can get from one to the next: the return trip, up to two
   short drives on from where this one ends, then trips with the same start or end whose other end is
   closest to this one's (e.g. Ballito to Johannesburg on Durban to Johannesburg). */
function nearbyGuides(id, reversed, max = 4) {
  const paths = window.HKR_ROUTE_PATHS || {};
  const all = (window.HKR_ROUTES || []).flatMap(r => [false, true].map(rev => {
    const line = ((paths[r.id] || {}).paths || [[]])[0], ends = [line[0], line[line.length - 1]];
    return { r, rev, from: rev ? r.b : r.a, to: rev ? r.a : r.b, start: ends[rev ? 1 : 0], end: ends[rev ? 0 : 1] }; }));
  const here = all.find(x => x.r.id === id && x.rev === reversed);
  if (!here) return [];
  const others = all.filter(x => x.r !== here.r), shares = (p, q) => p.some(k => q.includes(k));
  const far = (p, q) => p && q ? Math.hypot(p[0] - q[0], p[1] - q[1]) : 99;
  const away = x => Math.min(shares(x.from, here.from) ? far(x.end, here.end) : 99, shares(x.to, here.to) ? far(x.start, here.start) : 99);
  const onward = others.filter(x => x.from[0] === here.to[0] && !!x.r.commute === !!here.r.commute && x.r.distanceKm <= 200)
    .sort((x, y) => x.r.distanceKm - y.r.distanceKm).slice(0, 2);
  const alike = others.filter(x => away(x) < 99).sort((x, y) => away(x) - away(y));
  return [...new Set([all.find(x => x.r === here.r && x !== here), ...onward, ...alike])].slice(0, max)
    .map(({ r, rev }) => ({ title: orient(r, rev).title, km: kmText(r), time: String(r.driveTime || "").replace(/^About /, "about ") }));
}
/* Plain links: each guide has its own page, whichever look it has. */
const moreGuides = (id, reversed) => { const list = nearbyGuides(id, reversed);
  return list.length ? `<div class="more-guides"><h3>Other guides</h3><ul class="rows">${list.map(x => `<li><a href="guides/${esc(slug(x.title))}"><b>${esc(x.title)}</b><span>${esc(x.km)} km, ${esc(x.time)}</span><i class="chev"></i></a></li>`).join("")}</ul></div>` : ""; };

/* ---------- The Road look: the guide hangs on one road, in driving order ---------- */
const lines = fee => String(fee).split(" · ");
const roadItem = it => `<div class="item k-${esc(it.kind)}"><span class="k" aria-hidden="true"></span><div class="item-top"><span class="item-title">${esc(it.title)}</span><span class="vh">${esc(KINDS[it.kind] || "Note")}</span>${it.fee ? `<span class="fee${/^R[\d.]+$/.test(it.fee) ? "" : " long"}">${lines(it.fee).map(f => `<span>${esc(f)}</span>`).join(" ")}</span>` : ""}</div>${it.detail ? `<p>${esc(it.detail)}</p>` : ""}</div>`;
const roadLeg = l => `<div class="leg${l.passed ? " passed" : ""}"><h3>${esc(l.name)}${l.here ? ` <span class="here-pill">You're here</span>` : ""}${l.passed ? ` <span class="behind">behind you</span>` : ""}</h3>${l.items.map(roadItem).join("")}</div>`;
function roadGuide(g, id, x = {}) {
  const tp = id && Object.keys(window.HKR_TOLL_PAGES || {}).find(k => window.HKR_TOLL_PAGES[k].guides.includes(id));
  const toll = g.tollTotal && (tp ? `<a href="tolls/${esc(tp)}" data-tollpage>${esc(g.tollTotal)}</a>` : esc(g.tollTotal));
  const end = String(g.title).split(" to ").slice(1).join(" to ");
  const fees = g.legs.some(l => l.items.some(it => it.fee)) && window.HKR_TOLL_NOTE;
  const main = `${g.hereNote ? "" : `${when(g)}
      <div class="before"><h3>Before you leave</h3><ul>${g.before.map((b, i) => `<li><label><input type="checkbox" id="pre-${i}"><span>${esc(b)}</span></label></li>`).join("")}</ul></div>`}`;
  return `
    <div class="hero"><div class="wrap"><h2 id="g-title" tabindex="-1">${esc(g.title)}</h2>
      <div class="facts">${g.distanceKm ? `<span><b>${Math.round(g.distanceKm).toLocaleString("en-ZA")} km</b> by road</span>` : ""}${g.driveTime ? `<span><b>${esc(g.driveTime)}</b> driving</span>` : ""}${toll ? `<span><b>${toll}</b> tolls, one way</span>` : ""}</div>
      ${g.route ? `<p class="via">${esc(g.route)}</p>` : ""}${g.summary ? `<p>${esc(g.summary)}</p>` : ""}${g.hereNote ? `<p class="here-note">${esc(g.hereNote)}</p>` : ""}</div><div class="lane"></div></div>
    <div class="wrap"><div id="live-top"></div>
    <div class="cols${main ? "" : " one"}">${main ? `<div class="aside">${main}</div>` : ""}
      <div class="route" id="route"><p class="t">The route</p>${g.reverseNote ? `<p class="note reverse-note">${esc(g.reverseNote)}</p>` : ""}
        <div class="way">${g.legs.map(roadLeg).join("")}${end ? `<p class="way-end">${esc(end)}</p>` : ""}</div>
        <p class="note">This is general guidance and isn't live. Check the official sources for closures before you leave.${fees ? " " + esc(window.HKR_TOLL_NOTE) : ""}</p></div></div>
    <div class="two">${g.hereNote || !id ? "" : answers(g, id)}${x.maps || ""}${x.end || ""}</div>
    <div id="live-end"><div class="live" id="g-live">${x.live || `<h3>From drivers, last 3 days</h3><p class="note">Loading driver reports…</p>`}</div></div>
    ${id ? moreGuides(id, !!g.reversed) : ""}</div>`;
}

window.HKR_GUIDE = { esc, slug, KINDS, swapName, orient, tollList, kmText, item, guide, nearbyGuides, roadItem, roadGuide, ROAD, isRoad };
})();
