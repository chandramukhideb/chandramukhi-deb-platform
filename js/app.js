/**
 * MAIN PLATFORM APPLICATION CONTROLLER
 */
import { applyLanguage, initGoogleTranslateElement } from "./i18n.js";
import {
  SPIRITUAL_LIBRARY,
  SACRED_CONVERSATIONS,
  MUSIC_AND_ARTS,
  SOLAH_SHRINGAR,
  LIFESTYLE_GUIDES
} from "./data/spirituality.js";
import { getMergedConfig, getCombinedGallery, insertRow } from "./supabase-client.js";
import { initSacredRituals } from "./components/sacred-rituals.js";
import { initShaktiAtlas } from "./components/shakti-atlas.js";
import { initAICompanion } from "./components/ai-companion.js";
import { initGalleryLightbox } from "./components/gallery-lightbox.js";
import { initSupportModule } from "./components/support-module.js";
import { loadBloggerPosts } from "./components/blogger-feed.js";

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
    modalBody.innerHTML = `
      <span class="card-tag">${item.deity} • ${item.tradition}</span>
      <h2>${item.title}</h2>
      <p class="lead">${item.excerpt}</p>
      <p>${item.body}</p>
    `;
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
        <div class="card-meta">${c.format}</div>
      </article>`
  ).join("");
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
  initSacredRituals();
  renderSpiritualLibrary();
  renderConversations();
  initShaktiAtlas();
  renderMusicAndLifestyle();
  initGalleryLightbox(getCombinedGallery);
  initSupportModule(getMergedConfig);
  initAICompanion(getMergedConfig);
  initFormsAndConsent();

  const bloggerEl = document.getElementById("blogger-posts-feed");
  loadBloggerPosts(cfg.integrations.bloggerJsonpOrigin || cfg.brand.bloggerUrl, bloggerEl);
});
