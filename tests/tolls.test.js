const test = require("node:test"), assert = require("node:assert/strict");
const { read, htmlIn, loadData, guideParts, textOf, all, first } = require("./helpers");

const data = loadData(), ROUTES = data.HKR_ROUTES;
const cents = s => Math.round(Number(String(s).replace(/[^\d.]/g, "")) * 100);
const rand = c => "R" + (c / 100).toFixed(2);
const amounts = s => (s.match(/R\d+\.\d\d/g) || []).map(cents);
const short = name => name.replace(/ Toll Plaza$/, "");
const add = list => list.reduce((a, b) => a + b, 0);

/* What each plaza costs, taken from the guides. */
const FEE = {};
for (const r of ROUTES) for (const l of r.legs) for (const it of l.items) {
  if (it.kind === "toll" && /^R\d+\.\d\d$/.test(it.fee || "")) FEE[short(it.title)] = cents(it.fee);
}
/* Lines in the guides that stand for several plazas at once. */
const GROUPS = { "Three N1 toll plazas": ["Grasmere", "Vaal", "Verkeerdevlei"] };
/* Shown on the guide, but only paid by drivers who use that ramp, so not in the total. */
const OPTIONAL = { "durban-ballito": ["King Shaka ramp toll"], "umhlanga-ballito": ["King Shaka ramp toll"] };

const tollItems = r => r.legs.flatMap(l => l.items).filter(it => it.kind === "toll");
const plazasOn = r => tollItems(r).flatMap(it => GROUPS[it.title] || [short(it.title)]).filter(p => !(OPTIONAL[r.id] || []).includes(p));

const tollPages = htmlIn("tolls").filter(f => !f.endsWith("index.html")).map(file => {
  const html = read(file);
  const rows = all(html, /<tr>(<td>[\s\S]*?)<\/tr>/g).map(tr => all(tr, /<td[^>]*>([\s\S]*?)<\/td>/g).map(textOf));
  return { file, html, slug: file.slice(6, -5), rows: rows.map(([plaza, , fee, running]) => ({ plaza, fee: cents(fee), running: cents(running) })) };
});

test("each guide's toll total is the sum of its plazas", () => {
  for (const r of ROUTES) if (r.tollTotal) {
    const plazas = plazasOn(r);
    for (const p of plazas) assert.ok(FEE[p], `${r.id}: no fee for "${p}"`);
    assert.equal(rand(cents(r.tollTotal)), rand(add(plazas.map(p => FEE[p]))), `${r.id}: TOTALS in routes.js doesn't match ${plazas.join(" + ")}`);
  }
});

test("a guide with toll plazas shows a total, unless it depends on the exit", () => {
  // These have tolls that depend on the road or the exit you pick, so they show no total on purpose.
  const depends = ["joburg-suncity", "durban-southcoast", "joburg-southcoast", "durban-portedward", "durban-portstjohns"];
  assert.deepEqual(ROUTES.filter(r => tollItems(r).length && !r.tollTotal).map(r => r.id).sort(), depends.sort());
});

test("every named toll plaza in a guide has a fee, and fees typed as text match the fee list", () => {
  for (const r of ROUTES) for (const it of tollItems(r)) {
    if (/Toll Plaza$/.test(it.title)) assert.ok(it.fee, `${r.id}: "${it.title}" has no fee. Is it spelt as in FEES?`);
    if (GROUPS[it.title]) assert.equal(rand(amounts(it.fee)[0]), rand(add(GROUPS[it.title].map(p => FEE[p]))), `TEXT for "${it.title}" in routes.js is out of date`);
    for (const [, name, fee] of (it.fee || "").matchAll(/([A-Z][A-Za-z ]+?)[ \u00a0](R\d+\.\d\d)/g)) if (FEE[name]) assert.equal(fee, rand(FEE[name]), `TEXT for "${it.title}" has an old ${name} fee`);
  }
});

