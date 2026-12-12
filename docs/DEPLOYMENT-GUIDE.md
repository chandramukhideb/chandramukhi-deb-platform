# Deployment guide (step by step, for a non-developer)

Do the steps in order. Stop and send me the exact message if anything fails.

## 0. Brand accounts (privacy)
Create a new email for the project and, with it, new **GitHub**, **Cloudflare**, **Supabase** and (later) **Anthropic API** accounts. Use a brand name (e.g. `dfdevotion`), never your civil name, because account names appear in public web addresses.

## 1. Back up Blogger
- Theme: Blogger > Theme > arrow beside Customize > **Backup**. Keep the file.
- Content: Settings > **Back up content**. Keep the file.

## 2. Supabase (database)
1. New project, nearest region (Mumbai if offered). Save the database password in a password manager.
2. SQL Editor > paste all of `supabase/schema.sql` > Run. Send me any error.
3. Authentication > Users > **Add user** (your project email + strong password, auto-confirm).
4. SQL Editor, run (with your email): `insert into admin_users (user_id, role) select id, 'owner' from auth.users where email = 'YOUR_EMAIL';`
5. Authentication settings: turn on TOTP two-step verification for your account. (The dashboard does not yet have a screen for the 2-step prompt; this is on the to-do list.)
6. Project Settings > API: copy the **Project URL**, the **anon/publishable key** (public) and the **service_role key** (SECRET; never put in any web page).

## 3. Publish the site and its API together (GitHub + Cloudflare Pages)
Your repository: github.com/chandramukhideb/chandramukhi-deb-platform. Work on a NEW branch so nothing existing is lost.
1. In a terminal:
   `git clone https://github.com/chandramukhideb/chandramukhi-deb-platform.git`
   `cd chandramukhi-deb-platform` then `git checkout -b fresh-site` then `git rm -r -q .` (this clears the old files on this branch only)
   Copy everything from this package into the folder, then `git add -A`, `git commit -m "Fresh site"`, `git push -u origin fresh-site`.
   (No terminal? On GitHub choose Add file > Upload files, and commit to a new branch.)
2. Cloudflare Pages (project chandramukhi-deb) > Settings > Builds: build command none, **build output directory `site`**, root directory `/`. The pushed branch gets its own preview address. When you like it, merge `fresh-site` into `main`.
3. Pages > Settings > Functions > KV namespace bindings: add variable name **RL**, pointing at a new namespace (e.g. cd-rl).
4. Pages > Settings > Variables and Secrets. Plain values: `SUPABASE_URL` = https://vgadvzkolmwqwjnaacat.supabase.co, `YT_CHANNEL_ID` = UCdYSwZHwEk8LL-gI75XyBhg, `OWNER_EMAIL` (optional: where new-enquiry notices go; needs the Brevo settings below), `BLOG_URL` = https://chandramukhideb.blogspot.com (optional; feeds the homepage "Latest writings"), `AI_PROVIDER` = gemini, `GEMINI_MODEL` = gemini-3.5-flash-lite (choose a free-tier model shown in Google AI Studio; names change), `AI_DAILY_CAP` = 200, `ALLOWED_ORIGINS` = https://chandramukhideb.blogspot.com,https://chandramukhi-deb.pages.dev. Secrets: `SUPABASE_SERVICE_KEY`, `GEMINI_API_KEY` (from aistudio.google.com > Get API key), `IP_SALT` (any long random text). Leave `TURNSTILE_SECRET` unset until the forms show the Turnstile box.
5. Check: open `/api/health` on your site (you should see {"ok":true}) and `/api/videos` (your latest videos appear even before Supabase exists).
6. Admin: put your Supabase URL and anon key in the two `CONFIG` lines of `site/admin/index.html`, commit, and protect `/admin/*` with Cloudflare Access (Zero Trust, free tier, your email).
7. **Setup check:** sign in at `/admin/` and open the **setup** tab. It shows a tick or cross for every setting (Supabase, KV, AI key, YouTube, blog feed) without ever showing a secret. Fix any cross, then reload.
8. **Gallery and social links:** add or hide items in the admin **gallery** and **social** tabs and the site shows the change within about five minutes (the built-in photos and links stay as a fallback if the database is unreachable). In the gallery tab, the AI label field is `enhanced`, `generated` or empty.
9. **Series videos:** in the admin **series** tab add `mv`, `1`, and a YouTube video ID to attach a video to episode 1 of the Ten Mahavidyas (`sc` = Sacred Conversations, `nd` = Navadurga). The Watch button appears on the site within about five minutes.
10. The addresses are already set to https://chandramukhi-deb.pages.dev. If you ever change them, run `python3 scripts/set-links.py --site https://NEW-SITE --old-site https://chandramukhi-deb.pages.dev`.
The UPI QR on the site shows the brand name "Chandramukhi Deb" and the same payee ID as your original. Payment apps may still show the account's registered name after scanning, which only a gateway like Razorpay can change.

## 4. Blogger theme (test blog first)
1. Create a new test blog. Theme > arrow beside Customize > **Restore** > upload `chandramukhi-theme-v0.4.xml`.
2. Add sample posts and labels; check home, a post, a label page, search, on your phone.
3. To show the AI companion, add this line just before `</body>` in the theme (Theme > Edit HTML), with your own addresses:
   `<script src="https://YOUR-PAGES-SITE/client/cd-client.js" data-api="https://YOUR-WORKER.workers.dev" data-chat="1" defer="defer"></script>`
