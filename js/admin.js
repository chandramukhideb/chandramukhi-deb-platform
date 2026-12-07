/**
 * ADMINISTRATION DASHBOARD CONTROLLER
 */
import {
  DEFAULT_CAMPAIGNS,
  DEFAULT_CATEGORIES,
  deleteRow,
  fetchTable,
  getAuthSession,
  getMergedConfig,
  insertRow,
  isLiveSupabase,
  saveLocalConfig,
  signInAdmin,
  signOutAdmin,
  updateRow
} from "./supabase-client.js";

const loginView = document.getElementById("admin-login-view");
const dashView = document.getElementById("admin-dashboard-view");
const logoutBtn = document.getElementById("admin-logout-btn");
const modeLabel = document.getElementById("admin-mode-label");

function downloadCsv(filename, rows) {
  if (!rows?.length) {
    alert("No records available to export yet.");
    return;
  }
  const cols = Object.keys(rows[0]);
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

async function renderDashboard() {
  const cfg = getMergedConfig();
  if (modeLabel) {
    modeLabel.textContent = isLiveSupabase(cfg)
      ? "Connected to Live Supabase Database"
      : "Local Preview Storage Mode (Configure Supabase in Settings)";
  }

  const [contributions, contacts, collabs, subs, gallery, campaigns, categories] = await Promise.all([
    fetchTable("contributions", "select=*&order=created_at.desc", []),
    fetchTable("contact_messages", "select=*&order=created_at.desc", []),
    fetchTable("collaboration_enquiries", "select=*&order=created_at.desc", []),
    fetchTable("newsletter_subscribers", "select=*&order=created_at.desc", []),
    fetchTable("media_gallery", "select=*&order=created_at.desc", []),
    fetchTable("campaigns", "select=*&order=created_at.desc", DEFAULT_CAMPAIGNS),
    fetchTable("content_categories", "select=*&order=created_at.desc", DEFAULT_CATEGORIES)
  ]);

  // 1. Overview Stats
  const statsEl = document.getElementById("admin-stats-grid");
  if (statsEl) {
    const approvedSum = contributions
      .filter((c) => c.status === "approved")
      .reduce((acc, c) => acc + Number(c.amount_inr || 0), 0);
    statsEl.innerHTML = `
      <div class="card"><strong>Verified Support</strong><h3>₹${approvedSum.toLocaleString("en-IN")}</h3></div>
      <div class="card"><strong>Pending Notes</strong><h3>${contributions.filter((c) => c.status === "pending").length}</h3></div>
      <div class="card"><strong>Enquiries</strong><h3>${contacts.length + collabs.length}</h3></div>
      <div class="card"><strong>Subscribers</strong><h3>${subs.length}</h3></div>
    `;
  }

  // 2. Modular Homepage Sections
  const modListEl = document.getElementById("admin-modules-list");
  if (modListEl) {
    modListEl.innerHTML = cfg.homeModules
      .map(
        (m, idx) => `
      <div class="module-order-row">
        <div><strong>${idx + 1}. ${m.label}</strong></div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn btn-outline btn-sm" data-move="${idx}" data-dir="-1" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="btn btn-outline btn-sm" data-move="${idx}" data-dir="1" ${idx === cfg.homeModules.length - 1 ? "disabled" : ""}>↓</button>
          <button type="button" class="btn btn-sm ${m.visible ? "btn-gold" : "btn-outline"}" data-toggle-mod="${idx}">
            ${m.visible ? "Visible" : "Hidden"}
          </button>
        </div>
      </div>`
      )
      .join("");

    modListEl.onclick = (e) => {
      const moveBtn = e.target.closest("[data-move]");
      const togBtn = e.target.closest("[data-toggle-mod]");
      if (moveBtn) {
        const i = Number(moveBtn.dataset.move);
        const j = i + Number(moveBtn.dataset.dir);
        const next = getMergedConfig();
        const [item] = next.homeModules.splice(i, 1);
        next.homeModules.splice(j, 0, item);
        saveLocalConfig(next);
        renderDashboard();
      } else if (togBtn) {
        const i = Number(togBtn.dataset.toggleMod);
        const next = getMergedConfig();
        next.homeModules[i].visible = !next.homeModules[i].visible;
        saveLocalConfig(next);
        renderDashboard();
      }
    };
  }

  // 3. Settings & Social Links
  document.getElementById("cfg-default-lang").value = cfg.languages.defaultLang || "en";
  document.getElementById("cfg-tagline").value = cfg.brand.tagline || "";
  document.getElementById("cfg-supabase-url").value = cfg.integrations.supabaseUrl || "";
  document.getElementById("cfg-supabase-key").value = cfg.integrations.supabaseAnonKey || "";
  document.getElementById("cfg-worker-url").value = cfg.integrations.cloudflareWorkerUrl || "";
  document.getElementById("cfg-upi-id").value = cfg.support.upiId || "";
  document.getElementById("cfg-upi-name").value = cfg.support.upiPayeeName || "";
  document.getElementById("cfg-intl-url").value = cfg.support.internationalUrl || "";

  const socialEditor = document.getElementById("admin-social-editor");
  if (socialEditor) {
    socialEditor.innerHTML = cfg.socialLinks
      .map(
        (s, idx) => `
      <div style="display:grid; grid-template-columns:120px 1fr auto; gap:8px; align-items:center;">
        <strong>${s.platform}</strong>
        <input class="form-input" data-social-url="${idx}" value="${s.url || ""}" placeholder="https://..." />
        <label style="font-size:0.84rem;"><input type="checkbox" data-social-en="${idx}" ${s.enabled ? "checked" : ""} /> Active</label>
      </div>`
      )
      .join("");
  }

  // 4. Gallery
  const galList = document.getElementById("admin-gallery-list");
  if (galList) {
    galList.innerHTML = gallery.length
      ? gallery
          .map(
            (g) => `
        <div class="card">
          <img src="${g.src}" alt="${g.title}" style="height:140px; object-fit:cover; border-radius:8px; margin-bottom:10px;" />
          <strong>${g.title}</strong>
          <small style="color:var(--text-muted);">${g.category}</small>
          <button type="button" class="btn btn-outline btn-sm" data-del-gal="${g.id}" style="margin-top:10px;">Remove</button>
        </div>`
          )
          .join("")
      : `<p style="color:var(--text-muted);">No custom gallery items added yet. Built-in showcase &amp; placeholders remain active on the main site.</p>`;

    galList.onclick = async (e) => {
      const btn = e.target.closest("[data-del-gal]");
      if (!btn) return;
      await deleteRow("media_gallery", btn.dataset.delGal, []);
      renderDashboard();
    };
  }

  // 5. Contributions Table
  const contribBody = document.getElementById("admin-contributions-tbody");
  if (contribBody) {
    contribBody.innerHTML = contributions.length
      ? contributions
          .map(
            (c) => `
        <tr>
          <td>${c.supporter_name} ${c.is_anonymous ? "(Anon)" : ""}</td>
          <td>₹${Number(c.amount_inr || 0).toLocaleString("en-IN")}</td>
          <td>${c.payment_method}<br /><small>${c.transaction_ref || "—"}</small></td>
          <td>${c.message || "—"}</td>
          <td><span class="status-badge status-${c.status}">${c.status}</span></td>
          <td style="display:flex; gap:6px;">
            <button type="button" class="btn btn-gold btn-sm" data-approve="${c.id}">Approve</button>
            <button type="button" class="btn btn-outline btn-sm" data-reject="${c.id}">Reject</button>
          </td>
        </tr>`
          )
          .join("")
      : `<tr><td colspan="6">No submitted contribution notes yet.</td></tr>`;

    contribBody.onclick = async (e) => {
      const appBtn = e.target.closest("[data-approve]");
      const rejBtn = e.target.closest("[data-reject]");
      if (appBtn) {
        await updateRow("contributions", appBtn.dataset.approve, { status: "approved" }, []);
        renderDashboard();
      } else if (rejBtn) {
        await updateRow("contributions", rejBtn.dataset.reject, { status: "rejected" }, []);
        renderDashboard();
      }
    };
  }

  // 6. Enquiries & Subscribers
  const enqList = document.getElementById("admin-enquiries-list");
  if (enqList) {
    const combined = [
      ...contacts.map((m) => ({ ...m, kind: "Contact", text: m.message })),
      ...collabs.map((c) => ({ ...c, kind: c.enquiry_type || "Collaboration", text: c.proposal }))
    ];
    enqList.innerHTML = combined.length
      ? combined
          .map(
            (item) => `
        <div class="card" style="padding:14px;">
          <span class="card-tag">${item.kind}</span>
          <strong>${item.name} (${item.email})</strong>
          <p style="margin:6px 0 0;">${item.text}</p>
        </div>`
          )
          .join("")
      : `<p style="color:var(--text-muted);">No contact or collaboration messages yet.</p>`;
  }

  const subList = document.getElementById("admin-subscribers-list");
  if (subList) {
    subList.innerHTML = subs.length
      ? subs.map((s) => `<div class="module-order-row"><span>${s.email} (${s.name || "Reader"})</span><small>${s.preferred_language || "en"}</small></div>`).join("")
      : `<p style="color:var(--text-muted);">No newsletter subscribers yet.</p>`;
  }

  // 7. Categories
  const catList = document.getElementById("admin-cat-list");
  if (catList) {
    catList.innerHTML = categories
      .map(
        (c) => `
      <div class="card" style="padding:14px;">
        <strong>${c.name}</strong>
        <small>${c.description || ""}</small>
        <button type="button" class="btn btn-outline btn-sm" data-del-cat="${c.id}" style="margin-top:8px; width:fit-content;">Delete</button>
      </div>`
      )
      .join("");
    catList.onclick = async (e) => {
      const btn = e.target.closest("[data-del-cat]");
      if (!btn) return;
      await deleteRow("content_categories", btn.dataset.delCat, DEFAULT_CATEGORIES);
      renderDashboard();
    };
  }

  document.getElementById("export-contributions-btn").onclick = () => downloadCsv("contributions.csv", contributions);
  document.getElementById("export-subscribers-btn").onclick = () => downloadCsv("subscribers.csv", subs);
}

// Tabs
document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".admin-nav-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".admin-tab").forEach((panel) => {
      panel.hidden = panel.dataset.tabPanel !== btn.dataset.tab;
    });
  });
});

