/**
 * FLAGSHIP SERIES & EDUCATIONAL LIBRARIES
 * - Ten Mahavidyas (configurable episode sequence)
 * - Navadurga (Nine forms of Durga)
 * - Devotional Bhavas (Dasi, Sakhi, Madhurya, Vatsalya)
 * - Mythological Narratives (Mohini, Aravan, Brihannala, Ila)
 * - Two Perspectives: Rational Reflection & Devotional Experience
 */

export const CONTENT_CATEGORIES_20 = [
  "Divine Feminine", "Devi and Shakti", "Shiva and Shakti", "Radha and Krishna",
  "Spirituality and Bhakti", "Sacred Conversations", "Indian Mythology", "Sacred Geography",
  "Bengali Culture", "Traditional Saree and Beauty", "Solah Shringar", "Music and Bhajans",
  "Classical Arts and Dance", "Lifestyle and Seva", "Personal Journey", "Philosophy and Self-Understanding",
  "Photography and Creative Productions", "Meditation and Mantra", "Festivals and Rituals", "Community and Social Initiatives"
];

export const TEN_MAHAVIDYAS = [
  {
    ep: 1, id: "mv-kali", name: "Maa Kali", sanskrit: "Adya Shakti",
    iconography: "Deep dark complexion like the infinite cosmos, garland of letters/skulls, holding sword and severed ego-head while offering abhaya and varada mudras.",
    symbolism: "Time (Kala), fearless transformation, and the dissolution of illusion and false pride.",
    philosophy: "Kali reminds the seeker that darkness is not evil—it is the womb of truth that strips away superficiality.",
    tradition: "Deeply beloved in Bengal through Shyama Sangeet (Ramprasad Sen, Kamalakanta) and Kalighat & Dakshineswar traditions.",
    mantra: "Om Krim Kalikaye Namah",
    tags: ["kali", "shakti", "bengal", "bhakti"]
  },
  {
    ep: 2, id: "mv-tara", name: "Maa Tara", sanskrit: "Ugra Tara / Tarini",
    iconography: "Radiant blue form standing amidst cosmic waters, holding lotus, scissors, and vessel of wisdom.",
    symbolism: "The guiding star who ferries seekers across turbulent oceans of sorrow and confusion.",
    philosophy: "Represents compassionate speech (Vak) and protective clarity during life's hardest crossings.",
    tradition: "Revered in Tarapith (Birbhum, Bengal) and across both Hindu Shakta and Vajrayana traditions.",
    mantra: "Om Hreem Streem Hum Phat",
    tags: ["shakti", "bengal", "mantra"]
  },
  {
    ep: 3, id: "mv-tripura", name: "Maa Tripura Sundari (Shodashi)", sanskrit: "Lalita Maha Tripurasundari",
    iconography: "Luminous crimson-rose form seated on a lotus atop Brahma, Vishnu, Rudra, and Ishwara, holding sugarcane bow and five flowery arrows.",
    symbolism: "Supreme beauty, harmony of the three worlds (waking, dreaming, deep sleep), and Sri Vidya.",
    philosophy: "Teaches that authentic beauty, proportion, and joy are sacred expressions of consciousness itself.",
    tradition: "Central deity of Sri Vidya (Kanchipuram Kamakshi, Tripura Sundari Matabari).",
    mantra: "Om Aim Hreem Shreem",
    tags: ["shakti", "sringar", "beauty", "divine-feminine"]
  },
  {
    ep: 4, id: "mv-bhuvaneshwari", name: "Maa Bhuvaneshwari", sanskrit: "Queen of the Cosmos",
    iconography: "Golden-sunlit Goddess holding noose and goad while bestowing fearlessness and abundance.",
    symbolism: "Infinite space (Akasha) that holds all galaxies, emotions, and expressions without crowding any.",
    philosophy: "Invites spaciousness of mind—seeing the entire world as the Mother's home.",
    tradition: "Honoured in Samayachara Tantra and Devi Bhagavata Purana.",
    mantra: "Om Hreem Bhuvaneshwaryai Namah",
    tags: ["shakti", "divine-feminine", "philosophy"]
  },
  {
    ep: 5, id: "mv-bhairavi", name: "Maa Bhairavi", sanskrit: "Tripura Bhairavi",
    iconography: "Glowing like a thousand rising suns, wearing crimson garments, holding rosary and sacred scripture.",
    symbolism: "Tapasya (disciplined inner fire), radiant resolve, and spiritual speech.",
    philosophy: "Shows that true strength is quiet, steady self-discipline rather than loud aggression.",
    tradition: "Associated with inner yogic heat (kundalini) and meditative perseverance.",
    mantra: "Om Hreem Bhairavi Kalike Namah",
    tags: ["shakti", "mantra", "discipline"]
  },
  {
    ep: 6, id: "mv-chhinnamasta", name: "Maa Chhinnamasta", sanskrit: "Prachanda Chandika",
    iconography: "Self-decapitated Goddess holding her own head, nourishing two companions and herself with streams of life-energy.",
    symbolism: "Transcendence of ego-identification and fearless self-sacrifice.",
    philosophy: "A profound yogic metaphor: when narrow ego falls away, life-force circulates freely in service.",
    tradition: "Revered in Rajrappa (Jharkhand) and classical Tantric yogic lineages.",
    mantra: "Om Shreem Hreem Kleem Aim Vajra Vairochaniye Hum Phat Swaha",
    tags: ["shakti", "philosophy"]
  },
  {
    ep: 7, id: "mv-dhumavati", name: "Maa Dhumavati", sanskrit: "The Smokey Grandmother",
    iconography: "Elderly widow seated on a crow-bannered chariot holding a winnowing basket.",
    symbolism: "Detachment, patience, and the wisdom found when external glamour fades.",
    philosophy: "Teaches that dignity and worth never depend on youth, ornament, or social approval.",
    tradition: "Reminds seekers to respect solitude, loss, and quiet maturity.",
    mantra: "Om Dhoom Dhoom Dhumavati Swaha",
    tags: ["shakti", "rational", "philosophy"]
  },
  {
    ep: 8, id: "mv-bagalamukhi", name: "Maa Bagalamukhi", sanskrit: "Pitambari",
    iconography: "Dressed in radiant turmeric-yellow, holding a club to still harmful speech and false accusation.",
    symbolism: "Stambhana—stilling restless thoughts, gossip, and inner turmoil.",
    philosophy: "Invites stillness before reacting, turning scattered noise into focused truth.",
    tradition: "Worshipped in yellow attire at Datia (MP) and Kangra (HP).",
    mantra: "Om Hlreem Bagalamukhi Sarvadushtanam...",
    tags: ["shakti", "mantra", "rational"]
  },
  {
    ep: 9, id: "mv-matangi", name: "Maa Matangi", sanskrit: "Raja Matangi / Ucchhishta Chandali",
    iconography: "Emerald-green Goddess playing the veena, accompanied by a parrot.",
    symbolism: "Classical music, poetry, speech, learning, and welcoming what society overlooks.",
    philosophy: "Celebrates artistic expression and teaches that the Divine dwells beyond caste or outer conventions.",
    tradition: "Patron of musicians, classical dancers, and poets (often linked with Meenakshi/Saraswati).",
    mantra: "Om Hreem Aim Shreem Namo Bhagavati Ucchhishta Chandali...",
    tags: ["music", "arts", "divine-feminine", "bengal"]
  },
  {
    ep: 10, id: "mv-kamala", name: "Maa Kamala", sanskrit: "Kamalatmika / Mahalakshmi",
    iconography: "Golden Goddess seated on a blooming lotus flanked by elephants pouring sacred waters.",
    symbolism: "Graceful abundance, cleanliness, hospitality, and harmonious household seva.",
    philosophy: "Shows that spiritual life and beauty in daily living—cooking, cleaning, welcoming guests—belong together.",
    tradition: "Honoured across Bengali household Lakshmi Puja (Kojagari & Thursdays) with Alpona art.",
    mantra: "Om Shreem Hreem Shreem Kamale Kamalalaye Praseed Praseed",
    tags: ["sringar", "seva", "bengal", "beauty"]
  }
];

