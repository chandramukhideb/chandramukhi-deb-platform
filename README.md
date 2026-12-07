# Chandramukhi Deb — DF Lifestyle & Devotion

Official digital platform combining Bengali cultural heritage, Shakti devotion, Sacred Conversations, an interactive 51 Shakti Peethas Atlas, Solah Shringar explorer, lightweight Blogger XML theme (`< 2 MB`), Supabase backend schema, Cloudflare Worker AI/webhook proxy, and an Owner Administration Dashboard.

## Quick Structure

- `index.html` — Main responsive editorial website (English default, Hindi & Bengali curated, plus Google Translate).
- `admin.html` — Protected Owner Administration Dashboard.
- `blogger-theme/chandramukhi-deb-theme.xml` — Lightweight Blogger XML theme preserving posts, URLs, labels & SEO.
- `supabase/schema.sql` — 11-table PostgreSQL database schema with strict Row Level Security (RLS).
- `cloudflare-worker/` — Serverless AI Chat (Gemini API secret) & Razorpay HMAC webhook verifier.
- `docs/` — Non-developer Deployment Guide, Testing Report, and Maintenance & Backup Guide.
