/**
 * VISUAL EXPLAINER OF ALL SPIRITUAL TECHNIQUES (WITH LIVE PRANAYAMA PACER)
 * & HINDU SACRED TEXTS VISUAL STORY LIBRARY
 * Covers: Ramayana, Mahabharata, Upanishads, All 18 Mahapuranas & Multiple Gitas
 */
import { SPIRITUAL_TECHNIQUES, SACRED_TEXTS_LIBRARY } from "../data/scriptures-techniques.js";
import { toggleBookmark, isBookmarked } from "./connected-content.js";

const TECH_SVGS = {
  breath: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="16" stroke-dasharray="4 3"/><circle cx="24" cy="24" r="7"/></svg>`,
  lotus: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 10 C29 19, 29 29, 24 35 C19 29, 19 19, 24 10 Z"/><path d="M24 35 C15 33, 10 26, 12 18 C17 22, 20 28, 24 35 Z"/><path d="M24 35 C33 33, 38 26, 36 18 C31 22, 28 28, 24 35 Z"/></svg>`,
  mala: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="25" r="14" stroke-dasharray="2 4"/><circle cx="24" cy="11" r="3" fill="currentColor"/></svg>`,
  heart: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 38 C12 30, 8 20, 14 14 C18 10, 22 13, 24 17 C26 13, 30 10, 34 14 C40 20, 36 30, 24 38 Z"/></svg>`,
  diya: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 9 C27 14, 27 19, 24 23 C21 19, 21 14, 24 9 Z"/><path d="M10 26 C12 35, 36 35, 38 26 Z"/></svg>`,
  eye: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 24 C12 14, 36 14, 42 24 C36 34, 12 34, 6 24 Z"/><circle cx="24" cy="24" r="5"/></svg>`,
  flame: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><path d="M24 8 C31 18, 34 26, 24 38 C14 26, 17 18, 24 8 Z"/><circle cx="24" cy="27" r="3" fill="currentColor"/></svg>`,
  bindi: `<svg viewBox="0 0 48 48" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="5" fill="currentColor"/></svg>`
};

const BREATH_PATTERNS = {
  sama: { label: "Sama Vritti (4-4-4-2 Balance)", phases: [["Inhale Calmly", "inhale", 4], ["Gentle Hold", "hold", 4], ["Exhale Slowly", "exhale", 4], ["Rest Quietly", "exhale", 2]] },
  calm: { label: "4-7-8 Deep Soothing", phases: [["Inhale Nose", "inhale", 4], ["Soft Retention", "hold", 7], ["Long Exhale", "exhale", 8]] },
  anulom: { label: "Nadi Shodhana Rhythm (4-2-6)", phases: [["Inhale Left / Right", "inhale", 4], ["Center Stillness", "hold", 2], ["Exhale Gently", "exhale", 6]] }
};

export function initScriptureAndTechniquesLab() {
  const techRoot = document.getElementById("techniques-visual-root");
  const scripRoot = document.getElementById("scriptures-visual-root");
  const modal = document.getElementById("article-modal");
  const modalBody = document.getElementById("article-modal-body");

  // 1. Render Visual Spiritual Techniques + Live Breathing Pacer
  if (techRoot) {
    let breathTimer = null;
    let running = false;
    let patternKey = "sama";
    let phaseIdx = 0;

    techRoot.innerHTML = `
      <div class="breath-lab-box">
        <div class="breath-orb-wrap">
          <div id="breath-orb" class="breath-orb">Ready to<br/>Breathe</div>
        </div>
        <div>
          <span class="card-tag">Interactive Visual Technique • Live Pranayama Guide</span>
          <h3 style="margin-bottom:6px;">Guided Breath Pacer (Prana Balance)</h3>
          <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:12px;">
            Follow the glowing orb rhythmically without strain—pair with the Bansuri meditation track playing softly in the background.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <select id="breath-pattern-select" class="form-select" style="max-width:260px;" aria-label="Choose breathing rhythm">
              ${Object.entries(BREATH_PATTERNS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("")}
            </select>
            <button type="button" id="breath-toggle-btn" class="btn btn-primary btn-sm">Start Guided Breath</button>
            <small id="breath-phase-note" style="color:var(--burgundy); font-weight:600;"></small>
          </div>
        </div>
      </div>

      <div id="techniques-cards-grid" class="grid grid-4">
        ${SPIRITUAL_TECHNIQUES.map(
          (t) => `
          <article class="card">
            <div class="visual-diagram-badge">${TECH_SVGS[t.svgType] || TECH_SVGS.lotus}</div>
            <span class="card-tag">${t.category}</span>
            <h3 style="font-size:1.18rem;">${t.name}</h3>
            <p style="font-size:0.84rem; color:var(--vermilion); font-weight:600; margin-top:-6px;">${t.sanskrit}</p>
            <p style="font-size:0.92rem;">${t.summary}</p>
            <div class="card-meta">
              <button type="button" class="btn btn-outline btn-sm" data-open-tech="${t.id}">Visual Steps →</button>
            </div>
          </article>`
        ).join("")}
      </div>
    `;

    const orb = document.getElementById("breath-orb");
    const toggleBtn = document.getElementById("breath-toggle-btn");
    const selectEl = document.getElementById("breath-pattern-select");
    const phaseNote = document.getElementById("breath-phase-note");

    const runPhase = () => {
      if (!running || !orb) return;
      const list = BREATH_PATTERNS[patternKey].phases;
      const [label, cls, secs] = list[phaseIdx % list.length];
      orb.className = `breath-orb ${cls}`;
      orb.innerHTML = `${label}<br/>(${secs}s)`;
      if (phaseNote) phaseNote.textContent = `${label} • ${secs} seconds`;
      phaseIdx += 1;
      breathTimer = setTimeout(runPhase, secs * 1000);
    };

    const stopBreath = () => {
      running = false;
      clearTimeout(breathTimer);
      if (orb) {
        orb.className = "breath-orb";
        orb.innerHTML = "Ready to<br/>Breathe";
      }
      if (toggleBtn) toggleBtn.textContent = "Start Guided Breath";
      if (phaseNote) phaseNote.textContent = "";
    };

    toggleBtn?.addEventListener("click", () => {
      if (running) stopBreath();
      else {
        running = true;
        phaseIdx = 0;
        if (toggleBtn) toggleBtn.textContent = "Pause Breath Guide";
        runPhase();
      }
    });

    selectEl?.addEventListener("change", (e) => {
      patternKey = e.target.value;
      if (running) {
        clearTimeout(breathTimer);
        phaseIdx = 0;
        runPhase();
      }
    });

    techRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-tech]");
      if (!btn || !modal || !modalBody) return;
      const t = SPIRITUAL_TECHNIQUES.find((x) => x.id === btn.dataset.openTech);
      if (!t) return;
      modalBody.innerHTML = `
        <div class="visual-diagram-badge">${TECH_SVGS[t.svgType] || TECH_SVGS.lotus}</div>
        <span class="card-tag">${t.category} • ${t.sanskrit}</span>
        <h2>${t.name}</h2>
        <p class="lead">${t.summary}</p>
        <h3>Step-by-Step Visual Method</h3>
        <ol style="padding-left:20px; display:grid; gap:8px;">
          ${t.steps.map((s) => `<li>${s}</li>`).join("")}
        </ol>
        <div class="notice-box" style="margin-top:16px;">
          <strong>Rational &amp; Mindful Lens:</strong> ${t.rationalNote}
        </div>
        <div style="margin-top:14px;">
          <button type="button" class="btn btn-outline btn-sm" id="tech-bm-btn">${isBookmarked(t.id) ? "★ Saved" : "☆ Save Technique"}</button>
        </div>
      `;
      document.getElementById("tech-bm-btn")?.addEventListener("click", (ev) => {
        const saved = toggleBookmark({ id: t.id, title: t.name, type: "Spiritual Technique", target: "#scriptures-lab" });
        ev.target.textContent = saved ? "★ Saved" : "☆ Save Technique";
      });
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  }

  // 2. Render Hindu Scriptures & Sacred Texts Visual Story Library
  if (scripRoot) {
    const categories = ["All", "Ramayana", "Mahabharata", "Upanishads", "18 Mahapuranas", "Multiple Gitas"];
    let activeCat = "All";

    scripRoot.innerHTML = `
      <div id="scripture-cat-tabs" class="filter-bar"></div>
      <div id="scripture-cards-grid" class="grid grid-3"></div>
    `;

    const tabsEl = document.getElementById("scripture-cat-tabs");
    const cardsEl = document.getElementById("scripture-cards-grid");

    const draw = () => {
      if (tabsEl) {
        tabsEl.innerHTML = categories
          .map((c) => {
            const count = c === "All" ? SACRED_TEXTS_LIBRARY.length : SACRED_TEXTS_LIBRARY.filter((x) => x.tradition === c).length;
            return `<button type="button" class="pill-btn ${c === activeCat ? "active" : ""}" data-scrip-cat="${c}">${c} (${count})</button>`;
          })
          .join("");
      }
      const list = activeCat === "All" ? SACRED_TEXTS_LIBRARY : SACRED_TEXTS_LIBRARY.filter((x) => x.tradition === activeCat);
      if (cardsEl) {
        cardsEl.innerHTML = list
          .map(
            (s) => `
            <article class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="card-tag" style="margin:0;">${s.tradition}</span>
                <small style="color:var(--burgundy); font-weight:600;">${s.visualMotif}</small>
              </div>
              <h3 style="font-size:1.22rem;">${s.title}</h3>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-top:-6px;">${s.periodTag}</p>
              <p>${s.summary}</p>
              <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
                <small>${s.theme}</small>
                <button type="button" class="btn btn-outline btn-sm" data-open-scrip="${s.id}">Read Story →</button>
              </div>
            </article>`
          )
          .join("");
      }
    };

    tabsEl?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-scrip-cat]");
      if (!b) return;
      activeCat = b.dataset.scripCat;
      draw();
    });

    cardsEl?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-open-scrip]");
      if (!b || !modal || !modalBody) return;
      const item = SACRED_TEXTS_LIBRARY.find((x) => x.id === b.dataset.openScrip);
      if (!item) return;
      modalBody.innerHTML = `
        <span class="card-tag">${item.tradition} • ${item.periodTag}</span>
        <h2>${item.title}</h2>
        <p style="font-weight:600; color:var(--vermilion);">Visual Motif: ${item.visualMotif} &nbsp;•&nbsp; Core Theme: ${item.theme}</p>
        <p class="lead">${item.summary}</p>
        <h3>Visual Narrative &amp; Philosophical Meaning</h3>
        <p>${item.narrative}</p>
        <div class="notice-box" style="margin-top:14px;">
          <strong>Historical &amp; Literary Context:</strong> ${item.insight}
        </div>
        <div style="margin-top:14px;">
          <button type="button" class="btn btn-outline btn-sm" id="scrip-bm-btn">${isBookmarked(item.id) ? "★ Saved" : "☆ Save Text"}</button>
        </div>
      `;
      document.getElementById("scrip-bm-btn")?.addEventListener("click", (ev) => {
        const saved = toggleBookmark({ id: item.id, title: item.title, type: item.tradition, target: "#scriptures-lab" });
        ev.target.textContent = saved ? "★ Saved" : "☆ Save Text";
      });
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });

    draw();
  }
}
