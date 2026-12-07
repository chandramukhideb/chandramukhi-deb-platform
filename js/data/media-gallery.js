/**
 * MEDIA GALLERY & SOCIAL SHOWCASE DATA
 * Owner can add/remove items anytime from Admin Dashboard -> Supabase `media_gallery`,
 * or place new photos inside `assets/images/`.
 */
export const GALLERY_ITEMS = [
  {
    id: "gal-seal",
    category: "Brand & Devotional",
    title: "DF Lifestyle & Devotion — Sacred Lotus & Om Seal",
    caption: "Official gold lotus emblem representing purity, awakening, and devotion.",
    src: "assets/images/logo-seal.png",
    alt: "Circular gold lotus and Om seal for DF Lifestyle and Devotion - Chandramukhi Deb"
  },
  {
    id: "gal-banner",
    category: "Brand & Devotional",
    title: "Chandramukhi Deb — Official Brand Wordmark",
    caption: "Antique gold editorial emblem on deep charcoal.",
    src: "assets/images/logo-banner.jpg",
    alt: "DF Lifestyle and Devotion Chandramukhi Deb gold embossed banner"
  },
  {
    id: "gal-portrait-placeholder",
    category: "Portraits",
    title: "Editorial Portrait Slot (Ready for Owner Upload)",
    caption: "Upload your signature saree or devotional portrait via the Admin Dashboard.",
    src: "",
    isPlaceholder: true,
    placeholderSubtitle: "Portrait Photograph — Upload via Admin",
    alt: "Editorial portrait placeholder for Chandramukhi Deb"
  },
  {
    id: "gal-saree-placeholder",
    category: "Traditional Attire",
    title: "Bengali Saree & Solah Shringar Frame",
    caption: "Showcase slot for Laal-Paar Tant, Baluchari, or Jamdani lookbooks.",
    src: "",
    isPlaceholder: true,
    placeholderSubtitle: "Saree & Sringar Collection — Upload via Admin",
    alt: "Traditional Bengali saree placeholder"
  },
  {
    id: "gal-puja-placeholder",
    category: "Cultural Events",
    title: "Sandhya Arati & Festival Moments",
    caption: "Reserved for Durga Puja, Kali Puja, and behind-the-scenes studio photography.",
    src: "",
    isPlaceholder: true,
    placeholderSubtitle: "Devotional & Cultural Moments — Upload via Admin",
    alt: "Devotional festival photography placeholder"
  },
  {
    id: "gal-bts-placeholder",
    category: "Behind-the-Scenes",
    title: "YouTube Production & Creative Notes",
    caption: "Behind-the-scenes stills from stotra recordings and sacred conversation shoots.",
    src: "",
    isPlaceholder: true,
    placeholderSubtitle: "Studio & Behind-the-Scenes — Upload via Admin",
    alt: "Behind the scenes creative production placeholder"
  }
];
