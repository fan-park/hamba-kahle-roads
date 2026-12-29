/* Puts one planted mistake into a copy of routes.js. Never writes to the site folder. */
function region(src, where) {
  if (where === "fees") { const a = src.indexOf("const FEES = {"); return [a, src.indexOf("const rand = n", a)]; }
  if (where.startsWith("when:")) { const a = src.indexOf(`\n    "${where.slice(5)}": [`, src.indexOf("const W = {")); return [a, src.indexOf("\n", a + 1)]; }
  if (where.startsWith("back:")) { const a = src.indexOf(`\n    "${where.slice(5)}": {`, src.indexOf("const RETURNS = [")), b = src.indexOf("\n    }", a); return [a, b]; }
  const a = src.indexOf(`id: "${where}", a:`); const b = src.indexOf(`\n  id: "`, a + 5);
  return [a, b < 0 ? src.indexOf("window.HKR_ROUTE_PATHS") : b];
}
function plant(src, m) {
  const [a, b] = region(src, m.where);
  if (a < 0 || b <= a) throw new Error(`#${m.id}: no ${m.where} in routes.js`);
  const part = src.slice(a, b), i = part.indexOf(m.find);
  if (i < 0) throw new Error(`#${m.id}: "${m.find.slice(0, 60)}" isn't in ${m.where}`);
  return src.slice(0, a) + part.slice(0, i) + m.wrong + part.slice(i + m.find.length) + src.slice(b);
}
module.exports = { plant };
