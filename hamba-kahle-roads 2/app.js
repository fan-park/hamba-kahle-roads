/* Hamba Kahle Roads — front end.
   Reads and writes reports in Supabase, shows them on a Leaflet map and in a feed,
   and asks the /api/briefing server function for trip briefings. */
(() => {
"use strict";

const CFG = window.HKR_CONFIG || {};
const CONNECTED = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && !/YOUR-/.test(CFG.SUPABASE_URL + CFG.SUPABASE_ANON_KEY) && window.supabase);
const sb = CONNECTED ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY) : null;
/* Test copies (a Vercel preview, or your own computer) show real reports but never save anything, so trying the
   buttons there can't add to the site's votes, reports, feedback or reading stats. */
const TEST_COPY = /\.vercel\.app$|^localhost$|^127\./.test(location.hostname || "");
if (sb && TEST_COPY) {
  const from = sb.from.bind(sb);
  sb.from = table => {
    const query = from(table);
    query.insert = query.upsert = query.update = query.delete = () => {
      const saved = { eq: () => saved, select: () => saved, single: () => saved, then: ok => Promise.resolve({ data: { id: "test-copy" }, error: null }).then(ok) };
      return saved;
    };
    return query;
  };
}

/* The page's own look: Road (index.html) or the old one (tools/old-look.html). See ROAD in guide-render.js. */
const ROAD = document.documentElement.classList.contains("road");

