/* Shared by every test. Nothing here can reach the internet or the live database:
   app.js runs in a sandbox with a pretend page, a pretend database and a pretend fetch. */
const fs = require("fs"), os = require("os"), path = require("path"), vm = require("vm");
const { execFileSync } = require("child_process");

const SITE_DIR = path.join(__dirname, "..", "hamba-kahle-roads 2");
const SITE = "https://hambakahleroads.co.za";
const read = f => fs.readFileSync(path.join(SITE_DIR, f), "utf8");
const exists = f => fs.existsSync(path.join(SITE_DIR, f)) && fs.statSync(path.join(SITE_DIR, f)).isFile();
const htmlIn = dir => fs.readdirSync(path.join(SITE_DIR, dir)).filter(f => f.endsWith(".html")).map(f => (dir === "." ? "" : dir + "/") + f);

/* ---------- Site data (routes.js) ---------- */
function loadData() {
  const box = { window: {} };
  vm.runInNewContext(read("routes.js"), box, { filename: "routes.js" });
  return JSON.parse(JSON.stringify(box.window));
}

/* ---------- HTML ---------- */
const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const decode = s => s.replace(/&(amp|lt|gt|quot|#39);/g, m => ENTITIES[m]);
const textOf = html => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const all = (html, re) => [...html.matchAll(re)].map(m => m[1]);
const first = (html, re) => { const m = html.match(re); return m ? m[1] : null; };

/* The words of a guide, part by part. Reads the saved page and the page app.js draws the same way. */
function guideParts(html) {
  const list = block => block ? all(block, /<li>([\s\S]*?)<\/li>/g).map(textOf) : [];
  return {
    title: textOf(first(html, /<h2>([\s\S]*?)<\/h2>/) || ""),
    // The live page adds a count of driver reports to the facts; that part is not in the saved page.
    facts: all(first(html, /<div class="facts">([\s\S]*?)<\/div>/) || "", /<span>([\s\S]*?)<\/span>/g).map(textOf),
    summary: textOf(first(html, /<p style="margin:0;max-width:70ch">([\s\S]*?)<\/p>/) || ""),
    quickAnswers: first(html, /(<div class="answers">[\s\S]*?<\/dl><\/div>)/),
    returnNote: textOf(first(html, /<p class="note reverse-note">([\s\S]*?)<\/p>/) || ""),
    whenToDrive: list(first(html, /<div class="when">([\s\S]*?)<\/div>/)),
    beforeYouLeave: list(first(html, /<div class="before"[^>]*>([\s\S]*?)<\/ul>/)),
    sections: html.split('<div class="leg').slice(1).map(leg => ({
      name: textOf(first(leg, /<h3>([\s\S]*?)<\/h3>/) || ""),
      items: leg.split(/<div class="item k-/).slice(1).map(i => i.slice(0, i.indexOf('"')) + ": " +
        textOf(i.slice(i.indexOf(">") + 1).split(/<div class="vote|<p class="note"|<\/section>/)[0]))
    }))
  };
}

/* ---------- Rebuild the saved pages in a temporary copy ---------- */
let built = null;
function buildCopy() {
  if (built) return built;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hkr-build-"));
  process.on("exit", () => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, "tools"));
  const needed = [...fs.readdirSync(SITE_DIR).filter(f => f.endsWith(".js")), "index.html", "tools/build-guides.js"];
  for (const f of needed) fs.copyFileSync(path.join(SITE_DIR, f), path.join(dir, f));
  execFileSync(process.execPath, [path.join(dir, "tools", "build-guides.js")], { stdio: "pipe" });
  return built = dir;
}

/* ---------- Run app.js on a pretend page ---------- */
const scripts = {};
const script = f => scripts[f] || (scripts[f] = new vm.Script(read(f), { filename: f }));
const PAGE_SCRIPTS = all(read("index.html"), /<script src="([^":]+)"/g);   // our own files, in the order the page loads them
const PAGE_IDS = new Set(all(read("index.html"), /\sid="([^"]+)"/g));

function openSite(address = "/", { search = "", storage = {} } = {}) {
  const sent = { votes: [], views: [], other: [] };   // what the site tried to save or fetch
  const elements = new Map(), docEvents = {}, winEvents = {};
  let clock = Date.parse("2026-12-25T10:00:00Z"), hidden = false;

  const on = map => (type, fn) => { (map[type] = map[type] || []).push(fn); };
  function element(id) {
    const events = {};
    return { id, events, innerHTML: "", textContent: "", outerHTML: "", value: "", hidden: false, disabled: false, checked: false, open: false,
      className: "", dataset: {}, style: {}, children: [], classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
      addEventListener: on(events), setAttribute() {}, getAttribute: () => null, removeAttribute() {},
      appendChild(c) { this.children.push(c); return c; }, insertAdjacentHTML(_, h) { this.innerHTML += h; }, remove() {},
      querySelector: () => element(""), querySelectorAll: () => [], closest: () => null,
      scrollIntoView() {}, focus() {}, close() { this.open = false; }, showModal() { this.open = true; } };
  }
  // Like a real page: an id only exists if it's in index.html or in something app.js has drawn.
  function byId(id) {
    if (!elements.has(id)) {
      const drawn = [...elements.values()].some(e => e.innerHTML.includes(`id="${id}"`));
      if (!PAGE_IDS.has(id) && !drawn) return null;
      elements.set(id, element(id));
    }
    return elements.get(id);
  }

  // Pretend database: remembers votes, answers everything else with "nothing here".
  const nothing = { data: [], error: null };
  const query = () => new Proxy(function () {}, { get: (_, k) => k === "then" ? (ok => Promise.resolve(nothing).then(ok)) : query, apply: () => query() });
  const database = {
    auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange() {}, getUser: async () => ({ error: null }) },
    from: table => new Proxy({}, { get: (_, k) => (...args) => {
      if (k === "insert") { (table === "guide_votes" ? sent.votes : sent.other).push(JSON.parse(JSON.stringify(args[0]))); return Promise.resolve({ error: null }); }
      return query();
    } }),
    rpc: () => Promise.resolve(nothing),
    channel: () => { const c = { on: () => c, subscribe: () => c }; return c; }
  };

  const [pathname, hash = ""] = address.split("#");
  const location = { pathname, search, hash: hash && "#" + hash, origin: SITE, protocol: "https:", reload() {} };
  const memory = new Map(Object.entries(storage));
  const localStorage = { getItem: k => memory.has(k) ? memory.get(k) : null, setItem: (k, v) => memory.set(k, String(v)), removeItem: k => memory.delete(k) };
  const box = {
    location, localStorage, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    history: { replaceState: (_, __, to) => { const [p, h] = String(to).split("#"); location.pathname = p; location.hash = h ? "#" + h : ""; } },
    navigator: { userAgent: "test", platform: "test", maxTouchPoints: 0 },
    document: { getElementById: byId, createElement: () => element(""), querySelector: () => element(""), querySelectorAll: () => [],
      addEventListener: on(docEvents), get hidden() { return hidden; }, get visibilityState() { return hidden ? "hidden" : "visible"; } },
    addEventListener: on(winEvents), supabase: { createClient: () => database },
    fetch: async (url, opts = {}) => {
      (/\/guide_views$/.test(url) ? sent.views : sent.other).push(opts.body ? JSON.parse(opts.body) : url);
      return { ok: true, json: async () => ({}) };
    },
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, console, encodeURIComponent, decodeURIComponent,
    __now: () => clock
  };
  box.window = box;
  vm.createContext(box);
  vm.runInContext("Date.now = __now;", box);
  for (const f of PAGE_SCRIPTS) {
    script(f).runInContext(box);
    // A made-up address that can't exist, in case anything ever slips past the pretend database.
    if (f === "config.js") Object.assign(box.HKR_CONFIG, { SUPABASE_URL: "https://database.invalid", SUPABASE_ANON_KEY: "test-key" });
  }

  const settle = () => new Promise(r => setImmediate(r));
  const fire = async (map, type, event = {}) => { for (const fn of map[type] || []) fn({ preventDefault() {}, ...event }); await settle(); };
  // A tap on something inside the guide, described by the selectors it matches.
  const tap = matches => fire(byId("briefing-body").events, "click", { target: { closest: s => matches[s] || null } });
  return {
    sent, location, settle,
    guide: () => byId("briefing-body").innerHTML,
    guideShown: () => !byId("briefing").hidden && byId("briefing-body").innerHTML !== "",
    html: id => (byId(id) || {}).innerHTML,
    children: id => byId(id).children,
    wait: ms => { clock += ms; },
    leave: () => { hidden = true; return fire(docEvents, "visibilitychange"); },
    comeBack: () => { hidden = false; return fire(docEvents, "visibilitychange"); },
    vote: answer => tap({ "[data-vote]": { dataset: { vote: answer } } }),
    sendComment: text => { const c = element("vote-comment"); c.value = text; elements.set("vote-comment", c); return tap({ "[data-vote-send]": {} }); },
    plan: (from, to) => { byId("p-from").value = from; byId("p-to").value = to; return fire(byId("planner").events, "submit"); }
  };
}

/* The typed lists at the top of app.js, e.g. constant("TYPES"). */
function constant(name) {
  const m = read("app.js").match(new RegExp("const " + name + "\\s*=\\s*([\\[{][\\s\\S]*?[\\]}]);"));
  if (!m) throw new Error(`Couldn't find "const ${name} = ..." in app.js. If it moved or was renamed, update this test.`);
  return JSON.parse(JSON.stringify(vm.runInNewContext("(" + m[1] + ")")));
}

module.exports = { SITE_DIR, SITE, read, exists, htmlIn, loadData, decode, textOf, all, first, guideParts, buildCopy, openSite, constant };
