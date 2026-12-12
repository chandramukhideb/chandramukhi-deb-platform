/**
 * MAIN PLATFORM APPLICATION CONTROLLER
 */
import { applyLanguage, initGoogleTranslateElement } from "./i18n.js";
import {
  SPIRITUAL_LIBRARY,
  SACRED_CONVERSATIONS,
  MUSIC_AND_ARTS,
  SOLAH_SHRINGAR,
  LIFESTYLE_GUIDES,
  SERVICES_OFFERINGS
} from "./data/spirituality.js";
import { getMergedConfig, getCombinedGallery, insertRow } from "./supabase-client.js";
import { initSacredRituals } from "./components/sacred-rituals.js";
import { initShaktiAtlas } from "./components/shakti-atlas.js";
import { initAICompanion } from "./components/ai-companion.js";
import { initGalleryLightbox } from "./components/gallery-lightbox.js";
import { initSupportModule } from "./components/support-module.js";
import { loadBloggerPosts } from "./components/blogger-feed.js";
import { TEN_MAHAVIDYAS, NAVADURGA_LIST, DEVOTIONAL_BHAVAS, MYTHOLOGICAL_NARRATIVES, TWO_PERSPECTIVES_DIALOGUES } from "./data/series-data.js";
import { initJapaMala } from "./components/japa-mala.js";
import { initGlobalSearch } from "./components/global-search.js";
import { initBookmarkDrawer, toggleBookmark, isBookmarked, shareItem, getConnectedDimensions } from "./components/connected-content.js";
import { initPujaSeva } from "./components/puja-seva.js";
import { initMusicPlayer } from "./components/music-player.js";
import { initScriptureAndTechniquesLab } from "./components/scripture-techniques.js";
import { initSareeStudio } from "./components/saree-studio.js";
import { initMythQuiz } from "./components/myth-quiz.js";
import { initAppLauncher } from "./components/app-launcher.js";

function applyModularLayout(cfg) {
  const main = document.getElementById("main-content");
  if (!main || !cfg.homeModules) return;
  cfg.homeModules.forEach((mod) => {
    const sec = document.querySelector(`[data-module-id="${mod.id}"]`);
    if (!sec) return;
    sec.hidden = mod.visible === false;
    main.appendChild(sec);
  });
}

function renderSocialLinks(cfg) {
  const containers = document.querySelectorAll("[data-social-list]");
  const active = (cfg.socialLinks || []).filter((s) => s.enabled && s.url);
  containers.forEach((el) => {
    el.innerHTML = active
      .map(
        (s) =>
          `<a class="social-pill" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.platform}</a>`
      )
      .join("");
  });
}

