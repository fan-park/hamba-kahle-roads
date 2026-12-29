const test = require("node:test"), assert = require("node:assert/strict");
const vm = require("vm");
const { SITE, read, exists, htmlIn, all, first, decode, openSite } = require("./helpers");
const saved = require("./search-listing.json");
const { currentListing } = require("./save-search-listing");

const pages = [...htmlIn("."), ...htmlIn("guides"), ...htmlIn("tolls")];
/* The file Vercel serves for an address on the site, using the rewrites in vercel.json. */
const rewrites = JSON.parse(read("vercel.json")).rewrites.map(r => [new RegExp("^" + r.source.replace(":slug", "([^/]+)") + "$"), r.destination.replace(":slug", "$1")]);
function fileFor(address) {
  const p = address.replace(/[?#].*$/, "") || "/";
  if (p.endsWith("/")) return exists(p.slice(1) + "index.html") ? p.slice(1) + "index.html" : null;
  if (exists(p.slice(1))) return p.slice(1);
  for (const [from, to] of rewrites) if (from.test(p)) { const f = p.replace(from, to).slice(1); if (exists(f)) return f; }
  return null;
}
/* Turns a link into an address on the site, or null when it goes to another site. */
function onSite(link, page, html) {
  if (/^(mailto|tel|data|javascript):/.test(link)) return null;
  const base = new URL(first(html, /<base href="([^"]+)"/) || "./", SITE + "/" + page);
  const url = new URL(link, base);
  return url.origin === SITE ? url.pathname : null;
}

test("every link, picture and script on every saved page exists", () => {
  for (const page of pages) {
    const html = read(page).replace(/<script>[\s\S]*?<\/script>/g, "");
    for (const link of all(html, /\s(?:href|src)="([^"]*)"/g).map(decode)) {
      const address = onSite(link, page, html);
      if (address) assert.ok(fileFor(address), `${page} links to ${link}, which doesn't exist`);
    }
  }
});

test("links that app.js adds to a guide exist too", () => {
  for (const page of htmlIn("guides")) {
    for (const link of all(openSite("/" + page.replace(".html", "")).guide(), /\shref="([^"]*)"/g).map(decode)) {
      const address = onSite(link, page, read(page));
      if (address) assert.ok(fileFor(address), `${page}: app.js links to ${link}, which doesn't exist`);
    }
  }
});

test("the sitemap lists every page once, and nothing else", () => {
  const listed = all(read("sitemap.xml"), /<loc>([^<]+)<\/loc>/g);
  assert.equal(new Set(listed).size, listed.length, "An address is in the sitemap twice");
  for (const url of listed) assert.ok(url.startsWith(SITE + "/") && fileFor(url.slice(SITE.length)), `${url} doesn't exist`);
  assert.deepEqual(listed.map(u => fileFor(u.slice(SITE.length))).sort(), [...pages].sort());
  assert.match(read("robots.txt"), new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
});

test("every page in the sitemap has a title and description, and is its own main address", () => {
  for (const url of all(read("sitemap.xml"), /<loc>([^<]+)<\/loc>/g)) {
    const file = fileFor(url.slice(SITE.length)), html = read(file);
    assert.ok(first(html, /<title>([^<]+)<\/title>/), `${file} has no title`);
    assert.doesNotMatch(html, /noindex/, `${file} is hidden from Google`);
    if (/^(guides|tolls)\//.test(file)) {
      assert.ok(first(html, /<meta name="description" content="([^"]+)"/), `${file} has no description`);
      assert.equal(first(html, /<link rel="canonical" href="([^"]+)"/), url, `${file} names another page as its main address`);
    }
  }
});

test("addresses, titles and descriptions in Google are the same as before", () => {
  const now = currentListing();
  const how = "Van wants these kept as they are. If he asked for this change, run: node tests/save-search-listing.js --replace";
  for (const [address, was] of Object.entries(saved)) {
    assert.ok(now[address], `${address} is gone. ${how}`);
    assert.deepEqual(now[address], was, `${address} changed. ${how}`);
  }
  const added = Object.keys(now).filter(a => !saved[a]);
  assert.deepEqual(added, [], "New pages aren't in the saved list yet. Run: node tests/save-search-listing.js");
});

test("files saved on phones for offline use exist", () => {
  const list = vm.runInNewContext(first(read("sw.js"), /const SHELL = (\[[\s\S]*?\]);/));
  for (const f of list) assert.ok(f === "./" || exists(f), `sw.js lists ${f}. One missing file stops the whole offline copy from installing.`);
  for (const icon of JSON.parse(read("manifest.webmanifest")).icons) assert.ok(exists(icon.src), `manifest.webmanifest: ${icon.src}`);
});
