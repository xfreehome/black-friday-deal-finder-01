// DealFinder — renders the deal grid, search, filters and sort.
// No network: every deal comes from data.js. The audit line is computed
// from the same data, so its numbers always match what the site shows.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { DEALS, CHECKED_LABEL, AUDIT_WINDOW, discountPercent, auditCounts } from "./data.js";

const grid = document.getElementById("deal-grid");
const showing = document.getElementById("showing");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const sortSel = document.getElementById("sort");

const state = { q: "", category: "", store: "", status: "", sort: "discount" };

// A filter state can be opened straight from the URL, so a filtered view is
// reproducible for a screenshot: #/?category=Electronics&status=NEW+LOW
// (also ?store=, ?q=, ?sort=). The page never writes the hash back.
function readHash() {
  const raw = (window.location.hash || "").replace(/^#\/\?/, "");
  if (!raw) return;
  const params = new URLSearchParams(raw);
  const cat = params.get("category");
  const store = params.get("store");
  const status = params.get("status");
  const q = params.get("q");
  const sort = params.get("sort");
  if (cat) state.category = cat;
  if (store) state.store = store;
  if (status) state.status = status;
  if (q) state.q = q;
  if (sort) state.sort = sort;
  if (state.q) search.value = state.q;
  if (state.sort) sortSel.value = state.sort;
  for (const [id, kind] of [["filter-category", "category"], ["filter-store", "store"], ["filter-status", "status"]]) {
    const group = document.getElementById(id);
    group.querySelectorAll("button.chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.value === state[kind]);
    });
  }
}

// One small original icon per category, drawn as inline SVG (no image files).
const ICONS = {
  Electronics:
    '<svg viewBox="0 0 48 48" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="10" width="36" height="24" rx="3"/><path d="M18 40h12M24 34v6"/></svg>',
  "Home & Kitchen":
    '<svg viewBox="0 0 48 48" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20h32v4a14 14 0 0 1-28 0v-4z"/><path d="M12 20v-6M36 20v-6M20 12h8"/></svg>',
  "Toys & Games":
    '<svg viewBox="0 0 48 48" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="14" width="32" height="20" rx="10"/><path d="M16 22v6M13 25h6"/><circle cx="32" cy="23" r="1.6" fill="#334155"/><circle cx="36" cy="27" r="1.6" fill="#334155"/></svg>',
  Beauty:
    '<svg viewBox="0 0 48 48" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><path d="M38 30l1.8 5.2L45 37l-5.2 1.8L38 44l-1.8-5.2L31 37l5.2-1.8z"/></svg>',
  Fashion:
    '<svg viewBox="0 0 48 48" fill="none" stroke="#334155" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10l-10 8 4 6 4-2v16h16V22l4 2 4-6-10-8a4 4 0 0 1-12 0z"/></svg>',
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "");
const badgeClass = (s) =>
  s === "NEW LOW" ? "badge-newlow" : s === "STRONG" ? "badge-strong" : s === "ROUTINE" ? "badge-routine" : "badge-inflated";

function auditLine() {
  const c = auditCounts(DEALS);
  return `<strong>Audit:</strong> ${DEALS.length} deals · <span class="n-newlow">${c["NEW LOW"]} NEW LOW</span> · <span class="n-strong">${c.STRONG} STRONG</span> · <span class="n-routine">${c.ROUTINE} ROUTINE</span> · <span class="n-inflated">${c.INFLATED} INFLATED</span> — All prices checked ${AUDIT_WINDOW}`;
}

function card(d) {
  const off = discountPercent(d);
  const inflated = d.dealStatus === "INFLATED" ? " is-inflated" : "";
  return `<article class="card${inflated}">
    <div class="thumb" aria-hidden="true">${ICONS[d.category] || ICONS.Electronics}</div>
    <div class="card-body">
      <span class="badge ${badgeClass(d.dealStatus)}">${esc(d.dealStatus)}</span>
      <h2 class="card-title">${esc(d.product)}</h2>
      <p class="card-store"><b>${esc(d.store)}</b> · ${esc(d.category)}</p>
      <p class="price-row"><span class="price-now">${usd(d.salePrice)}</span><span class="price-was">${usd(d.regularPrice)}</span><span class="price-off">${off}% off</span></p>
      <p class="evidence">${esc(d.evidence)}</p>
      <p class="checked">Checked ${CHECKED_LABEL} · Source: ${esc(d.source)}</p>
      <a class="card-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} &rarr;</a>
    </div>
  </article>`;
}

const STATUS_RANK = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2, INFLATED: 3 };

function visible() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter(
    (d) =>
      (state.category === "" || d.category === state.category) &&
      (state.store === "" || d.store === state.store) &&
      (state.status === "" || d.dealStatus === state.status) &&
      (q === "" || `${d.product} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  if (state.sort === "discount") list.sort((a, b) => discountPercent(b) - discountPercent(a));
  else if (state.sort === "saving") list.sort((a, b) => b.regularPrice - b.salePrice - (a.regularPrice - a.salePrice));
  else if (state.sort === "price-asc") list.sort((a, b) => a.salePrice - b.salePrice);
  else if (state.sort === "price-desc") list.sort((a, b) => b.salePrice - a.salePrice);
  else if (state.sort === "status") list.sort((a, b) => STATUS_RANK[a.dealStatus] - STATUS_RANK[b.dealStatus] || discountPercent(b) - discountPercent(a));
  return list;
}

function render() {
  window.__shotReady = false;
  const list = visible();
  grid.innerHTML = list.map(card).join("");
  showing.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  empty.hidden = list.length !== 0;
  window.__shotReady = true;
}

function bindChips(id, kind) {
  const group = document.getElementById(id);
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip");
    if (!btn) return;
    group.querySelectorAll("button.chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state[kind] = btn.dataset.value;
    render();
  });
}

bindChips("filter-category", "category");
bindChips("filter-store", "store");
bindChips("filter-status", "status");
search.addEventListener("input", () => {
  state.q = search.value;
  render();
});
sortSel.addEventListener("change", () => {
  state.sort = sortSel.value;
  render();
});

document.getElementById("audit-bar").innerHTML = auditLine();
document.getElementById("audit-foot").innerHTML = auditLine();
const stores = [...new Set(DEALS.map((d) => d.store))].length;
document.getElementById("header-meta").textContent = `${DEALS.length} deals · ${stores} stores · Updated ${CHECKED_LABEL}`;
readHash();
render();
