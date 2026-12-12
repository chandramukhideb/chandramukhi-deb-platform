# Requirements checklist: your three documents against what is built (v1.5)

Key: DONE = built and tested with simulated services. PART = partly built. YOU = needs your content, account or approval. NEXT = not built yet, planned. (All "tested" means simulated tests; nothing has run on your live accounts yet.)

## Document 1: Master project prompt
| # | Requirement | Status | Note |
|---|---|---|---|
| 5A | Home: hero, portrait, tagline, journey CTA, videos, articles, support, social, footer | DONE | Latest videos and Blogger posts need the API live |
| 5A | Featured projects; community invitation | PART | Newsletter yes; member sign-up not built; projects need your content |
| 5A | Homepage sections the owner can rearrange or hide | NEXT | Needs an admin section manager |
| 5B | About / My Journey page | YOU | A short draft note is on the home page; the full page needs your story |
| 5C | Spirituality library by deity, topic, tradition | NEXT/YOU | Needs your articles and a category system |
| 5D | Sacred Conversations library | PART | 8 questions, tracker, video attach; episodes need your videos and scripts |
| 5E | Shakti Peethas: directory, search, filters | DONE | 69 entries from one public list; not a final 51 |
| 5E | Per-entry map, legends, history, images, references, related media | NEXT/YOU | Needs sourced material per entry |
| 5F | Music, bhajans and arts page | PART | Latest videos feed; dedicated page and audio gallery not built |
| 5G | Lifestyle, saree, Solah Shringar, recipes | PART | Shringar journey done; recipes and styling articles need your content |
| 5H | Media gallery with categories and lightbox | DONE | Admin-managed, AI labels |
| 5I | Support: one-time, verified records, anonymous recognition | PART | UPI QR and verified Razorpay receiver built; Razorpay approval pending; public supporter wall and campaign progress not shown on site; recurring not built |
| 5J | Contact, collaboration, media enquiries, newsletter, consent, spam control | DONE | Email sending needs Brevo key |
| 6 | Central social links, add platforms later | DONE | Admin social tab drives the footer; Instagram embeds not built (links only) |
| 7 | Blogger theme, posts dynamic, related posts, search, labels, mobile nav | PART | Theme works on your blog; featured posts not built; the Blogger theme itself still has a simple wrapped menu (the new site has the drawer) |
| 8 | Database tables, access control, validation, duplicates, consent | DONE | content_categories table not built; roles are stored but all admins act alike |
| 8 | Backup, export, secure deletion | PART | CSV export and written procedures; no automatic backup on the free plan |
| 9 | Admin: social, gallery, campaigns, support, enquiries, subscribers, settings, export | DONE | Raw tables with simple forms |
| 9 | Admin: homepage sections, analytics, language settings, categories, featured content | NEXT | |
| 10 | Bengali, Hindi, English, selector, default Bengali, language metadata | DONE | Home page metadata changes with language |
| 10 | Other languages through Google Translate | PART | 20 languages in the menu open Google's machine translation in a new tab; built from Google's documented address pattern, not yet tried on the live site |
| 11 | SEO: titles, descriptions, headings, alt text, Open Graph, sitemap, canonical, structured data | DONE | Article and video structured data not added; hreflang deliberately omitted |
| 12 | Fast, lazy images, accessible, keyboard, validation, HTTPS | DONE | 0 accessibility violations found; colours pass AA |
| 12 | Privacy-friendly analytics; cookie consent | NEXT | No cookies are set today, so no banner is needed yet |
| 12 | Test on Android devices and desktop browsers | YOU | Cannot be done from here |
| 13 | Phases 1 to 5 | PART | Phase 1 done; later phases partly done |
| 14 | Discovery questions | DONE | All ten answered |
| 16 | Twelve deliverables | DONE | Design, site, theme, structure, schema, backend, payment instructions, admin, SEO, guide, testing report, maintenance guide |

## Document 2: Knowledge base
| Area | Status | Note |
|---|---|---|
| Voice, philosophy, privacy rules, no invented facts | DONE | Built into copy and into the AI companion |
| Navigation of 10 sections, dropdowns, drawer, global search | DONE | Menu drawer with grouped (expandable) sections, focus trap, Escape to close; site-wide search over 152 entries plus a link that searches the whole blog |
| Breadcrumbs | PART | Back-to-home links on sub-pages only |
| Interactive features: filters, lightbox, bookmarking, sharing, carousel | PART | Filters and lightbox done; bookmarking only as visited trackers; sharing on home only; carousel not built |
| 20 content categories, owner can add more | NEXT | |
| Series: Sacred Conversations, Mahavidyas, Navadurga | PART | Titles and tracker; notes need your material |
| Series: Gopi, Sakhi and Madhurya bhava; Mohini, Aravan, Brihannala, Ila | NEXT/YOU | Needs sourced content |
| Solah Shringar | DONE | 16-step journey; illustrations and articles not made |
| Two-perspective format | YOU | Only if you choose to publish it |
| AI imagery labelled; no unapproved photos | DONE | |
| Connected content recommendations by tags | PART | Blogger related posts by label only |

## Document 3: Digital Business and Monetization Module
| Section | Status | Note |
|---|---|---|
| A Brand structure | PART | "Chandramukhi Digital Studio" appears on the work page |
| B Service marketplace: 8 services | DONE | Titles seeded from your document in three languages |
| B Description, deliverables, packages, pricing, turnaround, revisions, portfolio | YOU | Fields and page exist; I will not invent prices or deliverables |
| B Enquiry form; optional advance payment; order status tracking | DONE | Advance payment = a Razorpay link you paste; order status by code plus email |
| B Admin adds, edits, hides services without code | DONE | |
| C Digital store: catalogue, price, payment link | DONE | |
| C Secure checkout, automatic file delivery | YOU/NEXT | Needs Razorpay approval and a real test payment; files are sent by hand until then |
| C Order history (owner), coupons | PART/NEXT | Owner order list yes; coupons not built |
| D Courses | NEXT | Deferred, as your document says |
| E Memberships | NEXT | Deferred, as your document says |
| F Affiliate storefront with disclosure and click analytics | NEXT | Disclosure rules researched (docs/BUSINESS-NOTES.md) |
| G Brand collaboration page and enquiry form | PART | Enquiry form done; media kit file and portfolio need your material |
| H Commercial admin: services, products, orders | DONE | Revenue reports, feedback, refund records beyond order status: NEXT |
| I Automation: enquiry notification to owner | DONE | Needs Brevo and OWNER_EMAIL |
| I Order confirmations, invoices, renewals, follow-ups, affiliate reports | NEXT | |
| J Owner control; separate commercial revenue from support | DONE | Separate tables; all accounts are yours |