4. Only when happy: back up the live theme again, then restore the file on the live blog. Rollback = restore your backup.

## 5. Payments
- **Now:** the UPI QR on the site (self-reported; you confirm by hand in the dashboard > support).
- **Later:** Razorpay (KYC, website review, per-payment fee). Monthly support needs Razorpay Subscriptions approval. Webhook verification is not built yet and must be built and tested with a Razorpay test account before any claim of "verified".

## 6. SEO checklist
- Blogger Settings > Crawlers and indexing: enable custom robots.txt: `User-agent: *` / `Disallow: /search` / `Allow: /` / `Sitemap: https://chandramukhideb.blogspot.com/sitemap.xml`
- Add a meta description in Settings; give every post a Search description and an image with alt text.
- On the new site, `og:image` and canonical use full `https://` addresses (the link setter fills them in).
- Use one analytics tool with privacy settings, and a consent banner if you use cookies.

## 7. Launch checklist
Backup done; test blog reviewed on Android; forms tested (a message arrives in the dashboard); AI answers reviewed by you in all three languages; QR tested with a small payment; privacy and contact pages published; no civil name anywhere (search your pages and image links).

## Optional upgrades (switch on when you are ready)
**A. Newsletter confirmation emails (Brevo, free plan).** Create a Brevo account, verify a sender email address, and create an API key. In Cloudflare Pages add the secret `BREVO_API_KEY`, the plain value `MAIL_FROM` (your verified sender), optionally `MAIL_FROM_NAME`, and the secret `LINK_SECRET` (long random text). New subscribers then get a confirmation email and stay "pending" until they press the button; anyone can unsubscribe the same way. To send a newsletter, export the confirmed subscribers from the admin **subscribers** tab and import them into Brevo. Sending campaigns from this site is not built. Check Brevo's current free limits.
**B. Razorpay verified payments (after Razorpay approves you).** Create a Razorpay Payment Page and put its link in the `razorpay` value of the `SITE` block in `site/index.html`; a "Support by card, UPI or net banking" button appears. In the Razorpay dashboard add a webhook to `https://chandramukhi-deb.pages.dev/api/razorpay-webhook`, set a secret, tick `payment.captured`, and add the same secret in Cloudflare as `RAZORPAY_WEBHOOK_SECRET`. Do a test-mode payment first: it should appear in admin > support as "verified". Monthly support (Razorpay Subscriptions) is not built.
**C. Two-step login for the dashboard.** Sign in at `/admin/`, press **Set it up**, scan the picture with an authenticator app and type the code. From then on the dashboard asks for a code. To make it compulsory, set `REQUIRE_MFA` = true in Cloudflare (the admin API refuses sessions without a code) and, once you have signed in with a code, run `supabase/enforce-mfa.sql` (the database refuses too). The file explains how to recover if you lose your phone.
**D. Spam protection (Cloudflare Turnstile, free).** Create a Turnstile widget, put its site key in the `turnstile` value of the `SITE` block, and its secret key in Cloudflare as `TURNSTILE_SECRET`. Set both together or the forms will refuse messages.
**E. Page protection headers.** `site/_headers` includes a Content-Security-Policy in report-only mode: it logs problems in the browser console (F12) and blocks nothing. Browse every page; if there are no warnings, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy` to enforce it.

## Editing pages later
The pages are "pre-rendered": their text is already inside the HTML so search engines and slow phones see it at once. If you or I edit a page's text, run `cd tools && npm install jsdom && node prerender.cjs` to refresh it. If you skip this, the page still works, because the script fills in the text when the page opens.
Links like `https://chandramukhi-deb.pages.dev/?lang=en` open the site in a chosen language, and `peethas.html#p15` or `shringar.html#9` open a specific entry.

## Services, store and orders (work.html)
1. Run `supabase/seed-services.sql` once. It lists your eight Digital Studio services and four creative services by title only; nothing else is filled in.
2. In the admin **services** tab, add or edit what the customer gets, the price from, turnaround, revision policy and an optional advance-payment link (a Razorpay Payment Page or Payment Link you create). A service with no price shows "Price on request". Hide a service with the Hide button.
3. **products** tab: add each digital product with its price and its payment link. Files are sent by hand after you see the payment (automatic delivery is not built yet).
4. **orders** tab: when an enquiry becomes work, add an order. The customer gets a code like CD-7K3Q9X; give it to them and they can check the status on the work page with that code and their email. Change the status with the buttons.
5. Portfolio samples: add gallery items with the category `portfolio` in the **gallery** tab and they appear on the work page.
6. Money from services and products is recorded in `orders`; voluntary support is recorded in `support_records`. They never mix.

## Menu, search and More languages (every page)
- The **Menu** button opens a drawer with the ten sections from your knowledge base; grouped sections expand. **Search** looks through the pages, all 69 Peethas, the series, the 16 adornments, gallery photos and services, and always offers "search the blog for ..." which uses Blogger's own search over all your posts.
- After you change Peetha, series, Shringar or gallery data in the page files, rebuild the index: `cd tools && npm install jsdom && node build-search-index.cjs`. Services you add in the admin dashboard are picked up automatically.
- **More languages** opens Google Translate's view of the current page in a new tab, using Google's documented address pattern. It is machine translation and names or mantras may be mistranslated. Nothing from Google is loaded until a visitor chooses a language. Please try one language on the live site and tell me if Google shows an error.
