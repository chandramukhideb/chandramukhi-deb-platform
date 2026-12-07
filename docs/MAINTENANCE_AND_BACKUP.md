# Maintenance, Security & Backup Guide

## 1. Routine Content Updates (No Coding Required)

- **Reorder or hide homepage sections:** Sign in to `admin.html → Homepage Layout` and use `↑` / `↓` or **Visible / Hidden**.
- **Add new social platforms (Facebook, Threads, Patreon, etc.):** Go to `admin.html → Settings, UPI & Socials`, paste the URL, and check **Active**.
- **Publish blog essays & series:** Continue publishing normally in Blogger (`chandramukhideb.blogspot.com`). Your posts appear automatically in the Blogger feed section on the main site.
- **Add new photos:** Upload to GitHub/Cloudflare R2 and add the URL via `admin.html → Media Gallery`.

## 2. Backup Schedule

- **Monthly Blogger Backup:** In Blogger → **Settings → Manage blog → Back up content** (saves all posts/comments XML) and **Theme → Backup**.
- **Database & Subscriber Export:** Once a month, click **Export Contributions CSV** and **Export Subscribers CSV** inside `admin.html`.
- **Supabase Snapshots:** Use Supabase Dashboard → **Database → Backups** (or `pg_dump` if on a paid plan) and keep `supabase/schema.sql` safe in GitHub.

## 3. Privacy & Data Deletion Procedure

- If a subscriber or enquirer asks to be removed:
  - Delete their row from `newsletter_subscribers`, `contact_messages`, or `supporters` directly in Supabase Table Editor (or via Admin delete controls).
- Never publish supporter email addresses or UTR transaction references on public pages.

## 4. Security Checklist

- Rotate your Supabase admin password every 6–12 months.
- Never paste `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, or `RAZORPAY_WEBHOOK_SECRET` into `js/config.js`, `index.html`, or Blogger XML. Those belong **only** in Cloudflare Worker Secrets.
- Keep `robots.txt` blocking `/admin.html` from search indexing.
