/**
 * LIVE BLOGGER JSONP FEED CONNECTOR
 * Reads published posts from chandramukhideb.blogspot.com without API keys or CORS errors.
 */
export function loadBloggerPosts(bloggerOrigin, containerEl) {
  if (!containerEl || !bloggerOrigin) return;

  const cbName = `cdBloggerCb_${Date.now()}`;
  const cleanOrigin = bloggerOrigin.replace(/\/$/, "");
  let finished = false;

  const renderFallback = () => {
    containerEl.innerHTML = `
      <div class="card" style="grid-column: 1 / -1;">
        <span class="card-tag">Blogger Integration Ready</span>
        <h3>Connected to ${cleanOrigin.replace(/^https?:\/\//, "")}</h3>
        <p>When public posts are published on your Blogger site, they automatically appear here with their original URLs and labels preserved.</p>
        <div class="card-meta">
          <a href="${cleanOrigin}/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            Visit Blogger Archive →
          </a>
        </div>
      </div>`;
  };

  const timer = setTimeout(() => {
    if (!finished) {
      finished = true;
      delete window[cbName];
      renderFallback();
    }
  }, 4500);

  window[cbName] = (data) => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    delete window[cbName];

    const entries = data?.feed?.entry || [];
    if (!entries.length) {
      renderFallback();
      return;
    }

    containerEl.innerHTML = entries
      .slice(0, 6)
      .map((entry) => {
        const title = entry.title?.$t || "Untitled Reflection";
        const link = (entry.link || []).find((l) => l.rel === "alternate")?.href || cleanOrigin;
        const labels = (entry.category || []).map((c) => c.term).slice(0, 2);
        const dateStr = entry.published?.$t ? new Date(entry.published.$t).toLocaleDateString() : "";
        const rawText = (entry.summary?.$t || entry.content?.$t || "").replace(/<[^>]*>/g, " ").trim();
        const excerpt = rawText.length > 150 ? `${rawText.slice(0, 147)}...` : rawText;

        return `
          <article class="card">
            <span class="card-tag">${labels.join(" • ") || "Blogger Essay"}</span>
            <h3>${title}</h3>
            <p>${excerpt || "Read this full reflection on Chandramukhi Deb's Blogger journal."}</p>
            <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
              <span>${dateStr}</span>
              <a href="${link}" target="_blank" rel="noopener noreferrer">Read on Blogger →</a>
            </div>
          </article>`;
      })
      .join("");
  };

  const script = document.createElement("script");
  script.src = `${cleanOrigin}/feeds/posts/default?alt=json-in-script&max-results=6&callback=${cbName}`;
  script.onerror = () => {
    if (!finished) {
      finished = true;
      clearTimeout(timer);
      delete window[cbName];
      renderFallback();
    }
  };
  document.body.appendChild(script);
}