/* ---------- Vocabulary ---------- */
const TYPES = [
  ["pothole","Pothole"],["lane","Lane closed"],["works","Roadworks"],["robots","Robots out"],
  ["flood","Flooding"],["debris",ROAD ? "Debris or loose gravel" : "Debris / loose gravel"],["crash","Crash"],["hotspot","Smash-and-grab spot"],
  ["slow","Bottleneck"],["fog",ROAD ? "Fog or low visibility" : "Fog / low visibility"],["tip","Local tip"]
];
const QUICK = ["pothole","crash","slow","robots","works","debris","flood","fog"];
const LANES = [["left","Keep left"],["middle","Middle lane"],["right","Keep right"],["any","Any lane"]];
const SEVS = [["minor","Minor"],["slow","Slow down"],["avoid","Avoid if you can"]];
const TRIPS = [["smooth","Smooth"],["ok","Bit slow"],["rough","Rough"]];
const SEV_COLOR = { minor: "#2f7d4f", slow: "#d68a00", avoid: "#b8322a", "": "#5c6662" };
const label = (list, k) => (list.find(x => x[0] === k) || [k, k])[1];

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
/* The planner, search, map and feed are on the homepage only in the Road look, so check a part is there first. */
const on = (id, type, fn) => { const el = $(id); if (el) el.addEventListener(type, fn); };
const icon = body => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const GO = icon('<path d="M20.500 3.500 3.500 10.700l7.300 2.500 2.500 7.300Z"/>');   // the direction arrow
const norm = s => (s || "").toLowerCase().replace(/\s+/g, " ").trim();
// How a guide is drawn lives in guide-render.js, which also makes the saved pages Google reads.
const { esc, slug, orient, isRoad } = window.HKR_GUIDE;
const itemHtml = ROAD ? window.HKR_GUIDE.roadItem : window.HKR_GUIDE.item, guideHtml = ROAD ? window.HKR_GUIDE.roadGuide : window.HKR_GUIDE.guide;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
};
function ago(ts) {
  const m = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return m + " min ago";
  const h = Math.round(m / 60);
  if (h < 24) return h + "h ago";
  const d = Math.round(h / 24);
  return d + (d === 1 ? " day ago" : " days ago");
}
function km(a, b) {
  const R = 6371, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function splitRoad(s) {
  const m = s.match(/^(.*?)\s*(north|south|east|west)(bound)?\s*$/i);
  if (!m || !m[1]) return { road: s, dir: "" };
  return { road: m[1].trim(), dir: m[2][0].toUpperCase() + m[2].slice(1).toLowerCase() + "bound" };
}
function getPosition(timeout = 8000) {
  return new Promise(resolve => {
    if (!navigator.geolocation) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      p => resolve({ lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5) }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout, maximumAge: 60000 }
    );
  });
}
async function roadAt(pos) {
  // OpenStreetMap's free lookup service. Light use only; see README for production options.
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&lat=${pos.lat}&lon=${pos.lng}`, { headers: { "Accept-Language": "en" } });
    if (!r.ok) return "";
    const j = await r.json();
    const a = j.address || {};
    return (a.road || j.name || a.suburb || "").slice(0, 40);
  } catch (_) { return ""; }
}

/* ---------- State ---------- */
const state = { reports: [], myVotes: new Map(), myReports: new Set(), myFlags: new Set(), guide: null, loadError: false, user: null, q: "", ageDays: 3, near: null, here: null, loaded: false };
const form = { type: "pothole", lane: "", sev: "slow", trip: "" };
// Public report fields. The poster's user ID is deliberately not shown to anyone.
const REPORT_COLUMNS = "id,created_at,author_name,road,direction,location_note,type,severity,lane,trip,note,lat,lng,quick,confirms,cleared";
// Reports store locations rounded to about 100 m so nobody's exact position is published.
const roundLoc = v => (typeof v === "number" ? Math.round(v * 1000) / 1000 : null);
const fromRow = r => ({
  id: r.id, createdAt: Date.parse(r.created_at), authorName: r.author_name || "",
  road: r.road, dir: r.direction || "", where: r.location_note || "", type: r.type, sev: r.severity || "",
  lane: r.lane || "", trip: r.trip || "", note: r.note || "", lat: r.lat, lng: r.lng, quick: r.quick,
  confirms: r.confirms || 0, cleared: r.cleared || 0
});
const EXAMPLE = { id: "example", example: true, createdAt: Date.now() - 2 * 3600000, authorName: "Example driver", road: "N3", dir: "Northbound",
  where: "Van Reenen's Pass, about halfway up", type: "slow", sev: "slow", lane: "right", trip: "ok",
  note: "Two trucks crawling in the left lane up the pass. Stay right and expect 10 minutes extra.", lat: -28.367, lng: 29.392, confirms: 0, cleared: 0 };

/* ---------- Toast ---------- */
let toastTimer, undoFn = null;
function toast(text, undo) {
  $("toast-text").textContent = text;
  undoFn = undo || null;
  $("toast-undo").hidden = !undo;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").hidden = true; undoFn = null; }, 7000);
}
$("toast-undo").onclick = async () => {
  const fn = undoFn; undoFn = null; $("toast").hidden = true;
  if (fn) { try { await fn(); toast("Removed."); } catch (_) { toast("Couldn't undo. Delete it from the feed instead."); } }
};

/* ---------- Account ---------- */
function displayName() {
  const m = state.user && state.user.user_metadata;
  return ((m && m.display_name) || store.get("hkr-name") || "").slice(0, 40);
}
function renderAccount() {
  const el = $("account");
  if (!el) return;
  if (!CONNECTED) { el.innerHTML = ""; return; }
  if (state.user) {
    el.innerHTML = `<span>Signed in${displayName() ? " as " + esc(displayName()) : ""}</span><button type="button" class="bar-btn" id="signout">Sign out</button>`;
    $("signout").onclick = signOutHere;
  } else {
    el.innerHTML = `<button type="button" class="bar-btn" id="signin-open">${ROAD ? "Sign in" : "Sign in to post"}</button>`;
    $("signin-open").onclick = openSignIn;
  }
}
// Sign out on this device only. If the session was already ended elsewhere (e.g. signed out
// on another device), the server says "session not found" — clear it locally anyway.
async function signOutHere() {
  let res = await sb.auth.signOut({ scope: "local" }).catch(e => ({ error: e }));
  if (res && res.error) res = await sb.auth.signOut({ scope: "local" }).catch(e => ({ error: e }));
  if (res && res.error) {
    // Couldn't reach the server: remove the saved sign-in from this device ourselves, then reload.
    try { Object.keys(localStorage).filter(k => /^sb-.+-auth-token/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (_) {}
    try { sessionStorage.setItem("hkr-signed-out", "1"); } catch (_) {}
    location.reload();
    return;
  }
  state.user = null;
  renderAccount();
  loadMyVotes();
  toast("Signed out.");
}
function openSignIn() {
  $("si-msg").hidden = true;
  $("si-name").value = store.get("hkr-name") || "";
  const d = $("signin");
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
function requireSignIn() {
  if (!CONNECTED) { toast("This site isn't connected to its database yet. See README.md, step 2."); return false; }
  if (!state.user) { openSignIn(); return false; }
  return true;
}
$("si-cancel").onclick = () => $("signin").close();
let siSentTo = null;
async function verifyCode() {
  const msg = $("si-msg");
  const token = $("si-code").value.replace(/\D/g, "");
  if (!siSentTo) return;
  if (token.length < 6) { msg.textContent = "Type the code from the email (6 or more digits)."; msg.className = "msg err"; msg.hidden = false; return; }
  $("si-verify").disabled = true;
  const { error } = await sb.auth.verifyOtp({ email: siSentTo, token, type: "email" });
  $("si-verify").disabled = false;
  if (error) { msg.textContent = "That code didn't work. Check it, or tap \"Send again\" for a new one."; msg.className = "msg err"; msg.hidden = false; return; }
  $("si-code").value = "";
  if ($("signin").open) $("signin").close();
  toast("You're signed in.");
}
$("si-verify").onclick = verifyCode;
// Supabase "Email OTP Length" is set to 6: sign in as soon as 6 digits are typed or pasted.
const CODE_LEN = 6;
let lastTried = "";
$("si-code").addEventListener("input", () => {
  const digits = $("si-code").value.replace(/\D/g, "");
  if (digits.length === CODE_LEN && digits !== lastTried && !$("si-verify").disabled) { lastTried = digits; verifyCode(); }
});
$("si-code").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); verifyCode(); } });
$("si-email").addEventListener("input", () => { if (siSentTo && $("si-email").value.trim() !== siSentTo) { siSentTo = null; $("si-code-step").hidden = true; $("si-send").textContent = "Email me a link"; $("si-send").classList.remove("ghost"); } });
$("signin-form").addEventListener("submit", async e => {
  e.preventDefault();
  const email = $("si-email").value.trim();
  const name = $("si-name").value.trim().slice(0, 40);
  const msg = $("si-msg");
  if (!/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = "Enter a valid email address."; msg.className = "msg err"; msg.hidden = false; return; }
  store.set("hkr-name", name);
  $("si-send").disabled = true;
  const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname, data: { display_name: name } } });
  $("si-send").disabled = false;
  if (error) { msg.textContent = "Couldn't send the link: " + error.message; msg.className = "msg err"; }
  else {
    siSentTo = email;
    msg.textContent = "Sent! Tap the link in the email, or type the code below. Check spam if it's not there in a minute.";
    msg.className = "msg ok";
    $("si-code-step").hidden = false;
    $("si-send").textContent = "Send again"; $("si-send").classList.add("ghost");
    setTimeout(() => $("si-code").focus(), 50);
  }
  msg.hidden = false;
});

/* ---------- Detailed form ---------- */
function seg(id, list, key, allowNone) {
  const el = $(id);
  el.innerHTML = "";
  list.forEach(([k, l]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l; b.setAttribute("aria-pressed", form[key] === k);
    b.onclick = () => { form[key] = (allowNone && form[key] === k) ? "" : k; seg(id, list, key, allowNone); };
    el.appendChild(b);
  });
}
seg("f-type", TYPES, "type", false);
seg("f-lane", LANES, "lane", true);
seg("f-sev", SEVS, "sev", false);
seg("f-trip", TRIPS, "trip", true);

function showMsg(text, kind) { const m = $("f-msg"); m.textContent = text; m.className = "msg" + (kind ? " " + kind : ""); m.hidden = !text; }

async function insertReport(row) {
  const clean = { ...row, lat: roundLoc(row.lat), lng: roundLoc(row.lng) };
  const { data, error } = await sb.from("reports").insert({ ...clean, author: state.user.id, author_name: displayName() || null }).select("id").single();
  if (error) throw error;
  state.myReports.add(data.id);
  return data.id;
}

$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const road = $("f-road").value.trim();
  if (!road) { showMsg("Add the road name so other drivers can find this report.", "err"); return; }
  if (!requireSignIn()) return;
  const btn = $("f-submit"); btn.disabled = true;
  // Take a snapshot now, so edits made while the location is found don't mix into this report.
  const snap = {
    road: road.slice(0, 40), direction: $("f-dir").value, location_note: $("f-where").value.trim().slice(0, 90),
    note: $("f-note").value.trim().slice(0, 400), type: form.type, lane: form.lane, severity: form.sev, trip: form.trip
  };
  const wantGeo = $("f-geo").checked;
  const sentWhere = $("f-where").value, sentNote = $("f-note").value;
  try {
    const pos = wantGeo ? await getPosition() : null;
    if (wantGeo && !pos) showMsg("Couldn't get your location, so the report is posted without a pin.", "");
    await insertReport({ ...snap, lat: pos ? pos.lat : null, lng: pos ? pos.lng : null });
    showMsg("Posted. Thanks for looking out for the next driver.", "ok");
    if (CFG.WHATSAPP_CHANNEL) $("f-msg").insertAdjacentHTML("beforeend", ` <a href="${esc(CFG.WHATSAPP_CHANNEL)}" target="_blank" rel="noopener">Get weekly road updates on WhatsApp</a>.`);
    if ($("f-where").value === sentWhere) $("f-where").value = "";
    if ($("f-note").value === sentNote) $("f-note").value = "";
    if (form.trip === snap.trip) { form.trip = ""; seg("f-trip", TRIPS, "trip", true); }
    loadReports();
  } catch (err) {
    showMsg(friendlyError(err), "err");
  } finally { btn.disabled = false; }
});

function friendlyError(err) {
  const m = (err && err.message) || "";
  if (/Too many reports/i.test(m)) return "You've posted a lot in the last hour. Try again a bit later.";
  if (/JWT|auth|permission|row-level/i.test(m)) return "Please sign in again, then try once more.";
  return "Couldn't post just now. Check your signal and try again.";
}

/* ---------- Quick report ---------- */
const qkRoad = $("qk-road");
qkRoad.value = store.get("hkr-road") || "";
qkRoad.addEventListener("change", () => store.set("hkr-road", qkRoad.value.trim()));
QUICK.forEach(k => {
  const t = document.createElement("button");
  t.className = "tile"; t.type = "button"; t.textContent = label(TYPES, k);
  t.onclick = () => quickReport(k, t);
  $("tiles").appendChild(t);
});
function qkStatus(text) { const s = $("qk-status"); s.textContent = text; s.hidden = !text; }

$("qk-locate").onclick = async () => {
  qkStatus("Finding your location…");
  const pos = await getPosition();
  if (!pos) { qkStatus("Couldn't get your location. Allow location for this site, or type the road."); return; }
  state.lastPos = pos;
  const road = await roadAt(pos);
  if (road) { qkRoad.value = road; store.set("hkr-road", road); qkStatus("Found you on " + road + ". Add a direction if it helps, e.g. " + road + " Northbound."); }
  else qkStatus("Got your location, but couldn't name the road. Type it in.");
};

async function quickReport(type, btn) {
  if (!requireSignIn()) return;
  btn.disabled = true;
  let raw = qkRoad.value.trim();
  try {
    const pos = await getPosition(6000);
    if (!raw && pos) { raw = await roadAt(pos); if (raw) qkRoad.value = raw; }
    if (!raw) { qkRoad.focus(); toast("Type the road you're on first, e.g. N3 Northbound."); return; }
    store.set("hkr-road", raw);
    const { road, dir } = splitRoad(raw);
    const id = await insertReport({
      road: road.slice(0, 40), direction: dir, type, quick: true,
      severity: type === "crash" || type === "flood" ? "avoid" : "slow",
      lat: pos ? pos.lat : null, lng: pos ? pos.lng : null
    });
    toast(label(TYPES, type) + " reported on " + raw + (pos ? ", pinned to your location." : "."), async () => {
      const { error } = await sb.from("reports").delete().eq("id", id); if (error) throw error; loadReports();
    });
    loadReports();
  } catch (err) {
    toast(friendlyError(err));
  } finally { btn.disabled = false; }
}

/* ---------- Map ---------- */
let map = null, layer = null, didFit = false;
if (window.L && $("map")) {
  map = L.map("map", { scrollWheelZoom: false }).setView([-28.6, 25.5], 5);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  layer = L.layerGroup().addTo(map);
}
function renderMap(list) {
  if (!map) return;
  layer.clearLayers();
  const pts = [];
  // Only show the map once there's something on it: an empty map makes the site look empty.
  const band = document.querySelector(".map-band");
  const hasPins = list.some(r => typeof r.lat === "number" && typeof r.lng === "number");
  const show = hasPins || !!state.near;
  if (band && band.hidden === show) { band.hidden = !show; if (show) map.invalidateSize(); }
  list.forEach(r => {
    if (typeof r.lat !== "number" || typeof r.lng !== "number") return;
    const stale = r.cleared > r.confirms;
    const m = L.circleMarker([r.lat, r.lng], {
      radius: 9, weight: 3, color: "#262c2a", fillColor: SEV_COLOR[r.sev] || SEV_COLOR[""], fillOpacity: stale ? 0.35 : 0.95
    }).bindPopup(`<b>${esc(r.road)}${r.dir ? " " + esc(r.dir) : ""}</b><br>${esc(label(TYPES, r.type))}${r.sev ? (ROAD ? ", " : " · ") + esc(label(SEVS, r.sev)) : ""}${r.lane ? (ROAD ? ", " : " · ") + esc(label(LANES, r.lane)) : ""}<br>${r.note ? esc(r.note) + "<br>" : ""}<small>${r.example ? "Example" : esc(ago(r.createdAt))}</small>`);
    m.addTo(layer); pts.push([r.lat, r.lng]);
  });
  if (state.near) {
    L.circle([state.near.lat, state.near.lng], { radius: 30000, color: "#f2b705", weight: 2, fill: false }).addTo(layer);
  }
  if (pts.length && (!didFit || state.q || state.near)) {
    map.fitBounds(pts.concat(state.near ? [[state.near.lat, state.near.lng]] : []), { padding: [30, 30], maxZoom: 13 });
    didFit = true;
  } else if (state.near) map.setView([state.near.lat, state.near.lng], 10);
}

/* ---------- Feed ---------- */
function visible() {
  const cutoff = Date.now() - state.ageDays * 86400000;
  const q = norm(state.q);
  const tokens = q ? q.split(" ").filter(Boolean) : [];
  return state.reports.filter(r => !state.myFlags.has(r.id) && (r.example || r.createdAt >= cutoff) &&
    (!tokens.length || (text => tokens.every(t => text.includes(t)))(norm([r.road, r.dir, r.where, r.note].join(" ")))) &&
    (!state.near || (typeof r.lat === "number" && km(state.near, r) <= 30)));
}

/* Until drivers are reporting, the homepage leads with the busiest holiday guides instead of an empty feed. */
const PLAN_ROUTES = [["durban-joburg", true], ["joburg-mthatha", false], ["joburg-ballito", false], ["joburg-capetown", false], ["durban-portstjohns", false], ["joburg-beitbridge", false]];
function renderPlan(el) {
  if (ROAD) {   // the same list, drawn once: it doesn't depend on driver reports
    if (el.innerHTML) return;
    el.innerHTML = `<h2>Planning a long drive?</h2><ul class="rows">${PLAN_ROUTES.map(([id, rev]) => {
      const r = ROUTES.find(x => x.id === id); if (!r) return "";
      return `<li><a href="${esc(guidePath(r, rev))}" data-g="${esc(id)}" data-rev="${rev ? 1 : ""}"><b>${esc(orient(r, rev).title)}</b><span>${esc(Math.round(r.distanceKm).toLocaleString("en-ZA"))} km, ${esc(r.driveTime.replace(/^About/, "about"))}</span><i class="fee${r.tollTotal ? "" : " word"}">${esc(r.tollTotal || "Tolls vary")}</i><i class="chev"></i></a></li>`;
    }).join("")}</ul><p class="more"><a href="tolls/">All toll fees 2026</a></p>`;
    return;
  }
  const rows = PLAN_ROUTES.map(([id, rev]) => {
    const r = ROUTES.find(x => x.id === id); if (!r) return "";
    const g = orient(r, rev);
    return `<li><a href="${esc(guidePath(r, rev))}" data-plan="${esc(id)}" data-rev="${rev ? 1 : ""}"><b>${esc(g.title)}</b><span>${esc(Math.round(r.distanceKm).toLocaleString("en-ZA"))} km, ${esc(r.driveTime)}</span><i>${esc(r.tollTotal || "Tolls vary")}</i></a></li>`;
  }).join("");
  el.innerHTML = `<div class="plan"><h2>Planning a long drive?</h2>
    <p class="note">Popular long routes, with toll fees and the best time to leave.</p>
    <ul class="plan-list">${rows}</ul>
    <div class="plan-foot"><a href="tolls/">All toll fees 2026</a><a href="#p-guides" id="plan-all">All ${ROUTES.length} route guides</a></div>
    <p class="note">No driver reports in the last few days. Driven a road lately? <button class="linkbtn" type="button" id="check-report">Tell the next driver</button></p></div>`;
  el.querySelectorAll("[data-plan]").forEach(a => a.onclick = e => {
    if (e.metaKey || e.ctrlKey) return;
    const r = ROUTES.find(x => x.id === a.dataset.plan); if (!r) return;
    e.preventDefault(); openGuide(r, !!a.dataset.rev);
  });
  $("plan-all").onclick = e => { e.preventDefault(); const s = $("p-guides"); s.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => s.focus({ preventScroll: true }), 400); };
  $("check-report").onclick = () => {
    document.querySelector(".quick-band").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => qkRoad.focus({ preventScroll: true }), 400);
  };
}
/* Road: search, map and reports only show once drivers have reported something (or the reports couldn't be loaded). */
function renderReports(list) {
  const any = state.reports.some(r => !r.example), real = list.filter(r => !r.example);
  const noReports = $("no-reports"); if (noReports) noReports.hidden = any || !state.loaded || state.loadError;
  if (!$("reports")) return;
  renderPlan($("check"));
  $("reports").hidden = !any && !state.loadError;
  const n = real.filter(r => r.type !== "tip").length, avoid = real.filter(r => r.sev === "avoid").length, lanes = {};
  real.forEach(r => { if (r.lane && r.lane !== "any") lanes[r.lane] = (lanes[r.lane] || 0) + 1; });
  const top = Object.entries(lanes).sort((a, b) => b[1] - a[1])[0];
  $("stats").innerHTML = real.length ? `<p>${n} hazard${n === 1 ? "" : "s"} reported${avoid ? `, ${avoid} marked "avoid"` : ""}.${top ? ` <b>${esc(label(LANES, top[0]))}</b> is recommended by ${top[1]} driver${top[1] === 1 ? "" : "s"}.` : ""}</p>` : "";
}
function renderCheck(list) {
  if (ROAD) { renderReports(list); return; }
  const el = $("check");
  const where = state.near ? "Within 30 km of you" : state.q ? esc(state.q) : "All roads";
  const real = list.filter(r => !r.example);
  if (state.loadError && !state.reports.some(r => !r.example)) {
    el.innerHTML = `<div><div class="eyebrow">Drive check</div><h2>${where}</h2></div>
      <p class="note" style="color:var(--asphalt-muted)">Couldn't load driver reports just now, so we can't say what's on the road. Check your signal and try again.</p>`;
    return;
  }
  if (!real.length && !state.q && !state.near && state.loaded) { renderPlan(el); return; }
  if (!real.length) {
    el.innerHTML = `<div><div class="eyebrow">Drive check</div><h2>${where}</h2></div>
      <p class="note" style="color:var(--asphalt-muted)">Nothing reported yet, which doesn't mean the road is clear. Driven it lately? Tell the next driver.</p>
      <div><button class="btn small" type="button" id="check-report">Post a quick report</button></div>`;
    $("check-report").onclick = () => {
      document.querySelector(".quick-band").scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => qkRoad.focus({ preventScroll: true }), 400);
    };
    return;
  }
  const hazards = real.filter(r => r.type !== "tip").length;
  const avoid = real.filter(r => r.sev === "avoid").length;
  const laneCount = {};
  real.forEach(r => { if (r.lane && r.lane !== "any") laneCount[r.lane] = (laneCount[r.lane] || 0) + 1; });
  const topLane = Object.entries(laneCount).sort((a, b) => b[1] - a[1])[0];
  const trips = real.filter(r => r.trip);
  const score = { smooth: 0, ok: 1, rough: 2 };
  const avg = trips.length ? trips.reduce((s, r) => s + score[r.trip], 0) / trips.length : null;
  const tripWord = avg === null ? "No trip ratings" : avg < 0.6 ? "Mostly smooth" : avg < 1.4 ? "Mixed" : "Mostly rough";
  const newest = Math.max(...real.map(r => r.createdAt));
  el.innerHTML = `<div><div class="eyebrow">Drive check · ${state.ageDays === 1 ? "today" : "last " + state.ageDays + " days"}</div><h2>${where}</h2></div>
    <div class="stats">
      <div class="stat"><b>${hazards}</b><small>hazards reported</small></div>
      <div class="stat"><b>${avoid}</b><small>marked "avoid"</small></div>
      <div class="stat"><b class="word">${tripWord}</b><small>${trips.length} driver${trips.length === 1 ? "" : "s"} rated their trip</small></div>
      <div class="stat"><b class="word">${ago(newest)}</b><small>latest report</small></div>
    </div>
    ${topLane ? `<div><span class="lane-sign">${esc(label(LANES, topLane[0]))}</span><span class="lane-note">${topLane[1]} driver${topLane[1] === 1 ? "" : "s"} recommend it</span></div>` : ""}`;
}

