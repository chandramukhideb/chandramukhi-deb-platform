/**
 * PERSISTENT AUTOPLAY SPIRITUAL MUSIC PLAYER & SOOTHING MEDITATION AUDIO LIBRARY
 *
 * Features:
 * - Plays Chandramukhi's uploaded Bansuri & Santoor Meditation MP3 (assets/audio/sacred-flute-meditation.mp3)
 * - Attempts gentle autoplay on page load; if browser policy blocks unmuted autoplay,
 *   arms a polite one-time pointer/key resume and shows a clear clickable prompt.
 * - Includes built-in offline Web Audio API meditation soundscapes (Tanpura, Singing Bowl, Raga Yaman, Temple Chimes).
 */
import { MEDITATION_AUDIO_LIBRARY } from "../data/scriptures-techniques.js";

const PREF_KEY = "cd_audio_prefs_v1";

function loadPrefs() {
  try {
    return {
      trackId: MEDITATION_AUDIO_LIBRARY[0].id,
      userPaused: false,
      volume: 0.65,
      loop: true,
      minimized: false,
      ...JSON.parse(localStorage.getItem(PREF_KEY) || "{}")
    };
  } catch {
    return {
      trackId: MEDITATION_AUDIO_LIBRARY[0].id,
      userPaused: false,
      volume: 0.65,
      loop: true,
      minimized: false
    };
  }
}

