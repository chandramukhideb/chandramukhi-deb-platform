/**
 * VOLUNTARY CREATOR SUPPORT MODULE
 * Transparently separates personal creator support from charitable tax-exempt donations.
 * Never simulates fake payments; marks manually submitted UPI references as `pending`
 * until verified by the owner in the Admin Dashboard.
 */
import { renderQrToCanvas } from "./qr-encoder.js";
import { DEFAULT_CAMPAIGNS, fetchTable, insertRow } from "../supabase-client.js";

export async function initSupportModule(getConfig) {
  const cfg = getConfig();
  const supportCfg = cfg.support;
  const noticeEl = document.getElementById("support-legal-notice");
  const campaignsEl = document.getElementById("support-campaigns");
  const amountBtnsEl = document.getElementById("upi-amount-presets");
  const customAmountInput = document.getElementById("upi-custom-amount");
  const qrCanvas = document.getElementById("upi-qr-canvas");
  const upiIdLabel = document.getElementById("upi-id-display");
  const upiDeepLink = document.getElementById("upi-deep-link");
  const intlBox = document.getElementById("intl-support-box");
  const wallEl = document.getElementById("supporters-wall");
  const pledgeForm = document.getElementById("supporter-pledge-form");
  const pledgeStatus = document.getElementById("supporter-pledge-status");
  const campaignSelect = document.getElementById("pledge-campaign");

  if (noticeEl) noticeEl.textContent = supportCfg.legalNotice;

  // Load campaigns
  let campaigns = DEFAULT_CAMPAIGNS;
  try {
    const rows = await fetchTable("campaigns", "select=*&is_active=eq.true", DEFAULT_CAMPAIGNS);
    if (rows?.length) campaigns = rows;
  } catch {
    // Use defaults gracefully
  }

  if (campaignsEl) {
    campaignsEl.innerHTML = campaigns
      .map((c) => {
        const pct = c.goal_amount_inr ? Math.min(100, Math.round(((c.raised_amount_inr || 0) / c.goal_amount_inr) * 100)) : 0;
        return `
          <article class="card">
            <span class="card-tag">Creator Initiative</span>
            <h3>${c.title}</h3>
            <p>${c.description}</p>
            <div class="progress-track" aria-label="Campaign progress ${pct}%">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <div class="card-meta">
              ₹${Number(c.raised_amount_inr || 0).toLocaleString("en-IN")} verified of ₹${Number(c.goal_amount_inr || 0).toLocaleString("en-IN")} goal (${pct}%)
            </div>
          </article>`;
      })
      .join("");
  }

  if (campaignSelect) {
    campaignSelect.innerHTML =
      `<option value="">General Creative & Devotional Journey</option>` +
      campaigns.map((c) => `<option value="${c.id}">${c.title}</option>`).join("");
  }

  // Dynamic UPI QR rendering
  let selectedAmount = supportCfg.suggestedAmountsINR?.[1] || 251;

  const updateUpiQr = () => {
    const amt = Number(customAmountInput?.value || selectedAmount) || 0;
    const pa = encodeURIComponent(supportCfg.upiId || "chandramukhideb@upi");
    const pn = encodeURIComponent(supportCfg.upiPayeeName || "Chandramukhi Deb");
    const tn = encodeURIComponent("DF Lifestyle and Devotion Support");
    const uri = amt > 0
      ? `upi://pay?pa=${pa}&pn=${pn}&am=${amt}&cu=INR&tn=${tn}`
      : `upi://pay?pa=${pa}&pn=${pn}&cu=INR&tn=${tn}`;

    if (upiIdLabel) {
      upiIdLabel.innerHTML = supportCfg.upiConfiguredByOwner
        ? `UPI ID: <code>${supportCfg.upiId}</code>`
        : `Preview UPI ID: <code>${supportCfg.upiId}</code> <small style="color:var(--vermilion);">(Replace in Admin before launch)</small>`;
    }
    if (upiDeepLink) upiDeepLink.href = uri;
    try {
      renderQrToCanvas(qrCanvas, uri, 188);
    } catch {
      // Fallback cleanly if URI exceeds QR size
    }
  };

  if (amountBtnsEl) {
    amountBtnsEl.innerHTML = (supportCfg.suggestedAmountsINR || [108, 251, 501, 1100])
      .map(
        (amt) =>
          `<button type="button" class="pill-btn ${amt === selectedAmount ? "active" : ""}" data-amt="${amt}">₹${amt}</button>`
      )
      .join("");

    amountBtnsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-amt]");
      if (!btn) return;
      selectedAmount = Number(btn.dataset.amt);
      if (customAmountInput) customAmountInput.value = String(selectedAmount);
      amountBtnsEl.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updateUpiQr();
    });
  }

  if (customAmountInput) {
    customAmountInput.value = String(selectedAmount);
    customAmountInput.addEventListener("input", updateUpiQr);
  }
  updateUpiQr();

  // International free-to-setup link
  if (intlBox) {
    if (supportCfg.internationalUrl) {
      intlBox.innerHTML = `
        <p>International supporters can contribute via <strong>${supportCfg.internationalProvider}</strong> (cards / PayPal, zero monthly platform fee):</p>
        <a href="${supportCfg.internationalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">
          Support Internationally →
        </a>`;
    } else {
      intlBox.innerHTML = `
        <p><strong>International Support Slot (${supportCfg.internationalProvider}):</strong> Ready for your free Ko-fi, Buy Me a Coffee, or PayPal.me link. Add your link anytime in the Admin Dashboard.</p>`;
    }
  }

  // Approved public supporter wall
  const loadWall = async () => {
    if (!wallEl) return;
    try {
      const rows = await fetchTable("contributions", "select=*&status=eq.approved&order=created_at.desc&limit=8", []);
      const approved = rows.filter((r) => r.status === "approved" && r.show_publicly !== false);
      if (!approved.length) {
        wallEl.innerHTML = `<p style="color:var(--text-muted);">Verified supporter messages will appear here once approved by Chandramukhi in the Admin Dashboard.</p>`;
        return;
      }
      wallEl.innerHTML = approved
        .map(
          (r) => `
          <div class="card" style="padding:14px 16px;">
            <strong>${r.is_anonymous ? "A Grateful Well-Wisher" : r.supporter_name}</strong>
            <small style="color:var(--burgundy);">₹${Number(r.amount_inr || 0).toLocaleString("en-IN")} • Verified</small>
            ${r.message ? `<p style="margin:8px 0 0; font-size:0.9rem;">“${r.message}”</p>` : ""}
          </div>`
        )
        .join("");
    } catch {
      wallEl.innerHTML = "";
    }
  };
  loadWall();

  // Voluntary reference & blessing submission (pending owner verification)
  pledgeForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(pledgeForm);
    if (fd.get("website_hp")) return; // Honeypot spam check

    const payload = {
      supporter_name: String(fd.get("supporter_name") || "").trim() || "Well-Wisher",
      supporter_email: String(fd.get("supporter_email") || "").trim(),
      amount_inr: Number(fd.get("amount_inr") || 0),
      payment_method: String(fd.get("payment_method") || "UPI"),
      transaction_ref: String(fd.get("transaction_ref") || "").trim(),
      campaign_id: fd.get("campaign_id") || null,
      message: String(fd.get("message") || "").trim(),
      is_anonymous: fd.get("is_anonymous") === "on",
      show_publicly: true,
      status: "pending"
    };

    try {
      await insertRow("contributions", payload, []);
      pledgeForm.reset();
      if (pledgeStatus) {
        pledgeStatus.textContent =
          "Thank you! Your contribution note has been recorded as 'Pending Verification' and will appear after Chandramukhi confirms receipt.";
      }
    } catch (err) {
      if (pledgeStatus) pledgeStatus.textContent = `Could not submit note: ${err.message}`;
    }
  });
}