const SEP = ROAD ? ", " : " · ";
const voteCount = n => ROAD ? ` (${n})` : ` · ${n}`;
function card(r) {
  const stale = r.cleared > r.confirms;
  const mine = !!state.user && state.myReports.has(r.id);
  const myVote = state.myVotes.get(r.id);
  const canVote = !r.example && CONNECTED;
  return `<article class="card${stale ? " stale" : ""}${state.focusId === r.id ? " focus" : ""}" id="r-${esc(r.id)}">
    <div class="card-top">
      ${r.example ? `<span class="pill ex">Example</span>` : ""}
      <span class="road">${esc(r.road)}${r.dir ? ` <span class="dir">${esc(r.dir)}</span>` : ""}</span>
      <span class="pill">${esc(label(TYPES, r.type))}</span>
      ${r.sev ? `<span class="pill sev-${esc(r.sev)}">${esc(label(SEVS, r.sev))}</span>` : ""}
      ${r.lane ? `<span class="pill lane">${esc(label(LANES, r.lane))}</span>` : ""}
    </div>
    ${r.where ? `<div class="where">${esc(r.where)}</div>` : ""}
    ${r.note ? `<p class="body-text">${esc(r.note)}</p>` : ""}
    <div class="meta">
      <span>${esc(r.authorName || "A driver")}${SEP}${r.example ? "2h ago" : ago(r.createdAt)}${r.quick ? SEP + "quick report" : ""}${typeof r.lat === "number" ? `${SEP}<button class="linkbtn" data-act="map" data-id="${esc(r.id)}">on map</button>` : ""}${r.trip ? SEP + "trip: " + esc(label(TRIPS, r.trip).toLowerCase()) : ""}${stale ? SEP + "probably cleared" : ""}</span>
      <span class="votes">
        ${canVote ? `<button class="vote" type="button" data-act="confirm" data-id="${esc(r.id)}" aria-pressed="${myVote === "confirm"}">Still there${voteCount(r.confirms)}</button>
        <button class="vote" type="button" data-act="clear" data-id="${esc(r.id)}" aria-pressed="${myVote === "clear"}">Gone now${voteCount(r.cleared)}</button>`
        : `<span>${r.confirms} still there${SEP}${r.cleared} gone</span>`}
        ${r.example ? "" : `<a class="wa-link" href="${esc(waLink(reportShareText(r)))}" target="_blank" rel="noopener">Share on WhatsApp</a>`}
        ${mine ? `<button class="linkbtn" type="button" data-act="delete" data-id="${esc(r.id)}">Delete</button>` : ""}
        ${canVote && !mine ? `<button class="linkbtn" type="button" data-act="flag" data-id="${esc(r.id)}">Flag</button>` : ""}
      </span>
    </div>
  </article>`;
}

function render() {
  const list = visible();
  renderCheck(list);
  renderMap(list);
  refreshGuideLive();
  renderMyTrips();
  if (!$("feed")) return;
  $("feed-title").textContent = state.near ? "Reports near you" : state.q ? "Reports matching " + state.q : "Latest from the road";
  const realCount = list.filter(r => !r.example).length;
  if ($("feed-count")) $("feed-count").textContent = realCount ? realCount + " report" + (realCount === 1 ? "" : "s") : "";
  const feed = $("feed");
  if (realCount) { feed.innerHTML = list.map(card).join(""); return; }
  if (state.loadError && !state.reports.some(r => !r.example)) {
    feed.innerHTML = `<div class="empty"><p class="note" style="color:var(--ink)">Couldn't load reports just now. This doesn't mean the roads are clear. Check your signal and try again.</p><div><button class="btn small" type="button" id="feed-retry">Try again</button></div></div>`;
    $("feed-retry").onclick = () => { feed.innerHTML = `<div class="empty"><p class="note">Loading reports…</p></div>`; loadReports(); };
    return;
  }
  const why = !state.loaded ? "Loading reports…" :
    state.reports.some(r => !r.example) ? "Nothing matches in this time window. Try a wider window or a shorter search." :
    "No reports yet. Here's what one looks like:";
  // No real reports anywhere yet: the planning list above does the work, so skip the empty feed and example card.
  const noneAtAll = state.loaded && !state.reports.some(r => !r.example);
  const head = document.querySelector(".feed-head"); if (head) head.hidden = noneAtAll && !state.q && !state.near;
  if (noneAtAll && !state.q && !state.near) { feed.innerHTML = ""; return; }
  feed.innerHTML = `<div class="empty"><p class="note" style="color:var(--ink)">${why}</p>${state.reports.some(r => !r.example) ? "" : card(EXAMPLE)}</div>`;
}

on("feed", "click", async e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const r = state.reports.find(x => x.id === b.dataset.id) || (b.dataset.id === "example" ? EXAMPLE : null);
  if (!r) return;
  if (b.dataset.act === "map") { if (map) { map.setView([r.lat, r.lng], 14); $("map").scrollIntoView({ behavior: "smooth", block: "center" }); } return; }
  if (!requireSignIn()) return;
  if (b.dataset.act === "flag") { openFlag(r.id); return; }
  b.disabled = true;
  try {
    if (b.dataset.act === "delete") {
      const { error } = await sb.from("reports").delete().eq("id", r.id); if (error) throw error;
    } else {
      const want = b.dataset.act;
      const current = state.myVotes.get(r.id);
      if (current === want) {
        const { error } = await sb.from("votes").delete().eq("report_id", r.id).eq("user_id", state.user.id); if (error) throw error;
        state.myVotes.delete(r.id);
      } else {
        const { error } = await sb.from("votes").upsert({ report_id: r.id, user_id: state.user.id, vote: want }, { onConflict: "report_id,user_id" }); if (error) throw error;
        state.myVotes.set(r.id, want);
      }
    }
    loadReports();
  } catch (err) { toast("Couldn't save that. Check your signal and try again."); }
  finally { b.disabled = false; }
});

/* ---------- Filters ---------- */
on("q", "input", e => { state.q = e.target.value; render(); });
on("age-chips", "click", async e => {
  const b = e.target.closest(".chip"); if (!b) return;
  if (b.id === "near-me") {
    if (state.near) { state.near = null; b.setAttribute("aria-pressed", "false"); render(); return; }
    b.textContent = "Finding you…";
    const pos = await getPosition();
    b.textContent = "Near me";
    if (!pos) { toast("Couldn't get your location. Allow location for this site and try again."); return; }
    state.near = pos; b.setAttribute("aria-pressed", "true"); render(); return;
  }
  state.ageDays = +b.dataset.age;
  document.querySelectorAll("#age-chips [data-age]").forEach(c => c.setAttribute("aria-pressed", c === b));
  render();
});

/* ---------- Data loading ---------- */
let loadTimer = null, loadSeq = 0;
async function loadReports() {
  if (!CONNECTED) return;
  const seq = ++loadSeq;
  const since = new Date(Date.now() - 14 * 86400000).toISOString();
  let res;
  try { res = await sb.from("reports").select(REPORT_COLUMNS).gte("created_at", since).order("created_at", { ascending: false }).limit(500); }
  catch (e) { res = { data: null, error: e }; }
  if (seq !== loadSeq) return; // a newer load has started; ignore this older answer
  if (res.error || !res.data) { state.loadError = true; }
  else {
    state.loadError = false;
    const rows = res.data.map(fromRow);
    // Keep a report opened from a shared link even if it's older than the newest 500.
    if (state.extraReport && !rows.some(r => r.id === state.extraReport.id)) rows.push(state.extraReport);
    state.reports = rows;
  }
  state.loaded = true;
  render();
  if (state.pendingReport) focusPendingReport();
}
let voteGen = 0;
async function loadMyVotes() {
  const gen = ++voteGen;
  state.myVotes = new Map();
  state.myReports = new Set();
  state.myFlags = new Set();
  if (!CONNECTED || !state.user) { render(); return; }
  const uid = state.user.id;
  const [votes, mine, flags] = await Promise.all([
    sb.from("votes").select("report_id, vote").eq("user_id", uid),
    sb.rpc("my_report_ids"),
    sb.from("report_flags").select("report_id").eq("user_id", uid)
  ]);
  // Ignore answers for an account that has since signed out or changed.
  if (gen !== voteGen || !state.user || state.user.id !== uid) return;
  const v2 = new Map(), m2 = new Set(), f2 = new Set();
  (votes.data || []).forEach(v => v2.set(v.report_id, v.vote));
  (flags.data || []).forEach(f => f2.add(f.report_id));
  (mine.data || []).forEach(row => m2.add(typeof row === "string" ? row : (row.my_report_ids || row.id)));
  state.myVotes = v2; state.myReports = m2; state.myFlags = f2;
  render();
}