function savePrefs(p) {
  localStorage.setItem(PREF_KEY, JSON.stringify(p));
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function initMusicPlayer() {
  const libraryEl = document.getElementById("meditation-library-grid");
  const filterEl = document.getElementById("meditation-library-filters");

  let prefs = loadPrefs();
  let currentTrack = MEDITATION_AUDIO_LIBRARY.find((t) => t.id === prefs.trackId) || MEDITATION_AUDIO_LIBRARY[0];
  let isPlaying = false;
  let awaitingInteraction = false;

  const audioEl = new Audio();
  audioEl.preload = "metadata";
  audioEl.loop = prefs.loop;
  audioEl.volume = prefs.volume;

  let synthCtx = null;
  let synthCleanup = null;

  function stopSynth() {
    if (synthCleanup) {
      try { synthCleanup(); } catch {}
      synthCleanup = null;
    }
  }

  function startSynth(mode) {
    stopSynth();
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    if (!synthCtx) synthCtx = new Ctx();
    if (synthCtx.state === "suspended") synthCtx.resume();

    const master = synthCtx.createGain();
    master.gain.setValueAtTime(0.001, synthCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.02, prefs.volume * 0.14), synthCtx.currentTime + 1.0);
    master.connect(synthCtx.destination);

    const activeOscs = [];
    const intervals = [];

    if (mode === "synth-tanpura" || mode === "synth-temple") {
      const freqs = mode === "synth-tanpura" ? [136.1, 204.15, 272.2] : [146.83, 220, 293.66];
      const filter = synthCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 520;
      filter.connect(master);

      freqs.forEach((f, idx) => {
        const o = synthCtx.createOscillator();
        o.type = idx === 1 ? "triangle" : "sawtooth";
        o.frequency.value = f;
        const g = synthCtx.createGain();
        g.gain.value = idx === 0 ? 0.45 : 0.25;
        o.connect(g);
        g.connect(filter);
        o.start();
        activeOscs.push(o);
      });
    }

    if (mode === "synth-bowl" || mode === "synth-temple") {
      const chime = () => {
        if (!synthCtx) return;
        const now = synthCtx.currentTime;
        const base = mode === "synth-bowl" ? 256 : 528;
        [base, base * 2.02].forEach((f, idx) => {
          const o = synthCtx.createOscillator();
          const g = synthCtx.createGain();
          o.type = "sine";
          o.frequency.value = f;
          g.gain.setValueAtTime(0.001, now);
          g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.35 : 0.14, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 4.8);
          o.connect(g);
          g.connect(master);
          o.start(now);
          o.stop(now + 5.0);
        });
      };
      chime();
      intervals.push(setInterval(chime, mode === "synth-bowl" ? 6000 : 8000));
    }

    if (mode === "synth-raga") {
      // Soft evening Raga Yaman note contour (Sa Re Ga Ma# Pa Dha Ni)
      const notes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 392.0, 329.63, 293.66];
      let step = 0;
      const playNote = () => {
        if (!synthCtx) return;
        const now = synthCtx.currentTime;
        const o = synthCtx.createOscillator();
        const g = synthCtx.createGain();
        o.type = "triangle";
        o.frequency.value = notes[step % notes.length];
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.28, now + 0.45);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);
        o.connect(g);
        g.connect(master);
        o.start(now);
        o.stop(now + 3.3);
        step += 1;
      };
      playNote();
      intervals.push(setInterval(playNote, 3200));
    }

    synthCleanup = () => {
      intervals.forEach(clearInterval);
      activeOscs.forEach((o) => { try { o.stop(); } catch {} });
      try { master.disconnect(); } catch {}
    };
    return true;
  }

  // Build floating player dock
  const dock = document.createElement("aside");
  dock.id = "sacred-audio-dock";
  dock.className = `sacred-audio-dock${prefs.minimized ? " minimized" : ""}`;
  dock.setAttribute("aria-label", "Spiritual Music & Meditation Player");
  document.body.appendChild(dock);

  function renderDock() {
    if (prefs.minimized) {
      dock.className = "sacred-audio-dock minimized";
      dock.innerHTML = `
        <div class="audio-dock-top">
          <button type="button" class="audio-mini-btn active" id="audio-play-btn">${isPlaying ? "⏸ Playing" : "▶ Play Music"}</button>
          <span style="font-size:0.78rem; color:var(--gold-light); max-width:130px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${currentTrack.title}</span>
          <button type="button" class="audio-mini-btn" id="audio-expand-btn" title="Expand music player">⤢</button>
        </div>
      `;
    } else {
      dock.className = "sacred-audio-dock";
      const curTime = currentTrack.mode === "mp3" ? fmtTime(audioEl.currentTime) : "Ambient";
      const durTime = currentTrack.mode === "mp3" ? (audioEl.duration ? fmtTime(audioEl.duration) : currentTrack.durationLabel) : "∞ Loop";
      const pct = currentTrack.mode === "mp3" && audioEl.duration ? Math.round((audioEl.currentTime / audioEl.duration) * 100) : 100;

      dock.innerHTML = `
        <div class="audio-dock-top">
          <div style="min-width:0;">
            <div style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.12em; color:var(--gold-light);">
              ${awaitingInteraction ? "Tap ▶ or page to start soothing music" : "Sanctuary Meditation Audio"}
            </div>
            <strong style="font-size:0.88rem; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              🪷 ${currentTrack.title}
            </strong>
          </div>
          <button type="button" class="audio-mini-btn" id="audio-min-btn" title="Minimize player">—</button>
        </div>

        <div class="audio-seek-row">
          <span id="audio-time-cur">${curTime}</span>
          <input id="audio-seek-slider" type="range" min="0" max="100" value="${pct}" ${currentTrack.mode === "mp3" ? "" : "disabled"} aria-label="Seek track position" />
          <span id="audio-time-dur">${durTime}</span>
        </div>

        <div class="audio-controls-row">
          <button type="button" class="audio-mini-btn" id="audio-prev-btn" aria-label="Previous track">⏮</button>
          <button type="button" class="audio-mini-btn active" id="audio-play-btn">${isPlaying ? "⏸ Pause" : "▶ Play"}</button>
          <button type="button" class="audio-mini-btn" id="audio-next-btn" aria-label="Next track">⏭</button>
          <button type="button" class="audio-mini-btn ${prefs.loop ? "active" : ""}" id="audio-loop-btn" title="Loop track">🔁</button>
          <input id="audio-vol-slider" type="range" min="0" max="1" step="0.05" value="${prefs.volume}" style="width:62px; accent-color:var(--gold-light);" aria-label="Volume" />
          <a href="#music-arts" class="audio-mini-btn" style="text-decoration:none;" title="Open Music Library">Library</a>
        </div>
      `;
    }

    dock.querySelector("#audio-play-btn")?.addEventListener("click", () => {
      if (isPlaying) pausePlayback(true);
      else startPlayback();
    });
    dock.querySelector("#audio-prev-btn")?.addEventListener("click", () => stepTrack(-1));
    dock.querySelector("#audio-next-btn")?.addEventListener("click", () => stepTrack(1));
    dock.querySelector("#audio-loop-btn")?.addEventListener("click", () => {
      prefs.loop = !prefs.loop;
      audioEl.loop = prefs.loop;
      savePrefs(prefs);
      renderDock();
    });
    dock.querySelector("#audio-vol-slider")?.addEventListener("input", (e) => {
      prefs.volume = Number(e.target.value);
      audioEl.volume = prefs.volume;
      savePrefs(prefs);
      if (isPlaying && currentTrack.mode !== "mp3") startSynth(currentTrack.mode);
    });
    dock.querySelector("#audio-seek-slider")?.addEventListener("input", (e) => {
      if (currentTrack.mode === "mp3" && audioEl.duration) {
        audioEl.currentTime = (Number(e.target.value) / 100) * audioEl.duration;
      }
    });
    dock.querySelector("#audio-min-btn")?.addEventListener("click", () => {
      prefs.minimized = true;
      savePrefs(prefs);
      renderDock();
    });
    dock.querySelector("#audio-expand-btn")?.addEventListener("click", () => {
      prefs.minimized = false;
      savePrefs(prefs);
      renderDock();
    });
  }

  async function startPlayback() {
    prefs.userPaused = false;
    savePrefs(prefs);
    awaitingInteraction = false;

    if (currentTrack.mode === "mp3") {
      stopSynth();
      if (!audioEl.src.endsWith(currentTrack.src)) {
        audioEl.src = currentTrack.src;
      }
      audioEl.volume = prefs.volume;
      audioEl.loop = prefs.loop;
      try {
        await audioEl.play();
        isPlaying = true;
      } catch {
        isPlaying = false;
        awaitingInteraction = true;
      }
    } else {
      audioEl.pause();
      isPlaying = startSynth(currentTrack.mode);
      if (!isPlaying) awaitingInteraction = true;
    }

    renderDock();
    renderLibrary();
  }

  function pausePlayback(byUser = true) {
    if (byUser) {
      prefs.userPaused = true;
      savePrefs(prefs);
    }
    audioEl.pause();
    stopSynth();
    isPlaying = false;
    awaitingInteraction = false;
    renderDock();
    renderLibrary();
  }

  function selectTrack(trackId, autoplay = true) {
    const found = MEDITATION_AUDIO_LIBRARY.find((t) => t.id === trackId);
    if (!found) return;
    currentTrack = found;
    prefs.trackId = found.id;
    savePrefs(prefs);
    if (autoplay) startPlayback();
    else {
      renderDock();
      renderLibrary();
    }
  }

  function stepTrack(delta) {
    const idx = MEDITATION_AUDIO_LIBRARY.findIndex((t) => t.id === currentTrack.id);
    const nextIdx = (idx + delta + MEDITATION_AUDIO_LIBRARY.length) % MEDITATION_AUDIO_LIBRARY.length;
    selectTrack(MEDITATION_AUDIO_LIBRARY[nextIdx].id, true);
  }

  // Render full Spiritual & Meditation Music Library inside #music-arts
  let activeCategory = "All";

  function renderLibrary() {
    if (!libraryEl) return;
    const cats = ["All", ...new Set(MEDITATION_AUDIO_LIBRARY.map((t) => t.category))];
    if (filterEl) {
      filterEl.innerHTML = cats
        .map((c) => `<button type="button" class="pill-btn ${c === activeCategory ? "active" : ""}" data-audio-cat="${c}">${c}</button>`)
        .join("");
    }
    const items =
      activeCategory === "All"
        ? MEDITATION_AUDIO_LIBRARY
        : MEDITATION_AUDIO_LIBRARY.filter((t) => t.category === activeCategory);

    libraryEl.innerHTML = items
      .map((t) => {
        const active = t.id === currentTrack.id;
        return `
          <article class="card" style="${active ? "border-color:var(--gold); box-shadow:var(--shadow-gold);" : ""}">
            <span class="card-tag">${t.category} • ${t.durationLabel}</span>
            <h3>${t.title}</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary);">${t.subtitle}</p>
            <p>${t.description}</p>
            <div class="card-meta" style="display:flex; justify-content:space-between; align-items:center;">
              <small>${t.mode === "mp3" ? "HD Audio File" : "Live Ambient Soundscape"}</small>
              <button type="button" class="btn ${active && isPlaying ? "btn-gold" : "btn-primary"} btn-sm" data-play-track="${t.id}">
                ${active && isPlaying ? "⏸ Pause Track" : "▶ Play Calmly"}
              </button>
            </div>
          </article>`;
      })
      .join("");
  }

  filterEl?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-audio-cat]");
    if (!b) return;
    activeCategory = b.dataset.audioCat;
    renderLibrary();
  });

  libraryEl?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-play-track]");
    if (!b) return;
    const id = b.dataset.playTrack;
    if (id === currentTrack.id && isPlaying) pausePlayback(true);
    else selectTrack(id, true);
  });

  audioEl.addEventListener("timeupdate", () => {
    if (prefs.minimized || currentTrack.mode !== "mp3") return;
    const cur = dock.querySelector("#audio-time-cur");
    const dur = dock.querySelector("#audio-time-dur");
    const slider = dock.querySelector("#audio-seek-slider");
    if (cur) cur.textContent = fmtTime(audioEl.currentTime);
    if (dur && audioEl.duration) dur.textContent = fmtTime(audioEl.duration);
    if (slider && audioEl.duration) slider.value = String(Math.round((audioEl.currentTime / audioEl.duration) * 100));
  });

  audioEl.addEventListener("ended", () => {
    if (!prefs.loop) stepTrack(1);
  });

  window.addEventListener("cd:play-track", (e) => {
    if (e.detail?.trackId) selectTrack(e.detail.trackId, true);
  });

  renderDock();
  renderLibrary();

  // Attempt autoplay unless visitor explicitly paused before
  if (!prefs.userPaused) {
    startPlayback();
    const resumeOnce = () => {
      if (!isPlaying && !prefs.userPaused && awaitingInteraction) {
        startPlayback();
      }
      document.removeEventListener("pointerdown", resumeOnce);
      document.removeEventListener("keydown", resumeOnce);
    };
    document.addEventListener("pointerdown", resumeOnce, { passive: true });
    document.addEventListener("keydown", resumeOnce, { passive: true });
  }
}
