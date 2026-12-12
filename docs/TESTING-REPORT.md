# Testing report (honest status)

## Verified here
| Item | How | Result |
|---|---|---|
| Worker: CORS, origin block, validation, consent, honeypot, rate limits, Turnstile check, size limits, bad JSON, newsletter/diya calls, AI request shape, AI daily cap, private-name check on AI instructions (you supply the words via FORBIDDEN_WORDS), YouTube feed parsing | 17 automated tests with mocked services (`node test/worker.test.mjs`) | 17 pass, 0 fail |
| Database schema | PostgreSQL syntax parse; script check that all 11 tables enable row-level security; no direct anonymous write doors remain | Pass |
| Blogger theme | XML well-formedness; no civil-name or other-business text | Pass |
| Admin and client scripts | JavaScript syntax check | Pass |

## NOT verified (needs you, a real account, or a real device)
- Blogger accepting and rendering the theme (the first upload is the real test).
- The schema running on a real Supabase project, and row-level security behaving as intended with real logins.
- Worker deployed on Cloudflare; real AI replies and their quality in Bengali and Hindi; the model name on your account.
- Admin dashboard in a browser against a real database.
- Chat widget in a browser; Android and desktop browser testing; accessibility audit; performance measurements.
- Razorpay (not built), newsletter confirmation emails (not built), two-step prompt in the dashboard (not built), security penetration test.

## Known limitations
- Newsletter sign-ups stay "pending" until an email sender (e.g. Brevo) is connected.
- Self-reported UPI support is not verified payment.
- The AI companion knows only `worker/src/persona.js`; it will say "not shared" for anything else.

## v0.6 addendum
Verified here: 19 Worker tests (now including same-origin access and the Pages Function wrapper); 15 homepage interaction tests and 8 Peetha directory tests in a simulated browser (language switch, 108 Mala, Devi card, FAQ, services enquiry, forms, diya, QR link, search, filters, visited tracking); the new QR decodes to the same payee ID with only the brand name.
Not verified: the Pages Function and KV running live on Cloudflare; a real UPI payment through the new QR (please test with a small amount); the Peetha entries against primary texts (they are transcribed from one public list and flagged as not definitive); real-phone and accessibility testing.

## v0.8 addendum
Verified here: 21 Worker tests (adds the Blogger posts feed: cleaned text, https-only links, larger thumbnails); 19 homepage, 8 Peetha and 6 series interaction tests in a simulated browser (six doors, Blogger post cards, nav and footer links, structured data without personal names, series tracker, languages).
Not verified: the live Blogger feed through the deployed API (check /api/posts after deployment); real-phone and accessibility testing; the privacy page text has not been reviewed by a legal adviser.

## v0.9 addendum
Verified here: 5 Solah Shringar tests (16 steps, wrap-around navigation, seen markers, three languages, honesty notes) plus all earlier suites (21 Worker, 19 homepage, 8 Peetha, 6 series). The Blogger theme v0.4 is well-formed XML (15 KB).
Not verified: Blogger accepting theme v0.4 (re-test on your test blog first; it now loads the AI companion script from the site, so it only does something once the site is deployed); Shringar descriptions were written as plain definitions from commonly shared knowledge and checked against three public articles that agree lists vary, not against a scriptural text.

## v1.0 addendum
Verified here: 24 Worker tests (adds: setup check refuses visitors and bad tokens, returns only yes/no results with no secrets for a verified admin, series-video endpoint accepts only valid series codes and 11-character IDs); 6 admin dashboard tests with a stubbed Supabase (administrator gate, setup and series tabs, Bearer token sent, tick/cross list, correct insert payload); schema v1.2 parses with row-level security on all 12 tables.
Not verified: the dashboard against a real Supabase login; the setup check on a live deployment (that is its purpose, run it first); two-step login prompt (still not built).

## v1.1 addendum
Verified here (simulated services only): 32 Worker tests (adds newsletter confirmation emails with signed links and no email for already-confirmed addresses, confirm and unsubscribe pages that need a button press, Razorpay webhook signature check with raw body, duplicate-safe recording, forged signatures refused, optional two-step requirement on the admin API); 6 admin tests (existing) and 6 two-step login tests (code prompt, wrong code, right code, setup QR, banner); schema v1.3 and enforce-mfa.sql parse; all homepage, Peetha, series and Shringar suites still pass.
Not verified: Brevo sending real email; Razorpay's real payload shape and a real payment (the signature method follows Razorpay's documentation; test in Razorpay test mode before relying on it); real authenticator-app enrolment on Supabase; Turnstile rendering; the CSP (report-only) against the live pages.

## v1.3 addendum
Verified here: 33 Worker tests (adds the public content endpoint: https-only links and images, AI label whitelist); 6 new simulated-browser tests (gallery uses dashboard items with AI labels, falls back to the built-in 13 photos if the API is unreachable, footer shows dashboard social links including a newly added platform); all earlier suites, the accessibility scan (0 violations) and duplicate-ID check still pass; schema v1.4 and both seed files parse.
Not verified: these against a real Supabase project.

## v1.5 addendum
Verified here (simulated services only): 39 Worker tests (adds services, products and order-status endpoints: https-only payment links, empty price stays empty, one order visible only with code plus matching email, identical not-found answers, rate limit; owner email notice for new enquiries, escaped, never blocks the visitor); 12 Work-page tests (service cards, group tabs, price on request, store, portfolio from the gallery, enquiry payload, order status, honest no-API message); 4 admin tests for the services, products and orders forms; all earlier suites, the accessibility scan (0 violations on 9 pages) and the duplicate-ID check pass; schema v1.5 (15 tables, all with row-level security) and both seed files parse.
Not verified: any of this against your real Supabase, Brevo or Razorpay accounts.

## v1.6 addendum
Verified here: 21 menu, search and More-languages tests; search index of 152 entries built from the real page data; all earlier suites (39 Worker, 12 Work-page, 8+8+6+6+5+6+4+6+6+22 page and admin tests), accessibility scan (0 violations) and duplicate-ID check pass on the pre-rendered pages.
Not verified: Google's translated view on the live site; real-phone behaviour.