/* ---------- Trip briefing: built-in route guides + live driver reports ---------- */
const briefBand = $("briefing"), briefBody = $("briefing-body");
const ROUTES = window.HKR_ROUTES || [], PLACES = window.HKR_PLACES || {};
const REPORT_KIND = { pothole: "hazard", lane: "roadworks", works: "roadworks", robots: "hazard", flood: "weather", debris: "hazard", crash: "hazard", hotspot: "safety", slow: "hazard", fog: "weather", tip: "tip" };
let briefCtl = null;

function placeKey(input) {
  const s = norm(input).replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  if (!s) return null;
  for (const [key, aliases] of Object.entries(PLACES)) if (aliases.includes(s)) return key;
  let best = null, bestLen = 0;
  for (const [key, aliases] of Object.entries(PLACES)) {
    for (const a of aliases) {
      if (a.length < 4 || a.length <= bestLen) continue;
      if ((" " + s + " ").includes(" " + a + " ")) { best = key; bestLen = a.length; }
    }
  }
  return best;
}

const PARENT = window.HKR_PLACE_PARENT || {};
const PLACE_LABELS = window.HKR_PLACE_LABELS || {};
function withParents(k) { return PARENT[k] ? [k, PARENT[k]] : [k]; }
function findGuideKeys(f, t) {
  if (!f || !t) return null;
  // Within one city (e.g. Soweto to the East Rand, or Umhlanga to Durban), only a guide written for that exact trip counts.
  const sameCity = (PARENT[f] && (PARENT[f] === PARENT[t] || PARENT[f] === t)) || (PARENT[t] && PARENT[t] === f);
  const fs = sameCity ? [f] : withParents(f), ts = sameCity ? [t] : withParents(t);
  for (const fk of fs) for (const tk of ts) {
    if (fk === tk) continue;
    for (const r of ROUTES) {
      if (r.a.includes(fk) && r.b.includes(tk)) return { route: r, reversed: false };
      if (r.b.includes(fk) && r.a.includes(tk)) return { route: r, reversed: true };
    }
  }
  return null;
}
function findGuide(from, to) {
  const f = placeKey(from), t = placeKey(to);
  if (!f || !t || f === t) return null;
  return findGuideKeys(f, t);
}

/* Distance in km from a point to a polyline of [lat, lng] waypoints (flat-earth approximation, fine at these scales). */
const ROUTE_PATHS = window.HKR_ROUTE_PATHS || {};
function kmToPath(pt, path) {
  const kx = 111.32 * Math.cos(pt.lat * Math.PI / 180), ky = 110.57;
  let best = Infinity;
  for (let i = 0; i < path.length - 1; i++) {
    const ax = (path[i][1] - pt.lng) * kx, ay = (path[i][0] - pt.lat) * ky;
    const bx = (path[i + 1][1] - pt.lng) * kx, by = (path[i + 1][0] - pt.lat) * ky;
    const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
    const t = len2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2)) : 0;
    best = Math.min(best, Math.hypot(ax + t * dx, ay + t * dy));
  }
  return best;
}
/* Recent driver reports that belong to this trip. Pinned reports must lie along the route's corridor;
   unpinned ones that only match a road number are marked so the guide can say they may be elsewhere. */
function reportsOnRoute(route) {
  const cutoff = Date.now() - 3 * 86400000;
  const roads = route.roads.map(r => norm(r));
  const places = route.places.map(p => norm(p));
  const corridor = route.id ? ROUTE_PATHS[route.id] : null;
  const out = [];
  state.reports.forEach(r => {
    if (r.example || r.createdAt < cutoff || r.cleared > r.confirms || state.myFlags.has(r.id)) return;
    const road = norm(r.road);
    const roadHit = roads.some(x => road === x || road.startsWith(x + " "));
    const text = " " + norm([r.road, r.where, r.note].join(" ")) + " ";
    const placeHit = places.some(p => text.includes(" " + p + " ") || text.includes(" " + p));
    if (!roadHit && !placeHit) return;
    if (typeof r.lat === "number" && typeof r.lng === "number" && corridor) {
      if (corridor.paths.some(path => kmToPath(r, path) <= corridor.tol)) out.push({ r, unpinned: false });
      return;
    }
    out.push({ r, unpinned: !placeHit });
  });
  return out;
}

/* Planner controls */
const POPULAR_IDS = ["durban-joburg", "joburg-capetown", "pretoria-kruger", "pretoria-joburg", "capetown-gardenroute", "durban-ballito"];
if ($("popular")) POPULAR_IDS.map(id => ROUTES.find(r => r.id === id)).filter(Boolean).forEach(r => {
  const c = document.createElement("a");
  c.className = "pchip"; c.href = guidePath(r, false); c.textContent = r.title.replace(" to ", " → ");
  c.onclick = e => { e.preventDefault(); openGuide(r, false); };
  $("popular").appendChild(c);
});
const sel = $("p-guides");
if ($("guides-label")) $("guides-label").textContent = "All " + ROUTES.length + " route guides";
if (sel) {
  ROUTES.slice().sort((x, y) => x.title.localeCompare(y.title)).forEach(r => {
    const o = document.createElement("option"); o.value = r.id; o.textContent = r.title; sel.appendChild(o);
  });
  sel.addEventListener("change", () => { const r = ROUTES.find(x => x.id === sel.value); if (r) openGuide(r, false); sel.value = ""; });
}
/* Road's full list: every guide, both directions. */
if ($("guide-list")) $("guide-list").innerHTML = `<ul>${ROUTES.flatMap(r => [false, true].map(rev => ({ r, rev, t: orient(r, rev).title })))
  .sort((x, y) => x.t.localeCompare(y.t)).map(({ r, rev, t }) => `<li><a href="${esc(guidePath(r, rev))}" data-g="${esc(r.id)}" data-rev="${rev ? 1 : ""}">${esc(t)}</a></li>`).join("")}</ul>`;
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-g]"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const r = ROUTES.find(x => x.id === a.dataset.g); if (!r) return;
  e.preventDefault(); openGuide(r, !!a.dataset.rev);
});
on("planner", "submit", e => { e.preventDefault(); getBriefing(false); });

/* ---------- Your trips: guides you've opened, remembered on this device only ---------- */
const TRIPS_KEY = "hkr-trips", TRIPS_MAX = 4;
function loadTrips() {
  try { const t = JSON.parse(store.get(TRIPS_KEY) || "[]"); return Array.isArray(t) ? t.filter(x => x && ROUTES.some(r => r.id === x.id)) : []; }
  catch (_) { return []; }
}
function saveTrips(t) { store.set(TRIPS_KEY, JSON.stringify(t.slice(0, TRIPS_MAX))); }
function rememberTrip(route, reversed) {
  if (!route || !route.id) return;
  const t = loadTrips().filter(x => !(x.id === route.id && !!x.rev === !!reversed));
  t.unshift({ id: route.id, rev: !!reversed, seen: Date.now() });
  saveTrips(t);
  renderMyTrips();
}
function forgetTrip(i) { const t = loadTrips(); t.splice(i, 1); saveTrips(t); renderMyTrips(); }
function renderMyTrips() {
  const box = $("mytrips"), list = $("mytrips-list");
  if (!box) return;
  const trips = loadTrips();
  if (!trips.length) { box.hidden = true; return; }
  box.hidden = false;
  list.innerHTML = trips.map((t, i) => {
    const route = ROUTES.find(r => r.id === t.id);
    const title = ROAD ? orient(route, t.rev).title : orient(route, t.rev).title.replace(" to ", " → ");
    let status;
    if (!CONNECTED) status = "";
    else if (state.loadError && !state.reports.some(r => !r.example)) status = `<span class="trip-status">Reports unavailable</span>`;
    else if (!state.loaded) status = `<span class="trip-status">Checking…</span>`;
    else {
      const live = reportsOnRoute(route);
      const fresh = live.filter(({ r }) => r.createdAt > (t.seen || 0)).length;
      status = fresh ? `<span class="trip-status new">${fresh} new report${fresh === 1 ? "" : "s"}</span>`
        : live.length ? `<span class="trip-status">${live.length} report${live.length === 1 ? "" : "s"}, last 3 days</span>`
        : `<span class="trip-status">No recent reports</span>`;
    }
    return `<div class="trip"><button class="trip-open" type="button" data-trip="${i}"><span class="trip-title">${esc(title)}</span>${status}</button><button class="trip-x" type="button" data-forget="${i}" aria-label="Remove ${esc(title)}">×</button></div>`;
  }).join("");
}
on("mytrips-list", "click", e => {
  const f = e.target.closest("[data-forget]");
  if (f) { forgetTrip(+f.dataset.forget); return; }
  const o = e.target.closest("[data-trip]"); if (!o) return;
  const t = loadTrips()[+o.dataset.trip]; const route = t && ROUTES.find(r => r.id === t.id);
  if (route) openGuide(route, t.rev, false);
});

