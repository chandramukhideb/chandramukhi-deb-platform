# এখান থেকে শুরু করুন: সাইট অনলাইনে আনার ৪টি ধাপ

কোড বোঝার দরকার নেই। ধাপগুলো পরপর করুন। কোথাও ভুল বার্তা এলে হুবহু কপি করে আমাকে পাঠান।
কখনও গোপন চাবি (Supabase service key, Gemini key) চ্যাটে বা GitHub-এ লিখবেন না। গোপন চাবি শুধু Cloudflare-এর সেটিংসে বসবে।

## ধাপ ১: Supabase, ডেটাবেস (প্রায় ১৫ মিনিট)
১. আপনার Supabase প্রজেক্ট খুলে বাঁ দিকের মেনু থেকে **SQL Editor** বেছে নিন।
২. `supabase/schema.sql` ফাইলের সব লেখা কপি করে বসান এবং **Run** চাপুন। একইভাবে `supabase/seed.sql`, `supabase/seed-services.sql` ও তারপর `gallery/gallery-seed.sql` চালান।
৩. **Authentication > Users > Add user**-এ নিজের ইমেল ও শক্ত পাসওয়ার্ড দিন এবং auto-confirm টিক দিন।
৪. SQL Editor-এ আবার এই লাইনটি চালান (নিজের ইমেল বসিয়ে): `insert into admin_users (user_id, role) select id, 'owner' from auth.users where email = 'YOUR_EMAIL';`

## ধাপ ২: GitHub, ফাইল (প্রায় ২০ মিনিট)
১. আপনার রিপোজিটরি `chandramukhideb/chandramukhi-deb-platform`-এ `fresh-site` নামে নতুন ব্রাঞ্চ খুলুন। আগের কিছু হারাবে না।
২. প্যাকেজের সব ফোল্ডার ও ফাইল ওই ব্রাঞ্চে আপলোড করুন, ফোল্ডারের কাঠামো একই রেখে (বিস্তারিত `docs/DEPLOYMENT-GUIDE.md`-এর ৩ নম্বর ধাপে)। কম্পিউটারে করা অনেক সহজ; ফোনে করলে ব্রাউজারে "Desktop site" চালু করুন।

## ধাপ ৩: Cloudflare Pages, লাইভ সাইট (প্রায় ১৫ মিনিট)
১. Pages প্রজেক্টে Settings > Builds-এ build command খালি রাখুন, output directory লিখুন `site`।
২. Settings > Functions > KV bindings-এ `RL` নামে একটি যোগ করুন।
৩. Settings > Variables and Secrets-এ `docs/DEPLOYMENT-GUIDE.md`-এর ৩ নম্বর ধাপের মানগুলো বসান। Supabase service key, aistudio.google.com থেকে পাওয়া বিনামূল্যের Gemini key এবং IP_SALT নামের একটি লম্বা এলোমেলো লেখা **Secret** হিসেবে দিন।
৪. `fresh-site` ব্রাঞ্চের জন্য Cloudflare যে প্রিভিউ ঠিকানা দেয় সেটি খুলুন।

## ধাপ ৪: ঠিক চলছে কি না দেখুন
১. আপনার সাইটের `/api/health` খুলুন। {"ok":true} দেখা উচিত।
২. `/admin/`-এ ঢুকে **setup** ট্যাব খুলুন এবং লাল ক্রস থাকলে কী লেখা আছে আমাকে পাঠান।
৩. তারপর দ্বিস্তরীয় লগইন (two-step login) চালু করুন, ড্যাশবোর্ডের ওপরের বার্তা থেকে।

সব ঠিক থাকলে `fresh-site`-কে `main`-এ মার্জ করুন, তখন এটাই আপনার প্রকাশ্য সাইট হবে।
