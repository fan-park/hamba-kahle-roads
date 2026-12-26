/* Runs with the other tests (node --test). Fails when a guide says something the checker thinks is wrong and nobody has looked at yet.
   known.json holds the lines already looked at. Take a line out once it's fixed.
   known-returns.json holds the lines on return pages still written the other way round. "node guide-checker/save-returns.js" takes out the fixed ones. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const { check, load, returnKey } = require("./check"), { FEES, FEES_UNTIL, FIXED } = require("./facts"), known = require("./known.json"), returns = new Set(require("./known-returns.json"));
const src = fs.readFileSync(path.join(__dirname, "..", "hamba-kahle-roads 2", "routes.js"), "utf8");
const fresh = (data, only) => check(typeof data === "string" ? load(data) : data, only).found.filter(f => f.rule === "return wording"
  ? !returns.has(returnKey(f))
  : !known.some(k => k.guide === f.guide && k.rule === f.rule && f.line.includes(k.line) && (!k.sure || k.sure === f.sure)));
const show = f => `${f.page}, ${f.where}: "${f.line}" says ${f.says}. ${f.right}`;

test("no new mistakes in the guides", () => assert.deepEqual(fresh(src).map(show), []));

test("the checker's toll fees are still this year's", () => {
  assert.ok(new Date() < new Date(FEES_UNTIL), `The fees in guide-checker/facts.js ran out on ${FEES_UNTIL}. Put in SANRAL's new list, and move FEES_UNTIL on a year.`);
});

test("the checker's December school dates are this year's", () => {
  const year = FIXED.schools.close[2] + 1;
  assert.ok(new Date() < new Date(`${year}-11-01`), `Put the ${year} school closing dates in FIXED in guide-checker/facts.js, and check the "When to drive" tips.`);
});

/* The guides with one line added to a guide, in both directions. */
const add = (line, id = "durban-joburg") => { const d = load(src), r = d.HKR_ROUTES.find(x => x.id === id); delete r.back; r.before = [line, ...r.before]; return d; };
const newLines = (line, id = "durban-joburg") => fresh(add(line, id), id).filter(f => line.includes(f.line) || f.line.includes(line));
const swap = (a, b) => { assert.ok(src.includes(a), `"${a}" isn't in routes.js any more, so this test needs a new line`); return src.replaceAll(a, b); };
const rand = n => "R" + n.toFixed(2), M = FEES.mariannhill;

test("the checker catches wrong toll labels, and wrong fees in the Oribi tips", () => {
  for (const [name, fee] of [["Oribi", FEES.oribi], ["Umtentweni", FEES.umtentweni], ["Izotsha", FEES.izotsha]])
    assert.ok(fresh(swap(`${name}\\u00a0${rand(fee)}`, `${name}\\u00a0${rand(fee + 9)}`)).some(f => f.rule === "fee"), `a wrong ${name} fee got past the checker`);
  assert.ok(fresh(swap(`(${rand(FEES.oribi)} for a car)`, `(${rand(FEES.oribi + 9)} for a car)`)).some(f => f.rule === "fee"), "a wrong Oribi fee in a tip got past the checker");
});

test("the checker catches wrong lines", () => {
  for (const line of [
    `Pay ${rand(M + 45)} at Mariannhill.`, `The Mariannhill plaza costs R${Math.round(M) + 140}.`, `Mariannhill is R\u00a0${(M + 45).toFixed(2)}.`,
    `At Mariannhill you pay ${rand(M + 45)}.`, `The Mariannhill plaza will cost you ${rand(M + 45)}.`, `Mariannhill now costs ${rand(M + 45)}.`, `The Mariannhill toll is about ${rand(M + 45)}.`,
    `The Mariannhill toll for a car is ${rand(M + 45)}.`, `Mariannhill costs a car ${rand(M + 45)}.`,
    "Stop for coffee, then take the R999 to Harrismith.", "The R999 feels quicker but isn't.", "The border gate is closed on Mondays and open between 22:00 and 06:00.",
    "There are no more tolls after De Hoek.", "Take the N3 north towards Harrismith.", // only wrong one way
    "Take the R999 for about 10 km.", "Take the R999 to Harrismith after the tolls.",
    "The border is closed at night. It is open between 22:00 and 06:00.", "The border gate is open between 22:00 and 06:00, not at night.",
  ]) assert.ok(newLines(line).length, `"${line}" got past the checker`);
  const d = load(src); d.HKR_ROUTES.find(r => r.id === "durban-joburg").legs.flatMap(l => l.items).find(i => i.title === "Mariannhill Toll Plaza").detail = `It costs ${rand(M + 45)} for a car.`;
  assert.ok(fresh(d, "durban-joburg").some(f => f.rule === "fee"), "a wrong fee in the plaza's own line got past the checker");
});

test("the checker still sees a wrong total on the trips where Oribi is unsettled", () => {
  for (const id of ["durban-eastlondon", "durban-coffeebay"]) { const d = load(src); d.HKR_ROUTES.find(r => r.id === id).tollTotal = "R410.00"; assert.ok(fresh(d, id).some(f => f.rule === "total"), id); }
  const d = load(src), r = d.HKR_ROUTES.find(x => x.id === "durban-eastlondon"); r.tollTotal = rand(FEES.oribiN); r.legs.flatMap(l => l.items).find(i => /^Oribi/.test(i.title)).fee = rand(FEES.oribiN);
  assert.deepEqual(fresh(d, "durban-eastlondon").filter(f => /fee|total/.test(f.rule)).map(show), []);
});

test("the checker leaves right lines alone", () => {
  const total = rand(["mariannhill", "mooi", "tugela", "wilge", "dehoek"].reduce((a, k) => a + FEES[k], 0));
  for (const line of [
    "The border gate is closed between 22:00 and 06:00.", "Carry about R350 in cash.", "Have R350 ready for the tolls.", "Keep R200 for snacks.", "Fuel is about R900 one way.", "Expect about R350 in tolls.", "Tolls come to about R350.", "Set aside R350 for tolls.",
    "The border gate is locked at night, between 22:00 and 06:00.", "No crossing the border at night between 22:00 and 06:00.",
    "After Mariannhill, you pay R331.00 for the rest.", `Mariannhill, Mooi, Tugela, Wilge, De Hoek: ${total}.`, `Mariannhill plus Mooi costs ${rand(M + FEES.mooi)}.`, `You pay ${rand(M + FEES.mooi)} for Mariannhill plaza and Mooi plaza.`,
    `Pay ${rand(M)} at Mariannhill.`, `Mariannhill, Mooi, Tugela, Wilge and De Hoek come to ${total}.`, `From Mariannhill to De Hoek you pay ${total}.`,
    "After Mariannhill, budget R331.00 for the rest.", `At Mariannhill, a car pays ${rand(M)}, a truck R40.00.`,
  ]) assert.deepEqual(newLines(line).map(show), []);
  for (const fee of [FEES.oribi, FEES.oribiN]) assert.deepEqual(newLines(`The Oribi plaza is ${rand(fee)} for a car.`, "durban-eastlondon").map(show), []);
});