/* Guides in the same look open on this page. One in the other look has its own page, so go there. */
const HERE_KEY = "hkr-here";
function goToGuide(route, reversed, here) {
  if (here) { try { sessionStorage.setItem(HERE_KEY, JSON.stringify({ id: route.id, reversed: !!reversed, here })); } catch (_) {} }
  location.href = guidePath(route, reversed);
}
/* Road: the homepage and a guide are two views of one page. */
const homeTitle = document.title;
let homeScroll = 0;
function showHome() {
  document.body.dataset.view = "home";
  document.title = homeTitle;
  briefBand.hidden = true; state.guide = null;
  guideStats.stop();
  window.scrollTo(0, homeScroll);
}
if (ROAD) window.addEventListener("popstate", () => {
  if (/^#(g|r)-/.test(location.hash) || !$("planner")) return;
  const p = guideFromPath(location.pathname);
  if (p) openGuide(p.route, p.reversed, false, null, true); else if (document.body.dataset.view === "guide") showHome();
});
function openGuide(route, reversed, keepInputs, here, landed) {
  // landed: the address already points at this guide, so draw it here whatever its look (e.g. offline).
  if (!landed && isRoad(slug(orient(route, reversed).title)) !== ROAD) { rememberTrip(route, reversed); goToGuide(route, reversed, here); return; }
  if (briefCtl) { briefCtl.abort(); briefCtl = null; }
  rememberTrip(route, reversed);
  const g = orient(route, reversed);
  if (here) markProgress(g, here);
  if (!keepInputs && $("p-from")) {
    const a = placeLabel(route.a[0]), b = placeLabel(route.b[0]);
    $("p-from").value = reversed ? b : a; $("p-to").value = reversed ? a : b;
  }
  briefBand.hidden = false;
  g.shareHash = guidePath(route, reversed);
  guideStats.start(route, reversed, !!here);
  renderGuide(g, route);
  if (ROAD) {
    const fromHome = document.body.dataset.view !== "guide";
    if (fromHome) { homeScroll = window.scrollY || 0; document.body.dataset.view = "guide"; document.title = g.title + " | Hamba Kahle Roads"; }
    try { if (fromHome && !landed) history.pushState(null, "", g.shareHash); else history.replaceState(null, "", g.shareHash); } catch (_) {}
    if (fromHome) { window.scrollTo(0, 0); $("g-title").focus({ preventScroll: true }); }
    return;
  }
  try { history.replaceState(null, "", g.shareHash); } catch (_) {}
  briefBand.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function getBriefing(refresh) {
  const from = $("p-from").value.trim(), to = $("p-to").value.trim();
  if (!from || !to) { (from ? $("p-to") : $("p-from")).focus(); return; }
  if (state.here && from.startsWith("My location")) return tripFromHere(state.here, to);
  const hit = findGuide(from, to);
  if (hit) { openGuide(hit.route, hit.reversed, true); return; }
  briefBand.hidden = false;
  state.guide = null;
  guideStats.stop();
  if (location.pathname !== "/" || location.hash) { try { history.replaceState(null, "", "/"); } catch (_) {} }
  if (CFG.AI_BRIEFINGS) return aiBriefing(from, to, refresh);
  renderNoGuide(from, to);
  briefBand.scrollIntoView({ behavior: "smooth", block: "start" });
}


/* ---------- Trip from where you are ---------- */
/* "Use my location" fills From with the driver's position. If they're already part-way along a guide's
   route towards where they're going, that guide opens from where they are: sections behind them fold away. */
const POINTS = window.HKR_POINTS || {};
const compactName = s => norm(s).replace(/[^a-z]/g, "");
function pointFor(name) {
  const c = compactName(name);
  if (POINTS[c]) return { lat: POINTS[c][0], lng: POINTS[c][1] };
  const k = placeKey(name);
  return k && POINTS[k] ? { lat: POINTS[k][0], lng: POINTS[k][1] } : null;
}
/* Where a point sits along a path: km from the path's start to the closest spot on it, how far off it is, and the path's length. */
function alongPath(pt, path) {
  const kx = 111.32 * Math.cos(pt.lat * Math.PI / 180), ky = 110.57;
  let cum = 0, best = { off: Infinity, along: 0 };
  for (let i = 0; i < path.length - 1; i++) {
    const ax = (path[i][1] - pt.lng) * kx, ay = (path[i][0] - pt.lat) * ky;
    const bx = (path[i + 1][1] - pt.lng) * kx, by = (path[i + 1][0] - pt.lat) * ky;
    const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy, len = Math.sqrt(len2);
    const t = len2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2)) : 0;
    const off = Math.hypot(ax + t * dx, ay + t * dy);
    if (off < best.off) best = { off, along: cum + t * len };
    cum += len;
  }
  return { ...best, total: cum };
}
async function townNear(pos) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=12&lat=${pos.lat}&lon=${pos.lng}`, { headers: { "Accept-Language": "en" } });
    if (r.ok) { const a = (await r.json()).address || {}; const t = a.town || a.city || a.village || a.suburb || a.municipality || ""; if (t) return t.slice(0, 40); }
  } catch (_) {}
  let best = "", bestKm = 30;
  for (const k of Object.keys(PLACES)) { const p = POINTS[k]; if (!p) continue; const d = km(pos, { lat: p[0], lng: p[1] }); if (d < bestKm) { bestKm = d; best = placeLabel(k); } }
  return best;
}
/* Fold away the sections already driven and mark the one the driver is on. */
function markProgress(g, here) {
  const pos = name => { const p = pointFor(name); if (!p) return null; const a = alongPath(p, here.path); const d = here.reversed ? a.total - a.along : a.along; return a.off < 40 ? d : null; };
  const now = here.reversed ? here.total - here.along : here.along;
  let marked = false;
  g.legs = g.legs.map(l => {
    const [from, to] = l.name.split(" to ");
    const s = from ? pos(from) : null, e = to ? pos(to) : null;
    if (e != null && e <= now + 2) return { ...l, passed: true };
    if (!marked && s != null && s <= now + 2) { marked = true; return { ...l, here: true }; }
    return l;
  });
  const dest = g.title.split(" to ").pop();
  const left = Math.max(10, Math.round(here.left * 1.05 / 10) * 10);
  g.hereNote = `You're ${here.town ? "near " + here.town : "on this route"}, roughly ${left} km from ${dest}.` + (g.legs.some(l => l.passed) ? " Sections behind you are folded away." : "");
}
function tripFromHere(here, to) {
  const t = placeKey(to);
  if (!t) { $("p-to").focus(); toast("Type where you're heading, e.g. Durban."); return; }
  // Still in (or right next to) a town a guide starts from: use that guide as normal.
  let start = null, startKm = Infinity;
  for (const k of Object.keys(PLACES)) { const p = POINTS[k]; if (!p) continue; const d = km(here, { lat: p[0], lng: p[1] }); if (d < startKm) { startKm = d; start = k; } }
  if (startKm <= 15 && start !== t) { const hit = findGuideKeys(start, t); if (hit) { openGuide(hit.route, hit.reversed, true); return; } }
  // Part-way along a guide's route, heading for the destination.
  const targets = withParents(t), destPt = POINTS[t] ? { lat: POINTS[t][0], lng: POINTS[t][1] } : null;
  let best = null;
  ROUTES.forEach((r, idx) => {
    const corridor = ROUTE_PATHS[r.id]; if (!corridor) return;
    for (const reversed of [false, true]) {
      if (!targets.some(k => (reversed ? r.a : r.b).includes(k))) continue;
      for (const path of corridor.paths) {
        const a = alongPath(here, path);
        if (a.off > corridor.tol) continue;
        // Distance still to go: to the destination town itself if we know where it is, else to the end of the route.
        const d = destPt ? alongPath(destPt, path) : null;
        const left = d && d.off < 40 ? Math.abs(d.along - a.along) : (reversed ? a.along : a.total - a.along);
        // Several guides can share a road (Harrismith is on both the Joburg and Bloemfontein guides to Durban):
        // when they're about as close, prefer the main one, listed first.
        if (!best || a.off < best.off - 3) best = { route: r, reversed, path, ...a, left, town: here.town, idx };
      }
    }
  });
  if (best) { openGuide(best.route, best.reversed, true, best); return; }
  briefBand.hidden = false;
  state.guide = null;
  if (location.pathname !== "/" || location.hash) { try { history.replaceState(null, "", "/"); } catch (_) {} }
  renderNoGuide(here.town || "Where you are", to);
  briefBand.scrollIntoView({ behavior: "smooth", block: "start" });
}
on("p-here", "click", async () => {
  const btn = $("p-here"), label = btn.textContent, from = $("p-from"), hint = from.placeholder;
  // Road's button is a pin with no words, so the box itself says it's looking.
  const busy = yes => { btn.disabled = yes; if (ROAD) { from.placeholder = yes ? "Finding you…" : hint; if (yes) from.value = ""; } else btn.textContent = yes ? "Finding you…" : label; };
  busy(true);
  const pos = await getPosition(10000);
  if (!pos) { busy(false); toast("Couldn't find your location. Allow location for this site, or type where you are."); return; }
  const town = await townNear(pos);
  state.here = { ...pos, town };
  from.value = town ? `My location (near ${town})` : "My location";
  busy(false);
  if ($("p-to").value.trim()) getBriefing(); else $("p-to").focus();
});
on("p-from", "input", () => { state.here = null; });


/* ---------- Guide stats: "Was this useful?" and anonymous reading stats ----------
   No account, email, location or IP is stored, and nothing identifies the visitor.
   Reading stats: how long a guide was open (rounded to a band), how far down it was read, and which buttons
   were used. Sent once when the visitor moves on. Visiting the site with ?nostats=1 turns this off on that device
   (use it on your own phone so your checks don't count). */
const VOTE_KEY = "hkr-guide-votes";
function votedOn(key) { try { return (JSON.parse(store.get(VOTE_KEY) || "{}"))[key] || null; } catch (_) { return null; } }
function rememberVote(key, v) { try { const m = JSON.parse(store.get(VOTE_KEY) || "{}"); m[key] = v; store.set(VOTE_KEY, JSON.stringify(m)); } catch (_) {} }
function voteHtml(where) {
  const s = guideStats.current; if (!s) return "";
  const done = votedOn(s.key);
  if (done) return where === "end" ? `<div class="vote vote-end"><p class="vote-thanks">Thanks for telling us whether this guide helped.</p></div>` : "";
  if (ROAD) return `<div class="vote vote-end" data-vote-box><p class="t">Was this guide useful?</p><div class="pair"><button class="btn" type="button" data-vote="yes">Yes</button><button class="btn" type="button" data-vote="no">No</button></div></div>`;
  return `<div class="vote vote-${where}" data-vote-box>
    <span class="vote-q">Was this guide useful?</span>
    <span class="vote-btns"><button class="chip" type="button" data-vote="yes">👍 Yes</button><button class="chip" type="button" data-vote="no">👎 No</button></span>
  </div>`;
}
async function sendVote(helpful, comment) {
  const s = guideStats.current; if (!s || !CONNECTED) return false;
  const { error } = await sb.from("guide_votes").insert({ route_id: s.route_id, reversed: s.reversed, helpful, comment: comment ? comment.slice(0, 500) : null });
  return !error;
}
briefBody.addEventListener("click", async e => {
  const b = e.target.closest("[data-vote]");
  if (b) {
    const s = guideStats.current; if (!s) return;
    const yes = b.dataset.vote === "yes";
    guideStats.act("vote");
    rememberVote(s.key, yes ? "yes" : "no");
    if (yes) {
      sendVote(true);
      briefBody.querySelectorAll("[data-vote-box]").forEach(el => el.outerHTML = `<div class="vote"><p class="vote-thanks">Thanks! Glad it helped. Hamba kahle.</p></div>`);
    } else {
      briefBody.querySelectorAll("[data-vote-box]").forEach(el => el.outerHTML = `<div class="vote vote-no" data-no-box>
        <label class="field"><span>Sorry about that. What was missing or wrong? (optional)</span>
        <textarea id="vote-comment" maxlength="500" placeholder="e.g. The toll at Mooi was more, or the guide skipped the turn-off at…"></textarea></label>
        <button class="btn small" type="button" data-vote-send>Send</button></div>`);
      const first = briefBody.querySelector("[data-no-box]"); briefBody.querySelectorAll("[data-no-box]").forEach(el => { if (el !== first) el.remove(); });
      first.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }
  if (e.target.closest("[data-vote-send]")) {
    const box = briefBody.querySelector("[data-no-box]");
    await sendVote(false, ($("vote-comment") || {}).value?.trim());
    if (box) box.outerHTML = `<div class="vote"><p class="vote-thanks">Thanks. We'll use that to fix the guide.</p></div>`;
    return;
  }
  countTap(e);
});
function countTap(e) {
  if (e.target.closest(".wa-cta a")) guideStats.act("road watch");
  else if (e.target.closest("a.wa")) guideStats.act("whatsapp");
  else if (e.target.closest("#g-copy, [data-copy]")) guideStats.act("copy link");
  else if (e.target.closest("[data-tollpage]")) guideStats.act("toll page");
  else if (e.target.closest("[data-maps]")) guideStats.act("maps " + e.target.closest("[data-maps]").dataset.maps);
  else if (e.target.closest("[data-road]")) guideStats.act("see reports");
}
document.addEventListener("click", e => { if (e.target.closest("#tiles button, #f-submit")) guideStats.act("report"); });

const guideStats = (() => {
  try { if (/[?&]nostats=1/.test(location.search)) store.set("hkr-nostats", "1"); } catch (_) {}
  const off = () => store.get("hkr-nostats") === "1" || !CONNECTED || TEST_COPY;
  // cur is the reading record: sent once, then cleared, when the page is hidden. open is the guide on screen: it stays, so votes still work afterwards.
  let cur = null, open = null, observer = null;
  const DEPTHS = ["top", "when to drive", "middle", "end"];
  function band(ms) { return ms < 10000 ? "under 10s" : ms < 60000 ? "10-60s" : ms < 180000 ? "1-3 min" : "over 3 min"; }
  function send() {
    if (!cur || cur.sent || off()) { cur = null; return; }
    cur.sent = true;
    const row = { route_id: cur.route_id, reversed: cur.reversed, time_band: band(Date.now() - cur.t0 - cur.hiddenMs),
      depth: DEPTHS[cur.depth], actions: [...cur.actions].slice(0, 8), on_the_road: cur.here };
    try {
      fetch(CFG.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/guide_views", { method: "POST", keepalive: true,
        headers: { apikey: CFG.SUPABASE_ANON_KEY, Authorization: "Bearer " + CFG.SUPABASE_ANON_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(row) }).catch(() => {});
    } catch (_) {}
    cur = null;
  }
  function watch() {
    if (observer) observer.disconnect();
    if (!cur || !("IntersectionObserver" in window)) return;
    const legs = briefBody.querySelectorAll(".leg");
    const marks = [[briefBody.querySelector(".when") || briefBody.querySelector(ROAD ? ".before" : ".live"), 1],
      [legs[Math.floor(legs.length / 2)], 2], [briefBody.querySelector(".vote-end") || legs[legs.length - 1], 3]];
    observer = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting && cur) cur.depth = Math.max(cur.depth, +en.target.dataset.depth);
    }), { threshold: 0.3 });
    marks.forEach(([el, n]) => { if (el) { el.dataset.depth = n; observer.observe(el); } });
  }
  document.addEventListener("visibilitychange", () => {
    if (!cur) return;
    if (document.visibilityState === "hidden") { cur.hiddenAt = Date.now(); send(); }
  });
  window.addEventListener("pagehide", send);
  return {
    get current() { return open; },
    start(route, reversed, here) {
      send();
      cur = { route_id: route.id, reversed: !!reversed, key: route.id + (reversed ? ":r" : ""), here, t0: Date.now(), hiddenMs: 0, depth: 0, actions: new Set(), sent: false };
      open = { route_id: cur.route_id, reversed: cur.reversed, key: cur.key };
      if (here) cur.actions.add("use my location");
      setTimeout(watch, 0);
    },
    act(name) { if (cur) cur.actions.add(name); },
    stop: send
  };
})();

