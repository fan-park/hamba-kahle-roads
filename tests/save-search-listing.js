/* Keeps search-listing.json: the address, title and description Google has for each page.
     node tests/save-search-listing.js             adds new pages, and leaves the others alone
     node tests/save-search-listing.js --replace   saves every page as it is now (only when Van asked for the change) */
const fs = require("fs"), path = require("path");
const { read, htmlIn, first, decode } = require("./helpers");

function currentListing() {
  const list = {};
  for (const f of [...htmlIn("."), ...htmlIn("guides"), ...htmlIn("tolls")]) {
    const html = read(f), tag = re => decode(first(html, re) || "");
    const address = "/" + (f.includes("/") ? f.replace(/index\.html$/, "").replace(/\.html$/, "") : f.replace(/^index\.html$/, ""));
    list[address] = { title: tag(/<title>([^<]*)<\/title>/), description: tag(/<meta name="description" content="([^"]*)"/) };
  }
  return list;
}
module.exports = { currentListing };

if (require.main === module) {
  const file = path.join(__dirname, "search-listing.json");
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
  const now = currentListing();
  const next = process.argv.includes("--replace") ? now : { ...now, ...old };
  fs.writeFileSync(file, JSON.stringify(next, null, 1) + "\n");
  console.log(`Saved ${Object.keys(next).length} pages`);
}
