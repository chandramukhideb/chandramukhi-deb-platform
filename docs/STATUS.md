# Project status (v1.6)

## Built and tested (simulated services)
Homepage (Bengali/Hindi/English, doors, expressions, banner with petals, 108 Mala, breathing, Devi card, services, Blogger posts, videos, gallery strip, FAQ, support with UPI QR, contact, newsletter); gallery; Shakti Peetha directory (69 entries, search, filters, deep links); series library; Solah Shringar journey; privacy, 404, sitemap; Blogger theme v0.4; Cloudflare API (forms, diya, videos, posts, series videos, gallery and social links, AI companion on Gemini or Claude, newsletter confirmation, Razorpay verification, setup check); Supabase schema v1.4 with row-level security; admin dashboard with two-step login; shareable language links and deep links; pre-rendered pages; work and store page (services catalogue, digital store, enquiries, order status) with admin tabs for services, products and orders; owner email notification for new enquiries.

## Waiting on you
1. Deploy using START-HERE (the real tests are on your live site).
2. The text of your ChatGPT prompts (the shared link would not open for me).
3. One sharp, wide photo, at least 1600 px wide, for a full-width hero.
4. Your approval of the AI-enhanced photos and labels; a read-through of the Bengali and Hindi wording and the service descriptions.
5. Accounts: free Gemini key (needed for the AI companion); Brevo (optional, newsletter emails).

## Needs your approval or an account first
Razorpay support page and monthly support (Razorpay must approve you; the verified-payment receiver is already built); Cloudflare Turnstile keys.

## Needs your own material (I will not invent it)
Full "My Journey" story; Mahavidya and Navadurga episode notes and references; Music and bhajan pages; Spirituality library by deity; Lifestyle and recipes; Peetha pages with images, maps and references (the 69 entries are a starting list from one public source); related videos and articles per topic.

## Cannot be done from here
Real-phone and Android testing, speed measurement on a live network, screen-reader listening tests, legal review of the privacy text.


Full line-by-line comparison with your three documents: docs/REQUIREMENTS-CHECKLIST.md. Business and legal research notes: docs/BUSINESS-NOTES.md. Prompt for any AI builder: docs/AI-BUILDER-PROMPT.md.

v1.6 added: menu drawer with grouped sections, site-wide search (152 entries + blog search) and a "More languages" list that opens Google machine translation. Rebuild the search index after changing page data: `cd tools && npm install jsdom && node build-search-index.cjs`.