// Settings Save
document.getElementById("admin-settings-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const next = getMergedConfig();
  next.languages.defaultLang = document.getElementById("cfg-default-lang").value;
  next.brand.tagline = document.getElementById("cfg-tagline").value.trim();
  next.integrations.supabaseUrl = document.getElementById("cfg-supabase-url").value.trim();
  next.integrations.supabaseAnonKey = document.getElementById("cfg-supabase-key").value.trim();
  next.integrations.cloudflareWorkerUrl = document.getElementById("cfg-worker-url").value.trim();
  next.support.upiId = document.getElementById("cfg-upi-id").value.trim();
  next.support.upiPayeeName = document.getElementById("cfg-upi-name").value.trim();
  next.support.upiConfiguredByOwner = next.support.upiId !== "chandramukhideb@upi" && Boolean(next.support.upiId);
  next.support.internationalUrl = document.getElementById("cfg-intl-url").value.trim();

  next.socialLinks = next.socialLinks.map((s, idx) => {
    const urlInput = document.querySelector(`[data-social-url="${idx}"]`);
    const enInput = document.querySelector(`[data-social-en="${idx}"]`);
    return {
      ...s,
      url: urlInput ? urlInput.value.trim() : s.url,
      enabled: enInput ? enInput.checked : s.enabled
    };
  });

  saveLocalConfig(next);
  document.getElementById("admin-settings-status").textContent = "Settings saved locally! Reload live site to see updates.";
  renderDashboard();
});

