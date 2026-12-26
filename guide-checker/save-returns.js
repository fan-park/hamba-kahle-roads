/* Takes lines out of known-returns.json once they're fixed. It never adds one: a new line there needs a person to look at it first. */
const fs = require("fs"), path = require("path"), { check, load } = require("./check"), file = path.join(__dirname, "known-returns.json");
const now = new Set(check(load(fs.readFileSync(path.join(__dirname, "..", "hamba-kahle-roads 2", "routes.js"), "utf8"))).found.filter(f => f.rule === "return wording").map(f => `${f.guide} | ${f.line}`));
const old = JSON.parse(fs.readFileSync(file, "utf8")), left = old.filter(x => now.has(x));
fs.writeFileSync(file, JSON.stringify(left, null, 1) + "\n");
console.log(`${old.length - left.length} fixed, ${left.length} left`);
