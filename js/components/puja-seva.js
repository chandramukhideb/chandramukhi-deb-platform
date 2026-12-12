/**
 * INTERACTIVE VIRTUAL PUJA, BENGALI PANCHANG & FESTIVAL PUJA MODES
 * Transforms Altar colors, sacred emblem, flower offerings, mantra & recommended audio for:
 * - Nitya Puja (Daily Home Altar)
 * - Durga Puja (Sashthi–Dashami)
 * - Kali Puja (Shyama / Dipanwita)
 * - Ekadashi (Vishnu / Krishna Bhakti)
 * - Janmashtami (Midnight Flute)
 * - Saraswati Puja (Vasant Panchami)
 */

const STORAGE_KEY = "cd_puja_seva_v2";

export const FESTIVAL_PUJA_MODES = [
  {
    id: "nitya",
    label: "🪔 Nitya Puja",
    bengaliTithi: "Nitya Sandhya • Daily Home Altar",
    bgGradient: "radial-gradient(circle at 50% 35%, #5b1420 0%, #2b070e 78%)",
    accent: "#E2BE78",
    emblem: "ॐ",
    mantra: "Om Aim Hreem Klim Chamundaye Vichche",
    flowerEmoji: ["🌺", "🪷", "🌸", "🌼"],
    recommendedAudioId: "sacred-flute-meditation",
    recommendedAudioLabel: "Sacred Bansuri & Santoor Meditation",
    note: "Daily calm worship uniting Shakti reverence, lighting the ghee diya, and mindful seva."
  },
  {
    id: "durga",
    label: "🔱 Durga Puja (Sashthi–Dashami)",
    bengaliTithi: "Sharadiya Ashwin Shukla • Maa Dugga",
    bgGradient: "radial-gradient(circle at 50% 35%, #8a1622 0%, #3b0810 80%)",
    accent: "#FFD479",
    emblem: "🔱",
    mantra: "Ya Devi Sarva-Bhuteshu Shakti-Rupena Samsthita",
    flowerEmoji: ["🌺", "🌼", "🌸", "🪷"],
    recommendedAudioId: "temple-ghanta-chimes",
    recommendedAudioLabel: "Temple Sanctuary Chimes & Arati",
    note: "Shiuli fragrance, dhak rhythm, Laal-Paar sarees, and Sandhi Puja devotion to Maa Mahishasuramardini."
  },
  {
    id: "kali",
    label: "🌙 Kali Puja (Shyama)",
    bengaliTithi: "Kartik Amavasya • Dipanwita Shyama",
    bgGradient: "radial-gradient(circle at 50% 35%, #1d2248 0%, #0b0d20 82%)",
    accent: "#FF7B89",
    emblem: "🌙",
    mantra: "Om Krim Kalikaye Namah • Shyama Sangeet",
    flowerEmoji: ["🌺", "🌹", "✨", "🕯️"],
    recommendedAudioId: "om-tanpura-432",
    recommendedAudioLabel: "Nadabrahma Tanpura Drone",
    note: "Deep midnight stillness illuminated by rows of earthen pradip lamps and fearless Shyama Sangeet."
  },
  {
    id: "ekadashi",
    label: "🌿 Ekadashi",
    bengaliTithi: "Shukla / Krishna Ekadashi • Hari Smarana",
    bgGradient: "radial-gradient(circle at 50% 35%, #1f4b3e 0%, #0d231d 80%)",
    accent: "#C8E6C9",
    emblem: "🌿",
    mantra: "Om Namo Bhagavate Vasudevaya",
    flowerEmoji: ["🌿", "🌼", "🪷", "✨"],
    recommendedAudioId: "himalayan-singing-bowl",
    recommendedAudioLabel: "Himalayan Singing Bowl & Breath",
    note: "Lightness in speech and food—resting in Tulsi-scented remembrance and quiet inner discipline."
  },
  {
    id: "janmashtami",
    label: "🦚 Janmashtami",
    bengaliTithi: "Bhadra Krishna Ashtami • Nanda-Utsav",
    bgGradient: "radial-gradient(circle at 50% 35%, #183a66 0%, #0a1930 82%)",
    accent: "#F3C669",
    emblem: "🦚",
    mantra: "Radhe Krishna • Sakhi & Madhurya Bhava",
    flowerEmoji: ["🦚", "🪷", "🌼", "✨"],
    recommendedAudioId: "sacred-flute-meditation",
    recommendedAudioLabel: "Sacred Bansuri Flute Meditation",
    note: "Midnight flute melodies, peacock feathers, butter-misri naivedya, and tender Radha-Krishna Bhakti."
  },
  {
    id: "saraswati",
    label: "🦢 Saraswati Puja",
    bengaliTithi: "Magh Shukla Panchami • Basant Panchami",
    bgGradient: "radial-gradient(circle at 50% 35%, #8b6511 0%, #3d2a05 82%)",
    accent: "#FFF3B0",
    emblem: "🦢",
    mantra: "Om Aim Saraswatyai Namah • Vidya Vandana",
    flowerEmoji: ["🌼", "🌻", "🪷", "✨"],
    recommendedAudioId: "raga-yaman-evening",
    recommendedAudioLabel: "Sandhya Raga Yaman Alap",
    note: "Basanti yellow sarees, palash blossoms, veena & books placed respectfully for wisdom, music, and clarity."
  }
];

