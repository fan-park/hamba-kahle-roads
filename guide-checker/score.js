/* Scores the checker. It doesn't know how the checker works: it plants one mistake at a time in a copy held in memory,
   and counts it as caught only when the checker says something new about that exact line (or that plaza, total or distance).
     node score.js practice|exam|both <routes.js>     the 118 planted first (both = all of them, once the exam had been sat)
     node score.js final <routes.js of PR 10, all groups on>     the 48 planted afterwards
   add --misses or --alarms to list them */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { check, load, facing } = require("./check"), { plant } = require("./plant"), split = require("./split.json");
const args = process.argv.slice(2), set = args[0], file = args.slice(1).find(a => !a.startsWith("--"));
const sha = f => crypto.createHash("sha256").update(fs.readFileSync(path.join(__dirname, f))).digest("hex");
if (sha("planted.js") !== split.planted_sha256 || sha("planted2.js") !== split.planted2_sha256) throw new Error("The planted mistakes changed after they were set aside");
const todo = set === "final" ? require("./planted2") : require("./planted").filter(m => set === "both" || split[set].includes(m.id));
const src = fs.readFileSync(file, "utf8"), clean = load(src), before = check(clean).found;
const key = f => [f.guide, f.returned, f.rule, f.where, f.line, f.says, f.right].join("|"), old = new Set(before.map(key));
/* Every line on every page, with the heading it sits under, so the same words in two places aren't mixed up. */
const lines = d => { const out = new Map(); for (const r of d.HKR_ROUTES) for (const b of [false, true]) { const g = facing(r, b), add = (w, t) => t && out.set([r.id, b, w, t].join("|"), { guide: r.id, text: t });
  add("", g.route); add("", g.summary); g.before.forEach(t => add("", t)); (g.when || []).forEach(t => add("", t)); g.legs.forEach(l => l.items.forEach(i => { add(i.title, i.title); add(i.title, i.detail); add(i.title, i.title + ": " + i.fee); add(i.title, i.fee); })); } return out; };
const cleanLines = lines(clean), whole = new Set(["fee", "total", "plaza missing", "plaza extra", "distance", "time", "order"]);
const near = (a, b) => a && b && (a.includes(b) || b.includes(a));
const tally = {}, misses = []; let caught = 0;
for (const m of todo) {
  let hit = null; const guide = m.where.replace(/^\w+:/, "");
  const planted = plant(src, m); // stops here if the line isn't in this routes.js, so it's never counted as caught
  try {
    const bad = load(planted), changed = [...lines(bad)].filter(([k]) => !cleanLines.has(k)).map(x => x[1]);
    const fresh = check(bad, m.where === "fees" ? null : guide).found.filter(f => !old.has(key(f)));
    hit = fresh.find(f => changed.some(c => c.guide === f.guide && (near(c.text, f.line) || near(c.text, f.other)))) ||
      fresh.find(f => (m.where === "fees" || f.guide === guide) && whole.has(f.rule) && ["toll", "plaza", "distance"].includes(m.kind));
  } catch (e) { hit = { rule: "routes.js no longer loads" }; }
  const t = tally[m.kind] = tally[m.kind] || [0, 0]; t[1]++;
  if (hit) { t[0]++; caught++; } else misses.push(m);
}
console.log(`${set}: ${caught} of ${todo.length} caught (${Math.round(100 * caught / todo.length)}%)  ` + Object.entries(tally).map(([k, [a, b]]) => `${k} ${a}/${b}`).join(", "));
/* False alarms: what it says about the pages with nothing planted, less the ones looked up and found to be real (known.json). */
const FIXED_SINCE = [ // real mistakes on the 26 December copy that have been fixed on the site
  { guide: "dundee-durban", rule: "fee", line: "Ladysmith (N11) ramp toll" }, { guide: "dundee-durban", rule: "total", line: "Tolls R148.50" },
  { guide: "durban-southcoast", rule: "plaza missing", line: "Oribi" }, { guide: "joburg-southcoast", rule: "plaza missing", line: "Oribi" }];
const real = [...JSON.parse(fs.readFileSync(path.join(__dirname, "known.json"), "utf8")), ...FIXED_SINCE];
const spots = new Map(); for (const f of before) if (f.rule !== "return wording") spots.set([f.guide, f.rule, f.line].join("|"), f);
const wrong = [...spots.values()].filter(f => !real.some(x => x.guide === f.guide && x.rule === f.rule && f.line.includes(x.line) && (!x.sure || x.sure === f.sure)));
console.log(`nothing planted: ${spots.size} lines flagged, ${spots.size - wrong.length} real, ${wrong.length} false alarms`);
if (args.includes("--alarms")) for (const f of wrong) console.log(`  FALSE? ${f.guide}${f.returned ? " (return)" : ""} [${f.rule}] ${f.says} -> ${f.right}\n         ${f.line}`);
if (args.includes("--misses")) for (const m of misses) console.log(`  MISSED #${m.id} ${m.where} [${m.kind}] ${m.find.slice(0, 90)}  =>  ${m.wrong.slice(0, 110)}`);