function renderSpiritualLibrary() {
  const filtersEl = document.getElementById("spirituality-filters");
  const gridEl = document.getElementById("spirituality-grid");
  const modal = document.getElementById("article-modal");
  const modalBody = document.getElementById("article-modal-body");
  const modalClose = document.getElementById("article-modal-close");

  if (!gridEl) return;

  const deities = ["All", ...new Set(SPIRITUAL_LIBRARY.map((a) => a.deity))];
  let activeDeity = "All";

  const draw = () => {
    if (filtersEl) {
      filtersEl.innerHTML = deities
        .map(
          (d) =>
            `<button type="button" class="pill-btn ${d === activeDeity ? "active" : ""}" data-deity="${d}">${d}</button>`
        )
        .join("");
    }
    const list =
      activeDeity === "All"
        ? SPIRITUAL_LIBRARY
        : SPIRITUAL_LIBRARY.filter((a) => a.deity === activeDeity);

    gridEl.innerHTML = list
      .map(
        (a) => `
        <article class="card">
          <span class="card-tag">${a.series} • ${a.tradition}</span>
          <h3>${a.title}</h3>
          <p>${a.excerpt}</p>
          <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
            <span>${a.deity} • ${a.readTime}</span>
            <button type="button" class="btn btn-outline btn-sm" data-read-article="${a.id}">Read Reflection</button>
          </div>
        </article>`
      )
      .join("");
  };

  filtersEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-deity]");
    if (!btn) return;
    activeDeity = btn.dataset.deity;
    draw();
  });

  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-read-article]");
    if (!btn || !modal || !modalBody) return;
    const item = SPIRITUAL_LIBRARY.find((a) => a.id === btn.dataset.readArticle);
    if (!item) return;
    const tags = [item.deity, item.tradition, "shakti", "bhakti"];
    const connected = getConnectedDimensions(tags, item.id);
    const saved = isBookmarked(item.id);
    modalBody.innerHTML = `
      <span class="card-tag">${item.deity} • ${item.tradition}</span>
      <h2>${item.title}</h2>
      <p class="lead">${item.excerpt}</p>
      <p>${item.body}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin:18px 0;">
        <button type="button" class="btn btn-outline btn-sm" id="modal-bm-btn">${saved ? "★ Saved" : "☆ Save Reflection"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="modal-share-btn">Share</button>
      </div>
      ${connected.length ? `<div class="notice-box"><strong>Connected Dimensions:</strong><div class="connected-chips">${connected.map((c) => `<a href="${c.href}" class="pill-btn" data-conn-jump style="text-decoration:none;">${c.label}</a>`).join("")}</div></div>` : ""}
    `;
    document.getElementById("modal-bm-btn")?.addEventListener("click", (ev) => {
      const nowSaved = toggleBookmark({ id: item.id, title: item.title, type: "Spirituality", target: "#spirituality" });
      ev.target.textContent = nowSaved ? "★ Saved" : "☆ Save Reflection";
    });
    document.getElementById("modal-share-btn")?.addEventListener("click", async (ev) => {
      const res = await shareItem(item.title, item.excerpt);
      if (res) ev.target.textContent = res;
    });
    modalBody.querySelectorAll("[data-conn-jump]").forEach((a) => a.addEventListener("click", closeModal));
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  const closeModal = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  };
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  draw();
}