test("quick answers name the plazas, and the same total as the top of the guide", () => {
  for (const file of htmlIn("guides")) {
    const g = guideParts(read(file)), top = g.facts.find(f => f.startsWith("Tolls "));
    const toll = textOf(g.quickAnswers).match(/(R[\d.]+) for a car one way \(2026 fees\)(, at (\d+) toll plazas?: ([^.]+))?/);
    assert.equal(!!toll, !!top, `${file}: only one of the two shows a toll total`);
    if (!toll) continue;
    assert.equal(amounts(toll[1])[0], amounts(top)[0], file);
    if (!toll[2]) { assert.ok(g.sections.some(s => s.items.some(i => i.includes("Three N1 toll plazas"))), `${file}: the plaza list disappeared, so the total and the plazas disagree`); continue; }
    const named = toll[4].split(/, | and /);
    assert.equal(named.length, +toll[3], file);
    assert.equal(rand(add(named.map(n => FEE[n]))), rand(amounts(top)[0]), `${file}: ${named.join(" + ")}`);
  }
});

test("the number of toll plazas in the wording matches the plazas listed", () => {
  const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 };
  let checked = 0;
  for (const r of ROUTES) if (r.tollTotal) for (const line of [r.summary, ...r.before, ...(r.back ? [r.back.summary, ...r.back.before] : [])]) {
    const m = (line || "").match(/\b(one|two|three|four|five|six|seven) (?:mainline )?toll plazas?\b/i);
    if (m) { checked++; assert.equal(WORDS[m[1].toLowerCase()], plazasOn(r).length, `${r.id}: "${line}"`); }
  }
  assert.ok(checked > 8, "This test no longer finds the wording it checks");
});

test("guides that say there are no tolls list none", () => {
  for (const r of ROUTES) if ([r.summary, ...r.before].some(t => /^No toll|\bNo tolls (on|and)\b/.test(t))) {
    assert.ok(!r.tollTotal && !tollItems(r).length, `${r.id} says there are no tolls but lists one`);
  }
});

test("toll pages add up, and use the same fees as the guides", () => {
  assert.deepEqual(tollPages.map(p => p.slug).sort(), Object.keys(data.HKR_TOLL_PAGES).sort());
  for (const p of tollPages) {
    let sum = 0;
    assert.ok(p.rows.length >= 4, `Couldn't read the table in ${p.file}`);
    for (const row of p.rows) {
      assert.equal(row.fee, FEE[row.plaza], `${p.file}: ${row.plaza}`);
      assert.equal(row.running, sum += row.fee, `${p.file}: running total at ${row.plaza}`);
    }
    assert.equal(textOf(first(p.html, /<p class="toll-total"><b>([\s\S]*?)<\/b>/)), `${p.rows.length} toll plazas · ${rand(sum)}`, p.file);
  }
});

test("amounts typed into toll page titles and notes are still right", () => {
  for (const p of tollPages) {
    const running = p.rows.map(r => r.running), total = running.at(-1), names = p.rows.map(r => r.plaza);
    const title = amounts(first(p.html, /<title>([\s\S]*?)<\/title>/));
    assert.equal(title.at(-1), total, `${p.file}: the title that shows in Google has the wrong total`);
    for (const a of title) assert.ok(running.includes(a), `${p.file}: ${rand(a)} in the title isn't a total from the table`);
    // Notes and answers: "(Middelburg and Machado) is R210.00", or "R210.00 ... at the Middelburg and Machado plazas".
    const body = p.html.slice(p.html.indexOf("</table>"), p.html.indexOf("Route guides on the"));
    for (const line of [...all(body, /<li>([\s\S]*?)<\/li>/g), ...all(body, /<p>([\s\S]*?)<\/p>/g)].map(textOf)) {
      const list = line.match(/\(([^)]*)\) is R/) || line.match(/at the (.+?) plazas/), found = amounts(line);
      if (list) {
        const named = names.filter(n => list[1].includes(n));
        assert.ok(named.length, `${p.file}: "${line}"`);
        assert.equal(rand(found[0]), rand(add(p.rows.filter(r => named.includes(r.plaza)).map(r => r.fee))), `${p.file}: "${line}"`);
      } else for (const a of found) assert.ok(running.includes(a) || a === total * 2, `${p.file}: ${rand(a)} doesn't match the table in "${line}"`);
    }
  }
});

