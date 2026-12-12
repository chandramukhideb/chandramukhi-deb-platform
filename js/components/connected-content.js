/**
 * BOOKMARK SANCTUARY, SOCIAL SHARING & CONNECTED CONTENT ENGINE
 * Privacy-conscious localStorage bookmarks + tag-based cross-dimension links.
 */
import { SPIRITUAL_LIBRARY, SACRED_CONVERSATIONS, MUSIC_AND_ARTS } from "../data/spirituality.js";
import { TEN_MAHAVIDYAS } from "../data/series-data.js";
import { SHAKTI_PEETHAS } from "../data/shakti-peethas.js";

const BM_KEY = "cd_bookmarks_v1";

export function getBookmarks() {
  try {
    return JSON.parse(localStorage.getItem(BM_KEY) || "[]");
  } catch {
    return [];
  }
}

export function toggleBookmark(item) {
  const list = getBookmarks();
  const idx = list.findIndex((x) => x.id === item.id);
  let saved = false;
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.unshift({ id: item.id, title: item.title, type: item.type, target: item.target });
    saved = true;
  }
  localStorage.setItem(BM_KEY, JSON.stringify(list));
  updateBookmarkBadge();
  return saved;
}

export function isBookmarked(id) {
  return getBookmarks().some((x) => x.id === id);
}

export function updateBookmarkBadge() {
  const badge = document.getElementById("bookmark-count-badge");
  if (badge) {
    const n = getBookmarks().length;
    badge.textContent = n > 0 ? String(n) : "";
    badge.hidden = n === 0;
  }
}

export async function shareItem(title, text) {
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return "Shared";
    } catch {
      return "";
    }
  }
  try {
    await navigator.clipboard.writeText(`${title} — ${url}`);
    return "Link copied!";
  } catch {
    return "";
  }
}

export function getConnectedDimensions(tags = [], excludeId = "") {
  const tagSet = new Set(tags.map((t) => t.toLowerCase()));
  const links = [];

  TEN_MAHAVIDYAS.forEach((m) => {
    if (m.id !== excludeId && m.tags?.some((t) => tagSet.has(t))) {
      links.push({ label: `Mahavidya: ${m.name}`, href: "#mahavidyas" });
    }
  });
  SPIRITUAL_LIBRARY.forEach((a) => {
    if (a.id !== excludeId && (tagSet.has("shakti") || tagSet.has("bhakti") || tagSet.has("sringar"))) {
      links.push({ label: `Reflection: ${a.title.slice(0, 38)}...`, href: "#spirituality" });
    }
  });
  SACRED_CONVERSATIONS.forEach((c) => {
    if (c.id !== excludeId && (tagSet.has("rational") || tagSet.has("divine-feminine") || tagSet.has("beauty"))) {
      links.push({ label: `Conversation: ${c.title.slice(0, 36)}...`, href: "#conversations" });
    }
  });
  if (tagSet.has("bengal") || tagSet.has("kali")) {
    const kalighat = SHAKTI_PEETHAS.find((p) => p.slug === "kalighat");
    if (kalighat) links.push({ label: `Shakti Peetha: ${kalighat.name}`, href: "#shakti-peethas" });
  }
  if (tagSet.has("music") || tagSet.has("arts") || tagSet.has("kali")) {
    links.push({ label: `Music: ${MUSIC_AND_ARTS[1].title.slice(0, 34)}...`, href: "#music-arts" });
  }

  return links.slice(0, 4);
}

export function initBookmarkDrawer() {
  const openBtn = document.getElementById("bookmarks-open-btn");
  const modal = document.getElementById("bookmarks-modal");
  const closeBtn = document.getElementById("bookmarks-close");
  const listEl = document.getElementById("bookmarks-list");

  const render = () => {
    if (!listEl) return;
    const items = getBookmarks();
    listEl.innerHTML = items.length
      ? items
          .map(
            (b) => `
          <div class="module-order-row" style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:12px; border:1px solid var(--border-subtle); border-radius:10px; margin-bottom:10px;">
            <div>
              <span class="card-tag" style="margin-bottom:4px;">${b.type}</span><br />
              <strong>${b.title}</strong>
            </div>
            <div style="display:flex; gap:8px;">
              <a href="${b.target}" class="btn btn-outline btn-sm" data-bm-jump>Visit</a>
              <button type="button" class="btn btn-outline btn-sm" data-bm-remove="${b.id}">Remove</button>
            </div>
          </div>`
          )
          .join("")
      : `<p class="notice-box">You have not saved any reflections yet. Click the ☆ Save button on any article, Mahavidya, or Sacred Conversation to build your personal reading sanctuary.</p>`;
  };

  openBtn?.addEventListener("click", () => {
    render();
    modal?.classList.add("open");
    modal?.setAttribute("aria-hidden", "false");
  });

  const close = () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  };

  closeBtn?.addEventListener("click", close);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-bm-jump]")) close();
    const rem = e.target.closest("[data-bm-remove]");
    if (rem) {
      toggleBookmark({ id: rem.dataset.bmRemove });
      render();
    }
  });

  updateBookmarkBadge();
}
