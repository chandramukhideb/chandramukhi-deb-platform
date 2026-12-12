# Chandramukhi Deb — Platform Package (v0.1)

| Folder | What it is | Status |
|---|---|---|
| blogger-theme/ | Lean Blogger theme shell (16 KB) | Well-formed XML. NOT yet loaded into Blogger. |
| supabase/schema.sql | 11 private-by-default tables with row-level security | SQL parses. NOT yet run in Supabase. |
| worker/ | Cloudflare Worker: contact, newsletter, diya, YouTube feed, AI companion | 17 mock tests pass. NOT yet deployed. |
| admin/index.html (also copied to site/admin/) | Owner dashboard: messages, subscribers, support, comments, campaigns, social, gallery, series videos, settings, CSV export, and a Setup check tab that shows what is missing in your deployment | 6 simulated-browser tests pass with a stubbed Supabase. NOT yet used with a real login. |
| client/cd-client.js | AI companion chat widget + form helpers for any page | Script syntax checked. NOT yet tested in a browser. |
| site/ | Fresh homepage + gallery page (Bengali/Hindi/English): glowing-diya hero, expressions tabs, Radha-Krishna banner with falling petals, 108 Mala counter, breathing circle, Devi reflection card, services enquiry picker (4 confirmed services), videos feed, FAQ, support, contact + newsletter, share, progress bar | Script syntax checked. Forms and feeds work only after the Worker is deployed. |
| scripts/set-links.py | Sets your site, Worker and blog addresses everywhere in one command | Tested on a copy. |
| gallery/ | 12 web-ready photos, titles, database seed, photo review | Prepared. |
| functions/ | Serves the API from the site itself (Cloudflare Pages Function), so no separate Worker address is needed | Tested through the wrapper. Not yet live. |
| site/peethas.html | Searchable Shakti Peetha directory (69 sourced entries, country filter, visited tracker, integrity notes) | 8 simulated-browser tests pass. |
| site/series.html, privacy.html, 404.html, sitemap.xml | Series library (Sacred Conversations, Ten Mahavidyas, Navadurga: trilingual titles + watch tracker, no invented content), privacy template, not-found page, sitemap | Series script tested in a simulated browser. |
| site/shringar.html | Solah Shringar journey: 16 adornments head to toe, trilingual, with notes that lists differ and meanings are traditional | Simulated-browser tests pass. |
| supabase/enforce-mfa.sql | Optional later step: make the database insist on two-step login | Parses; run only after two-step login is set up. |
| docs/QUALITY-REPORT.md | Measured accessibility, contrast, link, ID and weight results | Done on all pages. |
| START-HERE.md / START-HERE-bn.md | Plain-language four-step checklist to go live (English and Bengali) | Written. |
| supabase/seed.sql | Your public social links, to run after the schema | Parses. |
| tools/prerender.cjs | Pre-renders pages so their text is in the HTML; safe to re-run | Run on all pages; 8 no-script tests pass. |
| docs/STATUS.md | What is done, waiting on you, needs approval, needs your material | Written. |
| site/work.html | Work and collaborations: services catalogue (8 Digital Studio + 4 creative), digital store, enquiry form, order status lookup | 12 simulated-browser tests pass. Data is empty until you add it. |
| docs/REQUIREMENTS-CHECKLIST.md, BUSINESS-NOTES.md, AI-BUILDER-PROMPT.md | Line-by-line comparison with your three documents; GST and advertising-disclosure research; ready-to-use prompt for any AI builder | Written. |
| docs/ | Deployment guide, testing report, maintenance and privacy guide | Written. |

Start with docs/DEPLOYMENT-GUIDE.md. Read docs/TESTING-REPORT.md for exactly what is and is not verified.
