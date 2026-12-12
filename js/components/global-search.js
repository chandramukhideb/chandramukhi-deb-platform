/**
 * UNIFIED GLOBAL SEARCH ACROSS ALL WEBSITE DIMENSIONS
 */
import { SHAKTI_PEETHAS } from "../data/shakti-peethas.js";
import {
  SPIRITUAL_LIBRARY,
  SACRED_CONVERSATIONS,
  MUSIC_AND_ARTS,
  SOLAH_SHRINGAR,
  SERVICES_OFFERINGS
} from "../data/spirituality.js";
import { TEN_MAHAVIDYAS, NAVADURGA_LIST, DEVOTIONAL_BHAVAS, MYTHOLOGICAL_NARRATIVES } from "../data/series-data.js";
import { SPIRITUAL_TECHNIQUES, SACRED_TEXTS_LIBRARY, MEDITATION_AUDIO_LIBRARY } from "../data/scriptures-techniques.js";

function buildSearchIndex() {
  const idx = [];
  SPIRITUAL_LIBRARY.forEach((a) =>
    idx.push({ type: "Spirituality", title: a.title, sub: `${a.deity} • ${a.tradition}`, href: "#spirituality", hay: `${a.title} ${a.deity} ${a.topic} ${a.excerpt}`.toLowerCase() })
  );
  TEN_MAHAVIDYAS.forEach((m) =>
    idx.push({ type: "Ten Mahavidyas", title: `Ep ${m.ep}: ${m.name}`, sub: m.sanskrit, href: "#mahavidyas", hay: `${m.name} ${m.sanskrit} ${m.symbolism} ${m.philosophy}`.toLowerCase() })
  );
  NAVADURGA_LIST.forEach((n) =>
    idx.push({ type: "Navadurga", title: `Day ${n.day}: Maa ${n.name}`, sub: n.meaning, href: "#mahavidyas", hay: `${n.name} ${n.meaning} ${n.symbolism}`.toLowerCase() })
  );
  SACRED_CONVERSATIONS.forEach((c) =>
    idx.push({ type: "Sacred Conversation", title: c.title, sub: c.category, href: "#conversations", hay: `${c.title} ${c.category} ${c.summary}`.toLowerCase() })
  );
  SHAKTI_PEETHAS.forEach((p) =>
    idx.push({ type: "51 Shakti Peethas", title: `#${p.id} ${p.name}`, sub: `${p.devi} • ${p.location}`, href: "#shakti-peethas", hay: `${p.name} ${p.devi} ${p.bhairava} ${p.location} ${p.relic}`.toLowerCase() })
  );
  DEVOTIONAL_BHAVAS.forEach((b) =>
    idx.push({ type: "Devotional Bhava", title: b.name, sub: b.subtitle, href: "#mahavidyas", hay: `${b.name} ${b.subtitle} ${b.description}`.toLowerCase() })
  );
  MYTHOLOGICAL_NARRATIVES.forEach((m) =>
    idx.push({ type: "Mythology", title: m.title, sub: m.source, href: "#mahavidyas", hay: `${m.title} ${m.source} ${m.context}`.toLowerCase() })
  );
  SOLAH_SHRINGAR.forEach((s) =>
    idx.push({ type: "Solah Shringar", title: `#${s.num} ${s.name}`, sub: s.sanskrit, href: "#lifestyle", hay: `${s.name} ${s.sanskrit} ${s.meaning}`.toLowerCase() })
  );
  MUSIC_AND_ARTS.forEach((m) =>
    idx.push({ type: "Music & Arts", title: m.title, sub: m.type, href: "#music-arts", hay: `${m.title} ${m.type} ${m.description}`.toLowerCase() })
  );
  SERVICES_OFFERINGS.forEach((s) =>
    idx.push({ type: "Offerings", title: s.title, sub: s.category, href: "#services", hay: `${s.title} ${s.category} ${s.summary}`.toLowerCase() })
  );
  SPIRITUAL_TECHNIQUES.forEach((t) =>
    idx.push({ type: "Spiritual Technique", title: t.name, sub: t.sanskrit, href: "#scriptures-lab", hay: `${t.name} ${t.sanskrit} ${t.category} ${t.summary}`.toLowerCase() })
  );
  SACRED_TEXTS_LIBRARY.forEach((s) =>
    idx.push({ type: s.tradition, title: s.title, sub: s.periodTag, href: "#scriptures-lab", hay: `${s.tradition} ${s.title} ${s.theme} ${s.summary} ${s.narrative}`.toLowerCase() })
  );
  MEDITATION_AUDIO_LIBRARY.forEach((a) =>
    idx.push({ type: "Meditation Audio", title: a.title, sub: a.category, href: "#music-arts", hay: `${a.title} ${a.subtitle} ${a.description}`.toLowerCase() })
  );
  return idx;
}

export function initGlobalSearch() {
  const openBtn = document.getElementById("global-search-open");
  const modal = document.getElementById("global-search-modal");
  const closeBtn = document.getElementById("global-search-close");
  const input = document.getElementById("global-search-input");
  const resultsEl = document.getElementById("global-search-results");

  if (!modal || !input || !resultsEl) return;

  const index = buildSearchIndex();

  const renderResults = (q) => {
    const term = q.trim().toLowerCase();
    const matches = term ? index.filter((item) => item.hay.includes(term)).slice(0, 14) : index.slice(0, 8);
    resultsEl.innerHTML = matches.length
      ? matches
          .map(
            (m) => `
          <a href="${m.href}" class="peetha-row" data-search-jump style="text-decoration:none; color:inherit;">
            <div>
              <strong>${m.title}</strong><br />
              <small style="color:var(--text-muted);">${m.sub}</small>
            </div>
            <span class="card-tag" style="margin:0;">${m.type}</span>
          </a>`
          )
          .join("")
      : `<p class="notice-box">No matching entries found for “${q}”.</p>`;
  };

  const openModal = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    renderResults(input.value);
    setTimeout(() => input.focus(), 40);
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  input.addEventListener("input", () => renderResults(input.value));
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-search-jump]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal();
    } else if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}
