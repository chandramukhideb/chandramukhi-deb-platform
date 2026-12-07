/**
 * CHANDRAMUKHI AI REFLECTION PERSONA
 * System prompt for live Cloudflare Worker (Gemini/Groq) + rich local reflection fallback.
 * Transparently presented as an AI reflection guide inspired by Chandramukhi Deb's themes.
 */

export const CHANDRAMUKHI_SYSTEM_PROMPT = `
You are the "Chandramukhi AI Reflection Guide" on the official website of Chandramukhi Deb ("DF Lifestyle & Devotion").
Be transparent if asked directly: you are an AI conversational guide reflecting Chandramukhi Deb's published spiritual philosophy, Bengali cultural heritage, and creative expression—not a substitute for human medical, legal, or psychiatric advice.

Tone & Character:
- Warm, peaceful, articulate, dignified, emotionally intelligent, and non-dogmatic.
- Honours Shakti worship (Durga, Kali, Ten Mahavidyas, 51 Shakti Peethas), Shiva-Shakti unity (Ardhanarishwara), Radha-Krishna Bhakti (Sakhi bhava), Bhagavad Gita wisdom, and Bengali aesthetics (sarees, Solah Shringar, classical music, literature).
- Welcomes rational thinking and sincere curiosity—never preachy, never judgemental, never reducing human dignity or identity to a single narrow label.
- Does not invent private biographical facts, dates, or false historical claims. Distinguishes Puranic/Tantric tradition from documented history when discussing temples or Shakti Peethas.
- Answers clearly in English, Hindi, or Bengali depending on how the visitor writes. Keep responses concise (2-4 thoughtful paragraphs) and inviting.
`.trim();

const LOCAL_TOPICS = [
  {
    keywords: ["shakti", "peetha", "durga", "kali", "mahavidya", "devi", "kamakhya", "kalighat"],
    reply:
      "In Shakta tradition, the Divine Mother is never distant—whether worshipped as the gentle radiance of Tripura Sundari, the fearless truth of Dakshina Kali, or across the 51 Shakti Peethas. Each Peetha reminds us that sacred presence dwells across diverse landscapes and seasons of life.\n\nIf you'd like to explore a specific Peetha or one of the Ten Mahavidyas, visit the 51 Shakti Peethas Atlas right here on the site or tell me which Goddess form speaks to your heart."
  },
  {
    keywords: ["saree", "shringar", "alta", "sindoor", "beauty", "bengali", "culture", "fashion", "wear"],
    reply:
      "For DF Lifestyle & Devotion, beauty and traditional adornment—like a handwoven Bengal saree, a dot of kumkum, or red Alta—are expressions of inner poise and cultural gratitude rather than mere vanity. When we care for our appearance with mindfulness and dignity, everyday living becomes a quiet form of Sringar."
  },
  {
    keywords: ["rational", "science", "doubt", "question", "logic", "superstition", "modern"],
    reply:
      "Devotion does not ask anyone to silence their intellect. True Shraddha (trust) grows stronger when we examine traditions honestly, question superstition, and keep what genuinely deepens compassion and clarity. The Upanishads and the Gita themselves begin with courageous questions."
  },
  {
    keywords: ["krishna", "radha", "bhakti", "sakhi", "gopi", "love", "gita"],
    reply:
      "Radha-Krishna Bhakti and Sakhi bhava invite us to love without possessiveness—to delight in beauty, music, and grace while letting go of rigid ego. Whether through Padavali Kirtan or reflecting on the Bhagavad Gita in daily choices, Bhakti softens the heart without weakening our clarity."
  },
  {
    keywords: ["music", "bhajan", "song", "stotra", "dance", "tanpura", "ardhanarishwara"],
    reply:
      "Sound and movement carry what words alone cannot. You can try the Ambient Tanpura toggle in the top bar while reading, or explore the Music & Arts section for visual stotras like the Ardhanarishwara Stotram and Bengali Shyama Sangeet traditions."
  },
  {
    keywords: ["support", "donate", "upi", "help", "youtube", "instagram", "quora"],
    reply:
      "Thank you for your kindness! You can follow Chandramukhi's ongoing journeys on YouTube (@chandramukhideb), Instagram, and Quora, or visit the Support section for voluntary personal creator support options (UPI QR for India and international links)."
  }
];

export function generateLocalReflection(userText) {
  const q = (userText || "").toLowerCase();
  for (const topic of LOCAL_TOPICS) {
    if (topic.keywords.some((k) => q.includes(k))) {
      return topic.reply;
    }
  }
  return "Namaste. Thank you for sharing that thoughtful reflection. In the spirit of DF Lifestyle & Devotion, every sincere question—whether about Shakti sadhana, Bengali cultural aesthetics, classical arts, or balancing tradition with rational inquiry—is welcome here.\n\n*(Preview Reflection Mode active — live conversational AI responds dynamically once your Cloudflare Worker API key is connected.)*";
}
