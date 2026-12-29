const test = require("node:test"), assert = require("node:assert/strict");
const { read, openSite, constant } = require("./helpers");

const schema = read("supabase/schema.sql");
/* The values the database accepts for a column: check (column in ('a', 'b')). */
function allowed(table, column) {
  const start = schema.indexOf(`create table if not exists public.${table} (`);
  assert.ok(start >= 0, `No table ${table} in schema.sql`);
  const m = schema.slice(start, schema.indexOf("\n);", start)).match(new RegExp(`check \\(${column} in \\(([^)]*)\\)\\)`));
  assert.ok(m, `No list of allowed values for ${table}.${column} in schema.sql`);
  return [...m[1].matchAll(/'([^']*)'/g)].map(x => x[1]);
}
const DURBAN_JOBURG = "/guides/durban-to-johannesburg", JOBURG_DURBAN = "/guides/johannesburg-to-durban";

test("a Yes vote is saved for the guide on screen", async () => {
  const site = openSite(JOBURG_DURBAN);
  await site.vote("yes");
  assert.deepEqual(site.sent.votes, [{ route_id: "durban-joburg", reversed: true, helpful: true, comment: null }]);
});

test("a Yes vote still saves after switching to another app and back", async () => {
  const site = openSite(DURBAN_JOBURG);
  await site.leave(); await site.comeBack();
  await site.vote("yes");
  assert.deepEqual(site.sent.votes, [{ route_id: "durban-joburg", reversed: false, helpful: true, comment: null }]);
});

test("a No vote and its comment still save after switching apps", async () => {
  const site = openSite(DURBAN_JOBURG);
  await site.vote("no");
  assert.equal(site.sent.votes.length, 0, "A No is only saved once the visitor presses Send");
  await site.leave(); await site.comeBack();
  await site.sendComment("The Mooi toll was more");
  assert.deepEqual(site.sent.votes, [{ route_id: "durban-joburg", reversed: false, helpful: false, comment: "The Mooi toll was more" }]);
});

test("each guide someone reads is counted once, with labels the database accepts", async () => {
  const bands = allowed("guide_views", "time_band"), seen = [];
  for (const seconds of [5, 30, 120, 600]) {
    const site = openSite(DURBAN_JOBURG);
    site.wait(seconds * 1000);
    await site.leave(); await site.comeBack(); await site.leave();
    assert.equal(site.sent.views.length, 1, "One visit was counted more than once, or not at all");
    const v = site.sent.views[0];
    assert.ok(bands.includes(v.time_band), `The database refuses the time "${v.time_band}", and nothing would show an error`);
    assert.ok(allowed("guide_views", "depth").includes(v.depth), `The database refuses the depth "${v.depth}"`);
    assert.deepEqual([v.route_id, v.reversed], ["durban-joburg", false]);
    seen.push(v.time_band);
  }
  assert.deepEqual(seen, bands);
  assert.deepEqual(constant("DEPTHS"), allowed("guide_views", "depth"), "DEPTHS in app.js and the list in schema.sql differ");
});

test("devices that opened ?nostats=1 aren't counted", async () => {
  const site = openSite(DURBAN_JOBURG, { search: "?nostats=1" });
  await site.leave();
  assert.equal(site.sent.views.length, 0);
});

test("report, feedback and flag choices match what the database accepts", () => {
  const keys = name => constant(name).map(x => x[0]).sort();
  const db = (table, column) => allowed(table, column).filter(Boolean).sort();
  assert.deepEqual(keys("TYPES"), db("reports", "type"));
  assert.deepEqual(keys("SEVS"), db("reports", "severity"));
  assert.deepEqual(keys("LANES"), db("reports", "lane"));
  assert.deepEqual(keys("TRIPS"), db("reports", "trip"));
  assert.deepEqual(keys("FB_KINDS"), db("feedback", "kind"));
  assert.deepEqual(keys("FLAG_REASONS"), db("report_flags", "reason"));
  for (const k of constant("QUICK")) assert.ok(allowed("reports", "type").includes(k), `Quick button "${k}"`);
});
