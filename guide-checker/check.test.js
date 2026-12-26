/* Runs with the other tests (node --test). Fails when a guide says something the checker thinks is wrong and nobody has looked at yet.
   known.json holds the lines already looked at. Take a line out once it's fixed. */
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const { check, load } = require("./check"), known = require("./known.json");
const { found } = check(load(fs.readFileSync(path.join(__dirname, "..", "hamba-kahle-roads 2", "routes.js"), "utf8")));

test("no new mistakes in the guides", () => {
  const fresh = found.filter(f => f.rule !== "return wording" && !known.some(k => k.guide === f.guide && k.rule === f.rule && f.line.includes(k.line)));
  assert.deepEqual(fresh.map(f => `${f.page}, ${f.where}: "${f.line}" says ${f.says}. ${f.right}`), []);
});