/* Sharing */
const SITE_URL = location.origin + "/";
/* Every guide also has its own address (/guides/durban-to-johannesburg) so search engines can list it.
   It opens this same one-page site with that guide showing. */
function guidePath(route, reversed) { return "/guides/" + slug(orient(route, reversed).title); }
function guideFromPath(path) {
  const m = (path || "").match(/^\/guides\/([a-z0-9-]+?)(?:\.html)?\/?$/);
  if (!m) return null;
  for (const r of ROUTES) for (const rev of [false, true]) if (slug(orient(r, rev).title) === m[1]) return { route: r, reversed: rev };
  return null;
}
const waLink = text => "https://wa.me/?text=" + encodeURIComponent(text);
function guideHash(route, reversed) { return "#g-" + route.id + (reversed ? "-r" : ""); }
function reportShareText(r) {
  const parts = [label(TYPES, r.type) + " on " + r.road + (r.dir ? " " + r.dir : "")];
  if (r.where) parts.push(r.where);
  if (r.sev) parts.push(label(SEVS, r.sev));
  if (r.lane) parts.push(label(LANES, r.lane));
  return "Heads up: " + parts.join(", ") + " (reported " + ago(r.createdAt) + ").\n" +
    (r.note ? r.note + "\n" : "") + "More road reports on Hamba Kahle Roads: " + SITE_URL + "#r-" + r.id;
}
function guideShareText(g, hash) {
  return "Driving " + g.title + "? Here's what to look out for: tolls, passes, fuel stops and recent reports from other drivers.\n" +
    "Hamba Kahle Roads: " + location.origin + hash;
}
async function copyText(text, btn) {
  const done = () => { const t = btn.textContent; btn.textContent = "Link copied"; setTimeout(() => btn.textContent = t, 1600); };
  try { await navigator.clipboard.writeText(text); done(); }
  catch (_) { window.prompt && window.prompt("Copy this link:", text); }
}

const GUIDE_SHOW = 10;
function guideCountText(live) {
  if (state.loadError && !state.reports.some(r => !r.example)) return `Driver reports <b>unavailable</b>`;
  return `<b>${live.length}</b> driver report${live.length === 1 ? "" : "s"} in the last 3 days`;
}
function guideLiveHtml(live) {
  if (state.loadError && !state.reports.some(r => !r.example)) {
    return `<h3>From drivers, last 3 days</h3><p class="note">Couldn't load driver reports just now, so we can't say what's on these roads. Check your signal and try again.</p>`;
  }
  if (!state.loaded && CONNECTED) return `<h3>From drivers, last 3 days</h3><p class="note">Loading driver reports…</p>`;
  const items = live.slice(0, GUIDE_SHOW).map(({ r, unpinned }) => ({
    kind: REPORT_KIND[r.type] || "hazard",
    title: `${label(TYPES, r.type)} on ${r.road}${r.dir ? " " + r.dir : ""}`,
    detail: [r.where, r.note, r.lane ? label(LANES, r.lane) : "", "reported " + ago(r.createdAt),
      unpinned ? "no location pinned, so it may be elsewhere on the " + r.road : ""].filter(Boolean).join(SEP)
  }));
  return `<h3>From drivers, last 3 days</h3>
    ${items.length ? `<div class="items${ROAD ? " loose" : ""}">${items.map(it => itemHtml(it, true)).join("")}</div>
      ${live.length > GUIDE_SHOW ? `<p class="note">Showing the newest ${GUIDE_SHOW} of ${live.length}. ${ROAD ? `<a href="./">See them all on the homepage</a>.` : "Search the road below to see them all."}</p>` : ""}`
      : `<p class="note">No driver reports on these roads in the last 3 days. That doesn't mean there are no hazards, only that nobody has reported any. Driven it recently? Add a quick report below so the next driver knows.</p>`}`;
}
/* Road: reports from drivers sit above the route when there are any, and by the report buttons when there aren't. */
function placeLive(live) {
  const box = $("g-live"), spot = $(live.length ? "live-top" : "live-end");
  if (box && spot && box.parentNode !== spot) spot.appendChild(box);
}
/* Keep an open guide's driver section in step with the latest reports, votes and flags. */
function refreshGuideLive() {
  if (!state.guide || briefBand.hidden) return;
  const live = reportsOnRoute(state.guide.original);
  const box = $("g-live"), count = $("g-live-count");
  if (box) box.innerHTML = guideLiveHtml(live);
  placeLive(live);
  if (count) count.innerHTML = guideCountText(live);
}
/* ---------- Hand off to a maps app ----------
   Where a maps app might pick a different road from the guide, Google Maps gets one town from the guide as a stop
   (e.g. Ixopo, so Joburg to Mthatha follows the R56). Apple Maps and Waze only take a destination, so a note asks drivers
   to stick to the guide's route. Nothing is sent to us; these are plain links to the person's own app. */
const MAPS_NAME = { kruger: "Malelane Gate, Kruger National Park", gqeberha: "Gqeberha", southcoast: "Margate", gardenroute: "Knysna",
  mbombela: "Mbombela", beitbridge: "Beitbridge Border Post", lebombo: "Lebombo Border Post", langebaan: "Langebaan", hipark: "Nyalazi Gate", eswatini: "Oshoek Border Post",
  panorama: null, khayelitsha: null, eastrand: null, westrand: null, southern: null, drakensberg: null };
const MAPS_STOPS = { "joburg-mthatha": ["Ixopo"], "joburg-gqeberha": ["Cradock"], "joburg-jbay": ["Cradock"], "joburg-eastlondon": ["Aliwal North"],
  "bloem-durban": ["Bethlehem"], "joburg-clarens": ["Reitz"], "durban-drakensberg": ["Winterton"], "durban-underberg": ["Bulwer"],
  "dundee-durban": ["Ladysmith"], "durban-portstjohns": ["Bizana"], "joburg-panorama": ["Belfast"],
  "joburg-george": ["Graaff-Reinet"], "joburg-hoedspruit": ["Dullstroom"], "joburg-sodwana": ["Piet Retief", "Hluhluwe"], "joburg-upington": ["Vryburg"], "capetown-eastlondon": ["Makhanda"] };
