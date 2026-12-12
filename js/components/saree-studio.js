/**
 * SAREE DRAPE & SOLAH SHRINGAR VISUAL STUDIO
 * Interactive visual guide for Bengali Athpourey & Classic Nivi drapes,
 * handloom motifs (Laal-Paar, Jamdani, Baluchari, Banarasi), and Alta patterns.
 * Owner can replace or add custom drape/lookbook photos anytime via Admin.
 */

const STUDIO_ITEMS = [
  {
    id: "drape-athpourey",
    tab: "Athpourey (Bengali)",
    badge: "Traditional Heritage Drape",
    title: "Athpourey — The Iconic Bengali Box-Pleat Drape",
    photo: "assets/images/navratri/navratri-05-lotus-pushpanjali.jpg",
    photoAlt: "Bengali devotional saree drape during Pushpanjali Seva",
    steps: [
      "Tuck crisp box pleats evenly at the waist so the border frames the center cleanly.",
      "Bring the pallu over the left shoulder, then sweep the right-corner tip back over the right shoulder.",
      "Traditionally worn with a bunch of silver or brass keys (Chabi-Ring) and paired with Laal-Paar white-and-red saree."
    ],
    svgDiagram: `
      <svg viewBox="0 0 180 180" width="140" height="140" aria-label="Athpourey Saree Drape Diagram">
        <rect x="10" y="10" width="160" height="160" rx="14" fill="#FAF7F2" stroke="#C69749" stroke-width="1.5" />
        <path d="M55 45 Q90 35 125 45 L132 145 L48 145 Z" fill="#FFFDF9" stroke="#B82925" stroke-width="4" />
        <path d="M55 45 L125 90" stroke="#B82925" stroke-width="3.5" />
        <path d="M125 45 L58 88" stroke="#C69749" stroke-width="2.5" stroke-dasharray="4 3" />
        <circle cx="90" cy="28" r="10" fill="#E8C5B0" stroke="#681725" stroke-width="1.5" />
        <circle cx="90" cy="26" r="2.2" fill="#B82925" />
        <text x="90" y="162" text-anchor="middle" font-size="10" fill="#681725" font-weight="600">Double-Shoulder Pallu</text>
      </svg>`
  },
  {
    id: "drape-nivi",
    tab: "Classic Temple Nivi",
    badge: "Graceful Everyday & Temple Drape",
    title: "Temple Nivi — Flowing Pallu & Zari Border",
    photo: "assets/images/navratri/navratri-04-royal-standing-durga.jpg",
    photoAlt: "Chandramukhi Deb standing in royal cobalt blue Durga-motif Nivi saree",
    steps: [
      "Gather neat front pleats facing left, letting the woven border align straight down to the ankles.",
      "Drape the decorative pallu gracefully over the left shoulder or pinned neatly over the head during arati.",
      "Ideal for showcasing intricate Durga, lotus, and peacock motifs along the pallu."
    ],
    svgDiagram: `
      <svg viewBox="0 0 180 180" width="140" height="140" aria-label="Temple Nivi Drape Diagram">
        <rect x="10" y="10" width="160" height="160" rx="14" fill="#FAF7F2" stroke="#C69749" stroke-width="1.5" />
        <path d="M60 45 L120 45 L128 145 L52 145 Z" fill="#1F3B73" stroke="#C69749" stroke-width="3" />
        <path d="M62 45 L128 110 L138 128 L108 134 L56 70 Z" fill="#B82925" opacity="0.9" stroke="#E2BE78" stroke-width="1.5" />
        <circle cx="90" cy="28" r="10" fill="#E8C5B0" stroke="#681725" stroke-width="1.5" />
        <text x="90" y="162" text-anchor="middle" font-size="10" fill="#681725" font-weight="600">Flowing Left Pallu</text>
      </svg>`
  },
  {
    id: "motif-weaves",
    tab: "Bengali Handlooms",
    badge: "Taant • Jamdani • Baluchari",
    title: "Sacred Weaves of Bengal & Banaras",
    photo: "assets/images/navratri/navratri-06-emerald-crimson-anjali.jpg",
    photoAlt: "Emerald and magenta silk saree with traditional jewelry",
    steps: [
      "Laal-Paar Taant: Crisp ivory cotton with vermilion border—symbol of Durga Puja and household purity.",
      "Dhakai Jamdani: Hand-woven geometric & floral muslin—airy grace for summer meditation and cultural talks.",
      "Baluchari & Swarnachari: Mythological scenes (Ramayana, Mahabharata, Devi) woven directly into the pallu."
    ],
    svgDiagram: `
      <svg viewBox="0 0 180 180" width="140" height="140" aria-label="Bengali Saree Motif Diagram">
        <rect x="10" y="10" width="160" height="160" rx="14" fill="#FAF7F2" stroke="#C69749" stroke-width="1.5" />
        <rect x="26" y="34" width="128" height="112" rx="8" fill="#FFFDF9" stroke="#B82925" stroke-width="6" />
        <polygon points="90,52 108,86 72,86" fill="none" stroke="#C69749" stroke-width="2" />
        <circle cx="90" cy="108" r="14" fill="none" stroke="#B82925" stroke-width="2" />
        <circle cx="90" cy="108" r="5" fill="#C69749" />
        <text x="90" y="162" text-anchor="middle" font-size="10" fill="#681725" font-weight="600">Temple Border &amp; Lotus</text>
      </svg>`
  },
  {
    id: "motif-alta",
    tab: "Alta & Sakha-Pola",
    badge: "Bengali Adornment Symbolism",
    title: "Alta, Sakha-Pola & Mindful Sringar",
    photo: "assets/images/navratri/navratri-07-crimson-banarasi-devotion.jpg",
    photoAlt: "Crimson Banarasi saree with alta on palms and bindi",
    steps: [
      "Alta (Lac Crimson): Applied around the palms and feet in classic crescent or lotus-dot patterns for classical dance and puja.",
      "Sakha & Pola: Conch-shell white and coral-red bangles worn in traditional Bengali heritage.",
      "Philosophy: Adornment is offered as gratitude and artistic joy—never a tool to judge or reduce anyone's inner worth."
    ],
    svgDiagram: `
      <svg viewBox="0 0 180 180" width="140" height="140" aria-label="Alta Motif Diagram">
        <rect x="10" y="10" width="160" height="160" rx="14" fill="#FAF7F2" stroke="#C69749" stroke-width="1.5" />
        <path d="M62 125 C58 88, 66 52, 90 48 C114 52, 122 88, 118 125 Z" fill="#F4D7C8" stroke="#681725" stroke-width="1.5" />
        <circle cx="90" cy="88" r="14" fill="#B82925" opacity="0.88" />
        <circle cx="90" cy="64" r="3.5" fill="#B82925" />
        <circle cx="77" cy="70" r="2.8" fill="#B82925" />
        <circle cx="103" cy="70" r="2.8" fill="#B82925" />
        <text x="90" y="162" text-anchor="middle" font-size="10" fill="#681725" font-weight="600">Sacred Alta Mandala</text>
      </svg>`
  }
];

