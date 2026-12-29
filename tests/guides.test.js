const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path");
const { SITE_DIR, read, htmlIn, loadData, guideParts, buildCopy, openSite, constant, first } = require("./helpers");

const data = loadData(), ROUTES = data.HKR_ROUTES, ids = new Set(ROUTES.map(r => r.id));
const pages = htmlIn("guides");
const noDates = xml => xml.replace(/<lastmod>[^<]*<\/lastmod>/g, "");

test("saved pages match what the builder makes from routes.js and index.html", () => {
  const copy = buildCopy();
  for (const dir of ["guides", "tolls"]) {
    const made = fs.readdirSync(path.join(copy, dir)).sort(), saved = fs.readdirSync(path.join(SITE_DIR, dir)).sort();
    assert.deepEqual(saved, made, `The files in ${dir}/ aren't the ones the builder makes. Run the builder and commit the result.`);
    const old = made.filter(f => fs.readFileSync(path.join(copy, dir, f), "utf8") !== read(dir + "/" + f));
    assert.deepEqual(old, [], `These pages in ${dir}/ are out of date or were edited by hand. Run the builder and commit the result.`);
  }
  assert.equal(noDates(read("sitemap.xml")), noDates(fs.readFileSync(path.join(copy, "sitemap.xml"), "utf8")), "sitemap.xml is out of date. Run the builder.");
});

test("every guide has a page for each direction, and no two share an address", () => {
  assert.equal(ids.size, ROUTES.length, "Two guides have the same id");
  assert.equal(pages.length, ROUTES.length * 2);
});

test("app.js shows visitors the same guide as the saved page Google reads", () => {
  for (const page of pages) {
    const address = "/" + page.replace(".html", "");
    const site = openSite(address);
    assert.ok(site.guideShown(), `${address} doesn't open its guide; visitors would see the homepage`);
    assert.equal(site.location.pathname, address, `${address} opens a guide with another address`);
    const saved = guideParts(read(page)), live = guideParts(site.guide());
    assert.ok(saved.sections.length && saved.sections.every(s => s.items.length), `Couldn't read the sections of ${page}`);
    for (const part of Object.keys(saved)) assert.deepEqual(live[part], saved[part], `${page}: "${part}" differs between app.js and tools/build-guides.js`);
  }
});

test("old shared links (#g-...) still open the right guide, both ways", () => {
  assert.equal(openSite("/#g-durban-joburg").location.pathname, "/guides/durban-to-johannesburg");
  assert.equal(openSite("/#g-durban-joburg-r").location.pathname, "/guides/johannesburg-to-durban");
});

test("typing a trip opens the right guide", async () => {
  for (const [from, to, slug] of [
    ["Durban", "Joburg", "durban-to-johannesburg"], ["jozi", "dbn", "johannesburg-to-durban"], ["Joburg", "PE", "johannesburg-to-gqeberha"],
    ["Cape Town", "Joburg", "cape-town-to-johannesburg"], ["Joburg", "jbay", "johannesburg-to-jeffreys-bay"], ["Umhlanga", "Ballito", "umhlanga-and-durban-north-to-ballito"]
  ]) {
    const site = openSite();
    await site.plan(from, to);
    assert.equal(site.location.pathname, "/guides/" + slug, `${from} to ${to}`);
  }
  const site = openSite();
  await site.plan("Durban", "Kimberley");
  assert.match(site.guide(), /We don't have a guide for this trip yet/);
});

/* Found on 25 December 2026: the planner turns "J-Bay" into "j bay", but the nickname in routes.js is "j-bay",
   so they never match and the visitor is told there's no guide. Take out the todo once it's fixed. */
test("typing J-Bay with its hyphen opens the Jeffreys Bay guide", { todo: "the planner doesn't recognise J-Bay yet" }, async () => {
  const site = openSite();
  await site.plan("Joburg", "J-Bay");
  assert.equal(site.location.pathname, "/guides/johannesburg-to-jeffreys-bay");
});

test("lists of guides elsewhere in the code only name guides that exist", () => {
  const check = (where, list) => assert.deepEqual([...list].filter(id => !ids.has(id)), [], `${where} names a guide that isn't in routes.js`);
  check("PLAN_ROUTES in app.js", constant("PLAN_ROUTES").map(x => x[0]));
  check("POPULAR_IDS in app.js", constant("POPULAR_IDS"));
  check("MAPS_STOPS in app.js", Object.keys(constant("MAPS_STOPS")));
  check("HKR_ROUTE_PATHS in routes.js", Object.keys(data.HKR_ROUTE_PATHS));
  for (const [page, t] of Object.entries(data.HKR_TOLL_PAGES)) check(page + " in HKR_TOLL_PAGES", t.guides);
  for (const name of ["W", "W_BACK", "TOTALS"]) {
    const block = first(read("routes.js"), new RegExp("const " + name + " = \\{([\\s\\S]*?)\\n  \\};"));
    assert.ok(block, `Couldn't find ${name} in routes.js; update this test`);
    check(name + " in routes.js", [...block.matchAll(/(?:^|[\s,])"([a-z]+-[a-z]+)":/g)].map(m => m[1]));
  }
});

test("every guide has the parts app.js relies on", () => {
  const KINDS = Object.keys(constant("KINDS"));
  for (const r of ROUTES) {
    assert.match(r.title, /^.+ to .+$/, `${r.id}: the title must read "A to B", or the return page can't be named`);
    assert.ok(data.HKR_ROUTE_PATHS[r.id], `${r.id} has no map path, so driver reports with a pin won't show on it`);
    for (const end of [...r.a, ...r.b]) assert.ok(data.HKR_PLACES[end], `${r.id}: unknown place "${end}"`);
    assert.ok(r.distanceKm > 0 && r.driveTime && r.before.length && r.legs.length, `${r.id} is missing its distance, time, checklist or sections`);
    for (const l of r.legs) {
      assert.match(l.name, /^.+ to .+$/, `${r.id}: section "${l.name}" must read "A to B"`);
      for (const it of l.items) assert.ok(KINDS.includes(it.kind) && it.title, `${r.id}: "${it.title}" has an unknown kind "${it.kind}"`);
    }
  }
});

test("the homepage lists its popular guides, with working links", async () => {
  const site = openSite();
  await site.settle();
  const links = [...site.html("check").matchAll(/href="(\/guides\/[^"]+)"/g)].map(m => m[1]);
  const chips = site.children("popular").map(c => c.href);
  assert.equal(links.length, constant("PLAN_ROUTES").length);
  assert.equal(chips.length, constant("POPULAR_IDS").length);
  for (const l of [...links, ...chips]) assert.ok(pages.includes(l.slice(1) + ".html"), `${l} doesn't exist`);
});
