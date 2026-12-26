/* HKR guide checker. Reads routes.js, works out what each trip should say from facts.js, and lists the lines that don't fit.
     node guide-checker/check.js                       checks this repo's site
     node guide-checker/check.js <routes.js> --json    another copy, as data
     --returns also lists the return pages still written the other way round
   It never changes a file and never goes online. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const F = require("./facts");
const { P, FEES, FIXED } = F;

/* ---------- The road map ---------- */
const rad = d => d * Math.PI / 180;
function km(a, b) {
  const [, la, lo] = P[a], [, lb, lp] = P[b], h = Math.sin(rad(lb - la) / 2) ** 2 + Math.cos(rad(la)) * Math.cos(rad(lb)) * Math.sin(rad(lp - lo) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const NEXT = {};
for (const c of F.CHAINS) { const k = c.split(" ").filter(Boolean); for (let i = 1; i < k.length; i++) { (NEXT[k[i]] = NEXT[k[i]] || new Set()).add(k[i - 1]); (NEXT[k[i - 1]] = NEXT[k[i - 1]] || new Set()).add(k[i]); } }
const roadsDone = {};
function shortest(a, b) { const k = a + ">" + b; return k in roadsDone ? roadsDone[k] : (roadsDone[k] = findRoad(a, b)); }
function findRoad(a, b) {
  const best = { [a]: 0 }, from = {}, open = new Set([a]);
  while (open.size) {
    const u = [...open].sort((x, y) => best[x] - best[y])[0]; open.delete(u);
    if (u === b) break;
    for (const v of NEXT[u] || []) { const d = best[u] + km(u, v); if (best[v] == null || d < best[v]) { best[v] = d; from[v] = u; open.add(v); } }
  }
  if (best[b] == null) return null;
  const out = [b]; while (out[0] !== a) out.unshift(from[out[0]]); return out;
}
/* The places and plazas a trip passes, in order, from a to b. Null when the map doesn't know the trip. */
function spine(r) {
  if (r.commute) return null;
  const end = k => P[k] ? k : F.ENDS[k];
  const a = end(r.a[0]), b = end(r.b[0]);
  if (!a || !b) return null;
  const stops = [a, ...(F.VIA[r.id] || []), b]; let out = [a];
  for (let i = 1; i < stops.length; i++) { const s = shortest(stops[i - 1], stops[i]); if (!s) return null; out = out.concat(s.slice(1)); }
  return out;
}
const isPlaza = k => !!P[k][4];
function plazasOn(line) {
  const out = line.filter(isPlaza).map(k => ({ key: k, fee: FEES[k] }));
  for (const t of F.TURNS) {
    const i = line.indexOf(t.at); if (i < 1 || i > line.length - 2) continue;
    const [p, n] = [line[i - 1], line[i + 1]];
    if (!((t.from.includes(p) && t.to.includes(n)) || (t.from.includes(n) && t.to.includes(p)))) continue;
    if (t.add) out.push({ key: t.add, fee: FEES[t.add], at: i });
    if (t.swap) for (const x of out) if (x.key === t.swap[0]) Object.assign(x, { fee: FEES[t.swap[1]], unsure: true, was: FEES[t.swap[0]] });
  }
  return out.sort((x, y) => (x.at ?? line.indexOf(x.key)) - (y.at ?? line.indexOf(y.key)));
}

/* ---------- Words ---------- */
const NAMES = [];
for (const [key, v] of Object.entries(P)) for (const name of v[0].split("|")) {
  NAMES.push([name, key]);
}
NAMES.sort((x, y) => y[0].length - x[0].length);
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const NAME_RE = new RegExp("(?<![A-Za-z])(" + [...new Set(NAMES.map(n => n[0]))].map(escRe).join("|") + ")(?![A-Za-z])", "g");
const nameOf = k => P[k][0].split("|")[0] + (isPlaza(k) && !/Tunnel|ramp/.test(P[k][0]) ? " plaza" : "");
const PLAZA_WORD = /^\s*(?:mainline |ramp )?(?:toll )?(?:plazas?|Toll)/i;
/* Every place named in a piece of text. Names shared by two places go to the one on (or nearest) the trip. */
const read = new Map();
function places(text, line, tollish) {
  const k = (line || []).join() + "|" + !!tollish + "|" + text;
  if (!read.has(k)) read.set(k, findPlaces(text, line, tollish));
  return read.get(k);
}
function findPlaces(text, line, tollish) {
  const out = [];
  for (const m of text.matchAll(NAME_RE)) {
    const all = NAMES.filter(n => n[0] === m[1]).map(n => n[1]);
    let keys = all;
    if (m[1] === "the airport" && !(line && line.includes("kingshaka"))) continue;
    if (/^George Bizos/.test(text.slice(m.index))) continue;
    const after = text.slice(m.index + m[1].length);
    if (m[1] === "Middelburg" || m[1] === "Mtunzini" || m[1] === "Ermelo") {
      const twin = { Middelburg: "middelburgP", Mtunzini: "mtunziniP", Ermelo: "ermeloP" }[m[1]];
      if (tollish || PLAZA_WORD.test(after)) keys = [twin]; 
    }
    if (m[1] === "Richmond" || m[1] === "Heidelberg" || m[1] === "Orange River" || (m[1] === "Middelburg" && keys.length > 1))
      keys = [keys.slice().sort((x, y) => off(x, line) - off(y, line))[0]];
    out.push({ key: keys[0], at: m.index, end: m.index + m[1].length, name: m[1] });
  }
  const end = line && ["beitbridge", "lebombo", "oshoek"].find(k => line[0] === k || line[line.length - 1] === k);
  if (end) for (const m of text.matchAll(/\bthe border\b/g)) out.push({ key: end, at: m.index + 4, end: m.index + 10, name: "the border" });
  return out.sort((x, y) => x.at - y.at);
}
const off = (k, line) => line ? Math.min(...line.map(x => km(x, k))) : 0;
/* Where a place falls on the trip (its number in the row), or null if it isn't on it. */
function pos(k, line) {
  if (!line) return null;
  let i = line.indexOf(k); if (i >= 0) return i;
  if (F.BESIDE[k] && (i = line.indexOf(F.BESIDE[k])) >= 0) return i;
  if (k === "bergvilleramp" && (i = line.indexOf("ladysmith")) >= 0) return i;
  return null;
}
const tied = (a, b) => a === b || F.BESIDE[a] === b || F.BESIDE[b] === a || F.TIES.some(t => t.includes(a) && t.includes(b));
const sentences = t => t.split(/(?<=[.!?;])\s+(?=[A-Z@'])|(?<=;)\s+/);
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };
const rand = n => "R" + n.toFixed(2);
const listOf = ks => ks.map(k => nameOf(k).replace(/ plaza$/, "")).join(", ");

/* ---------- Guides as the visitor sees them ---------- */
const swap = n => { const m = n.match(/^(.*) to (.*)$/); if (!m) return n; const o = m[2] + " to " + m[1]; return o[0].toUpperCase() + o.slice(1); };
function load(src) {
  const box = { window: {} }; vm.runInNewContext(src, box);
  return JSON.parse(JSON.stringify(box.window));
}
function facing(r, back) {
  if (!back) return { ...r, back: null, returned: false };
  return { ...r, ...r.back, back: null, returned: true, own: !!r.back, title: swap(r.title),
    legs: r.legs.slice().reverse().map(l => ({ name: swap(l.name), items: l.items.slice().reverse().map(it => ({ ...it, ...it.back, own: !!it.back })) })) };
}

/* ---------- The checks ---------- */
function check(data, only) {
  const found = [], skipped = [];
  const ROUTES = only ? data.HKR_ROUTES.filter(r => r.id === only) : data.HKR_ROUTES;
  for (const r of ROUTES) {
    const there = spine(r);
    if (!there && !r.commute) skipped.push(r.id);
    for (const back of [false, true]) {
      const g = facing(r, back), line = there && (back ? there.slice().reverse() : there);
      const say = (rule, where, text, says, right, source, sure = "wrong") => found.push({ guide: r.id, page: g.title, returned: back, own: !!g.own, rule, where, line: text, says, right, source: F.SOURCES[source] || source, sure });
      // On a return page with no wording of its own, anything about direction is the known "written one way" problem.
      const turned = back && !g.own;
      guide(g, line, say, turned, r);
    }
  }
  doubles(ROUTES, found);
  return { found: unique(found), skipped };
}
const unique = list => { const seen = new Set(); return list.filter(f => { const k = [f.guide, f.returned, f.rule, f.where, f.line, f.says].join("|"); return seen.has(k) ? false : seen.add(k); }); };

function guide(g, line, say, turned, r) {
  const items = g.legs.flatMap(l => l.items.map(it => ({ ...it, leg: l.name })));
  const tolls = items.filter(it => it.kind === "toll");
  const should = line ? plazasOn(line) : null;
  const keysOf = it => /^Three N1/.test(it.title) ? ["grasmere", "vaal", "verkeerdevlei"] : /^South Coast toll road|^Ramp tolls near Port/.test(it.title) ? places((it.detail || "") + " " + it.title, line, true).map(p => p.key === "portshepstone" ? null : p.key).filter(k => k && isPlaza(k))
    : places(it.title, line, true).map(p => p.key).filter(isPlaza);

  /* 1. Fees and totals */
  for (const it of tolls) {
    const amounts = [...String(it.fee || "").matchAll(/(?:([A-Z][A-Za-z]+)[ \u00a0])?R(\d+(?:\.\d\d)?)/g)].map(m => [m[1], +m[2]]);
    if (!amounts.length) { if (/Toll Plaza$|Tunnel$/.test(it.title)) say("fee", it.title, it.title, "No fee is shown", "Every plaza should show its fee", "fees"); continue; }
    if (/^King Shaka ramp/.test(it.title)) { if (amounts[0][1] !== FEES.kingshakaramp) say("fee", it.title, it.fee, it.fee, rand(FEES.kingshakaramp), "fees"); continue; }
    if (/·/.test(it.fee)) { for (const [n, a] of amounts) { const k = { Oribi: "oribi", Umtentweni: "umtentweni", Izotsha: "izotsha" }[n]; if (!k) say("fee", it.title, it.fee, `${n || "An amount with no name"} ${rand(a)}`, "Not a plaza the checker knows", "fees", "check"); else if (!feesHere(k, should).includes(a)) say("fee", it.title, it.fee, `${n} ${rand(a)}`, rand(FEES[k]), "fees"); } continue; }
    const ks = keysOf(it), sum = ks.reduce((a, k) => a + FEES[k], 0);
    if (ks.length && Math.abs(sum - amounts[0][1]) > .001 && !(ks.length === 1 && feesHere(ks[0], should).includes(amounts[0][1]))) say("fee", it.title, `${it.title}: ${it.fee}`, `${it.fee} at ${listOf(ks)}`, rand(sum), ks[0] === "bergvilleramp" ? "n3" : "fees");
  }
  const total = g.tollTotal ? +g.tollTotal.replace(/[^\d.]/g, "") : null;
  if (should) {
    const sum = should.reduce((a, x) => a + x.fee, 0), unsure = should.some(x => x.unsure);
    const also = should.reduce((a, x) => a + (x.was || x.fee), 0);
    if (total != null && Math.abs(total - sum) > .001) say("total", "Toll total", `Tolls ${g.tollTotal}`, `${g.tollTotal} one way`, should.length ? `${rand(sum)} (${should.map(x => nameOf(x.key).replace(" plaza", "") + " " + rand(x.fee)).join(" + ")})` : "No tolls", unsure ? "who" : "fees", unsure && total === also ? "check" : "wrong");
    if (total == null && should.length && tolls.length && !/depend/i.test(tolls.map(t => t.detail).join(" "))) say("total", "Toll total", "No toll total shown", "No total is shown", rand(sum) + " (" + listOf(should.map(x => x.key)) + ")", "fees", "check");

    /* 2. The plazas listed, and their order */
    const listed = tolls.flatMap(keysOf), want = should.map(x => x.key);
    for (const k of want) if (!listed.includes(k)) say("plaza missing", "Toll plazas", nameOf(k), `The guide never lists ${nameOf(k)}`, `This trip passes it (${rand(should.find(x => x.key === k).fee)})`, k === "oribi" ? "who" : "map");
    for (const k of listed) if (!want.includes(k) && !["umtentweni", "izotsha"].includes(k) && pos(k, line) == null && !/ramp/i.test(nameOf(k))) say("plaza extra", "Toll plazas", nameOf(k), `Lists ${nameOf(k)}`, "This trip doesn't pass it", "map");
    const seen = listed.filter(k => want.includes(k)); // three-in-one lines are read in the direction of the text
    const order = seen.map(k => want.indexOf(k));
    if (!tolls.some(t => /^Three/.test(t.title)) && order.some((x, i) => i && x < order[i - 1])) say("order", "Toll plazas", listOf(seen), "The plazas are out of order", listOf(want.filter(k => seen.includes(k))), "map");
  }

  /* 3. Distance and time */
  if (line) {
    let d = 0; for (let i = 1; i < line.length; i++) d += km(line[i - 1], line[i]);
    const ratio = g.distanceKm / d, ref = F.KM[r.id];
    if (ref ? Math.abs(g.distanceKm - ref) / ref > .1 : ratio < .98 || ratio > 1.42) say("distance", "Distance", `About ${g.distanceKm} km`, `${g.distanceKm} km`, ref ? `About ${ref} km` : `Between about ${Math.round(d * 1.03)} and ${Math.round(d * 1.35)} km by the road map`, ref ? "trips" : "map");
  }
  const hrs = hours(g.driveTime);
  if (hrs) {
    const [slow, fast] = [g.distanceKm / hrs[1], g.distanceKm / hrs[0]], max = r.commute ? 85 : 112, min = r.commute ? 9 : g.distanceKm < 60 ? 25 : g.distanceKm < 100 ? 50 : 55;
    if (fast > max || slow < min) say("time", "Drive time", `${g.distanceKm} km, ${g.driveTime}`, g.driveTime, `That works out at ${Math.round(slow)} to ${Math.round(fast)} km/h`, "Sum from the guide's own distance", "wrong");
  }

  /* 4. Every line of text */
  const lines = [["Route", g.route], ["Summary", g.summary], ...g.before.map(t => ["Before you leave", t]), ...(g.when || []).map(t => ["When to drive", t]), ...items.flatMap(it => [[it.title, it.title, it], [it.title, it.detail, it]])];
  for (const [where, text, it] of lines) if (text) text_(g, line, should, say, turned, r, where, text, it);

  /* 5. Items in the wrong section */
  if (line) for (const l of g.legs) {
    const ends = places(l.name, line); if (ends.length < 2) continue;
    const [a, b] = [pos(ends[0].key, line), pos(ends[ends.length - 1].key, line)]; if (a == null || b == null) continue;
    for (const it of l.items) {
      const ks = places(it.title, line, it.kind === "toll").filter(p => pos(p.key, line) != null); if (ks.length !== 1 || /^(Via|From|Coming|On to)/.test(it.title)) continue;
      const k = ks[0].key, x = pos(k, line);
      const gap = x < Math.min(a, b) ? line[Math.min(a, b)] : x > Math.max(a, b) ? line[Math.max(a, b)] : null;
      if (gap && !tied(k, gap) && km(k, gap) > 8) say("section", it.title, it.title, `${it.title} is under "${l.name}"`, `${nameOf(k)} comes ${x < Math.min(a, b) ? "before" : "after"} ${nameOf(gap)} on this trip`, "map", "check");
    }
  }
}
function hours(t) {
  const n = s => { const m = s.match(/(\d+)?\s*([½¼¾])?/); return (+(m[1] || 0)) + ({ "½": .5, "¼": .25, "¾": .75 }[m[2]] || 0); };
  let m = t.match(/([\d½¼¾]+)\s*(minutes?|hours?)?\s*(?:–|-| to )\s*([\d½¼¾]+)\s*(minutes?|hours?)/);
  if (m) { const u2 = /min/.test(m[4]) ? 60 : 1, u1 = m[2] ? (/min/.test(m[2]) ? 60 : 1) : u2; return [n(m[1]) / u1, n(m[3]) / u2]; }
  m = t.match(/([\d½¼¾]+)\s*(minutes?|hours?)/); if (!m) return null;
  const h = n(m[1]) / (/min/.test(m[2]) ? 60 : 1); return [h * .9, h * 1.1];
}

function text_(g, line, should, say, turned, r, where, text, it) {
  const bad = (rule, s, says, right, source, sure) => say(rule, where, text, says, right, source || "map", sure);
  const isTitle = it && text === it.title;
  const anchor = it ? (it.kind === "toll" ? places(it.title, line, true).map(p => p.key).filter(isPlaza)[0] : (places(it.title, line)[0] || {}).key) : null;

  /* Old road names, fixed numbers */
  for (const [old, now] of F.OLD_NAMES) if (text.includes(old)) bad("old name", text, old, now, "names", "check");
  for (const m of text.matchAll(/\b08\d\d \d\d \d\d \d\d\b/g)) if (m[0] !== FIXED.helpline) bad("number", text, m[0], FIXED.helpline + " (N3 Helpline)", "N3 Toll Concession number used on every other guide");
  if (/e-tolls ended in/i.test(text) && !text.includes(FIXED.etolls)) bad("date", text, text.match(/ended in ([A-Za-z]+ \d+)/)?.[1], FIXED.etolls, "E-tolls were switched off on 12 April 2024");
  const b4 = text.match(/before (\d\d?):(\d\d) or after (\d\d?):(\d\d)/);
  if (b4 && +b4[1] * 60 + +b4[2] >= +b4[3] * 60 + +b4[4]) bad("time of day", text, b4[0], "The first time should be the earlier one", "Sense check");
  const win = text.match(/(?:border|gate|open)[^.]*between (\d\d):(\d\d) and (\d\d):(\d\d)/); if (win && +win[1] >= +win[3] && !/^(?:clos|shut|lock|no )/i.test((text.slice(0, text.indexOf("between", win.index)).match(/\b(?:open(?:s|ed)?|closed?|closes|shut|locked|no entry|no crossing)\b/gi) || [""]).pop())) bad("time of day", text, win[0], "The first time should be the earlier one", "Sense check");
  for (const m of text.matchAll(/from the weekend schools close \((\d+) to (\d+) (\w+)\)/g)) {
    const [d, mon, year] = FIXED.schools.close; if (new Date() >= new Date(`${year + 1}-02-01`)) continue; if (m[3] !== mon || Math.abs(+m[1] - d) > 5) bad("date", text, m[0], `Schools close ${d} ${mon} ${FIXED.schools.close[2]}`, "school");
  }
  const whale = text.match(/whale[- ]season \(roughly (\w+) to (\w+)\)/i);
  if (whale) { const M = "January February March April May June July August September October November December".split(" "); if (Math.abs(M.indexOf(whale[1]) + 1 - FIXED.whales[0]) > 1 || Math.abs(M.indexOf(whale[2]) + 1 - FIXED.whales[1]) > 1) bad("date", text, whale[0], "Roughly June to November", "General knowledge"); }
  const open = text.match(/border is open (\d+) hours/);
  if (open && line) for (const [k, h] of Object.entries(FIXED.hours)) if (line.includes(k) && +open[1] !== h) bad("number", text, open[0], `${nameOf(k)} is open ${h} hours`, "General knowledge");

  const found = places(text, line, it && it.kind === "toll" && isTitle);

  for (const [n, num] of Object.entries(F.NAMED)) { const m = text.match(new RegExp(escRe(n) + " \\(([NRM]\\d+)\\)")) || text.match(new RegExp("([NRM]\\d+) \\(" + escRe(n) + "\\)")); if (m && m[1] !== num) bad("road", text, `${n} is the ${m[1]}`, `${n} is the ${num}`, "map"); }

  /* A fee typed in a sentence, right beside the one plaza it's for */
  if (!isTitle) for (const s of sentences(text)) for (const m of s.matchAll(/\bR[ \u00a0]?(\d+(?:\.\d\d)?)\b(?!\.\d)/g)) {
    if (!m[1].includes(".") && KNOWN_ROADS.has("R" + m[1])) continue;
    const ps = places(s, line, true).filter(p => isPlaza(p.key)), end = m.index + m[0].length;
    const before = ps.find(p => p.end <= m.index && BESIDE_FEE.test(s.slice(p.end, m.index)) && !/\b(?:after|past|from|skip|next)(?: the)? $/i.test(s.slice(0, p.at)) && (/\($/.test(s.slice(p.end, m.index)) || !/(?:,|\band|\bto|\bplus)(?: the)? $/.test(s.slice(0, p.at))));
    const after = ps.find(p => p.at >= end && /^(?: for a car)? (?:at|for)(?: the)? $/.test(s.slice(end, p.at)) && !/^(?: (?:toll )?plaza)?(?:,| and\b| to\b| plus\b)/.test(s.slice(p.end)));
    const own = !ps.length && it && it.kind === "toll" && !/^(?:Three|South Coast|Ramp tolls)/.test(it.title) && /\b(?:costs?|pay|for a car)\b/i.test(s) && !/\b(?:all|total|together|altogether|both|trucks?|bus(?:es)?|trailers?|next|whole)\b/i.test(s) ? anchor : null;
    const k = (before || after || {}).key || own; if (!k) continue;
    if (!feesHere(k, should).includes(+m[1])) bad("fee", s, `${nameOf(k)} ${m[0]}`, rand(feesHere(k, should)[0]), "fees");
  }

  /* Tolls in words */
  if (should) {
    const want = should.map(x => x.key), n = want.length;
    for (const s of sentences(text)) {
      const count = s.match(/\b(one|two|three|four|five|six|seven|\d) (?:more )?(N\d+ )?(?:mainline )?(?:toll )?(?:plazas?|toll gates?|tolls)\b/i);
      const scope = (count && count[2] && count[2].trim()) || (s.match(/toll plazas? on the (N\d+)/) || [])[1];
      if (count && !(it && it.kind === "toll")) {
        const c = WORDS[count[1].toLowerCase()] || +count[1], w = scope ? want.filter(k => P[k][3].split(" ").includes(scope)).length : n;
        const plus = /plus|and the (\w+) (?:plaza|toll)/.test(s);
        const afterX = s.match(/(?:after|before) ([A-Z][\w ]+)/);
        if (/ more /.test(count[0])) { const rest = tollsPast(s, line, want); if (rest != null && rest !== c) bad("toll count", s, count[0], `${rest} by the map`, "map"); else if (rest == null) bad("toll count", s, count[0], "The map shows no more tolls there", "map", "check"); }
        else if (c !== w && !(plus && c <= n)) bad("toll count", s, count[0], `${w || "No"} plaza${w === 1 ? "" : "s"} on this trip${w ? ": " + listOf(want) : ""}`, "map");
      }
      if (/\bno (?:more )?toll(?:s| plazas?)?\b/i.test(s) && !/toll-free|with no tolls|M4|etoll|e-toll/i.test(s) || /^There are no tolls/i.test(s)) {
        const road = s.match(/\b(N\d+) has no tolls/), rest = tollsPast(s, line, want) ?? (/no more/.test(s) ? tollsPast(text.replace(/^After/, "after"), line, want) : null);
        const c = road ? want.filter(k => P[k][3].split(" ").includes(road[1])).length : rest != null ? rest : n;
        if (c) bad(turned && rest != null ? "return wording" : "toll count", s, s, `This trip has ${c} toll plaza${c === 1 ? "" : "s"}${rest != null ? " there" : ""}: ${listOf(want)}`, "map");
      }
      const allIn = s.match(/[Aa]ll (?:three|four|five|six) (?:of them )?are\b[^.;]*\bbetween (.+)/);
      if (allIn) { const two = places(allIn[1], line).slice(0, 2).map(x => pos(x.key, line)); if (two.length === 2 && !two.includes(null) && want.some(k => pos(k, line) < Math.min(...two) || pos(k, line) > Math.max(...two))) bad("order", s, allIn[0], `The plazas are ${listOf(want)}`, "map"); }
      const roadHas = s.match(/\b(N\d+) has (\w+) (?:more )?tolls/); if (roadHas && WORDS[roadHas[2]] && want.filter(k => P[k][3].split(" ").includes(roadHas[1])).length !== WORDS[roadHas[2]]) bad("toll count", s, roadHas[0], `The ${roadHas[1]} has ${want.filter(k => P[k][3].split(" ").includes(roadHas[1])).length || "no"} tolls on this trip`, "map");
      if (/only toll/i.test(s) && n > 1) bad("toll count", s, s, `This trip passes ${listOf(want)}`, "map");
      // Plazas named in a "have a card or cash" style list
      const tollLine = /toll|plaza/i.test(s) && /card or cash|cash|toll plazas?:|other toll/i.test(s);
      if (!it && tollLine) {
        const alt = s.split(/\b(?:From Pretoria|if you start in Pretoria|Coming from Pretoria|Going to Pretoria)\b/), own = places(alt[0], line, true).map(p => p.key).filter(k => isPlaza(k));
        const wanted = scope ? want.filter(k => P[k][3].split(" ").includes(scope)) : want;
        for (const k of own) if (!want.includes(k) && pos(k, line) == null && !(k === "diamondhill")) bad("plaza extra", s, nameOf(k), "This trip doesn't pass it", "map");
        if (own.length > 1 && !/including|plus/.test(s) && !/^A |ramp toll/.test(s)) for (const k of wanted) if (!own.includes(k) && !(k === "bergvilleramp" && /ramp/.test(s))) bad("plaza missing", s, `Leaves out ${nameOf(k)}`, `This trip passes ${listOf(wanted)}`, "map");
        const idx = own.map(k => want.indexOf(k)).filter(i => i >= 0);
        if (idx.length > 1 && idx.some((x, i) => i && x < idx[i - 1])) bad(turned ? "return wording" : "order", s, `Lists ${listOf(own)}`, `In driving order: ${listOf(want)}`, "map", turned ? "wrong" : "check");
      }
      if (/Pretoria, add|start in Pretoria|Pretoria, take/.test(s)) { const p = places(s.slice(s.search(/Pretoria, |\band /)), line, true).map(x => x.key).filter(isPlaza); for (const k of p) if (k !== "diamondhill" && !want.includes(k)) bad("plaza extra", s, nameOf(k), "From Pretoria the extra plaza is Diamond Hill", "map"); }
    }
  }
  if (r.commute && !it && /\btoll plazas?\b/i.test(text)) for (const s of sentences(text)) {
    const c = s.match(/\b(one|two|three|four) toll plazas?/i), n = g.legs.flatMap(l => l.items).filter(x => x.kind === "toll").length; if (c && WORDS[c[1].toLowerCase()] !== n) bad("toll count", s, c[0], `The guide lists ${n}`, "The guide's own plaza list");
  }

  /* Places that aren't near this trip */
  if (line) for (const p of found) {
    if (pos(p.key, line) != null || off(p.key, line) < 60) continue;
    const before = text.slice(0, p.at);
    if (/(?:towards?|for|to|on to|via|from|in|and|past|near|around|with)\s*(?:the )?$|^The N4 $|^Coming from Pretoria.*$|add (?:the )?$/.test(before) && /splits|turns|joins|inland|instead|Going on|On to|continues|carries on|carry on|Coming from|Heading|Some (?:go|stay)|further|adds?\b|either|alternative|Moria|gates|keep going|road (?:to|from)|Corridor|start in|Pretoria, (?:add|take)|Coming from/i.test(text)) continue;
    if (r.a.includes(p.key) || r.b.includes(p.key) || (p.key === "diamondhill" && /Pretoria/.test(text))) continue;
    if (/^For [^,]+, (?:take|go)/.test(sentences(text).find(x => x.includes(p.name)) || "")) continue;
    if (/^(Via|On to|Two)|\bvia\b/i.test(where) || /The N\d+ to|Going on to|, not /.test(text)) continue;
    bad("off route", text, p.name, `${p.name} is about ${Math.round(off(p.key, line))} km from this road`, "map");
  }

  /* Before, after, between */
  if (line && !isTitle) for (const s of sentences(text)) order(s, g, line, bad, turned, anchor, it, should);

  /* Which way: compass words, signs and roads */
  further(text, line, bad);
  for (const s of sentences(text)) { compass(s, line, bad, turned, anchor, isTitle); if (line) signs(s, g, line, bad, turned, anchor, it); roads(s, bad, line, r); }

  /* Up or down */
  if (line && it) for (const [k, top] of Object.entries(F.HILLS)) if (anchor === k) {
    const up = pos(top, line) != null ? pos(top, line) > pos(k, line) : null; if (up == null) continue;
    if (/\bdescent|\bdown (?:into|to)\b/i.test(text) && !/climb/i.test(text) && up) bad(turned ? "return wording" : "up or down", text, "Says it goes down", "It climbs in this direction", "map");
    if (/\bclimb\b/i.test(text) && !/descent|uphill/i.test(text) && !up) bad(turned ? "return wording" : "up or down", text, "Says it climbs", "It goes down in this direction", "map");
  }
  /* Provinces */
  const b = text.match(/between (.+?) and (?:the )?(.+?)(?:,|\.|$)/);
  if (b && anchor && F.BORDERS[anchor]) for (const x of [b[1], b[2]]) if (F.PROVINCES.includes(x) && !F.BORDERS[anchor].includes(x)) bad("province", text, x, "Between " + F.BORDERS[anchor].join(" and the "), "map");
  /* Halfway */
  if (line && /roughly halfway|about halfway/i.test(text) && !/between|to Durban/.test(text)) {
    const k = /^Roughly halfway/i.test(text) && anchor ? anchor : found.length ? found[found.length - 1].key : anchor, i = k && pos(k, line);
    if (i != null) { const [a, z] = [length(line.slice(0, i + 1)), length(line)]; if (a / z < .33 || a / z > .67) bad("halfway", text, `${nameOf(k)} is "halfway"`, `It's about ${Math.round(100 * a / z)}% of the way`, "map"); }
  }
  /* Distances inside a sentence */
  if (line) for (const s of sentences(text)) kms(s, g, line, bad, anchor);
}
const length = l => { let d = 0; for (let i = 1; i < l.length; i++) d += km(l[i - 1], l[i]); return d; };
/* "after Bloemfontein": how many plazas are still to come. */
function tollsPast(s, line, want) {
  const m = s.match(/\b(after|before) (.+)/); if (!m) return null;
  const p = places(m[2], line)[0]; if (!p) return null; const i = pos(p.key, line); if (i == null) return null;
  return want.filter(k => { const j = pos(k, line); return m[1] === "after" ? j > i : j < i; }).length;
}

function order(s, g, line, bad, turned, anchor, it, should) {
  if (/^(?:It|Traffic) (?:opens|gets|backs|builds|is)/.test(s)) return;
  const rule = turned ? "return wording" : "order", ps = places(s, line);
  const at = k => pos(k, line);
  /* first / last plaza */
  const fl = it && it.kind === "toll" && s.match(/\b(first|last) (N\d+ |mainline )*plaza/i);
  if (fl && anchor && should) {
    let want = should.map(x => x.key); const road = s.match(/(N\d+) plaza/); if (road) want = want.filter(k => P[k][3].split(" ").includes(road[1]));
    const right = fl[1].toLowerCase() === "first" ? want[0] : want[want.length - 1];
    if (want.includes(anchor) && right !== anchor) bad(rule, s, `${nameOf(anchor)} is "the ${fl[1].toLowerCase()} plaza"`, `The ${fl[1].toLowerCase()} is ${nameOf(right)}`);
  }
  /* before / past / after X, next to the thing the line is about */
  for (const m of s.matchAll(/\b(before|past|after|beyond)(?: you)?(?: (?:crossing|cross|turn(?:ing)? off at|join(?:ing)? it at|the climb over|the))* /gi)) {
    if (m.index === 0) continue;
    const p = ps.find(x => x.at === m.index + m[0].length); if (!p) continue;
    const lead = s.slice(0, m.index);
    // what is before/after it: the last place named earlier in the same clause, else the item itself
    const clause = lead.split(/[,;:(]/).pop(), prev = ps.filter(x => x.end <= m.index && x.at >= lead.length - clause.length).pop();
    if (/\b(?:traffic|leave|get|clear|road|stretch|section|drive|roads|miss|plan|stay|take|keep|left|continue|bypass|runs?|go)\b[^,]*$/i.test(clause) && !/just $/.test(lead) && !prev) continue;
    if (/(?:road|drive|stretch|N\d+|R\d+|traffic|stay|runs?|left)\b[^,;]*$/i.test(clause) && /past/i.test(m[1])) continue;
    const first = !prev && !anchor && /comes? (?:first|last|next)/.test(lead) ? ps.find(x => x.end <= m.index) : null;
    if (prev && /\band\b/.test(s.slice(prev.end, m.index)) && /roads?|stretch/.test(s.slice(prev.end, m.index))) continue;
    const a = first ? first.key : prev && !/(?:Orange|Vaal|Kei) River/.test(prev.name) ? prev.key : anchor; if (!a || a === p.key || tied(a, p.key)) continue;
    const [i, j] = [at(a), at(p.key)]; if (i == null || j == null || i === j) continue;
    const wantBefore = m[1].toLowerCase() === "before";
    if (wantBefore !== (i < j)) bad(rule, s, `${nameOf(a)} ${m[1].toLowerCase()} ${nameOf(p.key)}`, `${nameOf(a)} comes ${i < j ? "before" : "after"} ${nameOf(p.key)} on this trip`);
  }
  /* between X and Y */
  const b = s.match(/\bbetween (.+)/i);
  if (b) {
    const start = b.index + 8, two = ps.filter(x => x.at >= start).slice(0, 2);
    if (two.length === 2 && /^\W*(?:the )?$/.test(s.slice(start, two[0].at)) && / and (?:the )?$/.test(s.slice(two[0].end, two[1].at).replace(/\([^)]*\)/g, ""))) {
      const clause = s.slice(0, b.index).split(/[,;:]| then /).pop(), prev = ps.filter(x => x.end <= b.index && x.at >= b.index - clause.length).pop(); if (!prev && clause.length < b.index && /[a-z]{4}/.test(clause)) return;
      const a = prev ? prev.key : anchor;
      const [i, x, y] = [a && at(a), at(two[0].key), at(two[1].key)];
      if (a && i != null && x != null && y != null && a !== two[0].key && a !== two[1].key) {
        const lo = Math.min(x, y), hi = Math.max(x, y);
        if ((i < lo && !tied(a, line[lo])) || (i > hi && !tied(a, line[hi]))) bad("order", s, `${nameOf(a)} between ${two[0].name} and ${two[1].name}`, `Going this way, ${nameOf(a)} comes ${i < lo ? "before both" : "after both"}`);
      }
    }
  }
  const row = s.match(/\bbetween ([A-Z][\w' ]+), ([A-Z][\w' ]+) and ([A-Z][\w' ]+)/);
  if (row) { const ks = ps.filter(x => x.at >= row.index).slice(0, 3).map(x => x.key), i = ks.map(at); if (ks.length === 3 && !i.includes(null) && (i[1] - i[0]) * (i[2] - i[1]) < 0) bad("order", s, listOf(ks), listOf(ks.slice().sort((x, y) => at(x) - at(y)))); }
  /* via A, B and C */
  const via = s.match(/\bvia (.+)/);
  if (via && !it) {
    const ks = ps.filter(x => x.at >= via.index && at(x.key) != null).map(x => x.key), idx = ks.map(at);
    if (idx.some((x, i) => i && x < idx[i - 1] && !tied(ks[i], ks[i - 1]))) bad(rule, s, listOf(ks), listOf(ks.slice().sort((x, y) => at(x) - at(y))));
  }
}

const WAY = { north: [1, 0], south: [-1, 0], east: [0, 1], west: [0, -1], northbound: [1, 0], southbound: [-1, 0] };
function dir(a, b) { return [P[b][1] - P[a][1], (P[b][2] - P[a][2]) * Math.cos(rad(P[a][1]))]; }
const against = (w, [dy, dx]) => { const [y, x] = WAY[w], along = dy * y + dx * x, size = Math.hypot(dy, dx); return size > 0 && along / size < -.25; };
function further(s, line, bad) {
  const ps = places(s, line), m = s.match(/near ([A-Z][a-z]+), further (east|west|north|south)/); if (!m) return;
  const b = ps.find(x => x.name === m[1]), a = ps.find(x => b && x.key !== b.key && x.at < b.at);
  if (a && against(m[2], dir(a.key, b.key))) bad("compass", s, m[0], `${b.name} is on the other side of ${a.name}`);
}
function compass(s, line, bad, turned, anchor, isTitle) {
  const ps = places(s, line);
  /* "north of X": where the thing itself lies */
  for (const m of s.matchAll(/\b(north|south|east|west)(?:ern side)? of /gi)) {
    const p = ps.find(x => x.at === m.index + m[0].length || x.at === m.index + m[0].length + 4); if (!p) continue;
    const lead = s.slice(0, m.index), prev = ps.filter(x => x.end <= m.index).pop();
    const next = /^(North|South|East|West)/.test(m[0]) ? ps.find(x => x.at > p.end) : null, a = next ? next.key : prev ? prev.key : anchor;
    if (!a || a === p.key || km(a, p.key) < 2) continue;
    if (against(m[1].toLowerCase(), dir(p.key, a))) bad("compass", s, `${nameOf(a)} ${m[1].toLowerCase()} of ${p.name}`, `It's on the other side of ${p.name}`);
  }
  /* "N1 north towards X", "further west" */
  for (const m of s.matchAll(/\b([NRM]\d+)(?: \([^)]*\))?(?: road)? (north|south|east|west)\b(?! of| Coast)(.*)/gi)) {
    const p = ps.find(x => x.at > m.index); if (!p) continue;
    if (!/^(?: (?:towards?|to|for|out|past|via|from \w+ to|\()| (?:signs|side))?\s*(?:the )?/i.test(m[3])) continue;
    const gap = s.slice(m.index + m[0].length - m[3].length, p.at); if (!/^(?: (?:signs|side))?\s*(?:towards?|to|for|via|past|out past|into|from \w+ to|\()?\s*(?:the )?$/i.test(gap)) continue;
    const prev = ps.filter(x => x.end <= m.index).pop();
    const from = (prev && prev.key) || (anchor && anchor !== p.key ? anchor : null) || nearestOn(m[1], p.key, line);
    if (!from || from === p.key) continue;
    if (against(m[2].toLowerCase(), dir(from, p.key))) bad(turned ? "return wording" : "compass", s, `${m[1]} ${m[2]} to ${p.name}`, `${p.name} is the other way from ${nameOf(from)}`);
  }
  if (/\bruns\b/.test(s) && anchor) for (const m of s.matchAll(/\b(north|south|east|west) to ([A-Z][\w' ]+?)(?=,| and|\.|$)/g)) { const p = ps.find(x => x.at === m.index + m[1].length + 4); if (p && p.key !== anchor && against(m[1], dir(anchor, p.key))) bad("compass", s, m[0], `${p.name} is the other way from ${nameOf(anchor)}`); }
  /* Heading out of the start town */
  const head = line && s.match(/^(?:From \w+, )?[Hh]ead (east|west|north|south) on the ([NR]\d+)/);
  if (head) { const next = line.find((k, i) => i && P[k][3].split(" ").includes(head[2]) && km(line[0], k) > 15); if (next && against(head[1], dir(line[0], next))) bad(turned ? "return wording" : "compass", s, head[0], `The ${head[2]} to ${nameOf(next)} goes the other way`); }
}
/* A stop on this trip that shares the road, just before the one named. */
function nearestOn(road, k, line) {
  if (!line) return null; const j = pos(k, line);
  const on = line.filter((x, i) => P[x][3].split(" ").includes(road.toUpperCase()) && x !== k && km(x, k) > 5);
  if (j != null) { const before = on.filter(x => line.indexOf(x) < j); return before.length ? before[before.length - 1] : null; }
  return on[0] || null;
}

/* "Follow the signs for X", "take the N1 towards X": X has to be ahead. */
function signs(s, g, line, bad, turned, anchor, it) {
  const ps = places(s, line), here = anchor ? pos(anchor, line) : null;
  for (const m of s.matchAll(/\b(?:[Ff]ollow|[Tt]ake|[Jj]oin|[Hh]ead|[Ss]tay on|[Cc]arry on|[Ll]eave)\b[^.;]*?\b(?:signs? (?:east |west |north |south )?(?:for|towards)|towards|for)\b ?(.*)/g)) {
    const start = s.length - m[1].length, p = ps.find(x => x.at >= start && x.at - start < 40); if (!p) continue;
    if (/\bif\b|instead|, not $|unless/.test(s.slice(0, p.at)) && !/instead of carrying/.test(s)) continue;
    const road = P[p.key][3];
    const j = pos(p.key, line);
    if (j == null) { if (!anchor && !/N\d|R\d|sign/.test(s)) continue; if (off(p.key, line) > (/ollow the (?:[NR]\d+ )?(?:\w+ )?signs for/.test(m[0]) ? 8 : 30) && !/splits|either|other|keep going|carry on for/.test(s)) bad(turned ? "return wording" : "signs", s, `Follow signs for ${p.name}`, `${p.name} isn't on this trip`); continue; }
    // where is the driver when they read this?
    const from = here != null ? here : (() => { const prev = ps.filter(x => x.end <= start && x.key !== p.key && !/(?:For|for|to) (?:the )?$/.test(s.slice(0, x.at))).pop(); if (prev && pos(prev.key, line) != null) return pos(prev.key, line); const e = places(it ? it.leg : "", line)[0]; return e ? pos(e.key, line) : null; })();
    if (from != null && j < from && !tied(p.key, line[from])) bad(turned ? "return wording" : "signs", s, `Go towards ${p.name}`, `${p.name} is behind the driver here`);
  }
  /* "Leave the N3 at Howick for the R617": the road has to start there */
  const lv = s.match(/\b[Ll]eave the ([NR]\d+)(?: at (?:the )?| for )/), tk = s.match(/[Tt]ake the ([A-Z][\w' ]+?) off-ramp for the ([NR]\d+)/);
  if (lv) { const rest = s.slice(lv.index + lv[0].length), p = ps.find(x => x.at >= lv.index + lv[0].length && x.at < lv.index + lv[0].length + 3), to = rest.match(/\b(?:for|follow|take)\b[^.]*?\b([NR]\d+)\b/);
    if (p) { const rs = P[p.key][3].split(" "); if (!rs.includes(lv[1])) bad("road", s, `${lv[1]} at ${p.name}`, `${p.name} is on the ${rs.join(", ")}`); if (to && !rs.includes(to[1])) bad("road", s, `${to[1]} from ${p.name}`, `The ${to[1]} doesn't start at ${p.name} (${rs.join(", ")})`); } }
  if (tk) { const p = ps[0]; if (p && !P[p.key][3].split(" ").includes(tk[2])) bad("road", s, `${tk[2]} from ${p.name}`, `${p.name} is on the ${P[p.key][3]}`); }
  /* "At X the N2 turns inland towards Y", "At X the N18 splits off towards Y" */
  const sp = s.match(/\b[Aa]t ([A-Z][\w' ]+?),? the ([NR]\d+) (?:turns|splits)[^.]*? towards ([A-Z][\w' ]+)/);
  if (sp) { const p = ps[ps.length - 1]; if (p && !P[p.key][3].split(" ").includes(sp[2])) bad("road", s, `${sp[2]} to ${p.name}`, `${p.name} is on the ${P[p.key][3].split(" ").join(", ")}`); }
  const ex = s.match(/\bwhere the ([NR]\d+) splits off towards ([A-Z][\w' ]+)/); if (ex) { const p = ps[ps.length - 1]; if (p && !P[p.key][3].split(" ").includes(ex[1])) bad("road", s, `${ex[1]} to ${p.name}`, `${p.name} is on the ${P[p.key][3].split(" ").join(", ")}`); }
}

const KNOWN_ROADS = new Set(("N1 N2 N3 N4 N5 N6 N7 N8 N9 N10 N11 N12 N14 N17 N18 R21 R22 R24 R26 R27 R33 R34 R36 R37 R40 R43 R44 R45 R55 R56 R59 R61 R68 R74 R101 R102 R103 R104 R300 R302 R304 R310 R315 R394 R511 R512 R532 R539 R540 R554 R556 R565 R600 R602 R616 R617 R618 R620 R711 R712 " +
  "R360 R538 " +
  "M1 M2 M3 M4 M5 M7 M10 M12 M13 M14 M17 M18 M35 M41 M47 M48 M58 M70").split(" "));
/* "Carry about R350", "R350 in cash": an amount, not a road. Never after "the", or in brackets. */
const isMoney = (s, m, r) => { const pre = s.slice(0, m.index), post = s.slice(m.index + m[1].length);
  if (/(?:\b(?:the|join|onto|via) |\()$/i.test(pre)) return false;
  if (/\b(?:pays?|fee|costs?)(?: (?:is|of|a car|you))?(?: (?:about|around))? $/i.test(pre)) return true;
  if (KNOWN_ROADS.has(m[1]) || r.roads.includes(m[1])) return false;
  return /\b(?:carry|have|budget|keep|need|spend|bring|save|another|extra)(?: (?:about|around|at least|up to|roughly))? $/i.test(pre) || /^ (?:in cash|cash|ready|notes?)\b/.test(post) ||
    /\b(?:fuel|petrol|diesel|tolls?|cash)\b/i.test(s) && /\b(?:about|around|roughly|expect|aside|take|to|is)(?: (?:about|around))? $/i.test(pre); };
const BESIDE_FEE = /^(?: (?:toll|mainline|ramp|gate|plaza|fee))*(?: near [A-Z][A-Za-z]+(?: [A-Z][a-z]+)*| if you go past Port Shepstone)?(?: for a car)?(?: is| (?:now |will )?costs?|:|,? (?:you|a car) pays?| charges)?(?: you| a car)?(?: about| around)? ?\(?$/;
/* What a plaza may cost on this trip. Two amounts where sources disagree (Oribi, for trips that turn inland). */
const feesHere = (k, should) => { const x = (should || []).find(y => y.key === k); return x ? [x.fee, x.was || x.fee] : [FEES[k]]; };
/* Road numbers: do they exist, and do they go where the line says? */
function roads(s, bad, line, r) {
  const ps = places(s, line);
  for (const m of s.matchAll(/\b([NRM]\d{1,3})\b(?!\.\d)/g)) {
    if (/^R\d+$/.test(m[1]) && isMoney(s, m, r)) continue;
    if (!KNOWN_ROADS.has(m[1])) { if (r.roads.includes(m[1])) continue; bad("road", s, m[1], `Not a road the checker knows. ${r.roads.length ? "This guide's roads: " + r.roads.join(", ") : ""}`, "map", r.roads.includes(m[1]) ? "check" : "wrong"); continue; }
    if (/^M/.test(m[1])) continue;
    // "the N9 to Middelburg", "N10 via Cradock", "Long Tom Pass (R37)"
    const rest = s.slice(m.index + m[1].length), t = rest.match(/^(?:(?: (?:north|south|east|west|road|scenic))? (?:to|via|through) | from )(?:the )?/);
    let p = t && ps.find(x => x.at === m.index + m[1].length + t[0].length);
    if (!p && s[m.index - 1] === "(") p = ps.filter(x => x.end <= m.index && m.index - x.end < 3).pop();
    if (/from the $/.test(s.slice(0, m.index))) continue;
    if (p && P[p.key][3] && !P[p.key][3].split(" ").includes(m[1]) && !/^(joburg|durban|capetown|pretoria)$/.test(p.key)) {
      // fine if the road joins this trip somewhere and only leads towards the place
      const reach = line && line.some((k, i) => P[k][3].split(" ").includes(m[1])) && km(p.key, line.slice().sort((x, y) => (P[x][3].split(" ").includes(m[1]) ? km(x, p.key) : 1e4) - (P[y][3].split(" ").includes(m[1]) ? km(y, p.key) : 1e4))[0]) < 60;
      const pair = s.slice(0, m.index).match(/\b([NR]\d+) and $/); if (pair && P[p.key][3].split(" ").includes(pair[1])) continue;
      if (!reach || /via|through/.test(t ? t[0] : "") || !t) bad("road", s, `${m[1]} at ${p.name}`, `${p.name} is on the ${P[p.key][3].split(" ").join(", ")}`, "map", "check");
    }
  }
}

function kms(s, g, line, bad, anchor) {
  for (const m of s.matchAll(/\b(?:[Aa]bout |[Rr]oughly )?([\d,]+) km\b/g)) {
    const n = +m[1].replace(",", ""), ps = places(s, line);
    if (/queues?|jams?/i.test(s)) continue;
    if (/^About [\d,]+ km on the/.test(s) && !anchor) { if (Math.abs(n - g.distanceKm) / g.distanceKm > .05) bad("distance", s, m[0], `The guide's own distance is ${g.distanceKm} km`, "The guide itself"); continue; }
    const p = ps.filter(x => x.end <= m.index).pop() || null, q = ps.find(x => x.at > m.index);
    let a = null, b = null;
    if (q && /^[\d,]* ?km (?:from|to|before|past|after)(?: you cross)?(?: the)? $/.test(s.slice(s.indexOf(m[1], m.index), q.at))) { b = q.key; a = p && p.key !== q.key ? p.key : anchor; }
    else if (/further|to St Lucia/.test(s) && p) { a = anchor && anchor !== p.key ? anchor : null; b = p.key; if (!a && ps.length) a = pos("mtubatuba", line) != null ? "mtubatuba" : null; }
    else if (/^About/.test(s) && anchor) { const e = places(g.legs.find(l => l.items.some(i => i.detail && i.detail.includes(s))) ? g.legs.find(l => l.items.some(i => i.detail && i.detail.includes(s))).name : "", line); const title = places(g.legs.flatMap(l => l.items).find(i => i.detail && i.detail.includes(s))?.title || "", line); const two = title.length > 1 ? title : e; if (two.length > 1) { a = two[0].key; b = two[two.length - 1].key; } }
    if (!a || !b || a === b) continue;
    const d = km(a, b); if (d < 5) continue;
    if (n < d * .85 || n > d * 1.7) bad("distance", s, `${m[0]} between ${nameOf(a)} and ${nameOf(b)}`, `About ${Math.round(d * 1.15)} km`);
  }
}

/* The same sentence in two guides, with only a number or a name different. */
function doubles(ROUTES, found) {
  const all = [];
  for (const r of ROUTES) for (const [where, t] of [["Summary", r.summary], ...r.before.map(x => ["Before you leave", x]), ...(r.when || []).map(x => ["When to drive", x]), ...r.legs.flatMap(l => l.items.map(i => [i.title, i.detail || ""]))])
    for (const s of sentences(t)) for (const m of s.matchAll(/(?:before|after|by) (\d\d?:\d\d)( on (?:a )?\w+)?/g)) all.push({ r, where, t, s, time: m[1], day: (m[2] || "").replace(/ on (a )?/, "") });
  for (const a of all) for (const b of all) if (a !== b && a.r === b.r && a.day && a.day === b.day && a.time !== b.time && /^Leave/.test(a.s) && /^Leave/.test(b.s) && a.s < b.s)
    found.push({ guide: a.r.id, page: a.r.title, returned: false, rule: "two answers", where: a.where + " / " + b.where, line: a.t, other: b.t, says: `"${a.time}" in one place and "${b.time}" in another (${a.day})`, right: "One of the two is wrong", source: "The guide itself", sure: "wrong" });
}

/* How a line on a return page is remembered in known-returns.json. Without its amounts, so new toll fees in March don't look like new mistakes. */
const returnKey = f => `${f.guide} | ${f.line.replace(/R\d+\.\d\d/g, "R..")}`;

module.exports = { returnKey, check, load, spine, facing, plazasOn };

if (require.main === module) {
  const args = process.argv.slice(2), json = args.includes("--json"), file = args.find(a => !a.startsWith("--")) || path.join(__dirname, "..", "hamba-kahle-roads 2", "routes.js");
  const { found, skipped } = check(load(fs.readFileSync(file, "utf8")));
  if (new Date() >= new Date(F.FEES_UNTIL)) console.error(`The toll fees in facts.js ran out on ${F.FEES_UNTIL}. Put in SANRAL's new list before you trust the toll results.`);
  if (new Date() >= new Date(`${FIXED.schools.close[2] + 1}-02-01`)) console.error("The December school dates in facts.js are last year's, so they aren't checked. Put in the new ones.");
  if (json) { console.log(JSON.stringify({ found, skipped }, null, 1)); process.exit(0); }
  const known = found.filter(f => f.rule === "return wording"), rest = found.filter(f => f.rule !== "return wording");
  for (const f of rest) console.log(`[${f.sure === "wrong" ? "WRONG" : "CHECK"}] ${f.page} · ${f.where}\n   line:  ${f.line}\n   says:  ${f.says}\n   map:   ${f.right}\n   from:  ${f.source}\n`);
  console.log(`${rest.length} lines to look at. ${known.length} more on ${new Set(known.map(f => f.page)).size} return pages that are still written the other way round (add --returns to list them).`);
  if (args.includes("--returns")) for (const f of known) console.log(`  ${f.page} · ${f.where}: ${f.says}. ${f.right}\n     ${f.line}`);
  if (skipped.length) console.log(`Not on the checker's map, so only partly checked: ${skipped.join(", ")}`);
}
