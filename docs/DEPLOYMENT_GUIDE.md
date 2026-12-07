# Step-by-Step Owner Deployment Guide (Non-Developer Friendly)

**Brand:** Chandramukhi Deb — *DF Lifestyle & Devotion*  
**Architecture:** Lightweight Blogger XML Theme (`< 2 MB`) + GitHub + Cloudflare Pages & Worker + Supabase (All Free Tier to Start)

> **Important Confirmation Rule:** Nothing is published live until you complete or approve each step below. You can preview the website locally first without touching your existing `chandramukhideb.blogspot.com` blog.

---

## Step 1: Preview Locally on Your Windows Computer (Before Going Live)

Because browsers block ES Modules on `file://` links, open a quick local preview folder:

1. Open PowerShell in `chandramukhi-deb-platform` (or use VS Code's **Live Server** extension).
2. If you use VS Code: open the `chandramukhi-deb-platform` folder and click **Go Live** on `index.html`.
3. To test the **Owner Admin Dashboard**, open `admin.html` and sign in with the local preview passphrase:  
   `chandramukhi-preview`  
   *(When you connect Supabase in Step 3, real email + password authentication replaces this preview passphrase.)*

---

## Step 2: Upload the Website Files to GitHub & Cloudflare Pages (Free Hosting)

1. Create a free account at [github.com](https://github.com/) and create a new repository (e.g. `chandramukhi-deb-platform`).
2. Upload all files inside `chandramukhi-deb-platform/` to that repository.
3. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com/).
4. Go to **Workers & Pages → Create → Pages → Connect to Git**.
5. Select your repository, leave **Build command** empty (no build step is required!), set **Build output directory** to `/`, and click **Save and Deploy**.
6. Cloudflare gives you a fast, free HTTPS URL (e.g., `https://chandramukhi-deb.pages.dev`). If you buy a custom domain later, you can connect it right inside Cloudflare Pages for free.

---

## Step 3: Set Up Your Supabase Database (Free Tier)

1. Go to [supabase.com](https://supabase.com/) and create a new project (choose a strong database password and save it safely).
2. In the left menu, open **SQL Editor → New Query**.
3. Open `supabase/schema.sql` from this project, copy the entire file, paste it into the SQL Editor, and click **Run**. This creates all 11 tables (`supporters`, `campaigns`, `contributions`, `newsletter_subscribers`, `contact_messages`, `collaboration_enquiries`, `content_categories`, `media_gallery`, `social_links`, `website_settings`, `administrator_accounts`) plus strict Row Level Security (RLS).
4. Next, create your **Owner Admin User**:
   - In Supabase, go to **Authentication → Users → Add User** and create your admin email + strong password.
   - Copy that user's **UUID** (`id` column).
   - Run this one-line SQL in the SQL Editor (replacing the UUID and email with yours):
     ```sql
     INSERT INTO public.administrator_accounts (auth_user_id, email, display_name, role)
     VALUES ('PASTE-YOUR-USER-UUID-HERE', 'your-email@example.com', 'Chandramukhi Deb', 'owner');
     ```
5. In Supabase **Project Settings → API**, copy:
   - **Project URL**
   - **anon / public key** *(Never put `service_role` in frontend code!)*
6. Open your website's `js/config.js` (or log into `admin.html → Settings`) and paste the **Supabase URL** and **anon key**.

---

## Step 4: Activate the Live "Chandramukhi AI" Companion (Cloudflare Worker — Free Tier)

1. Get a free API key from [Google AI Studio (Gemini API)](https://aistudio.google.com/).
2. Deploy `cloudflare-worker/worker.js` using Cloudflare Dashboard (**Workers & Pages → Create Worker**) or Wrangler CLI:
   ```powershell
   cd cloudflare-worker
   npx wrangler deploy
   npx wrangler secret put GEMINI_API_KEY
   ```
3. Paste your Worker URL (e.g. `https://chandramukhi-deb-api.yourname.workers.dev`) into `js/config.js` (`cloudflareWorkerUrl`) or `admin.html → Settings`.
4. **Security Note:** Your `GEMINI_API_KEY` stays locked inside Cloudflare Secrets and is never visible to visitors.

---

## Step 5: Install the Lightweight Blogger XML Theme (`< 2 MB`)

1. Open [blogger.com](https://www.blogger.com/) and select `chandramukhideb.blogspot.com`.
2. **Back up your current theme first:** Go to **Theme → ▾ (arrow next to Customize) → Backup → Download**.
3. Now click **Theme → ▾ → Restore → Upload**, and select `blogger-theme/chandramukhi-deb-theme.xml` (~16 KB, well under Blogger's 2 MB limit).
4. All existing posts, static pages, URLs, and labels remain intact!
5. Optionally edit the navigation link in **Theme → Edit HTML** to point visitors between your Blogspot journal and your Cloudflare interactive hub (51 Shakti Peethas, Gallery, AI Chat, Support).

---

## Step 6: Configure Payments (India UPI QR + Free International Support)

1. **India (UPI — 0% fee):** Open `admin.html → Settings`, enter your real **UPI ID** (e.g. `yourname@okicici`) and **Payee Name**, and click Save. Visitors immediately get a scannable UPI QR code generated privately in their browser.
2. **International (Free to set up):** Create a free creator page on **Ko-fi** (`ko-fi.com`, 0% platform fee on one-time tips), **Buy Me a Coffee**, or **PayPal.me** (with PAN/KYC for Indian bank payouts). Paste that link into `admin.html → Settings → International Link`.
3. **Verifying UPI Contributions:** When a supporter leaves a blessing note and UTR reference, it appears as **Pending** in `admin.html → Campaigns & Supporters`. Check your bank/UPI app first, then click **Approve** so it appears on the public Well-Wishers wall.
4. **Optional Razorpay Automation Later:** Only enable `razorpayEnabled` after completing Razorpay KYC for creator support and adding `RAZORPAY_WEBHOOK_SECRET`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` as Cloudflare Worker secrets.

---

## Step 7: Uploading More Photos & Videos Anytime

- **Easy Option:** Host images on Cloudflare R2 (free 10 GB/month) or a `media/` folder in your GitHub repository, then add the image URL & caption inside `admin.html → Media Gallery`.
- **Portrait Slots:** Replace the placeholder portrait in `index.html` (or add a portrait via Gallery / `assets/images/portrait.jpg`) whenever you are ready.
