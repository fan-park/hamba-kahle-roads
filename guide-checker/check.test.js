/* Runs with the other tests (node --test). Fails when a guide says something the checker thinks is wrong and nobody has looked at yet.
   known.json holds the lines already looked at. Take a line out once it's fixed.
   known-returns.json holds the lines on return pages still written the other way round. "node guide-checker/save-returns.js" takes out the fixed ones. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const { check, load } = require("./check"), { FEES_UNTIL } = require("./facts"), known = require("./known.json"), returns = new Set(require("./known-returns.json"));
const src = fs.readFileSync(path.join(__dirname, "..", "hamba-kahle-roads 2", "routes.js"), "utf8");
const fresh = (text, only) => check(load(text), only).found.filter(f => f.rule === "return wording"
  ? !returns.has(`${f.guide} | ${f.line}`)
  : !known.some(k => k.guide === f.guide && k.rule === f.rule && f.line.includes(k.line)));
const show = f => `${f.page}, ${f.where}: "${f.line}" says ${f.says}. ${f.right}`;

test("no new mistakes in the guides", () => assert.deepEqual(fresh(src).map(show), []));

test("the checker's toll fees are still this year's", () => {
  assert.ok(new Date() < new Date(FEES_UNTIL), `The fees in guide-checker/facts.js ran out on ${FEES_UNTIL}. Put in SANRAL's new list, and move FEES_UNTIL on a year.`);
});

/* A line added to, or changed in, the Durban to Joburg guide. */
const add = line => src.replace(/(id: "durban-joburg", a:[\s\S]*?before: \[\n)/, `$1    ${JSON.stringify(line)},\n`);
const swap = (a, b) => { assert.ok(src.includes(a), `"${a}" isn't in routes.js any more, so this test needs a new line`); return src.replaceAll(a, b); };

test("the checker catches wrong toll labels, and wrong fees typed in a sentence", () => {
  for (const [a, b] of [["Oribi\\u00a0R41.00", "Oribi\\u00a0R14.00"], ["Umtentweni\\u00a0R17.50", "Umtentweni\\u00a0R71.50"], ["Izotsha\\u00a0R12.50", "Izotsha\\u00a0R21.50"], ["(R41.00 for a car)", "(R14.00 for a car)"]])
    assert.ok(fresh(swap(a, b)).some(f => f.rule === "fee"), `${b} got past the checker`);
});

test("the checker catches a line that's wrong on the return page only", () => {
  for (const line of ["There are no more tolls after De Hoek.", "Take the N3 north towards Harrismith."]) assert.ok(fresh(add(line), "durban-joburg").length, `"${line}" got past the checker`);
});

test("the checker leaves right lines alone", () => {
  for (const line of ["The border gate is closed between 22:00 and 06:00.", "Carry about R350 in cash.", "Have R350 ready for the tolls."]) assert.deepEqual(fresh(add(line), "durban-joburg").map(show), []);
});
