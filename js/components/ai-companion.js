/**
 * CONVERSE WITH CHANDRAMUKHI — AI REFLECTION DRAWER
 * Connects to Cloudflare Worker (/api/chat) when configured;
 * uses thoughtful local guided reflection in preview mode.
 */
import { CHANDRAMUKHI_SYSTEM_PROMPT, generateLocalReflection } from "../data/chandramukhi-persona.js";

const chatHistory = [];

export function initAICompanion(getConfig) {
  const fab = document.getElementById("ai-fab-btn");
  const heroTrigger = document.getElementById("hero-ai-btn");
  const convTrigger = document.getElementById("conv-ai-btn");
  const drawer = document.getElementById("ai-drawer");
  const closeBtn = document.getElementById("ai-close-btn");
  const messagesEl = document.getElementById("ai-messages");
  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const modeBadge = document.getElementById("ai-mode-badge");
  const suggestionsEl = document.getElementById("ai-suggestions");

  if (!drawer || !messagesEl || !form || !input) return;

  const updateBadge = () => {
    const workerUrl = getConfig()?.integrations?.cloudflareWorkerUrl;
    if (modeBadge) {
      modeBadge.textContent = workerUrl ? "Live AI via Cloudflare" : "Guided Reflection Mode";
    }
  };
  updateBadge();

  const appendBubble = (role, text) => {
    const div = document.createElement("div");
    div.className = `ai-bubble ${role}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  if (messagesEl.children.length === 0) {
    appendBubble(
      "bot",
      "Namaste. I am the Chandramukhi AI Reflection Guide—shaped by Chandramukhi Deb's thoughts on Shakti devotion, Bengali heritage, Sringar, and rational spirituality. What is on your heart today?"
    );
  }

  const toggleDrawer = (forceOpen) => {
    updateBadge();
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
    drawer.classList.toggle("open", shouldOpen);
    drawer.setAttribute("aria-hidden", String(!shouldOpen));
    if (shouldOpen) input.focus();
  };

  fab?.addEventListener("click", () => toggleDrawer());
  heroTrigger?.addEventListener("click", () => toggleDrawer(true));
  convTrigger?.addEventListener("click", () => toggleDrawer(true));
  closeBtn?.addEventListener("click", () => toggleDrawer(false));

  suggestionsEl?.addEventListener("click", (e) => {
    const chip = e.target.closest(".ai-chip");
    if (!chip) return;
    input.value = chip.dataset.prompt || chip.textContent;
    form.requestSubmit();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    appendBubble("user", text);
    chatHistory.push({ role: "user", content: text });

    const workerUrl = getConfig()?.integrations?.cloudflareWorkerUrl?.replace(/\/$/, "");
    let reply = "";

    if (workerUrl) {
      try {
        const res = await fetch(`${workerUrl}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemPrompt: CHANDRAMUKHI_SYSTEM_PROMPT,
            messages: chatHistory.slice(-8)
          })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        reply = data.reply || generateLocalReflection(text);
      } catch {
        reply = `${generateLocalReflection(text)}\n\n(Live AI worker could not be reached right now, so a guided reflection was provided.)`;
      }
    } else {
      reply = generateLocalReflection(text);
    }

    chatHistory.push({ role: "assistant", content: reply });
    appendBubble("bot", reply);
  });
}