function renderConversations() {
  const el = document.getElementById("conversations-grid");
  if (!el) return;
  el.innerHTML = SACRED_CONVERSATIONS.map(
    (c) => `
      <article class="card">
        <span class="card-tag">${c.category}</span>
        <h3>${c.title}</h3>
        <p>${c.summary}</p>
        <blockquote style="margin:10px 0 0; padding-left:14px; border-left:2px solid var(--gold); color:var(--text-secondary); font-style:italic;">
          ${c.reflection}
        </blockquote>
        <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
          <span>${c.format}</span>
          <button type="button" class="btn btn-outline btn-sm" data-bm-conv="${c.id}">${isBookmarked(c.id) ? "★ Saved" : "☆ Save"}</button>
        </div>
      </article>`
  ).join("");

  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bm-conv]");
    if (!btn) return;
    const c = SACRED_CONVERSATIONS.find((x) => x.id === btn.dataset.bmConv);
    if (!c) return;
    const nowSaved = toggleBookmark({ id: c.id, title: c.title, type: "Sacred Conversation", target: "#conversations" });
    btn.textContent = nowSaved ? "★ Saved" : "☆ Save";
  });

  // Two Perspectives interactive dialogue + Respectful Resonance Voting + Community Q&A
  const tpTabs = document.getElementById("two-perspectives-tabs");
  const tpView = document.getElementById("two-perspectives-view");
  const tpVoteBox = document.getElementById("two-perspectives-vote");
  const tpAskForm = document.getElementById("two-perspectives-ask-form");
  const tpAskStatus = document.getElementById("two-perspectives-ask-status");

  if (tpTabs && tpView) {
    let idx = 0;
    const voteKey = "cd_tp_votes_v1";
    const loadVotes = () => {
      try { return JSON.parse(localStorage.getItem(voteKey) || "{}"); } catch { return {}; }
    };

    const drawTp = () => {
      tpTabs.innerHTML = TWO_PERSPECTIVES_DIALOGUES.map(
        (d, i) => `<button type="button" class="pill-btn ${i === idx ? "active" : ""}" data-tp-idx="${i}">${d.topic}</button>`
      ).join("");
      const cur = TWO_PERSPECTIVES_DIALOGUES[idx];
      tpView.innerHTML = `
        <div class="card" style="background:var(--bg-pearl);"><span class="card-tag">Rational Perspective</span><p>${cur.rational}</p></div>
        <div class="card" style="background:#FFF8F6;"><span class="card-tag">Devotional Perspective</span><p>${cur.devotional}</p></div>
      `;

      if (tpVoteBox) {
        const allVotes = loadVotes();
        const tv = allVotes[idx] || { rational: 4, devotional: 5, both: 12, userChoice: "" };
        const total = Math.max(1, tv.rational + tv.devotional + tv.both);
        const pct = (n) => Math.round((n / total) * 100);
        tpVoteBox.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong style="font-size:0.9rem;">Which lens speaks to you on this topic?</strong>
            <small style="color:var(--text-muted);">${total} community reflections</small>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="pill-btn ${tv.userChoice === "rational" ? "active" : ""}" data-tp-vote="rational">🧠 Rational (${pct(tv.rational)}%)</button>
            <button type="button" class="pill-btn ${tv.userChoice === "devotional" ? "active" : ""}" data-tp-vote="devotional">🪷 Devotional (${pct(tv.devotional)}%)</button>
            <button type="button" class="pill-btn ${tv.userChoice === "both" ? "active" : ""}" data-tp-vote="both">✨ Both Together (${pct(tv.both)}%)</button>
          </div>
        `;
      }
    };

    tpTabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tp-idx]");
      if (!b) return;
      idx = Number(b.dataset.tpIdx);
      drawTp();
    });

    tpVoteBox?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tp-vote]");
      if (!b) return;
      const choice = b.dataset.tpVote;
      const allVotes = loadVotes();
      const tv = allVotes[idx] || { rational: 4, devotional: 5, both: 12, userChoice: "" };
      if (tv.userChoice && tv[tv.userChoice] > 0) tv[tv.userChoice] -= 1;
      tv[choice] += 1;
      tv.userChoice = choice;
      allVotes[idx] = tv;
      localStorage.setItem(voteKey, JSON.stringify(allVotes));
      drawTp();
    });

    tpAskForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(tpAskForm);
      const q = String(fd.get("question") || "").trim();
      const lens = String(fd.get("lens") || "Both Voices");
      if (!q) return;
      try {
        await insertRow(
          "contact_messages",
          {
            name: "Anonymous Community Viewer",
            email: "community-prompt@chandramukhideb.local",
            subject: `[Two Perspectives Topic] ${lens}`,
            message: q,
            consent_given: true
          },
          []
        );
        tpAskForm.reset();
        if (tpAskStatus) tpAskStatus.textContent = "Submitted anonymously to Chandramukhi's Supabase reflection queue! Thank you.";
      } catch (err) {
        if (tpAskStatus) tpAskStatus.textContent = `Could not submit right now: ${err.message}`;
      }
    });

    drawTp();
  }
}

function renderFlagshipSeries() {
  const tabsEl = document.getElementById("series-tabs");
  const gridEl = document.getElementById("series-grid");
  const modal = document.getElementById("article-modal");
  const modalBody = document.getElementById("article-modal-body");
  if (!tabsEl || !gridEl) return;

  let activeTab = "mahavidyas";

  const draw = () => {
    if (activeTab === "mahavidyas") {
      gridEl.innerHTML = TEN_MAHAVIDYAS.map(
        (m) => `
        <article class="card">
          <span class="card-tag">Episode ${m.ep} • ${m.sanskrit}</span>
          <h3>${m.name}</h3>
          <p>${m.symbolism}</p>
          <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
            <span>${m.tags.slice(0, 2).join(" • ")}</span>
            <button type="button" class="btn btn-outline btn-sm" data-open-mv="${m.id}">Explore Episode</button>
          </div>
        </article>`
      ).join("");
    } else if (activeTab === "navadurga") {
      gridEl.innerHTML = NAVADURGA_LIST.map(
        (n) => `
        <article class="card">
          <span class="card-tag">Navaratri Day ${n.day} • ${n.color}</span>
          <h3>Maa ${n.name}</h3>
          <p><strong>${n.meaning}:</strong> ${n.symbolism}</p>
        </article>`
      ).join("");
    } else if (activeTab === "bhavas") {
      gridEl.innerHTML = DEVOTIONAL_BHAVAS.map(
        (b) => `
        <article class="card">
          <span class="card-tag">Bhakti Bhava</span>
          <h3>${b.name}</h3>
          <p><strong>${b.subtitle}:</strong> ${b.description}</p>
        </article>`
      ).join("");
    } else {
      gridEl.innerHTML = MYTHOLOGICAL_NARRATIVES.map(
        (m) => `
        <article class="card">
          <span class="card-tag">${m.source}</span>
          <h3>${m.title}</h3>
          <p>${m.context}</p>
        </article>`
      ).join("");
    }
  };

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-series-tab]");
    if (!btn) return;
    activeTab = btn.dataset.seriesTab;
    tabsEl.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
    draw();
  });

  gridEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-mv]");
    if (!btn || !modal || !modalBody) return;
    const m = TEN_MAHAVIDYAS.find((x) => x.id === btn.dataset.openMv);
    if (!m) return;
    const connected = getConnectedDimensions(m.tags, m.id);
    modalBody.innerHTML = `
      <span class="card-tag">Ten Mahavidyas • Episode ${m.ep}</span>
      <h2>${m.name} (${m.sanskrit})</h2>
      <h3>Iconography</h3><p>${m.iconography}</p>
      <h3>Spiritual Symbolism &amp; Philosophy</h3><p>${m.symbolism} ${m.philosophy}</p>
      <h3>Cultural Traditions</h3><p>${m.tradition}</p>
      <p><strong>Associated Mantra:</strong> <code>${m.mantra}</code></p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin:16px 0;">
        <button type="button" class="btn btn-outline btn-sm" id="mv-bm-btn">${isBookmarked(m.id) ? "★ Saved" : "☆ Save Episode"}</button>
      </div>
      ${connected.length ? `<div class="notice-box"><strong>Connected Dimensions:</strong><div class="connected-chips">${connected.map((c) => `<a href="${c.href}" class="pill-btn" data-mv-jump style="text-decoration:none;">${c.label}</a>`).join("")}</div></div>` : ""}
    `;
    document.getElementById("mv-bm-btn")?.addEventListener("click", (ev) => {
      const nowSaved = toggleBookmark({ id: m.id, title: m.name, type: "Mahavidya", target: "#mahavidyas" });
      ev.target.textContent = nowSaved ? "★ Saved" : "☆ Save Episode";
    });
    modalBody.querySelectorAll("[data-mv-jump]").forEach((a) =>
      a.addEventListener("click", () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      })
    );
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  draw();
}

function initScrollUX() {
  const bar = document.getElementById("reading-progress-bar");
  const topBtn = document.getElementById("back-to-top-btn");
  window.addEventListener("scroll", () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0;
    if (bar) bar.style.width = `${pct}%`;
    topBtn?.classList.toggle("visible", window.scrollY > 420);
  }, { passive: true });
  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function renderMusicAndLifestyle() {
  const musicEl = document.getElementById("music-grid");
  if (musicEl) {
    musicEl.innerHTML = MUSIC_AND_ARTS.map(
      (m) => `
        <article class="card">
          <span class="card-tag">${m.type}</span>
          <h3>${m.title}</h3>
          <p>${m.description}</p>
          <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
            <span>${m.platform}</span>
            <a href="${m.url}" target="_blank" rel="noopener noreferrer">Listen / Watch →</a>
          </div>
        </article>`
    ).join("");
  }

  const shringarEl = document.getElementById("shringar-grid");
  const shringarDetail = document.getElementById("shringar-detail");
  if (shringarEl && shringarDetail) {
    let selectedNum = 1;
    const drawShringar = () => {
      shringarEl.innerHTML = SOLAH_SHRINGAR.map(
        (s) => `
          <button type="button" class="shringar-tile ${s.num === selectedNum ? "active" : ""}" data-snum="${s.num}">
            <small style="color:var(--vermilion); font-weight:700;">#${s.num} • ${s.sanskrit}</small><br />
            <strong>${s.name}</strong>
          </button>`
      ).join("");
      const active = SOLAH_SHRINGAR.find((s) => s.num === selectedNum);
      if (active) {
        shringarDetail.innerHTML = `
          <strong>#${active.num} ${active.name} (${active.sanskrit}):</strong> ${active.meaning}
        `;
      }
    };
    shringarEl.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-snum]");
      if (!tile) return;
      selectedNum = Number(tile.dataset.snum);
      drawShringar();
    });
    drawShringar();
  }

  const lifestyleEl = document.getElementById("lifestyle-grid");
  if (lifestyleEl) {
    lifestyleEl.innerHTML = LIFESTYLE_GUIDES.map(
      (g) => `
        <article class="card">
          <span class="card-tag">${g.tag}</span>
          <h3>${g.title}</h3>
          <p>${g.summary}</p>
        </article>`
    ).join("");
  }
}

function renderServices() {
  const el = document.getElementById("services-grid");
  if (!el) return;
  el.innerHTML = SERVICES_OFFERINGS.map(
    (s) => `
      <article class="card">
        <span class="card-tag">${s.category}</span>
        <h3>${s.title}</h3>
        <p>${s.summary}</p>
        <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span>${s.format}</span>
          <button type="button" class="btn btn-outline btn-sm" data-book-service="${s.title}">Enquire →</button>
        </div>
      </article>`
  ).join("");

  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book-service]");
    if (!btn) return;
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      const sel = contactForm.querySelector('select[name="enquiry_type"]');
      const subj = contactForm.querySelector('input[name="subject"]');
      if (sel) sel.value = "collaboration";
      if (subj) subj.value = `Service Enquiry: ${btn.dataset.bookService}`;
      document.getElementById("connect")?.scrollIntoView({ behavior: "smooth" });
      contactForm.querySelector('input[name="name"]')?.focus();
    }
  });
}

function initFormsAndConsent() {
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterStatus = document.getElementById("newsletter-status");
  const consentBanner = document.getElementById("consent-banner");
  const consentAccept = document.getElementById("consent-accept");

  if (consentBanner && !localStorage.getItem("cd_privacy_ack")) {
    consentBanner.hidden = false;
  }
  consentAccept?.addEventListener("click", () => {
    localStorage.setItem("cd_privacy_ack", new Date().toISOString());
    if (consentBanner) consentBanner.hidden = true;
  });

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(contactForm);
    if (fd.get("website_hp")) return; // Honeypot
    if (fd.get("consent") !== "on") {
      if (contactStatus) contactStatus.textContent = "Please confirm privacy consent before sending.";
      return;
    }

    const enquiryType = String(fd.get("enquiry_type") || "general");
    const table = enquiryType === "collaboration" || enquiryType === "media" ? "collaboration_enquiries" : "contact_messages";
    const payload =
      table === "collaboration_enquiries"
        ? {
            name: String(fd.get("name") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            enquiry_type: enquiryType,
            organization: String(fd.get("subject") || "").trim(),
            proposal: String(fd.get("message") || "").trim(),
            consent_given: true
          }
        : {
            name: String(fd.get("name") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            subject: String(fd.get("subject") || enquiryType).trim(),
            message: String(fd.get("message") || "").trim(),
            consent_given: true
          };

    try {
      await insertRow(table, payload, []);
      contactForm.reset();
      if (contactStatus) contactStatus.textContent = "Thank you! Your message has been received respectfully.";
    } catch (err) {
      if (contactStatus) contactStatus.textContent = `Could not send message: ${err.message}`;
    }
  });

  newsletterForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(newsletterForm);
    if (fd.get("website_hp")) return;
    if (fd.get("nl_consent") !== "on") {
      if (newsletterStatus) newsletterStatus.textContent = "Please tick consent to subscribe.";
      return;
    }
    try {
      await insertRow(
        "newsletter_subscribers",
        {
          email: String(fd.get("email") || "").trim().toLowerCase(),
          name: String(fd.get("name") || "").trim(),
          preferred_language: localStorage.getItem("cd_lang") || "en",
          consent_given: true,
          status: "active"
        },
        []
      );
      newsletterForm.reset();
      if (newsletterStatus) newsletterStatus.textContent = "Welcome! You are subscribed to DF Lifestyle & Devotion reflections.";
    } catch (err) {
      if (newsletterStatus) newsletterStatus.textContent = `Subscription notice: ${err.message}`;
    }
  });
}

function initMobileDrawer() {
  const openBtn = document.getElementById("mobile-menu-open");
  const drawer = document.getElementById("mobile-drawer");
  const closeBtn = document.getElementById("mobile-menu-close");

  const setOpen = (state) => {
    drawer?.classList.toggle("open", state);
    drawer?.setAttribute("aria-hidden", String(!state));
  };

  openBtn?.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.tagName === "A") setOpen(false);
  });
}

function initNavigationAndHub() {
  // Desktop dropdown toggles for keyboard/click accessibility
  const dropdownItems = document.querySelectorAll(".primary-nav .nav-item");
  dropdownItems.forEach((item) => {
    const btn = item.querySelector(".nav-dropdown-btn");
    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("open");
      dropdownItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".nav-dropdown-btn")?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  document.addEventListener("click", () => {
    dropdownItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".nav-dropdown-btn")?.setAttribute("aria-expanded", "false");
    });
  });

  // Dimension Hub room filter
  const hubPills = document.querySelectorAll("[data-hub-room]");
  const sections = document.querySelectorAll("main > section[data-hub-group]");

  const setHubRoom = (room, scrollTargetId = "") => {
    hubPills.forEach((p) => p.classList.toggle("active", p.dataset.hubRoom === room));
    sections.forEach((sec) => {
      const grp = sec.dataset.hubGroup;
      if (room === "all" || grp === "hero" || grp === room) {
        sec.removeAttribute("data-hub-hidden");
      } else {
        sec.setAttribute("data-hub-hidden", "true");
      }
    });

    if (scrollTargetId) {
      const targetEl = document.getElementById(scrollTargetId);
      targetEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (room !== "all") {
      const firstVisible = [...sections].find((s) => s.dataset.hubGroup === room && !s.hidden);
      firstVisible?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  hubPills.forEach((btn) => {
    btn.addEventListener("click", () => setHubRoom(btn.dataset.hubRoom));
  });

  // Ensure clicking any anchor link reveals its target section even if a different room pill is active
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute("href");
    if (!hash || hash === "#") return;
    const targetSec = document.querySelector(hash)?.closest("section[data-hub-group]");
    if (targetSec && targetSec.getAttribute("data-hub-hidden") === "true") {
      setHubRoom("all", hash.slice(1));
    }
    dropdownItems.forEach((other) => other.classList.remove("open"));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const cfg = getMergedConfig();
  applyModularLayout(cfg);
  renderSocialLinks(cfg);

  const savedLang = localStorage.getItem("cd_lang") || cfg.languages.defaultLang || "en";
  applyLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById("more-lang-btn")?.addEventListener("click", () => {
    const wrap = document.getElementById("google_translate_wrap");
    if (wrap) wrap.hidden = !wrap.hidden;
    initGoogleTranslateElement();
  });

  initMobileDrawer();
  initNavigationAndHub();
  initScrollUX();
  initSacredRituals();
  initPujaSeva();
  initMusicPlayer();
  initScriptureAndTechniquesLab();
  initSareeStudio();
  initMythQuiz();
  initJapaMala();
  initGlobalSearch();
  initBookmarkDrawer();
  renderSpiritualLibrary();
  renderFlagshipSeries();
  renderConversations();
  initShaktiAtlas();
  renderServices();
  renderMusicAndLifestyle();
  initGalleryLightbox(getCombinedGallery);
  initSupportModule(getMergedConfig);
  initAICompanion(getMergedConfig);
  initFormsAndConsent();
  initAppLauncher();

  const bloggerEl = document.getElementById("blogger-posts-feed");
  loadBloggerPosts(cfg.integrations.bloggerJsonpOrigin || cfg.brand.bloggerUrl, bloggerEl);
});
