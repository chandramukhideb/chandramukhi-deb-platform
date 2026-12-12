/**
 * APP-STYLE LAUNCHER, FULLSCREEN PANEL CONTROLLER, ROTATING FACTS & HERO PORTRAIT CAROUSEL
 * Inspired by clean mobile-first app architecture:
 * - Zero cluttered vertical walls on the home screen
 * - 3D-tiltable interactive icon tiles organized into 4 clear rooms + live tile search
 * - Fullscreen panel with <- Home, < Prev / Next >, X Close, progress bar & Next-to-Explore cards
 */

const HERO_PORTRAITS = [
  "assets/images/navratri/navratri-02-namaskara-durga.jpg",
  "assets/images/navratri/navratri-05-lotus-pushpanjali.jpg",
  "assets/images/navratri/navratri-04-royal-standing-durga.jpg",
  "assets/images/navratri/navratri-01-emerald-meditation.jpg",
  "assets/images/navratri/navratri-06-emerald-crimson-anjali.jpg",
  "assets/images/navratri/navratri-07-crimson-banarasi-devotion.jpg"
];

const SACRED_FACTS = [
  "🪷 “I am one person with many expressions” — uniting devotion, reason, and dignity.",
  "🪔 Try the Virtual Home Temple: switch between Durga Puja, Kali Puja, Ekadashi, Janmashtami & Saraswati Puja.",
  "📜 Explore Ramayana, Mahabharata, Upanishads, all 18 Mahapuranas & Multiple Gitas in one visual library.",
  "🎶 Listen to Chandramukhi's Bansuri & Santoor meditation instrumental anytime from the bottom-left player.",
  "🔱 Map all 51 Shakti Peethas across South Asia with Puranic context and real geography.",
  "👗 Visit the Saree Drape & Solah Shringar Studio for Athpourey, Temple Nivi, and Alta symbolism."
];

const LAUNCHER_GROUPS = [
  {
    icon: "🪔",
    title: "Interactive Sanctuary & Play",
    sub: "Perform virtual seva, flip 3D truth cards, chant 108 beads, or talk with AI",
    tiles: [
      { id: "puja-seva", icon: "🪔", label: "Virtual Puja & Panchang", desc: "Durga, Kali, Ekadashi & Seva game", hot: true },
      { id: "myth-quiz-section", icon: "🃏", label: "Truths vs Myths (3D Quiz)", desc: "Flip cards & test clarity" },
      { id: "spirituality", icon: "📿", label: "Spirituality & 108 Mala", desc: "Pathways, Blogger feed & Japa" },
      { id: "open-ai", icon: "🪷", label: "Ask Chandramukhi AI", desc: "Guided rational & devotional chat", hot: true }
    ]
  },
  {
    icon: "📜",
    title: "Sacred Texts, Series & Atlas",
    sub: "Visual yoga techniques, epics, Puranas, Gitas & 51 Shakti Peethas",
    tiles: [
      { id: "scriptures-lab", icon: "📜", label: "Techniques & Scriptures Lab", desc: "Breath orb + Epics, 18 Puranas & Gitas", hot: true },
      { id: "mahavidyas", icon: "🌺", label: "Mahavidyas & Navadurga", desc: "10 Mahavidyas, Bhavas & Narratives" },
      { id: "shakti-peethas", icon: "🔱", label: "51 Shakti Peethas Atlas", desc: "Interactive South Asia pilgrimage map" },
      { id: "conversations", icon: "💬", label: "Sacred Conversations", desc: "Two Perspectives voting & Q&A" }
    ]
  },
  {
    icon: "🎶",
    title: "Music, Saree Studio & Gallery",
    sub: "Soothing meditation soundscapes, Bengali drapes, Solah Shringar & portraits",
    tiles: [
      { id: "music-arts", icon: "🎶", label: "Meditation Music Library", desc: "Bansuri track, Tanpura & YouTube" },
      { id: "lifestyle", icon: "👗", label: "Saree Studio & Shringar", desc: "Athpourey drape, Alta & 16 Shringar" },
      { id: "gallery", icon: "🖼️", label: "Navratri Portrait Gallery", desc: "Curated temple photography archive" },
      { id: "journey", icon: "🌸", label: "About & My Journey", desc: "Philosophy, roots & creative vision" }
    ]
  },
  {
    icon: "🪷",
    title: "Offerings, Support & Connect",
    sub: "Guidance sessions, voluntary support with Thank-You Card & community enquiries",
    tiles: [
      { id: "services", icon: "✨", label: "Offerings & Guidance", desc: "1:1 guidance, saree & study circles" },
      { id: "support", icon: "💛", label: "Support & Thank-You Card", desc: "Voluntary UPI support & card maker" },
      { id: "connect", icon: "✉️", label: "Connect & Newsletter", desc: "Collaborations, enquiries & updates" }
    ]
  }
];