export const NAVADURGA_LIST = [
  { day: 1, name: "Shailaputri", meaning: "Daughter of the Mountains", symbolism: "Groundedness, fresh beginnings & steady resolve.", color: "Red / White" },
  { day: 2, name: "Brahmacharini", meaning: "Seeker of Sacred Knowledge", symbolism: "Sincere tapasya, study & quiet devotion.", color: "Royal Blue / White" },
  { day: 3, name: "Chandraghanta", meaning: "Bearer of the Crescent Bell", symbolism: "Courage & inner harmony amidst challenges.", color: "Golden Yellow" },
  { day: 4, name: "Kushmanda", meaning: "Creator of the Cosmic Egg", symbolism: "Warmth, vitality & creative light.", color: "Emerald Green" },
  { day: 5, name: "Skandamata", meaning: "Mother of Kartikeya", symbolism: "Vatsalya (motherly tenderness) & nurturing wisdom.", color: "Soft Grey / White" },
  { day: 6, name: "Katyayani", meaning: "Daughter of Sage Katyayana", symbolism: "Righteous courage & heartfelt prayer (Gopis' Vrindavan worship).", color: "Orange / Vermilion" },
  { day: 7, name: "Kalaratri", meaning: "Destroyer of Ignorance", symbolism: "Fearlessness through life's darkest nights.", color: "Deep Indigo" },
  { day: 8, name: "Mahagauri", meaning: "Radiant Purity", symbolism: "Clarity, forgiveness & serene grace.", color: "Soft Pink / Pearl" },
  { day: 9, name: "Siddhidatri", meaning: "Bestower of Fulfillment", symbolism: "Integration of wisdom, skill & surrender.", color: "Deep Purple / Gold" }
];