// Gallery Add
document.getElementById("admin-gallery-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  await insertRow(
    "media_gallery",
    {
      title: document.getElementById("gal-title").value.trim(),
      category: document.getElementById("gal-cat").value,
      src: document.getElementById("gal-src").value.trim(),
      caption: document.getElementById("gal-caption").value.trim()
    },
    []
  );
  e.target.reset();
  renderDashboard();
});

// Campaign Add
document.getElementById("admin-campaign-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("camp-title").value.trim();
  await insertRow(
    "campaigns",
    {
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      goal_amount_inr: Number(document.getElementById("camp-goal").value || 0),
      raised_amount_inr: 0,
      description: document.getElementById("camp-desc").value.trim(),
      is_active: true
    },
    DEFAULT_CAMPAIGNS
  );
  e.target.reset();
  renderDashboard();
});

// Category Add
document.getElementById("admin-cat-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("cat-name").value.trim();
  await insertRow(
    "content_categories",
    {
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: document.getElementById("cat-desc").value.trim()
    },
    DEFAULT_CATEGORIES
  );
  e.target.reset();
  renderDashboard();
});

// Auth handling
async function syncAuthView() {
  const session = getAuthSession();
  if (session) {
    loginView.hidden = true;
    dashView.hidden = false;
    logoutBtn.hidden = false;
    await renderDashboard();
  } else {
    loginView.hidden = false;
    dashView.hidden = true;
    logoutBtn.hidden = true;
  }
}

document.getElementById("admin-login-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("admin-login-error");
  errEl.textContent = "";
  try {
    await signInAdmin(
      document.getElementById("admin-email").value.trim(),
      document.getElementById("admin-password").value
    );
    await syncAuthView();
  } catch (err) {
    errEl.textContent = err.message;
  }
});

logoutBtn?.addEventListener("click", () => {
  signOutAdmin();
  syncAuthView();
});

syncAuthView();
