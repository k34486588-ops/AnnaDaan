/* ============================================================
   AnnaDaan — surplus food rescue (front-end only, saved locally)
   ============================================================ */

const STORE_KEY = "annadaan.v2";

const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  bowl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-6M22 20H2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 4v16M7 20h10M4 8h16"/><path d="m4 8 3 6h-6zM20 8l3 6h-6z"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C10 4 4 9 4 17c0 1 0 2 .5 3C13 20 20 14 20 4Z"/><path d="M4.5 20C7 14 11 10 17 7"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.5a3 3 0 0 1 0 5.8M18 20c0-2.6-1-4.3-2.5-5.2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h3l1.5-2h9L18 8h3v11H3z"/><circle cx="12" cy="13" r="3.4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4.5 4.5L19 7"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.9 6.3.7-4.7 4.4 1.3 6.4L12 17.3 6.4 20.4l1.3-6.4L3 9.6l6.3-.7z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14l5-5 5 5"/></svg>',
};

/* ---------- state ---------- */
const now = () => Date.now();
const uid = () => Math.random().toString(36).slice(2, 9);
const minutes = (m) => m * 60 * 1000;

function initialState() {
  return {
    session: null,
    role: "donor",
    tab: "overview",
    filter: "all",
    donations: [],
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return initialState();
    const s = JSON.parse(raw);
    if (!s || !Array.isArray(s.donations)) return initialState();
    return s;
  } catch { return initialState(); }
}
let state = load();
const save = () => {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* storage full — keep the post, drop the photos so nothing is lost */
    try {
      state.donations.forEach(d => { d.photo = null; });
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {}
  }
};

/* ---------- backend ----------
   Served by server/server.js the app uses the shared API and everyone sees the
   same posts. Opened straight from disk it still works offline on this device. */
const API_BASE = /^https?:$/.test(location.protocol) ? "/api" : null;
let apiToken = localStorage.getItem("annadaan.token") || null;
let serverOn = false;

async function api(path, method = "GET", body) {
  if (!API_BASE) throw new Error("No backend reachable");
  const res = await fetch(API_BASE + path, {
    method,
    headers: Object.assign({ "Content-Type": "application/json" },
      apiToken ? { Authorization: "Bearer " + apiToken } : {}),
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) {
    if (res.status === 401 && apiToken) { apiToken = null; localStorage.removeItem("annadaan.token"); }
    throw new Error(data.error || "Request failed");
  }
  return data;
}

async function refreshDonations() {
  const { donations } = await api("/donations");
  state.donations = donations;
  render();
}

async function serverAction(path, body, okMsg) {
  try {
    await api(path, "POST", body || {});
    await refreshDonations();
    if (okMsg) toast(okMsg);
    return true;
  } catch (err) {
    toast(err.message || "Server not reachable");
    return false;
  }
}

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clock = (ts) => new Date(ts).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
const dayShort = (ts) => new Date(ts).toLocaleDateString("en-IN", { weekday: "short" });
const kgFmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + " t" : Math.round(n) + " kg");

function timeLeft(ts) {
  const d = ts - now();
  if (d <= 0) return { text: "window closed", cls: "danger", pct: 0, expired: true };
  const m = Math.floor(d / 60000);
  const h = Math.floor(m / 60);
  const text = h > 0 ? `${h}h ${m % 60}m left` : `${m}m left`;
  const cls = m < 30 ? "danger" : m < 75 ? "warn" : "";
  return { text, cls, pct: m, expired: false };
}

function riskOf(d) {
  const total = d.safeUntil - d.cookedAt;
  const left = d.safeUntil - now();
  const frac = total > 0 ? left / total : 0;
  if (frac <= 0) return { label: "Expired", cls: "high", frac: 0 };
  if (frac > 0.55) return { label: "Low risk", cls: "low", frac };
  if (frac > 0.22) return { label: "Eat soon", cls: "mid", frac };
  return { label: "High risk", cls: "high", frac };
}

const BASE_ROLE = {
  donor: { name: "Your kitchen", short: "D", org: "Donor · not signed in", tabs: ["overview", "post", "mine", "impact"] },
  ngo: { name: "Your NGO", short: "N", org: "NGO · not signed in", tabs: ["overview", "feed", "mine", "impact"] },
  volunteer: { name: "Your name", short: "V", org: "Volunteer · not signed in", tabs: ["overview", "jobs", "mine", "impact"] },
};
const ROLE = JSON.parse(JSON.stringify(BASE_ROLE));

/* the signed-in account becomes the identity for its role */
function applySession() {
  Object.keys(BASE_ROLE).forEach(k => {
    ROLE[k].name = BASE_ROLE[k].name;
    ROLE[k].short = BASE_ROLE[k].short;
    ROLE[k].org = BASE_ROLE[k].org;
  });
  const s = state.session;
  if (!s) return;
  ROLE[s.role].name = s.name;
  ROLE[s.role].short = (s.name || "U").trim().charAt(0).toUpperCase();
  ROLE[s.role].org = s.role === "ngo" ? `NGO · ${s.verified ? "FSSAI verified" : "approval pending"}`
    : s.role === "volunteer" ? "Volunteer · verified" : "Donor · verified venue";
}

const NAV_LABEL = {
  overview: "Overview", post: "Post surplus", feed: "Nearby food",
  mine: { donor: "My donations", ngo: "Accepted by us", volunteer: "My deliveries" },
  jobs: "Pickup jobs", impact: "Impact",
};

const NAV_ICON = { overview: "home", post: "plus", feed: "bowl", mine: "check", jobs: "truck", impact: "chart" };

const matchesRole = (d) => {
  const phone = state.session && state.session.phone;
  if (state.role === "donor") return phone && d.donorPhone ? d.donorPhone === phone : d.donor === ROLE.donor.name;
  if (state.role === "ngo") return phone && d.ngoPhone ? d.ngoPhone === phone : d.ngo === ROLE.ngo.name;
  return phone && d.volunteerPhone ? d.volunteerPhone === phone : d.volunteer === ROLE.volunteer.name;
};

const STATUS_LABEL = { posted: "Posted", accepted: "Accepted", picked_up: "Picked up", delivered: "Delivered", cancelled: "Cancelled" };

/* ---------- derived ---------- */
function delivered() { return state.donations.filter(d => d.status === "delivered"); }
function totals() {
  const ds = delivered();
  const meals = ds.reduce((a, d) => a + d.servings, 0);
  const kg = ds.reduce((a, d) => a + d.kg, 0);
  return { meals, kg, co2: Math.round(kg * 2.5), pickups: ds.length };
}
function waitingForNgo() {
  return state.donations.filter(d => d.status === "posted").length;
}
function openCount() {
  return state.donations.filter(d => ["posted", "accepted", "picked_up"].includes(d.status)).length;
}
function acceptTime() {
  const done = state.donations.filter(d => d.acceptedAt && d.createdAt);
  if (!done.length) return "—";
  const avg = done.reduce((a, d) => a + (d.acceptedAt - d.createdAt), 0) / done.length / 60000;
  return avg < 1 ? "<1m" : Math.round(avg) + "m";
}
function safetyRate() {
  const ds = delivered();
  if (!ds.length) return "—";
  const onTime = ds.filter(d => d.deliveredAt && d.deliveredAt <= d.safeUntil).length;
  return Math.round((onTime / ds.length) * 100) + "%";
}
function todayMeals() {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  return delivered().filter(d => d.deliveredAt >= start.getTime()).reduce((a, d) => a + d.servings, 0);
}
function weekSeries() {
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const day = new Date(); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() - i);
    const next = day.getTime() + 86400000;
    const meals = delivered().filter(d => d.deliveredAt >= day.getTime() && d.deliveredAt < next)
      .reduce((a, d) => a + d.servings, 0);
    out.push({ label: dayShort(day.getTime()), meals });
  }
  return out;
}