export function initAppLauncher() {
  const main = document.getElementById("main-content");
  const launcherRoot = document.getElementById("cd-launcher-root");
  if (!main || !launcherRoot) return;

  // 1. Hero Rotating Portraits
  const heroImg = document.getElementById("hero-rotating-img");
  if (heroImg) {
    let hIdx = 0;
    heroImg.style.transition = "opacity 0.45s ease";
    setInterval(() => {
      if (document.hidden) return;
      hIdx = (hIdx + 1) % HERO_PORTRAITS.length;
      heroImg.style.opacity = "0";
      setTimeout(() => {
        heroImg.src = HERO_PORTRAITS[hIdx];
        heroImg.style.opacity = "1";
      }, 420);
    }, 5200);
  }

  // 2. Rotating Facts Ticker
  const factsEl = document.getElementById("cd-facts-ticker");
  if (factsEl) {
    factsEl.innerHTML = SACRED_FACTS.map((f, i) => `<span class="cd-fact ${i === 0 ? "on" : ""}">${f}</span>`).join("");
    let fi = 0;
    setInterval(() => {
      const spans = factsEl.querySelectorAll(".cd-fact");
      if (spans.length < 2) return;
      spans[fi].classList.remove("on");
      fi = (fi + 1) % spans.length;
      spans[fi].classList.add("on");
    }, 4200);
  }

  // 3. Index panelable sections
  const metaMap = {};
  const order = [];
  LAUNCHER_GROUPS.forEach((g) =>
    g.tiles.forEach((t) => {
      if (t.id !== "open-ai") {
        metaMap[t.id] = t;
        order.push(t.id);
      }
    })
  );

  const placeholders = {};
  order.forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    sec.classList.add("cd-app-section");
    const ph = document.createComment(`cd-ph:${id}`);
    sec.parentNode.insertBefore(ph, sec);
    placeholders[id] = ph;
  });

  // 4. Build Fullscreen Panel Shell
  const panel = document.createElement("div");
  panel.id = "cd-app-panel";
  panel.className = "cd-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-hidden", "true");
  panel.innerHTML = `
    <div class="cd-pbar">
      <button type="button" id="cd-pback">← Home</button>
      <div class="cd-ptitle" id="cd-ptitle"></div>
      <div style="display:flex; gap:6px;">
        <button type="button" id="cd-pprev" aria-label="Previous section">‹</button>
        <button type="button" id="cd-pnext" aria-label="Next section">›</button>
        <button type="button" id="cd-pclose" class="cd-pclose" aria-label="Close panel">✕</button>
      </div>
    </div>
    <div class="cd-pprog"><i id="cd-pprog-bar"></i></div>
    <div class="cd-pbody" id="cd-pbody">
      <div class="cd-panel-inner" id="cd-panel-inner"></div>
    </div>
  `;
  document.body.appendChild(panel);

  const pInner = document.getElementById("cd-panel-inner");
  const pBody = document.getElementById("cd-pbody");
  const pTitle = document.getElementById("cd-ptitle");
  const pProg = document.getElementById("cd-pprog-bar");
  let currentSec = null;

  function restoreCurrent() {
    if (!currentSec) return;
    pInner.querySelectorAll(".cd-next-wrap").forEach((n) => n.remove());
    currentSec.classList.remove("cd-panel-open");
    const ph = placeholders[currentSec.id];
    if (ph?.parentNode) ph.parentNode.insertBefore(currentSec, ph.nextSibling);
    currentSec = null;
  }

  function openPanel(id, historyMode = "push") {
    if (id === "open-ai") {
      document.getElementById("ai-fab-btn")?.click();
      return true;
    }
    const sec = document.getElementById(id);
    if (!sec || !sec.classList.contains("cd-app-section")) return false;

    restoreCurrent();
    currentSec = sec;
    pInner.appendChild(sec);
    sec.hidden = false;
    sec.classList.add("cd-panel-open");

    const info = metaMap[id] || { icon: "🪷", label: sec.querySelector("h2")?.textContent || "Explore" };
    pTitle.textContent = `${info.icon} ${info.label}`;

    // Build "Explore Next" cards
    const idx = order.indexOf(id);
    const nextIds = [1, 2].map((k) => order[(idx + k) % order.length]).filter((nid) => nid && nid !== id);
    if (nextIds.length) {
      const nextWrap = document.createElement("div");
      nextWrap.className = "cd-next-wrap";
      nextWrap.innerHTML = `
        <h3 style="margin:0 0 8px; color:var(--burgundy);">Explore Next</h3>
        <div class="cd-next-grid">
          ${nextIds
            .map((nid) => {
              const t = metaMap[nid];
              return `<button type="button" class="cd-next-card" data-next-id="${nid}">
                <span style="font-size:1.5rem; display:block; margin-bottom:4px;">${t.icon}</span>
                <strong>${t.label}</strong><br />
                <small style="color:var(--text-muted);">${t.desc}</small>
              </button>`;
            })
            .join("")}
        </div>
      `;
      nextWrap.querySelectorAll("[data-next-id]").forEach((b) => {
        b.addEventListener("click", () => openPanel(b.dataset.nextId, "replace"));
      });
      pInner.appendChild(nextWrap);
    }

    panel.classList.add("on");
    panel.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("cd-panel-lock");
    pBody.scrollTop = 0;
    if (pProg) pProg.style.width = "0%";

    if (historyMode === "push") history.pushState({ cdPanel: id }, "", `#${id}`);
    else if (historyMode === "replace") history.replaceState({ cdPanel: id }, "", `#${id}`);
    return true;
  }

  function closePanel(updateHistory = true) {
    if (!currentSec && !panel.classList.contains("on")) return;
    const hadState = history.state?.cdPanel;
    restoreCurrent();
    panel.classList.remove("on");
    panel.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("cd-panel-lock");
    if (updateHistory) {
      if (hadState) history.back();
      else history.replaceState(null, "", location.pathname + location.search);
    }
  }

  function stepPanel(delta) {
    if (!currentSec) return;
    const idx = order.indexOf(currentSec.id);
    const nextId = order[(idx + delta + order.length) % order.length];
    if (nextId) openPanel(nextId, "replace");
  }

  document.getElementById("cd-pback")?.addEventListener("click", () => closePanel(true));
  document.getElementById("cd-pclose")?.addEventListener("click", () => closePanel(true));
  document.getElementById("cd-pprev")?.addEventListener("click", () => stepPanel(-1));
  document.getElementById("cd-pnext")?.addEventListener("click", () => stepPanel(1));

  pBody.addEventListener(
    "scroll",
    () => {
      const max = pBody.scrollHeight - pBody.clientHeight;
      if (pProg) pProg.style.width = `${max > 0 ? (pBody.scrollTop / max) * 100 : 0}%`;
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && currentSec) closePanel(true);
  });

  // 5. Render App Launcher Grid on Home
  launcherRoot.innerHTML = `
    <div class="container cd-launcher-wrap">
      <div class="section-header" style="margin-bottom:14px;">
        <span class="eyebrow">Interactive Sanctuary Launcher</span>
        <h2>What Would You Like to Explore?</h2>
        <p class="lead" style="font-size:0.98rem;">Tap any card below to open it cleanly in full screen—no endless scrolling.</p>
      </div>
      <div class="cd-launcher-search">
        <input id="cd-tile-search" type="search" class="search-input" placeholder="🔍 Search: Puja, Gita, 18 Puranas, 51 Peethas, Saree, Music..." aria-label="Search sanctuary sections" />
      </div>
      <div id="cd-launcher-groups">
        ${LAUNCHER_GROUPS.map(
          (grp, gIdx) => `
          <div class="cd-launcher-group" data-grp="${gIdx}">
            <div class="cd-launcher-group-head">
              <span class="cd-launcher-group-icon">${grp.icon}</span>
              <div>
                <h3 style="margin:0; font-size:1.18rem;">${grp.title}</h3>
                <small style="color:var(--text-muted);">${grp.sub}</small>
              </div>
            </div>
            <div class="cd-launcher-grid">
              ${grp.tiles
                .map(
                  (t, tIdx) => `
                  <button type="button" class="cd-tile ${t.hot ? "hot" : ""}" data-tile-id="${t.id}" data-search="${(t.label + " " + t.desc).toLowerCase()}">
                    <span class="cd-tile-ic" data-tone="${(tIdx + gIdx) % 5}">${t.icon}</span>
                    <span class="cd-tile-tx">
                      <strong>${t.label}</strong>
                      <small>${t.desc}</small>
                    </span>
                  </button>`
                )
                .join("")}
            </div>
          </div>`
        ).join("")}
      </div>
      <p id="cd-tile-none" class="notice-box" hidden>No matching section found—try another keyword or ask Chandramukhi AI.</p>
    </div>
  `;

  launcherRoot.querySelectorAll("[data-tile-id]").forEach((btn) => {
    btn.addEventListener("click", () => openPanel(btn.dataset.tileId, currentSec ? "replace" : "push"));
  });

  // Search filter across tiles
  const tileSearch = document.getElementById("cd-tile-search");
  const tileNone = document.getElementById("cd-tile-none");
  tileSearch?.addEventListener("input", () => {
    const q = tileSearch.value.trim().toLowerCase();
    let visibleCount = 0;
    launcherRoot.querySelectorAll(".cd-launcher-group").forEach((grp) => {
      let grpVis = 0;
      grp.querySelectorAll(".cd-tile").forEach((t) => {
        const ok = !q || t.dataset.search.includes(q);
        t.style.display = ok ? "" : "none";
        if (ok) {
          grpVis += 1;
          visibleCount += 1;
        }
      });
      grp.style.display = grpVis ? "" : "none";
    });
    if (tileNone) tileNone.hidden = visibleCount > 0;
  });

  // Intercept #section-id anchor links cleanly to open the matching fullscreen panel
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || id === "top") {
      if (currentSec) {
        e.preventDefault();
        closePanel(true);
      }
      return;
    }
    if (metaMap[id]) {
      e.preventDefault();
      openPanel(id, currentSec ? "replace" : "push");
    }
  });

  window.addEventListener("popstate", (e) => {
    if (e.state?.cdPanel) openPanel(e.state.cdPanel, null);
    else closePanel(false);
  });

  const initialHash = decodeURIComponent((location.hash || "").slice(1));
  if (initialHash && metaMap[initialHash]) {
    openPanel(initialHash, "replace");
  }

  // 6. Thank-You Blessing Card Canvas Generator inside Support
  const tyBtn = document.getElementById("support-thankyou-card-btn");
  tyBtn?.addEventListener("click", () => {
    const modal = document.getElementById("article-modal");
    const body = document.getElementById("article-modal-body");
    if (!modal || !body) return;
    body.innerHTML = `
      <span class="card-tag">DF Lifestyle &amp; Devotion • Blessing Card</span>
      <h2>Download Your Thank-You Card</h2>
      <p style="color:var(--text-secondary);">Enter your name (optional) to create a personalized digital keepsake card from Chandramukhi Deb.</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
        <input id="ty-name-input" type="text" class="form-input" style="flex:1; min-width:190px;" placeholder="Your Name (optional)" maxlength="32" />
        <button type="button" class="btn btn-primary btn-sm" id="ty-generate-btn">Create &amp; Download PNG</button>
      </div>
      <canvas id="ty-canvas" width="900" height="900" style="width:100%; max-width:420px; border-radius:16px; display:block; margin:0 auto; border:2px solid var(--gold);"></canvas>
    `;
    const drawCard = (name = "") => {
      const cv = document.getElementById("ty-canvas");
      if (!cv) return;
      const ctx = cv.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 900, 900);
      grad.addColorStop(0, "#2E070E");
      grad.addColorStop(1, "#681725");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 900);
      ctx.strokeStyle = "#E2BE78";
      ctx.lineWidth = 8;
      ctx.strokeRect(36, 36, 828, 828);
      ctx.fillStyle = "#E2BE78";
      ctx.textAlign = "center";
      ctx.font = "700 84px serif";
      ctx.fillText("🪷", 450, 185);
      ctx.font = "700 54px Georgia, serif";
      ctx.fillText(name ? `Thank You, ${name}` : "Thank You, Well-Wisher", 450, 310);
      ctx.fillStyle = "#FAF7F2";
      ctx.font = "400 28px sans-serif";
      ctx.fillText("Your kindness nurtures devotion, art &", 450, 405);
      ctx.fillText("thoughtful dialogue at DF Lifestyle & Devotion.", 450, 450);
      ctx.fillStyle = "#E2BE78";
      ctx.font = "italic 34px Georgia, serif";
      ctx.fillText("“One person with many expressions.”", 450, 585);
      ctx.fillStyle = "#FAF7F2";
      ctx.font = "700 30px Georgia, serif";
      ctx.fillText("Chandramukhi Deb", 450, 725);
      ctx.font = "400 22px sans-serif";
      ctx.fillText("chandramukhi-deb.pages.dev", 450, 770);
    };
    drawCard();
    document.getElementById("ty-name-input")?.addEventListener("input", (e) => drawCard(e.target.value.trim()));
    document.getElementById("ty-generate-btn")?.addEventListener("click", () => {
      const nm = document.getElementById("ty-name-input")?.value.trim() || "";
      drawCard(nm);
      const cv = document.getElementById("ty-canvas");
      const a = document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = "chandramukhi-deb-blessing-card.png";
      a.click();
    });
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
}
