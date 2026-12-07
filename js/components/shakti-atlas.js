/**
 * 51 SHAKTI PEETHAS INTERACTIVE ATLAS
 * Filterable map, searchable list, and individual Peetha detail modal with prev/next navigation.
 */
import { SHAKTI_PEETHAS } from "../data/shakti-peethas.js";

let currentRegion = "All";
let currentSearch = "";
let activePeethaId = 19; // Default highlight: Kalighat

export function initShaktiAtlas() {
  const regionBar = document.getElementById("peetha-regions");
  const searchInput = document.getElementById("peetha-search");
  const listEl = document.getElementById("peetha-list");
  const svgEl = document.getElementById("peetha-map-svg");
  const countEl = document.getElementById("peetha-count");
  const modal = document.getElementById("peetha-modal");
  const modalBody = document.getElementById("peetha-modal-body");
  const modalClose = document.getElementById("peetha-modal-close");

  if (!listEl || !svgEl) return;

  const regions = [
    "All",
    "West Bengal",
    "Eastern India",
    "Northern India",
    "Western India",
    "Southern India",
    "Bangladesh",
    "Nepal",
    "Tibet",
    "Sri Lanka",
    "Pakistan"
  ];

  if (regionBar) {
    regionBar.innerHTML = regions
      .map(
        (r) =>
          `<button type="button" class="pill-btn ${r === currentRegion ? "active" : ""}" data-region="${r}">${r}</button>`
      )
      .join("");

    regionBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-region]");
      if (!btn) return;
      currentRegion = btn.dataset.region;
      regionBar.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  }

  searchInput?.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim().toLowerCase();
    render();
  });

  function getFiltered() {
    return SHAKTI_PEETHAS.filter((p) => {
      const matchesRegion = currentRegion === "All" || p.region === currentRegion;
      const hay = `${p.name} ${p.location} ${p.devi} ${p.bhairava} ${p.relic}`.toLowerCase();
      const matchesSearch = !currentSearch || hay.includes(currentSearch);
      return matchesRegion && matchesSearch;
    });
  }

  function openPeethaModal(id) {
    const idx = SHAKTI_PEETHAS.findIndex((p) => p.id === id);
    if (idx === -1) return;
    activePeethaId = id;
    const p = SHAKTI_PEETHAS[idx];
    const prev = SHAKTI_PEETHAS[(idx - 1 + SHAKTI_PEETHAS.length) % SHAKTI_PEETHAS.length];
    const next = SHAKTI_PEETHAS[(idx + 1) % SHAKTI_PEETHAS.length];

    if (modalBody && modal) {
      modalBody.innerHTML = `
        <span class="card-tag">Shakti Peetha #${p.id} • ${p.region}</span>
        <h2>${p.name}</h2>
        <p class="lead">${p.location}</p>

        <div class="grid grid-3" style="margin: 18px 0;">
          <div class="card" style="padding:14px;"><strong>Associated Devi</strong><span>${p.devi}</span></div>
          <div class="card" style="padding:14px;"><strong>Bhairava</strong><span>${p.bhairava}</span></div>
          <div class="card" style="padding:14px;"><strong>Sacred Relic (Tradition)</strong><span>${p.relic}</span></div>
        </div>

        <h3>Traditional Legend &amp; Devotional Context</h3>
        <p>${p.traditionLegend}</p>

        <h3>Documented Geography &amp; Historical Note</h3>
        <p>${p.historicalNote}</p>

        <div class="notice-box" style="margin: 18px 0;">
          <strong>Sources &amp; Scholarship Note:</strong> ${p.sources.join(", ")}.
          Traditional Peetha catalogues represent living devotional geography and are presented alongside documented archaeological/historical context without fabrication.
        </div>

        <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-top:20px;">
          <button type="button" class="btn btn-outline btn-sm" id="modal-prev-peetha">← #${prev.id} ${prev.name}</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-peetha">#${next.id} ${next.name} →</button>
        </div>
      `;

      document.getElementById("modal-prev-peetha")?.addEventListener("click", () => openPeethaModal(prev.id));
      document.getElementById("modal-next-peetha")?.addEventListener("click", () => openPeethaModal(next.id));

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }
    renderMapDots(getFiltered());
  }

  function renderMapDots(items) {
    const dotsGroup = svgEl.querySelector("#peetha-dots-layer");
    const captionEl = document.getElementById("map-selected-caption");
    if (!dotsGroup) return;

    dotsGroup.innerHTML = items
      .map(
        (p) => `
      <circle
        class="peetha-dot ${p.id === activePeethaId ? "active" : ""}"
        cx="${p.x * 4}"
        cy="${p.y * 4.2}"
        r="${p.id === activePeethaId ? 6 : 4}"
        fill="${p.id === activePeethaId ? "#FFF2B2" : "#E2BE78"}"
        stroke="#4A0E19"
        stroke-width="1.2"
        tabindex="0"
        role="button"
        aria-label="${p.name} in ${p.location}"
        data-peetha-id="${p.id}">
        <title>#${p.id} ${p.name} — ${p.devi}</title>
      </circle>`
      )
      .join("");

    const active = SHAKTI_PEETHAS.find((p) => p.id === activePeethaId);
    if (captionEl && active) {
      captionEl.textContent = `Selected: #${active.id} ${active.name} (${active.devi} • ${active.location})`;
    }
  }

  function render() {
    const items = getFiltered();
    if (countEl) countEl.textContent = `Showing ${items.length} of ${SHAKTI_PEETHAS.length} Shakti Peethas`;

    listEl.innerHTML = items.length
      ? items
          .map(
            (p) => `
          <button type="button" class="peetha-row" data-peetha-id="${p.id}">
            <div>
              <strong>#${p.id} ${p.name}</strong><br />
              <small style="color:var(--text-muted);">${p.location}</small>
            </div>
            <div style="text-align:right; flex-shrink:0;">
              <span class="card-tag" style="margin:0 0 4px;">${p.devi}</span><br />
              <small style="color:var(--burgundy);">Explore →</small>
            </div>
          </button>`
          )
          .join("")
      : `<p class="notice-box">No Shakti Peetha matched your filter. Try clearing the search box.</p>`;

    renderMapDots(items);
  }

  listEl.addEventListener("click", (e) => {
    const row = e.target.closest("[data-peetha-id]");
    if (row) openPeethaModal(Number(row.dataset.peethaId));
  });

  svgEl.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-peetha-id]");
    if (dot) openPeethaModal(Number(dot.dataset.peethaId));
  });

  svgEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const dot = e.target.closest("[data-peetha-id]");
      if (dot) {
        e.preventDefault();
        openPeethaModal(Number(dot.dataset.peethaId));
      }
    }
  });

  const closeModal = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  };
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  render();
}