test("a guide and the toll page for its road agree", () => {
  const whole = { "durban-joburg": "n3", "joburg-capetown": "n1-toll-fees-johannesburg", "joburg-beitbridge": "n1-toll-fees-pretoria", "pretoria-kruger": "n4" };
  for (const [id, start] of Object.entries(whole)) {
    const page = tollPages.find(p => p.slug.startsWith(start)), r = ROUTES.find(x => x.id === id);
    assert.equal(rand(cents(r.tollTotal)), rand(page.rows.at(-1).running), `${id} and ${page.file}`);
  }
  // The guide's "every toll gate" link must lead to a page that lists at least one of its plazas.
  for (const p of tollPages) for (const id of data.HKR_TOLL_PAGES[p.slug].guides) {
    const on = plazasOn(ROUTES.find(r => r.id === id));
    assert.ok(on.some(n => p.rows.some(r => r.plaza === n)), `${id} is listed on ${p.file} but shares no plaza with it`);
  }
  const index = read("tolls/index.html");
  for (const p of tollPages) assert.ok(textOf(index).includes(`${p.rows.length} plazas, ${rand(p.rows.at(-1).running)}`), `tolls/index.html is out of step with ${p.file}`);
});

test("the toll overview shows the right total for Jeffreys Bay and for the nearer towns", () => {
  const index = read("tolls/index.html"), row = href => textOf(first(index, new RegExp(`<a href="${href}">([\\s\\S]*?)</a>`)) || "");
  const jbay = ROUTES.find(x => x.id === "joburg-jbay");
  assert.ok(row("guides/jeffreys-bay-to-johannesburg").includes(`${plazasOn(jbay).length} plazas on the N1, ${jbay.tollTotal}`));
  const near = [["n1-toll-fees-pretoria-to-polokwane-and-beitbridge", "Polokwane", ["Pumulani", "Carousel", "Kranskop", "Nyl"]], ["n4-toll-fees-pretoria-to-mbombela-and-kruger", "Mbombela", ["Diamond Hill", "Middelburg", "Machado"]]];
  assert.ok(row("tolls/n4-toll-fees-pretoria-to-mbombela-and-kruger").includes(`${ROUTES.find(x => x.id === "pretoria-kruger").tollTotal} to Kruger (Malelane)`), "Kruger's total differs from its guide");
  for (const [slug, town, plazas] of near) assert.ok(row(`tolls/${slug}`).includes(`${plazas.length} plazas, ${rand(add(plazas.map(p => FEE[p])))} to ${town}`), `${town}: ${row(`tolls/${slug}`)}`);
});

test("toll mistakes fixed on 26 December 2026 stay fixed", () => {
  const page = f => textOf(read(`guides/${f}.html`));
  // The N11 at Ladysmith uses the Bergville ramp. It was given the Tugela East ramp's fee, which is much higher.
  assert.ok(FEE["Ladysmith (N11) ramp toll"] < FEE.Mariannhill * 2.5, "The Ladysmith (N11) ramp fee looks like another ramp's");
  const dundee = rand(FEE["Ladysmith (N11) ramp toll"] + FEE.Mooi + FEE.Mariannhill);
  for (const f of ["dundee-to-durban", "durban-to-dundee"]) assert.ok(page(f).includes(`${dundee} for a car one way`), `${f}: the toll total should be ${dundee}`);
  for (const f of ["durban-to-margate-south-coast", "margate-south-coast-to-durban", "johannesburg-to-margate-south-coast", "margate-south-coast-to-johannesburg"]) {
    assert.match(page(f).replace(rand(FEE.Oribi), "FEE"), /Going past Port Shepstone\? Have a card or cash for the Oribi toll plaza \(FEE for a car\)|the Oribi plaza if you go past Port Shepstone \(FEE for a car\)/, `${f}: only trips past Port Shepstone pay ${rand(FEE.Oribi)} at the Oribi plaza`);
  }
  // Going to Joburg, all three plazas come after Bloemfontein.
  for (const f of htmlIn("guides").filter(f => f.endsWith("-to-johannesburg.html"))) assert.doesNotMatch(textOf(read(f)), /no tolls after Bloemfontein/, f);
});