const DEFAULT_STATE = {
  blissPoints: 0,
  totalPujas: 0,
  streakDays: 0,
  lastPujaDate: "",
  activeFestivalId: "auto",
  todaySteps: { diya: false, bell: false, pushpanjali: false, dhuno: false, naivedya: false },
  pledges: []
};

const SEVA_STEPS = [
  { key: "diya", icon: "🪔", title: "Light Ghee Diya", points: 20, message: "Deepam Jyotih Parabrahma — May clarity illuminate doubt." },
  { key: "bell", icon: "🔔", title: "Ring Temple Ghanta", points: 15, message: "Sacred bronze resonance gathers scattered thoughts into presence." },
  { key: "pushpanjali", icon: "🌺", title: "Offer Pushpanjali", points: 25, message: "Flowers offered with sincerity—devotion values heart over price." },
  { key: "dhuno", icon: "🌫️", title: "Wave Bengali Dhuno", points: 20, message: "Fragrant dhuno purifies the room and awakens quiet stillness." },
  { key: "naivedya", icon: "🍮", title: "Offer Naivedya Bhog", points: 30, message: "Home-cooked bhog offered with gratitude as mindful Seva." }
];

const SEVA_PLEDGE_OPTIONS = [
  "Speak gently and judge nobody by outer appearance today",
  "Do one household task calmly as Karma Yoga seva",
  "Spend 5 minutes in silent breath or mantra japa",
  "Prepare or share simple food with gratitude"
];

let pujaAudioCtx = null;

function playTempleBellSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!pujaAudioCtx) pujaAudioCtx = new Ctx();
    if (pujaAudioCtx.state === "suspended") pujaAudioCtx.resume();
    const now = pujaAudioCtx.currentTime;
    [
      { freq: 440, gain: 0.08, dur: 2.6 },
      { freq: 880, gain: 0.04, dur: 1.9 },
      { freq: 1318.5, gain: 0.02, dur: 1.3 }
    ].forEach((p) => {
      const osc = pujaAudioCtx.createOscillator();
      const g = pujaAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(p.gain, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
      osc.connect(g);
      g.connect(pujaAudioCtx.destination);
      osc.start(now);
      osc.stop(now + p.dur + 0.05);
    });
  } catch {
    // Graceful no-op
  }
}

/**
 * Simple Bengali Panchang seasonal hint by month/weekday when set to Auto
 */