export function initSareeStudio() {
  const root = document.getElementById("saree-studio-root");
  if (!root) return;

  let activeIdx = 0;

  const draw = () => {
    const cur = STUDIO_ITEMS[activeIdx];
    root.innerHTML = `
      <div class="filter-bar" style="justify-content:flex-start; margin-bottom:16px;">
        ${STUDIO_ITEMS.map(
          (item, i) => `<button type="button" class="pill-btn ${i === activeIdx ? "active" : ""}" data-studio-idx="${i}">${item.tab}</button>`
        ).join("")}
      </div>

      <div class="grid grid-2" style="align-items:center;">
        <div style="display:grid; grid-template-columns:1fr 148px; gap:14px; align-items:center;">
          <img src="${cur.photo}" alt="${cur.photoAlt}" style="width:100%; height:260px; object-fit:cover; border-radius:12px; border:1px solid var(--border-gold);" />
          <div style="text-align:center;">
            ${cur.svgDiagram}
            <small style="display:block; margin-top:6px; color:var(--text-muted); font-size:0.74rem;">Visual Schematic</small>
          </div>
        </div>

        <div>
          <span class="card-tag">${cur.badge}</span>
          <h3 style="margin-bottom:10px;">${cur.title}</h3>
          <ol style="padding-left:18px; display:grid; gap:8px; color:var(--text-secondary); font-size:0.94rem;">
            ${cur.steps.map((s) => `<li>${s}</li>`).join("")}
          </ol>
          <p style="font-size:0.8rem; color:var(--text-muted); margin-top:12px;">
            <em>Want custom drape photos here? Upload anytime via Admin Gallery or replace files in <code>assets/images/</code>.</em>
          </p>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-studio-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIdx = Number(btn.dataset.studioIdx);
        draw();
      });
    });
  };

  draw();
}