function mapsEnd(key, fallback) {
  const pt = POINTS[key] || fallback;
  const label = key in MAPS_NAME ? MAPS_NAME[key] : placeLabel(key);
  return { ll: pt ? `${pt[0]},${pt[1]}` : "", q: label && /^[A-Za-z' ,-]+$/.test(label) ? `${label}, South Africa` : (pt ? `${pt[0]},${pt[1]}` : "") };
}
function mapsHtml(g, route) {
  const corridor = ROUTE_PATHS[route.id], path = corridor && corridor.paths && corridor.paths[0];
  if (!path || path.length < 2) return "";
  const rev = !!g.reversed, typed = k => placeKey(($("p-" + k) || {}).value || "");
  const pick = (list, typedKey) => list.includes(typedKey) ? typedKey : list[0];
  let from = mapsEnd(pick(route.a, typed(rev ? "to" : "from")), path[0]);
  let to = mapsEnd(pick(route.b, typed(rev ? "from" : "to")), path[path.length - 1]);
  if (rev) [from, to] = [to, from];
  if (!from.q || !to.q || !to.ll) return "";
  // Stops only where a maps app might otherwise pick a different road from the guide (each stop is a pause in navigation).
  let stops = (MAPS_STOPS[route.id] || []).map(t => t + ", South Africa");
  if (rev) stops = stops.reverse();
  const here = !!g.hereNote;   // driver used "Use my location": let the app start from where they are
  const gm = "https://www.google.com/maps/dir/?api=1" + (here ? "" : "&origin=" + encodeURIComponent(from.q)) +
    "&destination=" + encodeURIComponent(to.q) + (stops.length ? "&waypoints=" + encodeURIComponent(stops.join("|")) : "") + "&travelmode=driving";
  const am = "https://maps.apple.com/?" + (here ? "" : "saddr=" + encodeURIComponent(from.q) + "&") + "daddr=" + encodeURIComponent(to.q) + "&dirflg=d";
  const wz = "https://waze.com/ul?ll=" + encodeURIComponent(to.ll) + "&navigate=yes";
  const note = `Maps apps sometimes suggest shortcuts off the main road. Stick to the route in this guide, especially at night, and check before you follow a detour.${stops.length ? ` Google Maps adds a stop at ${esc(stops.map(x => x.replace(", South Africa", "")).join(" and "))} to keep you on the guide's route.` : ""}`;
  if (ROAD) return `<div class="maps-row"><p class="t">Navigate with</p><div class="trio">${[["google", "Google Maps", gm], ["apple", "Apple Maps", am], ["waze", "Waze", wz]]
    .map(([k, name, href]) => `<a class="btn" data-maps="${k}" href="${esc(href)}" target="_blank" rel="noopener">${GO}${name}</a>`).join("")}</div><p class="note">${note}</p></div>`;
  return `<div class="maps-row"><span class="maps-label">Navigate with</span>
    <a class="chip" data-maps="google" href="${esc(gm)}" target="_blank" rel="noopener">Google Maps</a>
    <a class="chip" data-maps="apple" href="${esc(am)}" target="_blank" rel="noopener">Apple Maps</a>
    <a class="chip" data-maps="waze" href="${esc(wz)}" target="_blank" rel="noopener">Waze</a>
    <p class="note">${note}</p></div>`;
}
function renderGuide(g, original) {
  state.guide = { original };
  const live = reportsOnRoute(original);
  const ours = !!original.id;   // a written guide, not an AI briefing
  if (ROAD) { renderRoadGuide(g, original, live, ours); return; }
  briefBody.innerHTML = guideHtml(g, original.id, {
    count: `<span id="g-live-count">${guideCountText(live)}</span>`,
    share: `<div class="share-row">${g.shareHash ? `<a class="btn wa" href="${esc(waLink(guideShareText(g, g.shareHash)))}" target="_blank" rel="noopener">Share on WhatsApp</a>
        <button class="btn ghost small" type="button" id="g-copy">Copy link</button>` : ""}</div>`,
    roads: `<div class="chips road-chips">${g.roads.slice(0, 4).map(r => `<button class="chip" type="button" data-road="${esc(r)}">See ${esc(r)} reports</button>`).join("")}</div>`,
    maps: ours ? mapsHtml(g, original) : "",
    voteTop: ours ? voteHtml("top") : "",
    live: guideLiveHtml(live),
    end: `${ours ? voteHtml("end") : ""}
    <p class="note">"Road know-how" is general guidance and isn't live. Check the official sources for closures before you leave.${g.legs.some(l => l.items.some(it => it.fee)) && window.HKR_TOLL_NOTE ? " " + esc(window.HKR_TOLL_NOTE) : ""}</p>
    ${CFG.WHATSAPP_CHANNEL ? `<div class="wa-cta"><span><b>Driving ${esc(g.title)} soon?</b> Follow Road Watch on WhatsApp for roadworks, closures and fuel prices every Thursday. Free, and no one sees your number.</span><a class="btn wa" href="${esc(CFG.WHATSAPP_CHANNEL)}" target="_blank" rel="noopener">Follow Road Watch</a></div>` : ""}`
  });
  briefBody.querySelectorAll("[data-road]").forEach(b => b.onclick = () => {
    $("q").value = b.dataset.road; state.q = b.dataset.road; render();
    document.querySelector(".search-band").scrollIntoView({ behavior: "smooth" });
  });
  const cp = $("g-copy");
  if (cp) cp.onclick = () => copyText(location.origin + g.shareHash, cp);
}

/* Road's guide: the same words and links, in driving order. */
const shareHtml = g => `<a class="btn wa" href="${esc(waLink(guideShareText(g, g.shareHash)))}" target="_blank" rel="noopener">Share on WhatsApp</a><button class="btn" type="button" data-copy="${esc(g.shareHash)}">Copy link</button>`;
function renderRoadGuide(g, original, live, ours) {
  const share = g.shareHash ? shareHtml(g) : "";
  briefBody.innerHTML = guideHtml(g, original.id, {
    maps: ours ? mapsHtml(g, original) : "",
    live: guideLiveHtml(live),
    end: `${ours ? voteHtml("end") : ""}${share ? `<div class="share-row"><p class="t">Share this guide</p><div class="pair">${share}</div></div>` : ""}
      ${CFG.WHATSAPP_CHANNEL ? `<div class="wa-cta follow"><p class="t">Driving ${esc(g.title)} soon?</p><p>Follow Road Watch on WhatsApp for roadworks, closures and fuel prices every Thursday. Free, and no one sees your number.</p><a class="btn" href="${esc(CFG.WHATSAPP_CHANNEL)}" target="_blank" rel="noopener">Follow Road Watch</a></div>` : ""}`
  });
  placeLive(live);
  if ($("share-body")) $("share-body").innerHTML = share;
  if ($("share-open")) $("share-open").hidden = !share;
}
if (ROAD) {
  document.addEventListener("click", e => { const b = e.target.closest("[data-copy]"); if (b) copyText(location.origin + b.dataset.copy, b); });
  const d = $("share");
  on("share", "click", e => { countTap(e); if (e.target === d || e.target.closest("a")) d.close(); });
  on("share-open", "click", () => { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); });
  on("share-close", "click", () => d.close());
}

/* Guides that start or end where this trip does, to offer when there's no guide for the trip itself. */
function nearestGuides(from, to) {
  const f = placeKey(from), t = placeKey(to), out = [];
  const has = (list, k) => k && withParents(k).some(x => list.includes(x));
  for (const test of [r => has(r.a, f) ? [false] : has(r.b, f) ? [true] : 0, r => has(r.b, t) ? [false] : has(r.a, t) ? [true] : 0]) {
    let n = 0;
    ROUTES.forEach(r => { const hit = test(r); if (hit && n < 3 && !out.some(o => o.r === r)) { out.push({ r, rev: hit[0] }); n++; } });
  }
  return out;
}
function renderNoGuide(from, to) {
  state.guide = null;
  if (ROAD) {
    const near = nearestGuides(from, to);
    document.body.dataset.view = "home";
    briefBody.innerHTML = `<div class="wrap sec"><h2 id="g-title" tabindex="-1">No guide yet for ${esc(from)} to ${esc(to)}</h2>
      ${near.length ? `<p>These start or end in the same place:</p><ul class="rows">${near.map(({ r, rev }) => `<li><a href="${esc(guidePath(r, rev))}" data-g="${esc(r.id)}" data-rev="${rev ? 1 : ""}"><b>${esc(orient(r, rev).title)}</b><span>${esc(Math.round(r.distanceKm).toLocaleString("en-ZA"))} km, ${esc(r.driveTime.replace(/^About/, "about"))}</span><i class="chev"></i></a></li>`).join("")}</ul>` : `<p>Check the spelling, or pick a route from the full list below.</p>`}</div>`;
    return;
  }
  briefBody.innerHTML = `
    <div><div class="eyebrow">Route guide</div><h2>${esc(from)} → ${esc(to)}</h2></div>
    <p style="margin:0;max-width:62ch">We don't have a guide for this trip yet. You can search driver reports by road name (like N3 or R61) below, or pick one of our guides:</p>
    <div class="chips">${ROUTES.map(r => `<button class="chip" type="button" data-guide="${esc(r.id)}">${esc(r.title)}</button>`).join("")}</div>`;
  briefBody.querySelectorAll("[data-guide]").forEach(b => b.onclick = () => openGuide(ROUTES.find(r => r.id === b.dataset.guide), false));
}

/* Optional: AI briefings for trips without a guide (switched off; needs a server endpoint that isn't included yet) */
async function aiBriefing(from, to, refresh) {
  if (briefCtl) briefCtl.abort();
  const ctl = briefCtl = new AbortController();
  state.guide = null;
  briefBody.innerHTML = `<div class="brief-head"><div><div class="eyebrow">Trip briefing</div><h2>${esc(from)} → ${esc(to)}</h2></div>
    <button class="btn ghost" id="b-stop" type="button">Stop</button></div>
    <div class="thinking"><span class="dashes"></span>We don't have a written guide for this trip, so we're building one. This can take up to half a minute.</div>`;
  $("b-stop").onclick = () => ctl.abort();
  try {
    const res = await fetch(CFG.BRIEFING_ENDPOINT || "/api/briefing", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, refresh: !!refresh }), signal: ctl.signal
    });
    const body = await res.json().catch(() => ({}));
    if (briefCtl !== ctl) return; // the driver has moved on to another trip
    if (!res.ok) throw { status: res.status, message: body.error };
    const d = body.data || {};
    renderGuide({ title: from + " to " + to, route: d.route || "", distanceKm: d.distanceKm || 0, driveTime: d.driveTime || "",
      roads: d.roads || [], summary: d.summary || "", before: d.before || [], legs: (d.legs || []).filter(l => l && Array.isArray(l.items)) },
      { roads: d.roads || [], places: [] });
  } catch (e) {
    if (briefCtl !== ctl) return;
    if (e && e.name === "AbortError") { briefBody.innerHTML = `<p class="note">Stopped.</p>`; return; }
    renderNoGuide(from, to);
  } finally { if (briefCtl === ctl) briefCtl = null; }
}

/* ---------- Feedback ---------- */
const FB_KINDS = [["guide", "Route guide"], ["bug", "Something's broken"], ["idea", "Idea"], ["other", "Other"]];
let fbKind = "guide";
function fbSeg() {
  const el = $("fb-kind"); el.innerHTML = "";
  FB_KINDS.forEach(([k, l]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l; b.setAttribute("aria-pressed", fbKind === k);
    b.onclick = () => { fbKind = k; fbSeg(); };
    el.appendChild(b);
  });
}
fbSeg();
function openFeedback() {
  $("fb-msg").hidden = true;
  if (state.user && state.user.email && !$("fb-email").value) $("fb-email").value = state.user.email;
  const d = $("feedback");
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
$("feedback-open").onclick = openFeedback;
on("feedback-tab", "click", openFeedback);
$("fb-cancel").onclick = () => $("feedback").close();
$("feedback-form").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("fb-msg");
  const text = $("fb-text").value.trim();
  const email = $("fb-email").value.trim();
  const show = (t, k) => { msg.textContent = t; msg.className = "msg " + k; msg.hidden = false; };
  if (text.length < 3) { show("Type a message first.", "err"); return; }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) { show("That email doesn't look right. Leave it empty if you don't want a reply.", "err"); return; }
  if (!CONNECTED) { show("Feedback can't be sent until the site is connected to its database.", "err"); return; }
  $("fb-send").disabled = true;
  const { error } = await sb.from("feedback").insert({
    kind: fbKind, message: text.slice(0, 1500), email: email || null,
    page: (location.pathname + location.hash).slice(0, 200), user_agent: navigator.userAgent.slice(0, 300)
  });
  $("fb-send").disabled = false;
  if (error) { show("Couldn't send just now. Check your signal and try again.", "err"); return; }
  $("fb-text").value = "";
  $("feedback").close();
  toast("Thanks! Your feedback was sent.");
});

/* ---------- Flag a report (spam, abuse, wrong, private info) ---------- */
const FLAG_REASONS = [["spam", "Spam or advert"], ["abuse", "Rude or abusive"], ["false", "Fake or wrong"], ["private", "Private info"], ["other", "Something else"]];
let flagReason = "spam", flagTarget = null;
function flagSeg() {
  const el = $("flag-reason"); el.innerHTML = "";
  FLAG_REASONS.forEach(([k, l]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l; b.setAttribute("aria-pressed", flagReason === k);
    b.onclick = () => { flagReason = k; flagSeg(); };
    el.appendChild(b);
  });
}
flagSeg();
function openFlag(id) {
  flagTarget = id;
  $("flag-msg").hidden = true;
  const d = $("flag");
  if (d.showModal) d.showModal(); else d.setAttribute("open", "");
}
$("flag-cancel").onclick = () => $("flag").close();
$("flag-form").addEventListener("submit", async e => {
  e.preventDefault();
  if (!flagTarget || !state.user) return;
  const msg = $("flag-msg");
  const target = flagTarget; // the report this request is about, even if the dialog changes meanwhile
  $("flag-send").disabled = true;
  const { error } = await sb.from("report_flags").insert({ report_id: target, user_id: state.user.id, reason: flagReason });
  $("flag-send").disabled = false;
  const stillOpen = flagTarget === target && $("flag").open;
  if (error && error.code !== "23505") {
    msg.textContent = /Too many/.test(error.message || "") ? "You've flagged a lot in the last hour. Try again later." : "Couldn't send just now. Check your signal and try again.";
    if (stillOpen) { msg.className = "msg err"; msg.hidden = false; } else toast(msg.textContent);
    return;
  }
  state.myFlags.add(target);
  if (stillOpen) { flagTarget = null; $("flag").close(); }
  render();
  toast("Thanks. It's hidden for you, and we'll take a look.");
});