function detectSeasonalFestivalId() {
  const now = new Date();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  if (m === 1 || m === 2) return "saraswati";
  if (m === 8) return "janmashtami";
  if (m === 10 && d <= 20) return "durga";
  if (m === 10 && d > 20) return "kali";
  if (m === 11 && d <= 15) return "kali";
  if (now.getDay() === 4) return "ekadashi"; // Thursday Guruvar devotion hint
  return "nitya";
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw) return structuredClone(DEFAULT_STATE);
    const today = new Date().toISOString().slice(0, 10);
    const merged = { ...structuredClone(DEFAULT_STATE), ...raw };
    if (merged.lastPujaDate && merged.lastPujaDate !== today) {
      merged.todaySteps = { ...DEFAULT_STATE.todaySteps };
      merged.pledges = [];
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getRankTitle(points) {
  if (points >= 400) return "Panchopachara Sadhika ✨";
  if (points >= 180) return "Devoted Seva Explorer 🪷";
  if (points >= 60) return "Mindful Seeker 🪔";
  return "Sanctuary Visitor";
}

function spawnFallingPetals(layerEl, emojis) {
  if (!layerEl) return;
  for (let i = 0; i < 14; i++) {
    const span = document.createElement("span");
    span.className = "puja-petal";
    span.textContent = emojis[i % emojis.length];
    span.style.left = `${8 + Math.random() * 82}%`;
    span.style.animationDelay = `${(Math.random() * 0.55).toFixed(2)}s`;
    layerEl.appendChild(span);
    setTimeout(() => span.remove(), 3000);
  }
}

export function initPujaSeva() {
  const root = document.getElementById("puja-seva-root");
  if (!root) return;

  let state = loadState();
  let lastNotice = "Choose a Bengali Festival Mode or begin Panchopachara worship below.";

  const render = () => {
    const resolvedFestivalId = state.activeFestivalId === "auto" ? detectSeasonalFestivalId() : state.activeFestivalId;
    const fest = FESTIVAL_PUJA_MODES.find((f) => f.id === resolvedFestivalId) || FESTIVAL_PUJA_MODES[0];

    const doneCount = Object.values(state.todaySteps).filter(Boolean).length;
    const allDone = doneCount === 5;
    const diyaLit = state.todaySteps.diya;
    const flowersDone = state.todaySteps.pushpanjali;
    const dhunoDone = state.todaySteps.dhuno;
    const naivedyaDone = state.todaySteps.naivedya;

    root.innerHTML = `
      <!-- Bengali Panchang & Festival Puja Mode Switcher -->
      <div class="card" style="padding:16px 18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div>
            <span class="card-tag" style="margin:0 6px 0 0;">Bengali Panchang &amp; Festival Mode</span>
            <strong style="color:var(--burgundy);">${fest.bengaliTithi}</strong>
          </div>
          <button type="button" class="btn btn-gold btn-sm" id="fest-play-audio-btn">
            ▶ Play ${fest.recommendedAudioLabel}
          </button>
        </div>
        <div class="filter-bar" style="justify-content:flex-start; margin:0;">
          <button type="button" class="pill-btn ${state.activeFestivalId === "auto" ? "active" : ""}" data-fest-mode="auto">🗓️ Auto Panchang</button>
          ${FESTIVAL_PUJA_MODES.map(
            (f) => `<button type="button" class="pill-btn ${state.activeFestivalId === f.id ? "active" : ""}" data-fest-mode="${f.id}">${f.label}</button>`
          ).join("")}
        </div>
        <p style="font-size:0.86rem; color:var(--text-secondary); margin:10px 0 0;">
          <strong>Festival Focus:</strong> ${fest.note} &nbsp;•&nbsp; <em>Mantra: ${fest.mantra}</em>
        </p>
      </div>

      <div class="seva-hud">
        <div>
          <span class="card-tag" style="margin:0 6px 0 0;">${getRankTitle(state.blissPoints)}</span>
          <strong>Seva Bliss Points: ${state.blissPoints}</strong>
        </div>
        <div style="font-size:0.9rem; color:var(--text-secondary);">
          Today's Panchopachara: <strong>${doneCount} / 5</strong> &nbsp;•&nbsp;
          Pujas: <strong>${state.totalPujas}</strong> &nbsp;•&nbsp;
          Streak: <strong>${state.streakDays} day${state.streakDays === 1 ? "" : "s"}</strong>
        </div>
      </div>

      <div class="puja-sanctuary-grid">
        <div class="puja-altar-stage" style="background:${fest.bgGradient}; border-color:${fest.accent};">
          <div class="puja-petal-layer" id="puja-petal-layer"></div>
          <p style="font-size:0.75rem; letter-spacing:0.16em; text-transform:uppercase; color:${fest.accent}; margin:0 0 8px;">
            ${fest.label} • Interactive Altar
          </p>

          <svg viewBox="0 0 360 235" width="100%" style="max-width:390px; margin:0 auto; display:block;" role="img" aria-label="Interactive Temple Altar">
            <g id="svg-puja-bell" style="cursor:pointer;">
              <line x1="180" y1="0" x2="180" y2="26" stroke="${fest.accent}" stroke-width="2" />
              <path d="M167 44 C167 28, 193 28, 193 44 L198 52 L162 52 Z" fill="${fest.accent}" stroke="#8C621F" stroke-width="1.2" />
              <circle cx="180" cy="54" r="3.5" fill="#FAF7F2" />
            </g>

            <circle cx="180" cy="112" r="56" fill="rgba(255,255,255,${diyaLit ? "0.14" : "0.05"})" stroke="${fest.accent}" stroke-width="1.3" />
            <polygon points="180,68 214,132 146,132" fill="none" stroke="${fest.accent}" stroke-width="1.4" opacity="0.82" />
            <polygon points="180,154 214,90 146,90" fill="none" stroke="${fest.accent}" stroke-width="1.4" opacity="0.82" />
            <text x="180" y="121" text-anchor="middle" fill="#FAF7F2" font-size="25" font-family="serif">${fest.emblem}</text>

            <rect x="40" y="182" width="280" height="20" rx="6" fill="rgba(0,0,0,0.35)" stroke="${fest.accent}" stroke-width="1.5" />

            <g opacity="${dhunoDone ? "1" : "0.25"}">
              <path d="M72 182 L88 182 L84 170 L76 170 Z" fill="${fest.accent}" />
              ${dhunoDone ? `<path d="M80 166 Q72 152 82 138 T80 112" fill="none" stroke="#FFF3B0" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.85" />` : ""}
            </g>

            <g transform="translate(154,158)">
              <path d="M4 18 C8 28, 44 28, 48 18 Z" fill="${fest.accent}" stroke="#FFF7E2" stroke-width="1" />
              ${
                diyaLit
                  ? `<ellipse cx="26" cy="4" rx="16" ry="16" fill="rgba(242,159,5,0.3)" />
                     <path d="M26 -8 C32 2, 34 10, 26 17 C18 10, 20 2, 26 -8 Z" fill="#F29F05" />
                     <path d="M26 -1 C29 5, 30 10, 26 15 C22 10, 23 5, 26 -1 Z" fill="#FFF7C2" />`
                  : `<path d="M26 8 C28 11, 28 14, 26 16 C24 14, 24 11, 26 8 Z" fill="#7D5C54" />`
              }
            </g>

            <g opacity="${flowersDone ? "1" : "0.22"}">
              <text x="118" y="177" font-size="18">${fest.flowerEmoji[0]}</text>
              <text x="218" y="177" font-size="18">${fest.flowerEmoji[1]}</text>
            </g>

            <g opacity="${naivedyaDone ? "1" : "0.25"}">
              <ellipse cx="282" cy="178" rx="22" ry="5" fill="${fest.accent}" />
              <circle cx="276" cy="174" r="5" fill="#FFF7E2" />
              <circle cx="287" cy="173" r="5" fill="#D96B27" />
            </g>
          </svg>

          <p style="margin:10px 0 0; font-family:var(--font-serif); font-size:1.12rem; color:#F6E8CC;">
            ${allDone ? "Panchopachara Complete — Sarva Mangala Mangalye! ✨" : "Tap any offering to worship calmly"}
          </p>
        </div>

        <div style="display:grid; gap:14px;">
          <div class="seva-actions-grid">
            ${SEVA_STEPS.map((s) => {
              const isDone = state.todaySteps[s.key];
              return `
                <button type="button" class="seva-action-btn ${isDone ? "done" : ""}" data-seva-step="${s.key}">
                  <span style="font-size:1.35rem;">${s.icon} ${isDone ? "✓" : ""}</span>
                  <strong style="font-size:0.93rem;">${s.title}</strong>
                  <small style="color:var(--text-muted);">+${s.points} Seva Points</small>
                </button>`;
            }).join("")}

            <button type="button" class="seva-action-btn" id="puja-reset-altar-btn">
              <span style="font-size:1.35rem;">🔄</span>
              <strong style="font-size:0.93rem;">Begin New Puja Round</strong>
              <small style="color:var(--text-muted);">Reset today's altar items</small>
            </button>
          </div>

          <div class="notice-box" style="margin:0;">
            <strong>Altar Reflection:</strong> <span id="puja-feedback-msg">${lastNotice}</span>
          </div>

          <div class="card" style="padding:16px;">
            <strong style="display:block; margin-bottom:8px;">Daily Seva Sankalpa</strong>
            <div style="display:grid; gap:6px;">
              ${SEVA_PLEDGE_OPTIONS.map((p, idx) => {
                const checked = state.pledges.includes(idx);
                return `
                  <label style="display:flex; gap:8px; align-items:flex-start; font-size:0.86rem; cursor:pointer;">
                    <input type="checkbox" data-seva-pledge="${idx}" ${checked ? "checked" : ""} />
                    <span>${p}</span>
                  </label>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-fest-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFestivalId = btn.dataset.festMode;
        lastNotice = "Altar mode updated for the selected Bengali Panchang festival.";
        saveState(state);
        render();
      });
    });

    root.querySelector("#fest-play-audio-btn")?.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("cd:play-track", { detail: { trackId: fest.recommendedAudioId } }));
      lastNotice = `Playing ${fest.recommendedAudioLabel} in the Meditation Audio Player.`;
      const fb = document.getElementById("puja-feedback-msg");
      if (fb) fb.textContent = lastNotice;
    });

    root.querySelector("#svg-puja-bell")?.addEventListener("click", () => triggerStep("bell", fest));
    root.querySelectorAll("[data-seva-step]").forEach((btn) => {
      btn.addEventListener("click", () => triggerStep(btn.dataset.sevaStep, fest));
    });

    root.querySelector("#puja-reset-altar-btn")?.addEventListener("click", () => {
      state.todaySteps = { ...DEFAULT_STATE.todaySteps };
      lastNotice = "Altar cleared softly. Offer Diya, Bell, Pushpanjali, Dhuno, and Naivedya whenever ready.";
      saveState(state);
      render();
    });

    root.querySelectorAll("[data-seva-pledge]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.dataset.sevaPledge);
        if (cb.checked && !state.pledges.includes(idx)) {
          state.pledges.push(idx);
          state.blissPoints += 15;
          lastNotice = "Seva Sankalpa noted (+15 Bliss Points).";
        } else if (!cb.checked) {
          state.pledges = state.pledges.filter((x) => x !== idx);
        }
        saveState(state);
        render();
      });
    });
  };

  function triggerStep(key, fest) {
    const step = SEVA_STEPS.find((s) => s.key === key);
    if (!step) return;
    const today = new Date().toISOString().slice(0, 10);
    if (key === "bell") playTempleBellSound();

    const wasDone = state.todaySteps[key];
    state.todaySteps[key] = true;
    lastNotice = step.message;

    if (!wasDone) {
      state.blissPoints += step.points;
      const doneNow = Object.values(state.todaySteps).filter(Boolean).length;
      if (doneNow === 5) {
        state.totalPujas += 1;
        state.blissPoints += 40;
        if (state.lastPujaDate !== today) {
          state.streakDays += 1;
          state.lastPujaDate = today;
        }
        lastNotice = "Full Panchopachara Puja complete! (+40 Completion Bonus).";
      }
      saveState(state);
    }

    render();
    if (key === "bell") document.getElementById("svg-puja-bell")?.classList.add("puja-bell-ringing");
    if (key === "pushpanjali") spawnFallingPetals(document.getElementById("puja-petal-layer"), fest.flowerEmoji);
  }

  render();
}
