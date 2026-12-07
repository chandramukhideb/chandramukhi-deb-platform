/**
 * MEDIA GALLERY & ACCESSIBLE LIGHTBOX
 */
export function initGalleryLightbox(getGalleryItems) {
  const filterBar = document.getElementById("gallery-filters");
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("gallery-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (!grid) return;

  let activeCat = "All";
  let currentList = [];
  let lbIndex = 0;

  const render = () => {
    const allItems = getGalleryItems();
    const cats = ["All", ...new Set(allItems.map((i) => i.category))];

    if (filterBar) {
      filterBar.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="pill-btn ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>`
        )
        .join("");
    }

    currentList = activeCat === "All" ? allItems : allItems.filter((i) => i.category === activeCat);

    grid.innerHTML = currentList
      .map((item, idx) => {
        if (item.isPlaceholder || !item.src) {
          return `
            <div class="gallery-item" role="button" tabindex="0" data-idx="${idx}"
                 style="background:linear-gradient(145deg,#3A0D16,#1E1210); display:grid; place-items:center; padding:22px; text-align:center; color:#F4EDE2;">
              <div>
                <div style="color:var(--gold-light); font-family:var(--font-serif); font-size:1.15rem; margin-bottom:6px;">${item.title}</div>
                <small style="color:var(--text-on-dark-muted);">${item.placeholderSubtitle || item.caption}</small>
              </div>
              <div class="gallery-caption"><strong>${item.category}</strong></div>
            </div>`;
        }
        return `
          <div class="gallery-item" role="button" tabindex="0" data-idx="${idx}">
            <img src="${item.src}" alt="${item.alt || item.title}" loading="lazy" />
            <div class="gallery-caption">
              <strong>${item.title}</strong><br />
              <small>${item.category}</small>
            </div>
          </div>`;
      })
      .join("");
  };

  const openLightbox = (idx) => {
    const item = currentList[idx];
    if (!item || item.isPlaceholder || !item.src || !lightbox || !lbImg) return;
    lbIndex = idx;
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.title;
    if (lbCaption) lbCaption.textContent = `${item.title} — ${item.caption || ""}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
  };

  const stepLightbox = (delta) => {
    const realItems = currentList
      .map((item, i) => ({ item, i }))
      .filter((x) => !x.item.isPlaceholder && x.item.src);
    if (!realItems.length) return;
    const pos = realItems.findIndex((x) => x.i === lbIndex);
    const next = realItems[(pos + delta + realItems.length) % realItems.length];
    openLightbox(next.i);
  };

  filterBar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    render();
  });

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-idx]");
    if (card) openLightbox(Number(card.dataset.idx));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-idx]");
      if (card) {
        e.preventDefault();
        openLightbox(Number(card.dataset.idx));
      }
    }
  });

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => stepLightbox(-1));
  lbNext?.addEventListener("click", () => stepLightbox(1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  render();
  return { refresh: render };
}