/* ---------- toast ---------- */
function toast(msg) {
  const box = document.getElementById("toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span class="ic">✓</span><span>${esc(msg)}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.style.transition = "opacity .3s,transform .3s"; el.style.opacity = "0"; el.style.transform = "translateY(8px)"; }, 2600);
  setTimeout(() => el.remove(), 3000);
}

/* ---------- modal ---------- */
function closeModal() {
  document.getElementById("modalRoot").classList.remove("open");
  document.getElementById("modalRoot").innerHTML = "";
}
function openModal(html) {
  const root = document.getElementById("modalRoot");
  root.innerHTML = `<div class="backdrop" data-action="close-modal"></div><div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  root.classList.add("open");
  const first = root.querySelector("input,button.btn-primary");
  if (first) setTimeout(() => first.focus(), 60);
}

/* ---------- shared pieces ---------- */
function statusChip(d) {
  return `<span class="status ${d.status}">${STATUS_LABEL[d.status]}</span>`;
}
function stepper(d) {
  const order = ["posted", "accepted", "picked_up", "delivered"];
  const idx = order.indexOf(d.status);
  if (d.status === "cancelled") return "";
  const labels = ["Posted", "Accepted", "Picked up", "Delivered"];
  return `<div class="steps">` + labels.map((l, i) => {
    const done = i <= idx;
    return `${i ? `<span class="step-line ${i <= idx ? "done" : ""}"></span>` : ""}
      <span class="step ${done ? "done" : ""} ${i === idx ? "now" : ""}"><span class="b">${done ? "✓" : i + 1}</span>${l}</span>`;
  }).join("") + `</div>`;
}
/* The delivery code belongs to the NGO once it accepts. The NGO then shares it
   with the rider, and the rider types it in to close the handover. */
function handoverBlock(d) {
  if (!d.otp || d.status === "delivered" || d.status === "cancelled") return "";
  const code = `<b style="letter-spacing:.18em;color:var(--green-3)">${d.otp}</b>`;
  const role = state.role;
  const phone = state.session && state.session.phone;
  if (role === "ngo" && (!d.ngoPhone || d.ngoPhone === phone)) {
    return `<div class="small" style="margin-top:6px">Delivery code ${code} · share it with the rider at handover</div>`;
  }
  if (role === "volunteer") {
    return d.codeShared
      ? `<div class="small" style="margin-top:6px">Delivery code from ${esc(d.ngo || "the NGO")} · ${code}</div>`
      : `<div class="small muted" style="margin-top:6px">Delivery code comes from ${esc(d.ngo || "the NGO")} once you pick up</div>`;
  }
  if (role === "donor") {
    return `<div class="small muted" style="margin-top:6px">Delivery code was sent to the NGO when they accepted</div>`;
  }
  return "";
}

function donationRow(d, opts = {}) {
  const r = riskOf(d);
  const tl = timeLeft(d.safeUntil);
  return `<div class="donation">
    <div class="thumb">${d.photo ? `<img src="${d.photo}" alt="">` : (d.category === "nonveg" ? "🍗" : "🍛")}</div>
    <div class="body">
      <h4>${esc(d.food)} ${statusChip(d)}</h4>
      <div class="meta">
        <span>${ICONS.pin}${esc(d.address.split(",")[0])}</span>
        <span>${ICONS.scale}${d.kg} kg · ${d.servings} servings</span>
        ${d.status === "delivered"
          ? `<span>${ICONS.check}Delivered ${new Date(d.deliveredAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>`
          : `<span class="timer ${tl.cls}" data-countdown="${d.safeUntil}">${tl.text}</span>`}
      </div>
      ${d.status === "delivered" ? "" : stepper(d)}
      ${opts.showCode ? handoverBlock(d) : ""}
      ${opts.actions ? `<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">${opts.actions(d)}</div>` : ""}
    </div>
    <div class="ring" style="--p:${Math.round(r.frac * 100)}" title="${r.label}"><i>${Math.round(r.frac * 100)}%</i></div>
  </div>`;
}

/* ---------- views ---------- */
function viewOverview() {
  const t = totals();
  const open = state.donations.filter(d => ["posted", "accepted", "picked_up"].includes(d.status))
    .sort((a, b) => a.safeUntil - b.safeUntil);
  const ngoFeed = state.donations.filter(d => d.status === "posted").sort((a, b) => a.safeUntil - b.safeUntil);

  const role = state.role;
  const heroCopy = {
    donor: ["Every extra tray is someone's dinner.", "Post surplus from your kitchen in under a minute. Nearby verified NGOs are alerted instantly, and you see the meal count as soon as it lands."],
    ngo: ["Good food, minutes away.", "See surplus posted around Koramangala, claim what your kitchen can serve, and keep the pickup moving with our volunteer network."],
    volunteer: ["One ride, sixty meals.", "Pick a rescued batch near you, collect it in a sealed hot case, and confirm delivery with a one-time code."],
  }[role];

  return `
  <section class="hero">
    <div class="hero-grid">
      <div>
        <span class="eyebrow">Live in Koramangala</span>
        <h1>${heroCopy[0].replace(/(someone's dinner|minutes away|sixty meals)/, "<em>$1</em>")}</h1>
        <p>${heroCopy[1]}</p>
        <div class="hero-actions">
          ${role === "donor" ? `<button class="btn btn-primary" data-action="tab" data-tab="post">${ICONS.plus}Post surplus food</button>`
            : role === "ngo" ? `<button class="btn btn-primary" data-action="tab" data-tab="feed">${ICONS.bowl}Browse nearby food</button>`
            : `<button class="btn btn-primary" data-action="tab" data-tab="jobs">${ICONS.truck}See pickup jobs</button>`}
          <button class="btn btn-ghost" data-action="tab" data-tab="impact">${ICONS.chart}Impact so far</button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><b>${t.meals.toLocaleString("en-IN")}</b><span>meals served</span></div>
        <div class="hero-stat"><b>${kgFmt(t.kg)}</b><span>food rescued</span></div>
        <div class="hero-stat"><b>${open.length}</b><span>live donations</span></div>
        <div class="hero-stat"><b>${t.co2.toLocaleString("en-IN")}</b><span>kg CO₂e avoided</span></div>
      </div>
    </div>
  </section>

  <div class="stats">
    <div class="stat"><div class="k"><i>${ICONS.bowl}</i>Meals today</div><b>${todayMeals()}</b><small class="${t.pickups ? "up" : ""}">${t.pickups ? ICONS.arrowUp + " confirmed pickups" : "no pickups yet"}</small></div>
    <div class="stat"><div class="k"><i>${ICONS.people}</i>People reached</div><b>${Math.round(t.meals * 1.15).toLocaleString("en-IN")}</b><small>${t.pickups ? new Set(delivered().map(d => d.donor)).size + " partner kitchens" : "from confirmed deliveries"}</small></div>
    <div class="stat"><div class="k"><i>${ICONS.clock}</i>Avg. time to accept</div><b>${acceptTime()}</b><small>from post to claim</small></div>
    <div class="stat"><div class="k"><i>${ICONS.shield}</i>Safety compliance</div><b>${safetyRate()}</b><small>delivered inside safe window</small></div>
  </div>

  <div class="cols">
    <div class="card">
      <div class="card-head"><h3>Live in your radius</h3><span class="spacer"></span><button class="btn btn-soft" data-action="tab" data-tab="${role === "donor" ? "mine" : role === "ngo" ? "feed" : "jobs"}">View all</button></div>
      ${open.length ? open.slice(0, 4).map(d => donationRow(d, { showCode: true })).join("")
        : `<div class="empty"><div class="ic">🌿</div><b>Nothing waiting right now</b><p>When surplus is posted within 4 km, it shows up here with a live safety timer.</p></div>`}
    </div>

    <div style="display:grid;gap:22px">
      <div class="card">
        <div class="card-head"><h3>Pickup map</h3><span class="spacer"></span><span class="chip green">Live</span></div>
        <div class="panel-map">
          <div class="grid-bg"></div>
          <div class="pulse"></div>
          <div class="pin" style="left:46%;top:52%"><div class="b"></div><span>You</span></div>
          ${ngoFeed.length ? ngoFeed.slice(0, 3).map((d, i) => `<div class="pin ngo" style="left:${30 + i * 22}%;top:${28 + i * 8}%"><div class="b"></div><span>${esc(d.donor.split(" ")[0])}</span></div>`).join("") : ""}
          <div class="map-legend"><span><i style="background:#1b6b4a"></i>You</span><span><i style="background:#e2a13c"></i>Surplus nearby</span></div>
        </div>
      </div>
      <div class="card">
        <div class="card-head"><h3>This week</h3><span class="spacer"></span><span class="small muted">meals</span></div>
        <div class="card-body">${barChart()}</div>
      </div>
    </div>
  </div>`;
}

function barChart() {
  const data = weekSeries();
  const max = Math.max(...data.map(d => d.meals), 10);
  return `<div class="bars">${data.map(d => `
    <div class="col" title="${d.meals} meals">
      <div class="fill" style="height:${Math.max(4, (d.meals / max) * 100)}%"></div>
      <span>${d.label}</span>
    </div>`).join("")}</div>`;
}

function viewPost() {
  return `
  <div class="page-head">
    <div>
      <span class="eyebrow">Donor</span>
      <h1>Post surplus food</h1>
      <p>Three quick details and it's live to every verified NGO within 4 km. The safety window is calculated for you.</p>
    </div>
  </div>

  <form data-form="post" class="form-grid" novalidate>
    <div class="card pad">
      <div class="field">
        <label for="food">What food are you donating?</label>
        <input class="input" id="food" name="food" placeholder="e.g. Veg biryani, raita & gulab jamun" required />
      </div>

      <div class="field">
        <label>Food type</label>
        <div class="seg" data-seg="category">
          <button type="button" class="active" data-val="veg"><span class="dot"></span>Vegetarian</button>
          <button type="button" data-val="nonveg"><span class="dot"></span>Non-vegetarian</button>
        </div>
      </div>

      <div class="two">
        <div class="field">
          <label for="kg">Quantity (kg)</label>
          <input class="input" id="kg" name="kg" type="number" min="1" max="500" value="10" required />
        </div>
        <div class="field">
          <label for="servings">Meals it can serve</label>
          <input class="input" id="servings" name="servings" type="number" min="1" value="40" required />
          <div class="hint">Auto-estimated · edit if you know better</div>
        </div>
      </div>

      <div class="two">
        <div class="field">
          <label for="cooked">Cooked</label>
          <select id="cooked" name="cooked">
            <option value="20">Just now (under 30 min)</option>
            <option value="45">About 45 minutes ago</option>
            <option value="90">1–2 hours ago</option>
            <option value="180">2–3 hours ago</option>
          </select>
        </div>
        <div class="field">
          <label for="packs">Packed how?</label>
          <select id="packs" name="packs">
            <option>Sealed hot cases</option>
            <option>Steel trays with lids</option>
            <option>Food-grade containers</option>
            <option>Not packed yet</option>
          </select>
        </div>
      </div>

      <div class="field">
        <label for="address">Pickup address</label>
        <input class="input" id="address" name="address" placeholder="Building, street and area for the pickup" required />
      </div>

      <div class="field">
        <label for="notes">Note for the NGO <span class="muted" style="font-weight:400">(optional)</span></label>
        <textarea id="notes" name="notes" placeholder="Anything they should know — spice level, allergens, loading dock, contact person…"></textarea>
      </div>

      <div class="field">
        <label>Photo of the food</label>
        <label class="upload" id="uploadBox">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h3l1.5-2h9L18 8h3v11H3z"/><circle cx="12" cy="13" r="3.4"/></svg>
          <b>Take or upload a photo</b>
          <small>Helps the NGO judge quantity · JPG or PNG</small>
          <input id="photo" type="file" accept="image/*" hidden />
        </label>
      </div>

      <div class="safety">
        ${ICONS.shield}
        <div>
          <b>Donor disclaimer</b>
          <p>Only donate food that was never served from a plate, kept at safe temperature, and is still fit to eat. AnnaDaan shares your cooking time with the NGO.</p>
        </div>
      </div>

      <button class="btn btn-primary btn-block" type="submit">${ICONS.plus}Publish donation</button>
    </div>

    <div style="display:grid;gap:16px">
      <div class="card pad" id="previewCard">${previewCard()}</div>
      <div class="card pad">
        <div style="display:flex;align-items:center;gap:9px;margin-bottom:8px">
          <span style="width:26px;height:26px;border-radius:9px;background:var(--mint);color:var(--green);display:grid;place-items:center">${ICONS.spark}</span>
          <b style="font-size:13px">Smart matching</b>
        </div>
        <p class="small muted">Once you publish, nearby verified NGOs are ranked by distance, kitchen capacity and how reliably they complete past pickups. The first one to accept gets the pickup.</p>
      </div>
    </div>
  </form>`;
}

function previewCard() {
  return `<div class="eyebrow" style="margin-bottom:10px">Live preview</div>
    <h3 id="pvFood" style="font-size:20px;font-family:var(--sans);font-weight:700">Your food</h3>
    <div style="display:flex;gap:6px;margin:10px 0 14px;flex-wrap:wrap">
      <span class="chip veg" id="pvCat">Vegetarian</span>
      <span class="chip" id="pvQty">10 kg · 40 meals</span>
      <span class="chip amber" id="pvRisk">Low risk</span>
    </div>
    <div class="divider" style="margin:12px 0"></div>
    <div class="small muted" style="margin-bottom:6px">Safe to consume until</div>
    <div style="font-family:var(--display);font-size:24px" id="pvUntil">—</div>
    <div class="small muted" id="pvWindow" style="margin-top:6px">—</div>
    <div class="divider" style="margin:12px 0"></div>
    <div class="small muted">Once published, nearby NGOs are alerted instantly and the first to accept gets the pickup.</div>`;
}

function viewFeed() {
  const list = state.donations.filter(d => d.status === "posted");
  const f = state.filter;
  const filtered = list.filter(d => f === "all" || (f === "veg" ? d.category === "veg" : f === "nonveg" ? d.category === "nonveg" : f === "urgent" ? (riskOf(d).frac || 0) < 0.3 : true))
    .sort((a, b) => a.safeUntil - b.safeUntil);

  return `
  <div class="page-head">
    <div>
      <span class="eyebrow">NGO</span>
      <h1>Nearby food, ready now</h1>
      <p>Ranked by urgency and distance. Claim a batch, then tell us how many people your kitchen can serve.</p>
    </div>
  </div>

  <div class="filters">
    ${[["all", "All"], ["urgent", "Urgent first"], ["veg", "Vegetarian"], ["nonveg", "Non-veg"]].map(([k, l]) =>
      `<button class="filter ${f === k ? "active" : ""}" data-action="filter" data-filter="${k}">${l}</button>`).join("")}
    <span style="flex:1"></span>
    <span class="chip green">${list.length} available ${list.length === 1 ? "donation" : "donations"}</span>
  </div>

  ${filtered.length ? `<div class="feed">${filtered.map(foodCard).join("")}</div>`
    : `<div class="card empty"><div class="ic">🍲</div><b>Nothing available in this filter</b><p>${waitingForNgo() ? "There are batches posted but your filter hides them — switch back to All to see everything." : "New surplus appears here the moment a venue posts it. Try \"All\" or widen the radius."}</p></div>`}
  `;
}

function foodCard(d) {
  const r = riskOf(d);
  const tl = timeLeft(d.safeUntil);
  const canAccept = state.role === "ngo";
  const already = d.acceptedByMe;
  return `<article class="food-card">
    <div class="photo">
      ${d.photo ? `<img src="${d.photo}" alt="">` : `<span class="ph-emoji">${d.category === "nonveg" ? "🍗" : "🍛"}</span>`}
      <span class="match">Live post</span>
      <span class="risk ${r.cls}">${r.label}</span>
    </div>
    <div class="content">
      <div style="display:flex;gap:8px;align-items:flex-start">
        <h3 style="flex:1">${esc(d.food)}</h3>
      </div>
      <div class="meta">
        <span class="chip ${d.category}">${d.category === "veg" ? "Veg" : "Non-veg"}</span>
        <span class="chip">${d.kg} kg</span>
        <span class="chip">~${d.servings} meals</span>
      </div>
      <div class="who">
        <span class="dot">${esc(d.donor.slice(0, 1))}</span>
        <span>${esc(d.donor)} · ${esc(d.address.split(",").slice(1).join(",").trim() || "Koramangala")}</span>
      </div>
      <div style="display:flex;align-items:center;gap:7px;font-size:12px;color:var(--muted)">
        ${ICONS.clock}<span class="timer ${tl.cls}" data-countdown="${d.safeUntil}">${tl.text}</span>
      </div>
      <div class="row">
        <button class="btn btn-primary" data-action="accept" data-id="${d.id}" ${canAccept ? "" : 'title="Switch to NGO role to accept"'}>${canAccept ? "Accept donation" : "Accept as NGO"}</button>
      </div>
    </div>
  </article>`;
}

function viewJobs() {
  const jobs = state.donations.filter(d => d.status === "accepted" || (d.status === "picked_up" && d.volunteer === ROLE.volunteer.name));
  const mine = jobs.filter(d => d.volunteer === ROLE.volunteer.name);
  const available = jobs.filter(d => !d.volunteer || d.volunteer !== ROLE.volunteer.name);
  const done = delivered().filter(d => d.volunteer === ROLE.volunteer.name).slice(-3).reverse();

  return `
  <div class="page-head">
    <div>
      <span class="eyebrow">Volunteer</span>
      <h1>Pickup jobs</h1>
      <p>Hot-case pickups already accepted by an NGO. Claim one, collect it, and the NGO shares the delivery code with you to close the loop.</p>
    </div>
  </div>

  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <div class="stat"><div class="k"><i>${ICONS.truck}</i>Open jobs</div><b>${available.length}</b><small>within 4 km</small></div>
    <div class="stat"><div class="k"><i>${ICONS.check}</i>Your active</div><b>${mine.filter(d => d.status !== "delivered").length}</b><small>in progress</small></div>
    <div class="stat"><div class="k"><i>${ICONS.people}</i>Delivered by you</div><b>${delivered().filter(d => d.volunteer === ROLE.volunteer.name).reduce((a, d) => a + d.servings, 0)}</b><small>meals carried</small></div>
  </div>

  <div class="cols">
    <div class="card">
      <div class="card-head"><h3>Available near you</h3><span class="spacer"></span><span class="chip green">Within 4 km</span></div>
      ${available.length ? available.map(d => `
        <div class="donation">
          <div class="thumb">${d.category === "nonveg" ? "🍗" : "🥘"}</div>
          <div class="body">
            <h4>${esc(d.food)} ${statusChip(d)}</h4>
            <div class="meta"><span>${ICONS.pin}${esc(d.address.split(",")[0])}</span><span>${ICONS.scale}${d.kg} kg</span><span class="timer ${timeLeft(d.safeUntil).cls}" data-countdown="${d.safeUntil}">${timeLeft(d.safeUntil).text}</span></div>
            <div class="small muted" style="margin-top:5px">${ICONS.clock} Accepted by ${esc(d.ngo || "NGO")} · pickup by ${clock(d.safeUntil - minutes(20))}</div>
            <div style="margin-top:10px"><button class="btn btn-primary" data-action="claim" data-id="${d.id}">${ICONS.truck}Claim pickup</button></div>
          </div>
        </div>`).join("")
        : `<div class="empty"><div class="ic">🛵</div><b>No open jobs</b><p>${waitingForNgo() ? `${waitingForNgo()} batch${waitingForNgo() > 1 ? "es" : ""} posted and waiting for an NGO to accept. Pickup jobs appear for riders the moment one does.` : "Accepted donations needing a ride show up here. Ask an NGO to accept a batch on the feed first."}</p></div>`}
    </div>

    <div style="display:grid;gap:22px">
      <div class="card">
        <div class="card-head"><h3>Your route</h3><span class="spacer"></span><span class="chip">${mine.length}</span></div>
        <div class="card-body">
          ${mine.length ? mine.map(d => `
            <div style="padding:12px 0;border-bottom:1px solid var(--line)">
              <b style="font-size:13px">${esc(d.food)}</b>
              <div class="small muted" style="margin:4px 0 8px">${esc(d.donor)} → ${esc(d.ngo || "NGO")}</div>
              ${stepper(d)}
              ${handoverBlock(d)}
              <div style="display:flex;gap:8px;margin-top:8px">
                ${d.status === "accepted" ? `<button class="btn btn-primary" style="flex:1" data-action="pickup" data-id="${d.id}">Mark picked up</button>` : ""}
                ${d.status === "picked_up" ? (d.codeShared
                  ? `<button class="btn btn-primary" style="flex:1" data-action="deliver" data-id="${d.id}">Confirm delivery</button>`
                  : `<button class="btn btn-ghost" style="flex:1" data-action="ask-code" data-id="${d.id}">Waiting for NGO code</button>`) : ""}
                <button class="btn btn-ghost" data-action="detail" data-id="${d.id}">Details</button>
              </div>
            </div>`).join("") : `<p class="small muted">Claim a job and the route appears here with a step-by-step status.</p>`}
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>Recent deliveries</h3></div>
        <div class="card-body">
          ${done.length ? done.map(d => `<div class="small" style="display:flex;justify-content:space-between;padding:5px 0"><span>${esc(d.food)}</span><b>+${d.servings} meals</b></div>`).join("")
            : `<p class="small muted">Nothing yet this week.</p>`}
        </div>
      </div>
    </div>
  </div>`;
}

function viewMine() {
  const role = state.role;
  const list = state.donations.filter(matchesRole).sort((a, b) => b.createdAt - a.createdAt);
  const title = { donor: "Your donations", ngo: "Accepted by your kitchen", volunteer: "Deliveries you carried" }[role];

  return `
  <div class="page-head">
    <div>
      <span class="eyebrow">${role === "donor" ? "Donor" : role === "ngo" ? "NGO" : "Volunteer"}</span>
      <h1>${title}</h1>
      <p>${role === "donor" ? "Track every batch from post to confirmed plate. The delivery code goes to the NGO when they accept your food."
        : role === "ngo" ? "Everything your kitchen has claimed, with the live safety window. Your delivery codes are here — share one with the rider at handover."
        : "Pickups you carried, with the meal count and donor rating."}</p>
    </div>
    ${role === "donor" ? `<span class="spacer"></span><button class="btn btn-primary" data-action="tab" data-tab="post">${ICONS.plus}New donation</button>` : ""}
  </div>

  ${list.length ? `<div class="card">${list.map(d => donationRow(d, {
    showCode: true,
    actions: (d) => role === "donor"
      ? (d.status === "posted" ? `<button class="btn btn-ghost" data-action="cancel" data-id="${d.id}">Cancel post</button><button class="btn btn-soft" data-action="detail" data-id="${d.id}">Track</button>`
        : d.status === "delivered" ? `<button class="btn btn-soft" data-action="detail" data-id="${d.id}">View impact</button>` : `<button class="btn btn-soft" data-action="detail" data-id="${d.id}">Track pickup</button>`)
      : role === "ngo"
        ? (["accepted", "picked_up"].includes(d.status)
            ? `${d.codeShared ? `<span class="chip green">Code shared</span>` : `<button class="btn btn-primary" data-action="share-code" data-id="${d.id}">Share delivery code</button>`}<button class="btn btn-ghost" data-action="detail" data-id="${d.id}">Details</button>`
            : d.status === "delivered" ? `<button class="btn btn-soft" data-action="detail" data-id="${d.id}">Details</button>` : "")
        : (d.status === "picked_up"
            ? (d.codeShared
                ? `<button class="btn btn-primary" data-action="deliver" data-id="${d.id}">Confirm delivery</button>`
                : `<button class="btn btn-ghost" data-action="ask-code" data-id="${d.id}">Waiting for NGO code</button>`)
            : "")
  })).join("")}</div>`
    : `<div class="card empty"><div class="ic">📦</div><b>Nothing here yet</b><p>${role === "donor" ? "Post your first surplus batch — it takes about 40 seconds." : "Activities will appear here as soon as there is something to show."}</p></div>`}
  `;
}

function viewImpact() {
  const t = totals();
  const vegKg = delivered().filter(d => d.category === "veg").reduce((a, d) => a + d.kg, 0);
  const nonKg = t.kg - vegKg;
  const vegPct = t.kg ? Math.round((vegKg / t.kg) * 100) : 0;
  const data = weekSeries();
  const best = data.reduce((a, b) => (b.meals > a.meals ? b : a), data[0]);

  const donors = {};
  delivered().forEach(d => { donors[d.donor] = (donors[d.donor] || 0) + d.servings; });
  const ranked = Object.entries(donors).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const maxDon = ranked.length ? ranked[0][1] : 1;

  return `
  <div class="page-head">
    <div>
      <span class="eyebrow">Impact</span>
      <h1>What the rescued food became</h1>
      <p>Every confirmed delivery is counted here — meals plated, kilograms diverted from landfill, and the emissions that never happened.</p>
    </div>
  </div>

  <div class="stats">
    <div class="stat"><div class="k"><i>${ICONS.bowl}</i>Meals served</div><b>${t.meals.toLocaleString("en-IN")}</b><small>${t.pickups ? t.pickups + " confirmed pickups" : "none confirmed yet"}</small></div>
    <div class="stat"><div class="k"><i>${ICONS.scale}</i>Food rescued</div><b>${kgFmt(t.kg)}</b><small>${t.pickups} confirmed pickups</small></div>
    <div class="stat"><div class="k"><i>${ICONS.leaf}</i>CO₂e avoided</div><b>${t.co2.toLocaleString("en-IN")} kg</b><small>2.5 kg per kg rescued</small></div>
    <div class="stat"><div class="k"><i>${ICONS.people}</i>People reached</div><b>${Math.round(t.meals * 1.15).toLocaleString("en-IN")}</b><small>children & families</small></div>
  </div>

  <div class="cols">
    <div class="card">
      <div class="card-head"><h3>Meals saved this week</h3><span class="spacer"></span><span class="chip green">Best day · ${best.label} (${best.meals})</span></div>
      <div class="card-body">
        ${barChart()}
        <div class="divider"></div>
        <div class="donut-row">
          <div class="donut" style="background:conic-gradient(var(--green-2) 0 ${vegPct}%, var(--amber) ${vegPct}% 100%)"><b>${vegPct}%</b></div>
          <div class="legend">
            <div><i style="background:var(--green-2)"></i>Vegetarian <b>${kgFmt(vegKg)}</b></div>
            <div><i style="background:var(--amber)"></i>Non-vegetarian <b>${kgFmt(nonKg)}</b></div>
            <div><i style="background:var(--bg-2)"></i>Avg. batch <b>${t.pickups ? (t.kg / t.pickups).toFixed(1) : 0} kg</b></div>
          </div>
        </div>
      </div>
    </div>

    <div style="display:grid;gap:22px">
      <div class="card">
        <div class="card-head"><h3>Top donors</h3></div>
        <div class="card-body">
          ${ranked.length ? ranked.map(([name, meals], i) => `
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
                <span><b style="color:var(--muted);margin-right:6px">${i + 1}</b>${esc(name)}</span><b>${meals} meals</b>
              </div>
              <div class="bar" style="background:var(--bg-2)"><i style="width:${(meals / maxDon) * 100}%;background:linear-gradient(90deg,#4cc08c,#1b6b4a)"></i></div>
            </div>`).join("") : `<div class="empty" style="padding:24px 8px"><b>No deliveries yet</b><p>Top donors appear here once a pickup is confirmed.</p></div>`}
        </div>
      </div>
      <div class="card pad" style="background:linear-gradient(160deg,#eaf7ef,#fdf7ea);border-color:#dfeade">
        <div style="display:flex;gap:9px;align-items:center;margin-bottom:8px">
          <span style="width:28px;height:28px;border-radius:9px;background:#fff;display:grid;place-items:center;color:var(--green)">${ICONS.leaf}</span>
          <b style="font-size:13px">Equivalent to</b>
        </div>
        <p class="small" style="color:var(--ink-2)">${t.kg ? `${(t.co2 / 0.12).toFixed(0)} km not driven in a petrol car, or ${Math.max(1, Math.round(t.kg / 25))} trees working for a year. Landfill food also releases methane — the numbers above use a conservative factor.` : "Nothing rescued yet. Post a surplus batch or claim one nearby, and this panel fills up as each delivery is confirmed."}</p>
      </div>
    </div>
  </div>`;
}

/* ---------- render ---------- */
function navTabs() {
  return ROLE[state.role].tabs;
}

function renderNav() {
  const tabs = navTabs();
  const counts = {
    feed: state.donations.filter(d => d.status === "posted").length,
    jobs: state.donations.filter(d => d.status === "accepted" && !d.volunteer).length,
    mine: state.donations.filter(matchesRole).length,
  };
  document.getElementById("nav").innerHTML =
    `<div class="nav-label">Workspace</div>` +
    tabs.map(t => {
      const label = typeof NAV_LABEL[t] === "string" ? NAV_LABEL[t] : NAV_LABEL[t][state.role];
      const n = counts[t] || 0;
      return `<a href="#" class="nav-item ${state.tab === t ? "active" : ""}" data-action="tab" data-tab="${t}">
        ${ICONS[NAV_ICON[t]]}<span>${label}</span>${n && t !== "overview" ? `<span class="count">${n}</span>` : ""}
      </a>`;
    }).join("");

  document.getElementById("tabbar").innerHTML = tabs.filter(t => t !== "post" || state.role === "donor").map(t => {
    const label = typeof NAV_LABEL[t] === "string" ? NAV_LABEL[t] : NAV_LABEL[t][state.role];
    return `<button class="${state.tab === t ? "active" : ""}" data-action="tab" data-tab="${t}">${ICONS[NAV_ICON[t]]}<span>${label.split(" ")[0]}</span></button>`;
  }).join("");
}

function renderTop() {
  const r = ROLE[state.role];
  document.getElementById("avatar").textContent = r.short;
  const s = state.session;
  document.getElementById("whoami").innerHTML = s
    ? `<b>${esc(s.role === state.role ? s.name : r.name)}</b><span>${esc(r.org)}</span>` : "";
  const roleSwitch = document.getElementById("roleSwitch");
  if (s) {
    /* a signed-in account only ever sees its own workspace */
    const label = state.role === "ngo" ? "NGO" : state.role === "donor" ? "Donor" : "Volunteer";
    roleSwitch.classList.add("locked");
    roleSwitch.innerHTML = `<span class="role-lock" title="You are signed in as a ${label.toLowerCase()}">${ICONS.shield}${label} account</span>`;
  } else {
    roleSwitch.classList.remove("locked");
    roleSwitch.innerHTML = ["donor", "ngo", "volunteer"].map(k =>
      `<button data-action="role" data-role="${k}" class="${state.role === k ? "active" : ""}">${k === "ngo" ? "NGO" : k[0].toUpperCase() + k.slice(1)}</button>`).join("");
  }
}

function render() {
  applySession();
  if (!navTabs().includes(state.tab)) state.tab = navTabs()[0];
  renderTop();
  renderNav();
  const covBar = document.getElementById("coverageBar");
  if (covBar) {
    const total = state.donations.length;
    const done = delivered().length;
    covBar.style.width = (total ? Math.round((done / total) * 100) : 0) + "%";
    const note = document.getElementById("coverageNote");
    if (note) note.textContent = total ? `${openCount()} open · ${done} delivered` : "No surplus posted yet";
  }
  const v = document.getElementById("view");
  const map = { overview: viewOverview, post: viewPost, feed: viewFeed, jobs: viewJobs, mine: viewMine, impact: viewImpact };
  v.innerHTML = (map[state.tab] || viewOverview)();
  if (state.tab === "post") bindPostForm();
  window.scrollTo({ top: 0, behavior: "smooth" });
  save();
}

/* ---------- post form ---------- */
let pendingPhoto = null;

const field = (form, name) => form.elements.namedItem(name);

function bindPostForm() {
  const form = document.querySelector('[data-form="post"]');
  if (!form) return;
  const sync = () => {
    const food = field(form, "food").value.trim();
    const kg = Number(field(form, "kg").value) || 0;
    const servings = Number(field(form, "servings").value) || 0;
    const cat = form.querySelector('[data-seg="category"] .active')?.dataset.val || "veg";
    const cookedAgo = Number(field(form, "cooked").value);
    const windowMin = cat === "veg" ? 240 : 180;
    const until = now() - minutes(cookedAgo) + minutes(windowMin);
    const r = riskOf({ cookedAt: now() - minutes(cookedAgo), safeUntil: until });

    document.getElementById("pvFood").textContent = food || "Your food";
    const pvCat = document.getElementById("pvCat");
    pvCat.className = "chip " + cat;
    pvCat.textContent = cat === "veg" ? "Vegetarian" : "Non-vegetarian";
    document.getElementById("pvQty").textContent = `${kg} kg · ${servings} meals`;
    const pvRisk = document.getElementById("pvRisk");
    pvRisk.className = "chip " + (r.cls === "low" ? "green" : "amber");
    pvRisk.textContent = r.label;
    document.getElementById("pvUntil").textContent = clock(until);
    document.getElementById("pvWindow").textContent =
      `Safety window ${cat === "veg" ? "4h" : "3h"} from cooking · ${timeLeft(until).text}`;
  };

  form.addEventListener("input", (e) => {
    if (e.target.name === "kg") field(form, "servings").value = Math.max(1, Math.round((Number(field(form, "kg").value) || 0) * 4));
    sync();
  });
  form.querySelectorAll('[data-seg="category"] button').forEach(b => {
    b.addEventListener("click", () => {
      form.querySelectorAll('[data-seg="category"] button').forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      sync();
    });
  });
  const photoInput = document.getElementById("photo");
  if (photoInput) photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    shrinkImage(file, (url) => {
      pendingPhoto = url;
      const box = document.getElementById("uploadBox");
      box.querySelector("img")?.remove();
      box.querySelector(".clear")?.remove();
      box.classList.add("has-img");
      box.insertAdjacentHTML("afterbegin", `<img src="${url}" alt="Food photo preview"><span class="clear" data-action="clear-photo">Remove</span>`);
    });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const food = field(form, "food").value.trim();
    if (!food) { field(form, "food").focus(); toast("Add a short food description first"); return; }
    const cat = form.querySelector('[data-seg="category"] .active')?.dataset.val || "veg";
    const kg = Math.max(1, Number(field(form, "kg").value) || 1);
    const servings = Math.max(1, Number(field(form, "servings").value) || Math.round(kg * 4));
    const cookedAgo = Number(field(form, "cooked").value);
    const windowMin = cat === "veg" ? 240 : 180;

    const d = {
      id: uid(), food, donor: ROLE.donor.name, category: cat, kg, servings,
      address: field(form, "address").value.trim() || "Koramangala, Bengaluru",
      photo: pendingPhoto, cookedAt: now() - minutes(cookedAgo),
      safeUntil: now() - minutes(cookedAgo) + minutes(windowMin),
      status: "posted", ngo: null, volunteer: null, otp: null,
      createdAt: now(), notes: field(form, "notes").value.trim(),
    };
    state.tab = "mine";
    pendingPhoto = null;
    if (serverOn) {
      api("/donations", "POST", {
        food, category: cat, kg, servings, address: d.address,
        photo: d.photo, cookedAt: d.cookedAt, notes: d.notes,
      }).then(refreshDonations).catch(err => toast(err.message));
      render();
      return;
    }
    state.donations.unshift(d);
    render();
    toast(`Posted — ${servings} meals offered. 5 NGOs notified.`);
  });
  sync();
}

function shrinkImage(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 700;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL("image/jpeg", 0.72));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

/* ---------- actions ---------- */
function donation(id) { return state.donations.find(d => d.id === id); }

function acceptFlow(id) {
  const d = donation(id);
  if (!d) return;
  if (state.role !== "ngo") { toast("Switch to the NGO role to accept"); return; }
  const tl = timeLeft(d.safeUntil);
  openModal(`
    <button class="close" data-action="close-modal" aria-label="Close">×</button>
    <div class="eyebrow" style="margin-bottom:8px">Claim donation</div>
    <h3>${esc(d.food)}</h3>
    <p class="sub">${esc(d.donor)} · ${d.kg} kg · ${esc(d.address)}</p>
    <div class="safety" style="margin-bottom:16px">
      ${ICONS.clock}
      <div><b>${tl.text} in the safe window</b><p>Cooked ${clock(d.cookedAt)} · safe until ${clock(d.safeUntil)}. Pick up before then.</p></div>
    </div>
    <form data-form="accept" data-id="${id}">
      <div class="field" style="margin-bottom:12px">
        <label for="capacity">How many people can your kitchen serve from this?</label>
        <input class="input" id="capacity" name="capacity" type="number" min="1" max="${d.servings}" value="${d.servings}" required />
      </div>
      <div class="field">
        <label for="vn">Pickup support</label>
        <select id="vn" name="vn">
          <option value="own">Our own vehicle</option>
          <option value="volunteer">Request a volunteer rider</option>
        </select>
      </div>
      <div class="actions">
        <button type="button" class="btn btn-ghost" data-action="close-modal">Not now</button>
        <button type="submit" class="btn btn-primary">${ICONS.check}Accept & schedule</button>
      </div>
    </form>`);
}

function deliverFlow(id) {
  const d = donation(id);
  if (!d) return;
  if (state.role === "volunteer" && !d.codeShared) {
    toast(`Wait for ${d.ngo || "the NGO"} to share the delivery code — it shows on this job.`);
    return;
  }
  openModal(`
    <button class="close" data-action="close-modal" aria-label="Close">×</button>
    <div class="eyebrow" style="margin-bottom:8px">Delivery handover</div>
    <h3>Confirm delivery</h3>
    <p class="sub">${state.role === "volunteer" ? "Type the 4-digit delivery code the NGO shared with you. It closes the loop and unlocks the impact count." : "Type the 4-digit delivery code to close the handover and unlock the impact count."}</p>
    <form data-form="deliver" data-id="${id}">
      <div class="otp-in">
        ${[0, 1, 2, 3].map(i => `<input inputmode="numeric" maxlength="1" data-otp="${i}" aria-label="Digit ${i + 1}">`).join("")}
      </div>
      <p class="small muted" style="text-align:center;margin-top:10px">${state.role === "volunteer" ? `Shared by ${esc(d.ngo || "the NGO")}` : "Delivery code"}: <b style="letter-spacing:.16em">${d.otp || "----"}</b></p>
      <div class="actions">
        <button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>
        <button type="submit" class="btn btn-primary">Verify & complete</button>
      </div>
    </form>`);
  const inputs = [...document.querySelectorAll("[data-otp]")];
  inputs.forEach((inp, i) => {
    inp.addEventListener("input", () => {
      inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
      if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
    });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !inp.value && inputs[i - 1]) inputs[i - 1].focus();
    });
  });
}

function clearPhoto() {
  pendingPhoto = null;
  const box = document.getElementById("uploadBox");
  if (!box) return;
  box.classList.remove("has-img");
  box.querySelector("img")?.remove();
  box.querySelector(".clear")?.remove();
  const inp = document.getElementById("photo");
  if (inp) inp.value = "";
}

function resetAll() {
  if (!confirm("Remove every food post you own? Your sign-in stays active.")) return;
  if (serverOn) {
    api("/donations", "DELETE")
      .then(refreshDonations)
      .then(() => toast("All your food posts cleared"))
      .catch(err => toast(err.message));
    return;
  }
  state = { ...initialState(), session: state.session, role: state.role, tab: state.tab };
  pendingPhoto = null;
  render();
  toast("All food posts cleared");
}

/* ---------- handlers ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  e.preventDefault();

  if (action === "tab") {
    state.tab = el.dataset.tab;
    document.getElementById("sidebar").classList.remove("open");
    render();
  } else if (action === "role") {
    if (state.session) {
      toast(`You're signed in as a ${state.session.role === "ngo" ? "NGO" : state.session.role}. Sign out to use another role.`);
      return;
    }
    state.role = el.dataset.role;
    state.tab = { donor: "overview", ngo: "feed", volunteer: "jobs" }[state.role];
    render();
    toast(`Now acting as ${state.role === "ngo" ? "an NGO" : state.role === "donor" ? "a donor" : "a volunteer"}`);
  } else if (action === "menu") {
    document.getElementById("sidebar").classList.toggle("open");
  } else if (action === "close-modal") {
    closeModal();
  } else if (action === "filter") {
    state.filter = el.dataset.filter;
    render();
  } else if (action === "accept") {
    acceptFlow(el.dataset.id);
  } else if (action === "claim") {
    const d = donation(el.dataset.id);
    if (!d) return;
    if (serverOn) { serverAction(`/donations/${d.id}/claim`, {}, "Pickup claimed. Head to " + d.address.split(",")[0]); return; }
    d.volunteer = ROLE.volunteer.name;
    render();
    toast("Pickup claimed. Head to " + d.address.split(",")[0]);
  } else if (action === "pickup") {
    const d = donation(el.dataset.id);
    if (!d) return;
    if (serverOn) { serverAction(`/donations/${d.id}/pickup`, {}, "Marked picked up — deliver it hot"); return; }
    d.status = "picked_up";
    d.pickedAt = now();
    render();
    toast("Marked picked up — deliver it hot");
  } else if (action === "share-code") {
    const d = donation(el.dataset.id);
    if (!d) return;
    if (!d.volunteerPhone && !d.volunteer) { toast("No rider has claimed this pickup yet"); return; }
    if (serverOn) { serverAction(`/donations/${d.id}/send-code`, {}, `Delivery code ${d.otp} shared with ${d.volunteer || "the rider"}`); return; }
    d.codeShared = true;
    render();
    toast(`Delivery code ${d.otp} shared with ${d.volunteer || "the rider"}`);
  } else if (action === "ask-code") {
    const d = donation(el.dataset.id);
    toast(d && d.ngo ? `Ask ${d.ngo} to share the delivery code — it appears on this job once they do.` : "The delivery code comes from the NGO once you pick up.");
  } else if (action === "deliver") {
    deliverFlow(el.dataset.id);
  } else if (action === "cancel") {
    const d = donation(el.dataset.id);
    if (!d) return;
    if (serverOn) { serverAction(`/donations/${d.id}/cancel`, {}, "Donation cancelled"); return; }
    d.status = "cancelled";
    render();
    toast("Donation cancelled");
  }   else if (action === "noop") {
    /* handled by its own listener */
  } else if (action === "clear-photo") {
    clearPhoto();
  } else if (action === "reset") {
    resetAll();
  } else if (action === "signout") {
    if (serverOn) api("/auth/logout", "POST", {}).catch(() => {});
    apiToken = null;
    localStorage.removeItem("annadaan.token");
    state.session = null;
    state.tab = "overview";
    save();
    applySession();
    renderTop();
    resetAuth();
    showAuth();
    toast("Signed out");
  } else if (action === "detail") {
    const d = donation(el.dataset.id);
    if (d) openDetail(d);
  }
});

function openDetail(d) {
  const r = riskOf(d);
  const people = Math.round(d.servings * 1.15);
  openModal(`
    <button class="close" data-action="close-modal" aria-label="Close">×</button>
    <div class="eyebrow" style="margin-bottom:8px">${STATUS_LABEL[d.status]}</div>
    <h3>${esc(d.food)}</h3>
    <p class="sub">${esc(d.address)}</p>
    ${stepper(d)}
    <div class="divider"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:12.5px">
      <div><span class="muted">Quantity</span><br><b>${d.kg} kg · ~${d.servings} meals</b></div>
      <div><span class="muted">Type</span><br><b>${d.category === "veg" ? "Vegetarian" : "Non-vegetarian"}</b></div>
      <div><span class="muted">Cooked</span><br><b>${clock(d.cookedAt)}</b></div>
      <div><span class="muted">Safe until</span><br><b>${clock(d.safeUntil)}</b></div>
      <div><span class="muted">NGO</span><br><b>${esc(d.ngo || "Awaiting claim")}</b></div>
      <div><span class="muted">Rider</span><br><b>${esc(d.volunteer || "Not assigned")}</b></div>
    </div>
    ${handoverBlock(d) ? `<div class="divider"></div><div class="small">${handoverBlock(d)}</div>` : ""}
    ${d.status === "delivered" ? `<div class="divider"></div><div class="safety" style="background:var(--mint);border-color:var(--mint-2)">${ICONS.check}<div><b>${d.servings} meals served · ${people} people reached</b><p>${d.kg} kg rescued · ${Math.round(d.kg * 2.5)} kg CO₂e avoided</p></div></div>` : ""}
    ${d.notes ? `<div class="divider"></div><p class="small muted">“${esc(d.notes)}”</p>` : ""}
    <div class="actions">
      <button class="btn btn-ghost" data-action="close-modal">Close</button>
      ${d.status === "delivered" ? "" : `<button class="btn btn-primary" data-action="close-modal">Got it</button>`}
    </div>`);
}

/* modal form submissions */
document.addEventListener("submit", (e) => {
  const form = e.target.closest("[data-form]");
  if (!form) return;
  const kind = form.dataset.form;
  const id = form.dataset.id;
  const d = donation(id);
  if (!d) return;
  e.preventDefault();

  if (kind === "accept") {
    const cap = Math.max(1, Math.min(Number(field(form, "capacity").value) || d.servings, d.servings));
    if (serverOn) {
      api(`/donations/${d.id}/accept`, "POST", { capacity: cap, needVolunteer: field(form, "vn").value === "volunteer" })
        .then(async () => {
          await refreshDonations();
          const a = donation(d.id);
          closeModal();
          state.tab = "mine";
          render();
          toast(a && a.otp ? `Accepted — delivery code ${a.otp} is now with your NGO` : "Accepted");
        })
        .catch(err => toast(err.message));
      return;
    }
    d.status = "accepted";
    d.ngo = ROLE.ngo.name;
    d.servings = cap;
    d.otp = String(Math.floor(1000 + Math.random() * 9000));
    d.codeShared = false;
    d.acceptedAt = now();
    if (field(form, "vn").value === "volunteer") d.volunteer = null;
    closeModal();
    state.tab = "mine";
    render();
    toast(`Accepted — delivery code ${d.otp} is now with your NGO. Pickup by ${clock(d.safeUntil - minutes(20))}.`);
  }

  if (kind === "deliver") {
    const code = [...form.querySelectorAll("[data-otp]")].map(i => i.value).join("");
    if (code.length < 4) { toast("Enter all four digits"); return; }
    if (serverOn) {
      api(`/donations/${d.id}/deliver`, "POST", { otp: code })
        .then(async () => {
          await refreshDonations();
          const done = donation(d.id);
          closeModal();
          if (done) showDelivered(done);
        })
        .catch(err => toast(err.message));
      return;
    }
    if (code !== (d.otp || "4821")) { toast("That code doesn't match the delivery code"); return; }
    d.status = "delivered";
    d.deliveredAt = now();
    if (!d.volunteer && state.role === "volunteer") d.volunteer = ROLE.volunteer.name;
    closeModal();
    render();
    showDelivered(d);
  }
});

function showDelivered(d) {
  openModal(`
    <div class="success-burst">${ICONS.check}</div>
    <h3>Delivered. ${d.servings} meals served.</h3>
    <p class="sub">${d.kg} kg rescued from landfill · ${Math.round(d.kg * 2.5)} kg CO₂e avoided · about ${Math.round(d.servings * 1.15)} people reached.</p>
    <div class="card pad" style="background:var(--bg);border:0">
      <div class="small" style="display:flex;justify-content:space-between"><span>Picked up</span><b>${clock(d.pickedAt || d.deliveredAt)}</b></div>
      <div class="small" style="display:flex;justify-content:space-between;margin-top:6px"><span>Delivered</span><b>${clock(d.deliveredAt)}</b></div>
      <div class="small" style="display:flex;justify-content:space-between;margin-top:6px"><span>Total time</span><b>${Math.max(1, Math.round((d.deliveredAt - d.createdAt) / 60000))} min</b></div>
    </div>
    <div style="margin-top:16px">
      <div class="small muted" style="text-align:center;margin-bottom:4px">Rate this donation</div>
      <div class="stars" data-stars>
        ${[1, 2, 3, 4, 5].map(i => `<button data-action="noop" data-star="${i}" aria-label="${i} stars">★</button>`).join("")}
      </div>
    </div>
    <div class="actions"><button class="btn btn-primary" data-action="close-modal">Done</button></div>`);
  const stars = document.querySelector("[data-stars]");
  if (stars) {
    stars.addEventListener("click", (e) => {
      const b = e.target.closest("[data-star]");
      if (!b) return;
      const v = Number(b.dataset.star);
      d.rating = v;
      [...stars.children].forEach((s, i) => s.classList.toggle("on", i < v));
      if (serverOn) api(`/donations/${d.id}/rate`, "POST", { rating: v }).catch(() => {});
      save();
      toast(`Rated ${v} star${v > 1 ? "s" : ""} — thank you`);
    });
  }
}

/* ---------- live timers ---------- */
setInterval(() => {
  document.querySelectorAll("[data-countdown]").forEach(el => {
    const ts = Number(el.dataset.countdown);
    const tl = timeLeft(ts);
    el.textContent = tl.text;
    el.className = "timer " + tl.cls;
  });
}, 1000);

/* close on escape */
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- auth (phone OTP, verified on device) ---------- */
const auth = { step: 0, role: "donor", phone: "", name: "", reg: "", otp: "" };
const ROLE_COPY = {
  donor: { label: "Donor", tag: "Venues, caterers and hotels with surplus food to give." },
  ngo: { label: "NGO", tag: "Registered kitchens and shelters that feed people every day." },
  volunteer: { label: "Volunteer", tag: "Riders who can carry a pickup across town." },
};
const CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';

function resetAuth() {
  auth.step = 0; auth.role = "donor"; auth.phone = ""; auth.name = ""; auth.reg = ""; auth.otp = "";
}

function showAuth() {
  const el = document.getElementById("auth");
  document.getElementById("app").style.display = "none";
  document.getElementById("tabbar").style.display = "none";
  document.getElementById("sidebar").classList.remove("open");
  el.hidden = false;
  el.innerHTML = authHTML();
  setTimeout(() => { const f = el.querySelector("input"); if (f) f.focus(); }, 80);
}

function hideAuth() {
  const el = document.getElementById("auth");
  el.hidden = true; el.innerHTML = "";
  document.getElementById("app").style.display = "";
  document.getElementById("tabbar").style.display = "";
}

function authHTML() {
  return `<section class="auth-left">
      <a class="brand auth-brand" href="#">
        <span class="brand-mark">${ICON_LEAF}</span>
        <span><strong>AnnaDaan</strong><small>Surplus → served</small></span>
      </a>
      <div class="auth-pitch">
        <span class="eyebrow" style="color:#9de3bf">Bengaluru · live</span>
        <h1>Good food deserves<br>a <em>second table</em>.</h1>
        <p>Wedding buffets, hotel kitchens and canteens post what's left. Verified NGOs claim it, riders carry it, families eat tonight.</p>
        <ul class="auth-steps">
          <li><b>1</b><span>A venue posts surplus in 40 seconds</span></li>
          <li><b>2</b><span>The nearest NGO accepts before the safe window closes</span></li>
          <li><b>3</b><span>A rider delivers and the meal count is confirmed</span></li>
        </ul>
      </div>
      <div class="auth-stats">
        <div><b>${totals().meals.toLocaleString("en-IN")}</b><span>meals rescued</span></div>
        <div><b>${kgFmt(totals().kg)}</b><span>food diverted</span></div>
        <div><b>${acceptTime()}</b><span>avg. claim time</span></div>
      </div>
    </section>
    <section class="auth-right"><div class="auth-card">
      <a class="auth-mobile-brand" href="#"><span class="brand-mark">${ICON_LEAF}</span><strong>AnnaDaan</strong></a>
      ${authStepHTML()}</div></section>`;
}

function authDots() {
  const stage = auth.step - 1;
  const total = auth.role === "ngo" ? 3 : 2;
  return `<div class="auth-dots">${Array.from({ length: total }, (_, i) => `<i class="${stage >= i ? "on" : ""}"></i>`).join("")}</div>`;
}

function authStepHTML() {
  const dots = authDots();

  if (auth.step === 0) {
    const icon = { donor: ICONS.bowl, ngo: ICONS.people, volunteer: ICONS.truck };
    return `<h2>Welcome to AnnaDaan</h2>
      <p class="auth-sub">Choose the account type you're signing in with. Donors, NGOs and volunteers get their own workspace.</p>
      <div class="role-picker">
        ${["donor", "ngo", "volunteer"].map(k => `
          <button type="button" class="role-card" data-auth-role="${k}">
            <span class="rc-icon">${icon[k]}</span>
            <span class="rc-text"><b>I'm a ${ROLE_COPY[k].label}</b><p>${ROLE_COPY[k].tag}</p></span>
            <span class="rc-go">${CHEVRON}</span>
          </button>`).join("")}
      </div>
      <p class="auth-note" style="margin-top:20px">A one-time code verifies your number — no password to remember</p>`;
  }

  if (auth.step === 1) {
    const copy = ROLE_COPY[auth.role];
    return `${dots}
      <div class="role-chip">
        <span>${auth.role === "ngo" ? "NGO account" : auth.role === "donor" ? "Donor account" : "Volunteer account"}</span>
        <button type="button" class="link-btn" data-auth-action="change-role">Change</button>
      </div>
      <h2>${copy.label} sign in</h2>
      <p class="auth-sub">${copy.tag}</p>
      <form data-authform="1" novalidate>
        <div class="field">
          <label for="authName">${auth.role === "volunteer" ? "Your name" : auth.role === "ngo" ? "NGO name" : "Venue / organisation"}</label>
          <input class="input" id="authName" name="name" value="${esc(auth.name)}" placeholder="Name shown to the network" required />
        </div>
        <div class="field">
          <label for="authPhone">Mobile number</label>
          <div class="phone-field"><span>+91</span><input class="input" id="authPhone" name="phone" inputmode="numeric" maxlength="10" value="${esc(auth.phone)}" required /></div>
          <div class="hint">We send a one-time code to verify you.</div>
        </div>
        <div class="auth-err" data-err hidden></div>
        <button class="btn btn-primary btn-block" type="submit">Send one-time code</button>
        <p class="auth-note">We text a 4-digit code to this number</p>
      </form>`;
  }

  if (auth.step === 2) {
    return `${dots}
      <h2>Enter the code</h2>
      <p class="auth-sub">Sent to +91 ${esc(auth.phone.replace(/(\d{5})(\d{5})/, "$1 $2"))}. <button type="button" class="link-btn" data-auth-action="back">Change number</button></p>
      <form data-authform="2" novalidate>
        <div class="otp-in auth-otp">
          ${[0, 1, 2, 3].map(i => `<input inputmode="numeric" maxlength="1" data-auth-otp="${i}" aria-label="Digit ${i + 1}" />`).join("")}
        </div>
        ${auth.otp ? `<p class="small muted" style="text-align:center;margin:12px 0 18px">Demo code <b style="letter-spacing:.16em;color:var(--green-3)" data-demo-otp>${auth.otp}</b>
          <button type="button" class="link-btn" data-auth-action="autofill">fill</button></p>` : `<p class="small muted" style="text-align:center;margin:12px 0 18px">Check your messages for the 4-digit code.</p>`}
        <div class="auth-err" data-err hidden></div>
        <button class="btn btn-primary btn-block" type="submit">Verify & continue</button>
        <p class="auth-note">Didn't get it? <button type="button" class="link-btn" data-auth-action="resend">Resend code</button></p>
      </form>`;
  }

  return `${dots}
    <h2>Verify your NGO</h2>
    <p class="auth-sub">One more step so donors know their food is going somewhere registered.</p>
    <form data-authform="3" novalidate>
      <div class="field">
        <label for="authOrg">Registered name</label>
        <input class="input" id="authOrg" name="org" value="${esc(auth.name)}" />
      </div>
      <div class="field">
        <label for="authReg">FSSAI / NGO registration number</label>
        <input class="input" id="authReg" name="reg" placeholder="e.g. 11223344556677" value="${esc(auth.reg)}" required />
        <div class="hint">We check it against your registration document.</div>
      </div>
      <div class="safety" style="background:var(--mint);border-color:var(--mint-2)">
        ${ICONS.shield}
        <div><b>Why we ask</b><p>Verified kitchens carry a badge and get first look at urgent batches.</p></div>
      </div>
      <div class="auth-err" data-err hidden></div>
      <button class="btn btn-primary btn-block" type="submit">Submit for verification</button>
    </form>`;
}

const ICON_LEAF = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21c0-5 3-8.5 8-9-1 6.5-4.5 9-8 9Z" fill="currentColor"/><path d="M12 21C8 19 5 15 4 8c4.6.6 8 3.6 8 9" fill="currentColor" opacity=".55"/><path d="M12 21v-4" stroke="#0d2b20" stroke-width="1.6" stroke-linecap="round"/></svg>';

function rerenderAuth() {
  const el = document.getElementById("auth");
  el.innerHTML = authHTML();
  setTimeout(() => {
    const f = el.querySelector("input[data-auth-otp], input");
    if (f) f.focus();
  }, 40);
}

function authError(msg) {
  const box = document.querySelector("[data-err]");
  if (!box) { toast(msg); return; }
  box.hidden = false;
  box.textContent = msg;
}

function completeLogin(account) {
  state.session = {
    role: auth.role,
    name: (account && account.name) || auth.name.trim(),
    phone: (account && account.phone) || auth.phone,
    verified: account ? !!account.verified : true,
    at: now(),
  };
  state.role = auth.role;
  state.tab = { donor: "overview", ngo: "feed", volunteer: "jobs" }[auth.role] || "overview";
  applySession();
  hideAuth();
  render();
  toast(`Welcome, ${state.session.name.split(" ")[0]} — you're signed in`);
  resetAuth();
}

/* auth interactions */
document.getElementById("auth").addEventListener("click", (e) => {
  const roleBtn = e.target.closest("[data-auth-role]");
  if (roleBtn) {
    auth.role = roleBtn.dataset.authRole;
    auth.name = "";
    auth.phone = "";
    auth.step = 1;
    rerenderAuth();
    return;
  }
  const act = e.target.closest("[data-auth-action]");
  if (!act) return;
  const a = act.dataset.authAction;
  if (a === "back") { auth.step = 1; rerenderAuth(); }
  if (a === "change-role") { auth.step = 0; auth.name = ""; auth.phone = ""; rerenderAuth(); }
  if (a === "resend") {
    if (serverOn) {
      api("/auth/start", "POST", { phone: auth.phone, role: auth.role, name: auth.name })
        .then(r => { auth.otp = r.devCode || ""; rerenderAuth(); toast("New code sent"); })
        .catch(err => toast(err.message));
      return;
    }
    auth.otp = String(Math.floor(1000 + Math.random() * 9000));
    rerenderAuth();
    toast("New code generated");
  }
  if (a === "autofill") {
    const inputs = [...document.querySelectorAll("[data-auth-otp]")];
    [...auth.otp].forEach((c, i) => { if (inputs[i]) inputs[i].value = c; });
    inputs[inputs.length - 1]?.focus();
  }
});

document.getElementById("auth").addEventListener("input", (e) => {
  const inp = e.target.closest("[data-auth-otp]");
  if (!inp) return;
  inp.value = inp.value.replace(/\D/g, "").slice(0, 1);
  const all = [...document.querySelectorAll("[data-auth-otp]")];
  const i = all.indexOf(inp);
  if (inp.value && all[i + 1]) all[i + 1].focus();
});

document.getElementById("auth").addEventListener("submit", (e) => {
  const form = e.target.closest("[data-authform]");
  if (!form) return;
  e.preventDefault();
  const kind = form.dataset.authform;

  if (kind === "1") {
    const name = field(form, "name").value.trim();
    const phone = field(form, "phone").value.replace(/\D/g, "");
    if (name.length < 2) { authError("Enter the name your NGO or venue uses"); return; }
    if (phone.length !== 10) { authError("Enter a 10-digit mobile number"); return; }
    auth.name = name;
    auth.phone = phone;
    auth.otp = "";
    auth.step = 2;
    rerenderAuth();
    if (serverOn) {
      api("/auth/start", "POST", { phone, role: auth.role, name })
        .then(r => { auth.otp = r.devCode || ""; rerenderAuth(); toast(r.sms ? "Code texted to +91 " + phone : "Code sent to +91 " + phone); })
        .catch(err => toast(err.message));
      return;
    }
    auth.otp = String(Math.floor(1000 + Math.random() * 9000));
    rerenderAuth();
    toast("Code generated — check the hint below");
    return;
  }

  if (kind === "2") {
    const code = [...form.querySelectorAll("[data-auth-otp]")].map(i => i.value).join("");
    if (code.length < 4) { authError("Enter all four digits"); return; }
    if (serverOn) {
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      api("/auth/verify", "POST", { phone: auth.phone, role: auth.role, code, name: auth.name })
        .then(r => {
          apiToken = r.token;
          localStorage.setItem("annadaan.token", r.token);
          if (auth.role === "ngo") { auth.step = 3; rerenderAuth(); return; }
          completeLogin(r.user);
        })
        .catch(err => { btn.disabled = false; authError(err.message); });
      return;
    }
    if (code !== auth.otp) { authError("That code doesn't match. Try the code shown below."); return; }
    if (auth.role === "ngo") { auth.step = 3; rerenderAuth(); return; }
    completeLogin();
    return;
  }

  if (kind === "3") {
    const org = field(form, "org").value.trim();
    const reg = field(form, "reg").value.replace(/\s/g, "");
    if (reg.length < 6) { authError("Enter your registration number (at least 6 characters)"); return; }
    auth.reg = reg;
    if (org.length > 1) auth.name = org;
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Checking registration…";
    if (serverOn) {
      api("/auth/ngo", "POST", { reg, org })
        .then(r => { completeLogin(r.user); toast("NGO verified · badge added to your profile"); })
        .catch(err => { btn.disabled = false; btn.textContent = "Submit for verification"; authError(err.message); });
      return;
    }
    setTimeout(() => { completeLogin(); toast("NGO verified · badge added to your profile"); }, 900);
  }
});

/* ---------- boot ---------- */
applySession();
if (state.session) render();
else { renderTop(); showAuth(); }

(async function connect() {
  if (!API_BASE) return;
  try {
    const { donations } = await api("/donations");
    serverOn = true;
    state.donations = donations;
    if (apiToken) {
      try {
        const { user } = await api("/session");
        state.session = { role: user.role, name: user.name, phone: user.phone, verified: !!user.verified, at: now() };
        state.role = user.role;
        state.tab = { donor: "overview", ngo: "feed", volunteer: "jobs" }[user.role] || "overview";
        applySession();
      } catch {
        apiToken = null;
        localStorage.removeItem("annadaan.token");
        state.session = null;
      }
    }
    if (state.session) { hideAuth(); render(); }
    else { renderTop(); showAuth(); }
  } catch {
    /* backend not running — the app carries on locally */
  }
})();
