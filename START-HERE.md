# Start here: four steps to put the site online

You do not need to understand the code. Do these in order. If anything shows an error, copy the exact message and send it to me.
Never paste a secret key (Supabase service key, Gemini key) into a chat or into GitHub. Secret keys go only into Cloudflare's settings.

## Step 1: Supabase, the database (about 15 minutes)
1. Open your Supabase project and choose **SQL Editor** in the left menu.
2. Open `supabase/schema.sql`, copy everything, paste it into the editor and press **Run**. Do the same with `supabase/seed.sql`, `supabase/seed-services.sql` and then `gallery/gallery-seed.sql`.
3. Go to **Authentication > Users > Add user**. Enter your email and a strong password, and tick auto-confirm.
4. Back in SQL Editor run this one line, with your own email: `insert into admin_users (user_id, role) select id, 'owner' from auth.users where email = 'YOUR_EMAIL';`

## Step 2: GitHub, the files (about 20 minutes)
1. In your repository `chandramukhideb/chandramukhi-deb-platform`, create a new branch called `fresh-site`. Nothing existing is lost.
2. Upload every folder and file from this package to that branch, keeping the same folders (details in `docs/DEPLOYMENT-GUIDE.md`, step 3). This is much easier on a computer than on a phone. On a phone, turn on "Desktop site" in your browser.

## Step 3: Cloudflare Pages, the live site (about 15 minutes)
1. In your Pages project choose Settings > Builds: build command none, output directory `site`.
2. Settings > Functions > KV bindings: add one called `RL`.
3. Settings > Variables and Secrets: add the values listed in `docs/DEPLOYMENT-GUIDE.md`, step 3 (the Supabase service key, a free Gemini key from aistudio.google.com, and a long random text called IP_SALT go in as **Secrets**).
4. Open the preview address Cloudflare gives the `fresh-site` branch.

## Step 4: Check it worked
1. Open `/api/health` on your site. You should see {"ok":true}.
2. Open `/admin/`, sign in, open the **setup** tab, and look for any red cross. Send me what it says.
3. Then set up two-step login (the banner at the top of the dashboard).

When you are happy, merge `fresh-site` into `main` to make it your public site.
