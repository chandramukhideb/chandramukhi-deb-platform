/**
 * CENTRAL PLATFORM CONFIGURATION — CHANDRAMUKHI DEB
 * Non-secret public settings. Sensitive keys (Supabase service_role, Gemini/Groq API keys,
 * Razorpay key_secret) NEVER belong in frontend code—store those only in Cloudflare Worker Secrets.
 */
export const DEFAULT_SITE_CONFIG = {
  brand: {
    ownerName: "Chandramukhi Deb",
    brandName: "DF Lifestyle & Devotion",
    tagline: "Where Devotion Meets Dignity, Heritage & Thoughtful Expression",
    bloggerUrl: "https://chandramukhideb.blogspot.com/",
    canonicalUrl: "https://chandramukhideb.blogspot.com/"
  },

  // Replace these with your live Cloudflare Worker & Supabase project values during deployment
  integrations: {
    supabaseUrl: "https://vgadvzkolmwqwjnaacat.supabase.co",
    supabaseAnonKey: "sb_publishable_EotUyJXq9aXxmloaCqhHnQ_8QapkoZV",
    cloudflareWorkerUrl: "https://chandramukhi-deb.chandramukhideb.workers.dev", // Live Cloudflare Worker URL
    bloggerJsonpOrigin: "https://chandramukhideb.blogspot.com"
  },

  languages: {
    defaultLang: "en",
    supported: ["en", "hi", "bn"],
    enableGoogleTranslateForOthers: true
  },

  // Central editable social media directory (editable from Admin Dashboard)
  socialLinks: [
    {
      id: "youtube",
      platform: "YouTube",
      handle: "@chandramukhideb",
      url: "https://www.youtube.com/@chandramukhideb",
      icon: "youtube",
      enabled: true
    },
    {
      id: "instagram",
      platform: "Instagram",
      handle: "@chandramukhideb",
      url: "https://www.instagram.com/chandramukhideb",
      icon: "instagram",
      enabled: true
    },
    {
      id: "quora",
      platform: "Quora",
      handle: "Divine Spiritual Awakening and Lifestyle",
      url: "https://www.quora.com/",
      icon: "quora",
      enabled: true
    },
    {
      id: "blogger",
      platform: "Blogger",
      handle: "chandramukhideb.blogspot.com",
      url: "https://chandramukhideb.blogspot.com/",
      icon: "book",
      enabled: true
    },
    {
      id: "facebook",
      platform: "Facebook",
      handle: "Coming Soon",
      url: "",
      icon: "facebook",
      enabled: false
    },
    {
      id: "threads",
      platform: "Threads",
      handle: "Coming Soon",
      url: "",
      icon: "threads",
      enabled: false
    },
    {
      id: "patreon",
      platform: "Patreon",
      handle: "Coming Soon",
      url: "",
      icon: "patreon",
      enabled: false
    }
  ],

  // Payment & Voluntary Personal Support settings (No 80G / charitable claim)
  support: {
    legalNotice:
      "Contributions are voluntary personal creator support for Chandramukhi Deb (DF Lifestyle & Devotion) and are not tax-deductible charitable donations.",
    upiId: "chandramukhideb@upi", // Owner updates via Admin Dashboard before going live
    upiPayeeName: "Chandramukhi Deb",
    upiConfiguredByOwner: false, // Set to true once owner replaces placeholder UPI ID
    internationalProvider: "Ko-fi / Buy Me a Coffee",
    internationalUrl: "", // Owner adds Ko-fi, Buy Me a Coffee, or PayPal.me URL in Admin
    razorpayEnabled: false, // Enable only after KYC & Cloudflare Worker verification setup
    suggestedAmountsINR: [108, 251, 501, 1100, 2100]
  },

  // Modular Homepage Section Ordering & Visibility (Controlled from Admin Dashboard)
  homeModules: [
    { id: "hero", label: "Cinematic Hero & Sacred Diya Ritual", visible: true },
    { id: "pujaSeva", label: "Interactive Virtual Puja & Seva Sanctuary", visible: true },
    { id: "mythQuiz", label: "Sacred Truths vs Misconceptions (3D Flip & Quiz)", visible: true },
    { id: "scripturesLab", label: "Spiritual Techniques & Sacred Texts Visual Library", visible: true },
    { id: "journeyPreview", label: "About & Philosophy Preview", visible: true },
    { id: "spirituality", label: "Spirituality, Devotion & Blogger Series", visible: true },
    { id: "mahavidyas", label: "Ten Mahavidyas, Navadurga & Bhavas", visible: true },
    { id: "conversations", label: "Sacred Conversations & Two Perspectives", visible: true },
    { id: "shaktiAtlas", label: "51 Shakti Peethas Interactive Atlas", visible: true },
    { id: "services", label: "Services & Offerings (Livelihood)", visible: true },
    { id: "musicArts", label: "Music, Meditation Player & Classical Arts", visible: true },
    { id: "lifestyle", label: "Lifestyle, Saree & Solah Shringar", visible: true },
    { id: "gallery", label: "Media Gallery & Visual Stories", visible: true },
    { id: "support", label: "Support the Journey (Voluntary Patronage)", visible: true },
    { id: "connect", label: "Connect, Newsletter & Community", visible: true }
  ]
};
