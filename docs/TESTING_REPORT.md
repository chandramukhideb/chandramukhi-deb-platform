# Testing & Verification Report

**Project:** Chandramukhi Deb — DF Lifestyle & Devotion Digital Platform  
**Verification Date:** 2026-12-07

---

## 1. Automated Structural, XML, Data & Security Checks Executed

| Check | Result | Observed Output |
| :--- | :--- | :--- |
| **Blogger XML Validation** (`blogger-theme/chandramukhi-deb-theme.xml`) | **Passed** | Valid XML parse (`[xml]` PowerShell check); file size **15.92 KB** (well under the 2,048 KB / 2 MB limit) |
| **SEO Sitemap XML** (`sitemap.xml`) | **Passed** | Valid XML parse |
| **51 Shakti Peethas Dataset** (`js/data/shakti-peethas.js`) | **Passed** | **51** entries, **51** unique IDs spanning `1..51` |
| **Solah Shringar Dataset** (`js/data/spirituality.js`) | **Passed** | **16** entries (`num: 1..16`) |
| **HTML Asset & Link Integrity** (`index.html`, `admin.html`) | **Passed** | **0** missing local assets or relative links |
| **ES Module Import Integrity** (`js/**/*.js`) | **Passed** | **0** broken relative module imports |
| **Supabase Schema & RLS Coverage** (`supabase/schema.sql`) | **Passed** | **11** core tables created with RLS enabled and public/admin policies separated |
| **Frontend Secret Leak Scan** | **Passed** | Only a security warning comment in `js/config.js` (`line 3`) mentioning `service_role`; zero actual API keys or secrets in frontend or Blogger XML |
| **Total Platform Footprint** | **Measured** | **1,502.61 KB** (~1.47 MB total including both logo image files & docs) |

---

## 2. Known Environment Limitations & Recommended Live Checks

1. **Local Runtime / Headless Browser in Sandbox:** Neither `node` nor `python` was available in the default environment PATH, and `HttpListener` / headless Edge DOM execution could not complete inside the sandboxed environment. Therefore, live interactive click-through (e.g., scanning the generated UPI QR code with an Indian UPI app, clicking through modals in mobile Chrome on Android, and testing live Supabase Auth + Cloudflare Worker `/api/chat`) has **not** yet been executed against live hosted endpoints.
2. **Recommended User Acceptance Checks Before Public Promotion:**
   - Open the folder via **VS Code Live Server** or deploy to **Cloudflare Pages preview** and test on an Android phone (360px–412px width) and desktop browser.
   - Verify the UPI QR code scans cleanly in Google Pay / PhonePe / Paytm **after** entering your real UPI ID in `admin.html → Settings`.
   - Test `chandramukhideb.blogspot.com` theme restore after downloading a backup of your current Blogger theme.
   - Test one live question in **Converse with Chandramukhi AI** after adding your `GEMINI_API_KEY` secret in Cloudflare Worker.
