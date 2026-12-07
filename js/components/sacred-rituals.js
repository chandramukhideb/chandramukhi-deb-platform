/**
 * INTERACTIVE SACRED RITUALS & WEB AUDIO TANPURA DRONE
 * Pure Web Audio API synthesis (zero external MP3 bloat, instant loading).
 */
import { DAILY_REFLECTIONS } from "../data/spirituality.js";

let audioCtx = null;
let droneNodes = null;
let isTanpuraOn = false;
let reflectionIndex = 0;

function playGentleChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, now);
    osc.frequency.exponentialRampToValueAtTime(524, now + 1.4);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.65);
  } catch {
    // Ignore autoplay blocks gracefully
  }
}

export function toggleTanpuraDrone(buttonEl) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;

  if (!isTanpuraOn) {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 1.2);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 540;

    // Classic Sa (C#3 ~138.59Hz), Pa (~207.65Hz), upper Sa (~277.18Hz)
    const freqs = [138.59, 207.65, 277.18];
    const oscs = freqs.map((f, idx) => {
      const o = audioCtx.createOscillator();
      o.type = idx === 1 ? "triangle" : "sawtooth";
      o.frequency.value = f;
      const g = audioCtx.createGain();
      g.gain.value = idx === 0 ? 0.45 : 0.28;
      o.connect(g);
      g.connect(filter);
      o.start();
      return o;
    });

    filter.connect(master);
    master.connect(audioCtx.destination);
    droneNodes = { oscs, master };
    isTanpuraOn = true;
    buttonEl?.classList.add("is-playing");
    buttonEl?.setAttribute("aria-pressed", "true");
  } else {
    if (droneNodes) {
      const now = audioCtx.currentTime;
      droneNodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      const oldOscs = droneNodes.oscs;
      setTimeout(() => oldOscs.forEach((o) => { try { o.stop(); } catch {} }), 650);
      droneNodes = null;
    }
    isTanpuraOn = false;
    buttonEl?.classList.remove("is-playing");
    buttonEl?.setAttribute("aria-pressed", "false");
  }
}

export function initSacredRituals() {
  const diyaBtn = document.getElementById("diya-btn");
  const diyaStatus = document.getElementById("diya-status");
  const quoteEl = document.getElementById("daily-reflection-quote");
  const themeEl = document.getElementById("daily-reflection-theme");
  const nextQuoteBtn = document.getElementById("next-reflection-btn");
  const tanpuraBtn = document.getElementById("tanpura-toggle-btn");

  const renderReflection = () => {
    const item = DAILY_REFLECTIONS[reflectionIndex % DAILY_REFLECTIONS.length];
    if (quoteEl) quoteEl.textContent = `“${item.quote}”`;
    if (themeEl) themeEl.textContent = item.theme;
  };
  renderReflection();

  if (diyaBtn && diyaStatus) {
    const savedLit = sessionStorage.getItem("cd_diya_lit") === "1";
    if (savedLit) {
      diyaBtn.classList.add("lit");
      diyaBtn.setAttribute("aria-pressed", "true");
      diyaStatus.setAttribute("data-i18n", "diya_prompt_on");
    }

    diyaBtn.addEventListener("click", () => {
      const nowLit = !diyaBtn.classList.toggle("lit") ? false : true;
      diyaBtn.setAttribute("aria-pressed", String(nowLit));
      sessionStorage.setItem("cd_diya_lit", nowLit ? "1" : "0");
      if (nowLit) {
        playGentleChime();
        diyaStatus.textContent = "Diya Lit — May clarity & grace illuminate your day";
      } else {
        diyaStatus.textContent = "Light a Sacred Diya";
      }
    });
  }

  nextQuoteBtn?.addEventListener("click", () => {
    reflectionIndex = (reflectionIndex + 1) % DAILY_REFLECTIONS.length;
    renderReflection();
  });

  tanpuraBtn?.addEventListener("click", () => toggleTanpuraDrone(tanpuraBtn));
}
