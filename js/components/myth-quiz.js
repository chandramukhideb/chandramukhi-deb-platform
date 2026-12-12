/**
 * INTERACTIVE 3D FLIP CARDS & QUIZ:
 * "Sacred Truths vs Common Misconceptions"
 * Exploring Shakti, Bhakti Bhavas, Solah Shringar, and Rational Spirituality playfully.
 */

const MYTH_ITEMS = [
  {
    icon: "🪷",
    myth: "External traditional attire (saree, alta, sindoor) automatically defines someone's gender identity or social label.",
    truth: "One person can hold many expressions. External aesthetics, devotional mood, and personal identity are distinct and deserve quiet respect without forced labels."
  },
  {
    icon: "🧠",
    myth: "True spiritual devotion requires abandoning logic, science, and rational questioning.",
    truth: "Upanishadic and Gita traditions actively encourage Viveka (discernment) and Tarka (honest questioning). Devotion and clarity strengthen each other."
  },
  {
    icon: "🔱",
    myth: "Kali and Durga worship is purely about fear or rigid superstition.",
    truth: "In Shakta philosophy (Devi Bhagavata & Markandeya Purana), Maa Durga and Maa Kali symbolize fearless protection, wisdom, time, and compassionate motherhood."
  },
  {
    icon: "🪔",
    myth: "Spiritual sadhana only happens inside big temples with expensive rituals.",
    truth: "Cooking simple Naivedya, sweeping a room calmly, lighting one diya, or offering sincere Pushpanjali at home is complete Karma & Bhakti Seva."
  },
  {
    icon: "🦚",
    myth: "Sakhi or Dasi bhava in Bhakti is weakness or escapism.",
    truth: "Classical Bhakti literature (Radha-Krishna & Ramakrishna traditions) treats Bhavas as disciplined emotional refinement—turning ego into tenderness and humility."
  },
  {
    icon: "✨",
    myth: "Beauty and Solah Shringar are mere vanity unrelated to spiritual life.",
    truth: "When offered mindfully as Sringar Sadhana, adornment becomes poetry, gratitude, and celebration of the Divine Feminine without diminishing inner worth."
  }
];

export function initMythQuiz() {
  const root = document.getElementById("myth-quiz-root");
  if (!root) return;

  let mode = "cards";
  let quizOrder = [];
  let qIndex = 0;
  let score = 0;

  const startQuiz = () => {
    quizOrder = [];
    MYTH_ITEMS.forEach((m) => {
      quizOrder.push({ text: m.myth, isMyth: true, explain: `Misconception! ${m.truth}` });
      quizOrder.push({ text: m.truth, isMyth: false, explain: `True! ${m.truth}` });
    });
    for (let i = quizOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [quizOrder[i], quizOrder[j]] = [quizOrder[j], quizOrder[i]];
    }
    quizOrder = quizOrder.slice(0, 6);
    qIndex = 0;
    score = 0;
    render();
  };

  const render = () => {
    root.innerHTML = `
      <div class="filter-bar" style="margin-bottom:18px;">
        <button type="button" class="pill-btn ${mode === "cards" ? "active" : ""}" data-mq-mode="cards">🃏 3D Flip Cards (${MYTH_ITEMS.length})</button>
        <button type="button" class="pill-btn ${mode === "quiz" ? "active" : ""}" data-mq-mode="quiz">🎯 Play Truth Quiz</button>
      </div>
      <div id="mq-stage"></div>
    `;

    const stage = document.getElementById("mq-stage");
    if (mode === "cards") {
      stage.innerHTML = `
        <div class="cd-flip-grid">
          ${MYTH_ITEMS.map(
            (m, i) => `
            <div class="cd-flip" data-flip-idx="${i}">
              <div class="cd-flip-in">
                <div class="cd-flip-face cd-flip-front">
                  <span style="font-size:1.8rem;">${m.icon}</span>
                  <span class="card-tag" style="background:#FDEAE6; color:#9E251F; margin:0;">Common Misconception</span>
                  <p style="font-weight:600; flex:1; margin:4px 0;">“${m.myth}”</p>
                  <button type="button" class="btn btn-primary btn-sm" data-flip-btn>See Deeper Truth ↻</button>
                </div>
                <div class="cd-flip-face cd-flip-back">
                  <span style="font-size:1.8rem;">✅</span>
                  <span class="card-tag" style="background:#E3F5EA; color:#14683A; margin:0;">Thoughtful Truth</span>
                  <p style="flex:1; margin:4px 0;">${m.truth}</p>
                  <button type="button" class="btn btn-outline btn-sm" data-flip-btn>↺ Flip Back</button>
                </div>
              </div>
            </div>`
          ).join("")}
        </div>
      `;
      stage.querySelectorAll("[data-flip-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.closest(".cd-flip")?.classList.toggle("flipped");
        });
      });
    } else {
      if (!quizOrder.length) {
        startQuiz();
        return;
      }
      if (qIndex >= quizOrder.length) {
        stage.innerHTML = `
          <div class="cd-quiz-box" style="text-align:center;">
            <span class="card-tag">Quiz Complete</span>
            <h2 style="font-size:2.4rem; color:var(--burgundy); margin:6px 0;">${score} / ${quizOrder.length}</h2>
            <p class="lead">${score >= 5 ? "Wonderful clarity! You embrace both devotion and thoughtful reason." : "Great reflection! Flip the cards to explore each perspective."}</p>
            <button type="button" class="btn btn-primary btn-sm" id="mq-restart">↻ Play Again</button>
          </div>
        `;
        document.getElementById("mq-restart")?.addEventListener("click", startQuiz);
        return;
      }
      const cur = quizOrder[qIndex];
      stage.innerHTML = `
        <div class="cd-quiz-box">
          <div style="display:flex; justify-content:space-between; font-size:0.84rem; color:var(--text-muted); margin-bottom:10px;">
            <span>Question ${qIndex + 1} of ${quizOrder.length}</span>
            <span>Score: <strong>${score}</strong></span>
          </div>
          <h3 style="margin-bottom:14px;">“${cur.text}”</h3>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
            <button type="button" class="btn btn-outline" data-mq-ans="myth">❌ Misconception</button>
            <button type="button" class="btn btn-outline" data-mq-ans="truth">✅ True</button>
          </div>
          <div id="mq-feedback" style="margin-top:14px;"></div>
        </div>
      `;
      stage.querySelectorAll("[data-mq-ans]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const pickedMyth = btn.dataset.mqAns === "myth";
          const correct = pickedMyth === cur.isMyth;
          if (correct) score += 1;
          stage.querySelectorAll("[data-mq-ans]").forEach((b) => (b.disabled = true));
          const fb = document.getElementById("mq-feedback");
          fb.innerHTML = `
            <div class="notice-box" style="margin-bottom:10px;">
              <strong>${correct ? "🎉 Spot on!" : "💭 Reflection:"}</strong> ${cur.explain}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="mq-next">${qIndex + 1 >= quizOrder.length ? "See Score →" : "Next Question →"}</button>
          `;
          document.getElementById("mq-next")?.addEventListener("click", () => {
            qIndex += 1;
            render();
          });
        });
      });
    }

    root.querySelectorAll("[data-mq-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mqMode;
        if (mode === "quiz") startQuiz();
        else render();
      });
    });
  };

  render();
}