/* ---------- First-visit welcome ---------- */
(() => {
  const el = $("welcome");
  if (!el || store.get("hkr-welcomed")) return;
  el.hidden = false;
  const done = () => { el.hidden = true; store.set("hkr-welcomed", "1"); };
  $("welcome-close").onclick = done;
  $("welcome-ok").onclick = done;
  $("welcome-try").onclick = () => {
    done();
    const r = ROUTES.find(x => x.id === "durban-joburg");
    if (r) openGuide(r, false);
  };
})();

/* ---------- Place suggestions while typing ---------- */
const UPPER = new Set(["or", "cbd", "ct", "pe", "jhb", "pta", "dbn", "pmb", "el"]);
const titleCase = a => a.split(" ").map(w => UPPER.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
const placeLabel = k => PLACE_LABELS[k] || titleCase((PLACES[k] || [k])[0]);
const SUGGEST = [];
Object.entries(PLACES).forEach(([key, aliases]) => {
  const main = placeLabel(key);
  SUGGEST.push({ text: main, key, area: "", main: true });
  aliases.forEach(a => {
    if (a.length <= 3) return;
    const t = titleCase(a);
    if (norm(t) === norm(main)) return;
    SUGGEST.push({ text: t, key, area: main, main: false });
  });
});
function exactGuide(f, t) {
  return ROUTES.some(r => (r.a.includes(f) && r.b.includes(t)) || (r.b.includes(f) && r.a.includes(t)));
}
/* Places with a guide from f: guides written for that exact trip first, then city-level ones.
   Suburbs reached only through their city's guide are left out in favour of the city itself. */
function guideKeysFrom(f) {
  if (!f) return new Set();
  const exact = [], viaCity = [];
  Object.keys(PLACES).forEach(t => {
    if (t === f || !findGuideKeys(f, t)) return;
    if (exactGuide(f, t)) exact.push(t); else viaCity.push(t);
  });
  const all = new Set([...exact, ...viaCity]);
  return new Set([...exact, ...viaCity.filter(t => !(PARENT[t] && all.has(PARENT[t])))]);
}
function suggestFor(input, which) {
  const q = norm(input.value).replace(/[^a-z0-9' ]+/g, " ").trim();
  const otherKey = which === "to" ? placeKey($("p-from").value) : null;
  const guided = guideKeysFrom(otherKey);
  if (!q) {
    if (which === "to" && guided.size) return [...guided].map(k => ({ text: placeLabel(k), key: k, area: "", main: true, guide: true })).slice(0, 12);
    return ["joburg", "pretoria", "durban", "capetown", "gqeberha", "bloem", "eastlondon", "polokwane"].filter(k => PLACES[k]).map(k => ({ text: placeLabel(k), key: k, area: "", main: true }));
  }
  const scored = [];
  SUGGEST.forEach(s => {
    const t = norm(s.text);
    let score = -1;
    if (t.startsWith(q)) score = 3;
    else if (t.split(" ").some(w => w.startsWith(q))) score = 2;
    else if (q.length >= 3 && t.includes(q)) score = 1;
    if (score < 0) return;
    if (s.main) score += 0.5;
    const guide = !!otherKey && s.key !== otherKey && !!findGuideKeys(otherKey, s.key);
    if (guide) score += 2;
    scored.push({ ...s, guide, score });
  });
  scored.sort((a, b) => b.score - a.score || a.text.length - b.text.length);
  const seen = new Set(), out = [];
  for (const s of scored) { if (seen.has(s.key)) continue; seen.add(s.key); out.push(s); if (out.length >= 7) break; }
  return out;
}
function setupSuggest(inputId, listId, which) {
  const input = $(inputId), list = $(listId);
  if (!input) return;
  let items = [], active = -1;
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); active = -1; };
  const paint = () => {
    list.innerHTML = items.map((s, i) => `<div class="sg-item${i === active ? " active" : ""}" role="option" id="${listId}-${i}" data-i="${i}" aria-selected="${i === active}">
      <span class="sg-text">${esc(s.text)}</span>${s.area ? `<span class="sg-area">${esc(s.area)}</span>` : ""}${s.guide ? `<span class="sg-guide">Route guide</span>` : ""}</div>`).join("");
    input.setAttribute("aria-activedescendant", active >= 0 ? listId + "-" + active : "");
  };
  const open = () => {
    items = suggestFor(input, which);
    // Nothing to suggest, or the box already holds the only match: keep the list out of the way.
    if (!items.length || (items.length === 1 && norm(items[0].text) === norm(input.value))) return close();
    active = -1; paint(); list.hidden = false; input.setAttribute("aria-expanded", "true");
  };
  const pick = i => {
    const s = items[i]; if (!s) return;
    input.value = s.text; close();
    if (which === "from") { $("p-to").focus(); }
    else if ($("p-from").value.trim()) getBriefing(false);
  };
  input.addEventListener("input", open);
  input.addEventListener("focus", open);
  input.addEventListener("blur", () => setTimeout(close, 120));
  input.addEventListener("keydown", e => {
    if (list.hidden) return;
    if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(items.length - 1, active + 1); paint(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(-1, active - 1); paint(); }
    else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(active); }
    else if (e.key === "Escape") { close(); }
  });
  list.addEventListener("mousedown", e => e.preventDefault());
  list.addEventListener("click", e => { const el = e.target.closest(".sg-item"); if (el) pick(+el.dataset.i); });
}
setupSuggest("p-from", "sg-from", "from");
setupSuggest("p-to", "sg-to", "to");

/* ---------- Shared links (#g-route-id, #r-report-id) ---------- */
function handleHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith("g-")) {
    const reversed = h.endsWith("-r");
    const id = reversed ? h.slice(2, -2) : h.slice(2);
    const route = ROUTES.find(r => r.id === id);
    if (route) openGuide(route, reversed, false, null, isRoad(slug(orient(route, reversed).title)) === ROAD);
  } else if (h.startsWith("r-")) {
    state.pendingReport = h.slice(2);
    focusPendingReport();
  }
}
function focusPendingReport() {
  const id = state.pendingReport;
  if (!id || !state.loaded || !$("feed")) return;
  const r = state.reports.find(x => x.id === id);
  if (!r) {
    if (!CONNECTED || state.loadError) return;
    if (state.fetchingShared === id) return;
    state.fetchingShared = id;
    sb.from("reports").select(REPORT_COLUMNS).eq("id", id).maybeSingle().then(({ data }) => {
      state.fetchingShared = null;
      if (state.pendingReport !== id) return;
      if (!data || Date.parse(data.created_at) < Date.now() - 14 * 86400000) { toast("That report has expired or was removed."); state.pendingReport = null; return; }
      state.extraReport = fromRow(data);
      if (!state.reports.some(x => x.id === id)) state.reports.push(state.extraReport);
      focusPendingReport();
    });
    return;
  }
  state.pendingReport = null;
  state.q = ""; $("q").value = ""; state.near = null;
  state.ageDays = 14;
  document.querySelectorAll("#age-chips [data-age]").forEach(c => c.setAttribute("aria-pressed", c.dataset.age === "14"));
  state.focusId = id;
  render();
  const el = document.getElementById("r-" + id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => { state.focusId = null; const e2 = document.getElementById("r-" + id); if (e2) e2.classList.remove("focus"); }, 4000);
}
window.addEventListener("hashchange", handleHash);

/* ---------- Install + offline ---------- */
let deferredInstall = null;
const isStandalone = () => (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isPhone = isIOS || /android|mobile/i.test(navigator.userAgent);
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; if (!isStandalone()) $("install").hidden = false; });
if (isPhone && !isStandalone()) $("install").hidden = false;
if (isStandalone()) document.querySelectorAll(".welcome-note").forEach(el => el.hidden = true);
function installSteps() {
  if (isIOS) return `<ol class="install-list"><li>Tap the <b>Share</b> button (the square with an arrow pointing up). In Safari it's at the bottom of the screen; in Chrome it's at the top.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Hamba Kahle Roads now sits on your home screen like an app.</li></ol>`;
  if (/android/i.test(navigator.userAgent)) return `<ol class="install-list"><li>Tap the <b>⋮</b> menu at the top right of Chrome.</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Tap <b>Add</b> or <b>Install</b>. It then opens from your home screen like an app.</li></ol>`;
  return `<p class="note">Open <b>hambakahleroads.co.za</b> on your phone, then use your browser's menu or Share button and choose <b>Add to Home Screen</b>.</p>`;
}
document.addEventListener("click", async e => {
  if (!e.target.closest("[data-install]")) return;
  if (deferredInstall) {
    deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null;
    if (isStandalone()) $("install").hidden = true;
    return;
  }
  $("install-steps").innerHTML = installSteps();
  const d = $("install-help"); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
});
$("install-close").onclick = () => $("install-help").close();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

/* ---------- Start ---------- */
if (!CONNECTED) {
  $("setup-banner").hidden = false;
  state.reports = [EXAMPLE];
  state.loaded = true;
  renderAccount();
  render();
} else {
  render();
  sb.auth.getSession().then(async ({ data }) => {
    state.user = data.session ? data.session.user : null; renderAccount(); loadMyVotes();
    // A session ended on another device still looks signed in here until it's checked.
    if (data.session) {
      const { error } = await sb.auth.getUser();
      if (error && (error.status === 401 || error.status === 403 || /session/i.test(error.message || ""))) {
        try { await sb.auth.signOut({ scope: "local" }); } catch (_) {}
        state.user = null; renderAccount(); loadMyVotes();
      }
    }
  });
  sb.auth.onAuthStateChange((_evt, session) => {
    const was = state.user && state.user.id;
    state.user = session ? session.user : null;
    renderAccount();
    if ((state.user && state.user.id) !== was) { loadMyVotes(); if (state.user && $("signin").open) $("signin").close(); }
  });
  loadReports();
  sb.channel("reports-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "reports" }, () => { clearTimeout(loadTimer); loadTimer = setTimeout(loadReports, 800); })
    .subscribe();
  setInterval(render, 60000);
  // Re-fetch every two minutes (and when the tab comes back) so hidden or changed reports don't linger.
  setInterval(() => { if (!document.hidden) loadReports(); }, 120000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadReports(); });
}
if (/^#(g|r)-/.test(location.hash)) handleHash();
else {
  const fromPath = guideFromPath(location.pathname);
  if (fromPath) {
    // Coming from "Use my location" on a page with the other look: carry on from where the driver is.
    let here = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem(HERE_KEY) || "null"); sessionStorage.removeItem(HERE_KEY);
      if (saved && saved.id === fromPath.route.id && saved.reversed === fromPath.reversed) here = saved.here;
    } catch (_) {}
    openGuide(fromPath.route, fromPath.reversed, false, here, true);
  }
}
try { if (sessionStorage.getItem("hkr-signed-out")) { sessionStorage.removeItem("hkr-signed-out"); toast("Signed out."); } } catch (_) {}
})();