export const DEVOTIONAL_BHAVAS = [
  {
    name: "Dasi Bhava",
    subtitle: "Devotion Through Humble Service (Seva)",
    description: "Seeing everyday acts—cleaning the altar, preparing naivedya, lighting lamps, and caring for guests—as loving service to the Divine."
  },
  {
    name: "Sakhi Bhava",
    subtitle: "Devotion as Selfless Companionship",
    description: "Celebrating divine beauty and joy as a trusted friend and witness—cherished deeply in Radha-Krishna Bhakti poetry without ego or possession."
  },
  {
    name: "Madhurya Bhava",
    subtitle: "Devotion of Deep Heart-Longing",
    description: "Expressing the soul's intimate yearning for union with the Beloved (Krishna or Shiva) through classical poetry, music, and traditional adornment."
  },
  {
    name: "Vatsalya Bhava",
    subtitle: "Motherly Tenderness & Care",
    description: "Relating to Bal Gopal or Uma with protective affection—cooking favourite sweets, dressing the deity, and offering gentle warmth."
  }
];

export const MYTHOLOGICAL_NARRATIVES = [
  {
    title: "Mohini",
    source: "Bhagavata Purana & Mahabharata",
    context: "Vishnu's graceful feminine manifestation during the Samudra Manthana and other Puranic episodes—symbolizing how divine consciousness transcends fixed form to restore cosmic balance."
  },
  {
    title: "Brihannala",
    source: "Mahabharata (Virata Parva)",
    context: "Arjuna's year in King Virata's court teaching classical dance and music to Princess Uttara—highlighting artistic refinement alongside warrior discipline."
  },
  {
    title: "Ila / Sudyumna",
    source: "Ramayana, Bhagavata & Matsya Puranas",
    context: "An ancient solar-lunar royal narrative exploring cyclical transformation between masculine and feminine forms, treated with compassion across Sanskrit Puranic literature."
  },
  {
    title: "Aravan & Regional Traditions",
    source: "Tamil Mahabharata & Koovagam Folklore",
    context: "Regional South Indian traditions honouring Aravan's devotion and Krishna's Mohini form—demonstrating how Indian folklore holds diverse, nuanced expressions."
  }
];

export const TWO_PERSPECTIVES_DIALOGUES = [
  {
    topic: "On Devotion & Doubt",
    rational: "Masculine Self (Rational Reflection): How do we know a ritual or inner feeling isn't merely conditioning or wishful thinking? Honest questioning keeps us grounded.",
    devotional: "Chandramukhi (Devotional Experience): Questioning is welcome! When superstition falls away, what remains—peace while lighting a lamp, tears during Shyama Sangeet—is real lived experience."
  },
  {
    topic: "On Appearance & Inner Identity",
    rational: "Masculine Self (Rational Reflection): Society tends to put every clothing choice or aesthetic into a rigid political or gender box.",
    devotional: "Chandramukhi (Devotional Experience): Yet I am simply one person with many expressions. Draping a saree or wearing alta during sadhana is an artistic and devotional language—not a demand for anyone else's label."
  },
  {
    topic: "On Household Work as Seva",
    rational: "Masculine Self (Rational Reflection): Cooking, cleaning, and organizing look like ordinary chores on a checklist.",
    devotional: "Chandramukhi (Devotional Experience): When done with quiet attention and care, preparing bhog or keeping a peaceful home becomes living meditation—our daily offering."
  }
];
