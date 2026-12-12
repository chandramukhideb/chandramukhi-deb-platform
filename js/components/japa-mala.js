/**
 * INTERACTIVE 108-BEAD SACRED MALA JAPA COUNTER
 * Features the Navarna Mantra ("Om Aim Hreem Klim Chamundaye Vichche") and additional chants.
 */
const MANTRAS = [
  { id: "navarna", text: "Om Aim Hreem Klim Chamundaye Vichche", label: "Navarna Mantra (Chandi / Shakti)" },
  { id: "kali", text: "Om Krim Kalikaye Namah", label: "Maa Kali Mantra" },
  { id: "radha-krishna", text: "Om Namo Bhagavate Vasudevaya", label: "Vasudeva / Bhakti Mantra" },
  { id: "shiva", text: "Om Namah Shivaya", label: "Shiva Panchakshari" }
];

export function initJapaMala() {
  const selectEl = document.getElementById("mala-mantra-select");
  const textEl = document.getElementById("mala-mantra-text");
  const countEl = document.getElementById("mala-count");
  const roundsEl = document.getElementById("mala-rounds");
  const tapBtn = document.getElementById("mala-tap-btn");
  const resetBtn = document.getElementById("mala-reset-btn");
  const ringEl = document.getElementById("mala-svg-ring");

  if (!tapBtn || !ringEl) return;

  let count = Number(localStorage.getItem("cd_mala_count") || 0);
  let rounds = Number(localStorage.getItem("cd_mala_rounds") || 0);

  if (selectEl) {
    selectEl.innerHTML = MANTRAS.map((m) => `<option value="${m.id}">${m.label}</option>`).join("");
    selectEl.addEventListener("change", () => {
      const m = MANTRAS.find((x) => x.id === selectEl.value) || MANTRAS[0];
      if (textEl) textEl.textContent = m.text;
    });
  }
  if (textEl) textEl.textContent = MANTRAS[0].text;

  const drawBeads = () => {
    const visualBeads = 27;
    const activeIdx = count === 0 ? -1 : (count - 1) % visualBeads;
    let html = "";
    for (let i = 0; i < visualBeads; i++) {
      const angle = (i / visualBeads) * Math.PI * 2 - Math.PI / 2;
      const cx = 80 + Math.cos(angle) * 62;
      const cy = 80 + Math.sin(angle) * 62;
      const isActive = i <= activeIdx;
      const isCurrent = i === activeIdx;
      html += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isCurrent ? 5.2 : 3.6}"
        fill="${isCurrent ? "#B82925" : isActive ? "#C69749" : "#E6D8C5"}"
        stroke="#4A0E19" stroke-width="0.7" />`;
    }
    // Sumeru bead at top
    html += `<circle cx="80" cy="11" r="5.5" fill="#4A0E19" stroke="#C69749" stroke-width="1.5" />`;
    ringEl.innerHTML = html;
    if (countEl) countEl.textContent = String(count);
    if (roundsEl) roundsEl.textContent = String(rounds);
  };

  tapBtn.addEventListener("click", () => {
    count += 1;
    if (count >= 108) {
      count = 0;
      rounds += 1;
    }
    localStorage.setItem("cd_mala_count", String(count));
    localStorage.setItem("cd_mala_rounds", String(rounds));
    drawBeads();
  });

  resetBtn?.addEventListener("click", () => {
    count = 0;
    localStorage.setItem("cd_mala_count", "0");
    drawBeads();
  });

  drawBeads();
}
