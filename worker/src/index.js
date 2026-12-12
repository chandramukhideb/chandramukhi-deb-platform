import { PERSONA } from './persona.js';

const enc = new TextEncoder();
const json = (o, s = 200, h = {}) =>
  new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', ...h } });
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clean = (s, n) => String(s ?? '').trim().slice(0, n);

function corsHeaders(req, env) {
  const o = req.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  allowed.push(new URL(req.url).origin); // the site's own address is always allowed
  const ok = allowed.includes(o);
  return ok ? { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'content-type, authorization', Vary: 'Origin' } : {};
}
async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}
// Fixed-window rate limit. Stores only a salted hash of the IP, never the IP itself.
async function limited(env, req, name, max, ttl) {
  const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
  const key = `${name}:${await sha((env.IP_SALT || '') + ip)}:${Math.floor(Date.now() / (ttl * 1000))}`;
  const n = parseInt((await env.RL.get(key)) || '0', 10);
  if (n >= max) return true;
  await env.RL.put(key, String(n + 1), { expirationTtl: Math.max(ttl, 60) });
  return false;
}
async function human(env, token, req) {
  if (!env.TURNSTILE_SECRET) return true;
  if (!token) return false;
  const f = new FormData();
  f.append('secret', env.TURNSTILE_SECRET); f.append('response', token);
  const ip = req.headers.get('CF-Connecting-IP'); if (ip) f.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: f });
  const j = await r.json().catch(() => ({}));
  return !!j.success;
}
const sbH = env => ({ apikey: env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`, 'content-type': 'application/json' });
async function sbInsert(env, table, row) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${table}`, { method: 'POST', headers: { ...sbH(env), Prefer: 'return=minimal' }, body: JSON.stringify(row) });
  return r.ok;
}
async function sbRpc(env, fn, args) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: 'POST', headers: sbH(env), body: JSON.stringify(args || {}) });
  if (!r.ok) return { ok: false };
  const t = await r.text();
  return { ok: true, data: t ? JSON.parse(t) : null };
}

async function hmacHex(key, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
function safeEq(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
const linkKey = env => env.LINK_SECRET || env.IP_SALT || '';
const mailOn = env => !!(env.BREVO_API_KEY && env.MAIL_FROM);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function jwtAal(token) { try { return JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).aal || 'aal1'; } catch { return 'aal1'; } }
async function sendMail(env, to, subject, html) {
  const r = await fetch('https://api.brevo.com/v3/smtp/email', { method: 'POST', signal: AbortSignal.timeout(15000),
    headers: { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: { name: env.MAIL_FROM_NAME || 'Chandramukhi Deb', email: env.MAIL_FROM }, to: [{ email: to }], subject, htmlContent: html }) });
  return r.ok;
}
async function confirmMail(env, req, email, language) {
  const q = await sbGet(env, `newsletter_subscribers?select=id,email,status&email=ilike.${encodeURIComponent(email.replace(/[%*]/g, ''))}&limit=5`);
  if (!q.ok) return;
  const row = ((await q.json().catch(() => [])) || []).find(x => String(x.email).toLowerCase() === email.toLowerCase());
  if (!row || row.status !== 'pending') return; // already confirmed or unsubscribed: send nothing
  const base = (env.SITE_URL || new URL(req.url).origin).replace(/\/$/, '');
  const link = `${base}/api/newsletter/confirm?id=${encodeURIComponent(row.id)}&t=${await hmacHex(linkKey(env), row.id + '|confirm')}`;
  const S = { bn: 'সাবস্ক্রিপশন নিশ্চিত করুন', hi: 'सदस्यता की पुष्टि करें', en: 'Confirm your subscription' };
  const html = `<p>${esc(S.bn)} / ${esc(S.hi)} / ${esc(S.en)}:</p><p><a href="${esc(link)}">${esc(link)}</a></p><p style="font-size:13px;color:#666">If you did not ask for this, ignore this email and nothing will happen. / আপনি না চাইলে এই ইমেল উপেক্ষা করুন। / यदि आपने यह नहीं माँगा, तो इसे अनदेखा करें।</p>`;
  await sendMail(env, email, S[language] || S.en, html);
}
const page = (title, body, status = 200) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title><body style="font:17px/1.7 system-ui;max-width:32em;margin:12vh auto;padding:0 1.2rem">${body}</body>`, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
// Confirm / unsubscribe links: signed, and need a button press (so email scanners cannot trigger them by prefetching).
async function nlLink(env, req, action) {
  const u = new URL(req.url), id = u.searchParams.get('id') || '', t = u.searchParams.get('t') || '';
  const valid = /^[0-9a-f-]{36}$/i.test(id) && safeEq(t, await hmacHex(linkKey(env), id + '|' + action));
  const label = action === 'confirm' ? 'Confirm my subscription / সাবস্ক্রিপশন নিশ্চিত করুন / सदस्यता की पुष्टि करें' : 'Unsubscribe / সাবস্ক্রিপশন বাতিল করুন / सदस्यता रद्द करें';
  if (!valid) return page('Link not valid', '<p>This link is not valid. / লিংকটি বৈধ নয়। / यह लिंक मान्य नहीं है।</p>', 400);
  if (req.method === 'GET') return page(label, `<h1>Chandramukhi Deb</h1><form method="post"><button style="font:inherit;padding:.6rem 1.2rem">${esc(label)}</button></form>`);
  const now = new Date().toISOString();
  const patch = action === 'confirm' ? { status: 'confirmed', confirmed_at: now } : { status: 'unsubscribed', unsubscribed_at: now };
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/newsletter_subscribers?id=eq.${encodeURIComponent(id)}${action === 'confirm' ? '&status=eq.pending' : ''}`, { method: 'PATCH', headers: { ...sbH(env), Prefer: 'return=minimal' }, body: JSON.stringify(patch) });
  return r.ok ? page('Done', '<p>Done. Thank you. / হয়ে গেছে। ধন্যবাদ। / हो गया। धन्यवाद।</p>') : page('Error', '<p>Something went wrong. Please try again later.</p>', 502);
}
// Razorpay: verified by HMAC-SHA256 of the RAW body with the webhook secret (per Razorpay docs); duplicates ignored.
async function razorpay(env, req) {
  if (!env.RAZORPAY_WEBHOOK_SECRET) return json({ error: 'not_configured' }, 503);
  const raw = await req.text();
  const sig = (req.headers.get('X-Razorpay-Signature') || '').toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(sig) || !safeEq(sig, await hmacHex(env.RAZORPAY_WEBHOOK_SECRET, raw))) return json({ error: 'bad_signature' }, 400);
  let ev; try { ev = JSON.parse(raw); } catch { return json({ error: 'bad_json' }, 400); }
  if (ev.event !== 'payment.captured') return json({ ok: true, ignored: true });
  const p = ev.payload && ev.payload.payment && ev.payload.payment.entity;
  if (!p || typeof p.id !== 'string' || !Number.isFinite(p.amount) || p.amount <= 0 || p.currency !== 'INR') return json({ ok: true, ignored: true });
  const notes = p.notes && typeof p.notes === 'object' && !Array.isArray(p.notes) ? p.notes : {};
  const row = { amount_inr: p.amount / 100, provider: 'razorpay', provider_payment_id: p.id.slice(0, 64), status: 'verified', verified_at: new Date().toISOString(),
    supporter_name: clean(notes.name, 80) || null, message: clean(notes.message, 500) || null, show_publicly: notes.show_publicly === 'yes' };
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/support_records?on_conflict=provider_payment_id`, { method: 'POST', headers: { ...sbH(env), Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify(row) });
  return r.ok ? json({ ok: true }) : json({ error: 'save_failed' }, 500); // 500 lets Razorpay retry
}
async function contact(b, env, req, ctx) {
  if (b.hp) return json({ ok: true }); // honeypot: pretend success, store nothing
  const name = clean(b.name, 120), email = clean(b.email, 200), message = clean(b.message, 4000);
  const kind = ['general', 'collaboration', 'media'].includes(b.kind) ? b.kind : 'general';
  if (!name || !EMAIL.test(email) || message.length < 5 || b.consent !== true) return json({ error: 'invalid' }, 400);
  if (!(await human(env, b.token, req))) return json({ error: 'verification_failed' }, 403);
  if (!(await sbInsert(env, 'contact_messages', { name, email, message, kind, consent: true }))) return json({ error: 'save_failed' }, 502);
  if (mailOn(env) && env.OWNER_EMAIL) { // tell the owner; a failure here never affects the visitor
    const p = sendMail(env, env.OWNER_EMAIL, `New ${kind} enquiry from ${name.slice(0, 60)}`, `<p><b>${esc(name)}</b> (${esc(email)}) sent a ${esc(kind)} message:</p><p>${esc(message.slice(0, 600)).replace(/\n/g, '<br>')}</p><p style="color:#666;font-size:13px">Full message and status: your admin dashboard > messages.</p>`).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
  }
  return json({ ok: true });
}
async function newsletter(b, env, req) {
  if (b.hp) return json({ ok: true });
  const email = clean(b.email, 200), language = ['bn', 'hi', 'en'].includes(b.language) ? b.language : 'bn';
  if (!EMAIL.test(email) || b.consent !== true) return json({ error: 'invalid' }, 400);
  if (!(await human(env, b.token, req))) return json({ error: 'verification_failed' }, 403);
  // Always the same answer, so nobody can discover who is subscribed.
  const r = await sbRpc(env, 'subscribe_newsletter', { p_email: email, p_language: language });
  if (!r.ok) return json({ error: 'save_failed' }, 502);
  if (mailOn(env)) { try { await confirmMail(env, req, email, language); } catch {} }
  return json({ ok: true });
}
async function diya(b, env) {
  const intention = clean(b.intention, 140);
  const r = await sbRpc(env, 'light_diya', { p_intention: intention || null, p_public: !!intention && b.public === true });
  return r.ok ? json({ ok: true }) : json({ error: 'save_failed' }, 502);
}
async function callGemini(env, system, msgs) {
  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST', signal: AbortSignal.timeout(20000),
    headers: { 'x-goog-api-key': env.GEMINI_API_KEY || '', 'content-type': 'application/json' },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] },
      contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: 1200, temperature: 0.7 } }) // headroom: some models spend tokens on hidden thinking
  });
  if (r.status === 429) return { busy: true };
  if (!r.ok) return null;
  const j = await r.json();
  const text = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(p => p.text || '').join('\n').trim();
  return text ? { text } : null;
}
async function callAnthropic(env, system, msgs) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', signal: AbortSignal.timeout(20000),
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY || '', 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.MODEL || 'claude-haiku-5-5', max_tokens: 450, system, messages: msgs.map(({ role, content }) => ({ role, content })) })
  });
  if (r.status === 429) return { busy: true };
  if (!r.ok) return null;
  const j = await r.json();
  const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
  return text ? { text } : null;
}
async function ai(b, env) {
  let msgs = Array.isArray(b.messages) ? b.messages.slice(-8) : [];
  while (msgs.length && msgs[0] && msgs[0].role === 'assistant') msgs.shift();
  const ok = msgs.length > 0 && msgs.every(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.length > 0 && m.content.length <= 600) && msgs[msgs.length - 1].role === 'user';
  if (!ok) return json({ error: 'invalid' }, 400);
  const capKey = `aicap:${new Date().toISOString().slice(0, 10)}`;
  const used = parseInt((await env.RL.get(capKey)) || '0', 10);
  if (used >= parseInt(env.AI_DAILY_CAP || '200', 10)) return json({ error: 'busy' }, 429);
  await env.RL.put(capKey, String(used + 1), { expirationTtl: 172800 });
  const ui = { bn: 'Bengali', hi: 'Hindi', en: 'English' }[b.lang] || 'Bengali';
  const system = `${PERSONA.system}\n\n${PERSONA.facts}\n\nUI language: ${ui}.`;
  try {
    const out = (env.AI_PROVIDER || 'gemini') === 'anthropic' ? await callAnthropic(env, system, msgs) : await callGemini(env, system, msgs);
    if (out && out.busy) return json({ error: 'busy' }, 429);
    return out ? json({ reply: out.text }) : json({ error: 'ai_unavailable' }, 502);
  } catch { return json({ error: 'ai_unavailable' }, 502); }
}
async function posts(env) {
  const blog = (env.BLOG_URL || 'https://chandramukhideb.blogspot.com').replace(/\/$/, '');
  const r = await fetch(`${blog}/feeds/posts/summary?alt=json&max-results=6`, { cf: { cacheTtl: 900, cacheEverything: true } });
  if (!r.ok) return json({ posts: [] });
  const j = await r.json().catch(() => null);
  const strip = s => String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const list = (((j && j.feed && j.feed.entry) || []).slice(0, 6)).map(e => {
    const l = (e.link || []).find(x => x.rel === 'alternate'), th = e['media$thumbnail'] && e['media$thumbnail'].url;
    return { title: strip(e.title && e.title.$t).slice(0, 140), url: l ? l.href : '', date: ((e.published && e.published.$t) || '').slice(0, 10),
      snippet: strip(e.summary && e.summary.$t).slice(0, 160), image: th && /^https:/.test(th) ? th.replace(/\/s\d+(-c)?\//, '/s480-c/') : '',
      labels: (e.category || []).map(c => c.term).slice(0, 3) };
  }).filter(p => p.title && /^https:\/\//.test(p.url));
  return json({ posts: list }, 200, { 'cache-control': 'public, max-age=900' });
}
const sbGet = (env, path) => fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, { headers: { apikey: env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}` } });
// Confirms the caller is a signed-in Supabase user who is listed in admin_users.
async function adminUser(env, req) {
  const m = (req.headers.get('Authorization') || '').match(/^Bearer (.+)$/);
  if (!m || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return null;
  if (env.REQUIRE_MFA === 'true' && jwtAal(m[1]) !== 'aal2') return null; // two-step login required
  const u = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${m[1]}` } });
  if (!u.ok) return null;
  const user = await u.json().catch(() => null);
  if (!user || !user.id) return null;
  const r = await sbGet(env, `admin_users?user_id=eq.${encodeURIComponent(user.id)}&select=role`);
  if (!r.ok) return null;
  const rows = await r.json().catch(() => []);
  return rows.length ? { id: user.id, role: rows[0].role } : null;
}
// Admin-only. Reports yes/no for each setting and live connection; never returns any secret value.
async function setupCheck(env, req) {
  const a = await adminUser(env, req);
  if (!a) return json({ error: 'forbidden' }, 403);
  const has = k => !!env[k] && !String(env[k]).startsWith('REPLACE');
  const provider = env.AI_PROVIDER || 'gemini';
  const checks = [
    ['Supabase address set', has('SUPABASE_URL')], ['Supabase service key set', has('SUPABASE_SERVICE_KEY')],
    ['Rate-limit storage connected (KV name RL)', !!env.RL], ['Random salt set (IP_SALT)', has('IP_SALT')],
    [provider === 'anthropic' ? 'Anthropic key set' : 'Gemini key set (GEMINI_API_KEY)', provider === 'anthropic' ? has('ANTHROPIC_API_KEY') : has('GEMINI_API_KEY')],
    ['YouTube channel ID set', has('YT_CHANNEL_ID')], ['Allowed websites list set', has('ALLOWED_ORIGINS')],
    ['Email sender set (optional: newsletter confirmations)', has('BREVO_API_KEY') && has('MAIL_FROM')], ['Owner notification email set (optional)', has('OWNER_EMAIL')], ['Razorpay webhook secret set (optional)', has('RAZORPAY_WEBHOOK_SECRET')], ['Two-step login required for admin API (optional)', env.REQUIRE_MFA === 'true']];
  let db = false, blog = false, yt = false;
  try { db = (await sbRpc(env, 'diya_count')).ok; } catch {}
  try { blog = ((await (await posts(env)).json()).posts || []).length > 0; } catch {}
  try { yt = ((await (await videos(env)).json()).videos || []).length > 0; } catch {}
  checks.push(['Database reachable and schema installed', db], ['Blog feed returns posts', blog], ['YouTube feed returns videos', yt]);
  return json({ role: a.role, checks: checks.map(([name, ok]) => ({ name, ok })) });
}
async function seriesVideos(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ videos: [] });
  const r = await sbGet(env, 'series_videos?select=series,n,youtube_id&limit=200');
  if (!r.ok) return json({ videos: [] });
  const rows = await r.json().catch(() => []);
  const list = (Array.isArray(rows) ? rows : []).filter(x => ['sc', 'mv', 'nd'].includes(x.series) && Number.isInteger(x.n) && /^[\w-]{11}$/.test(x.youtube_id)).map(x => ({ s: x.series, n: x.n, v: x.youtube_id }));
  return json({ videos: list }, 200, { 'cache-control': 'public, max-age=300' });
}
async function content(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ social: [], gallery: [] });
  const [s, g] = await Promise.all([
    sbGet(env, 'social_links?select=platform,url,sort_order&is_visible=eq.true&order=sort_order.asc&limit=30'),
    sbGet(env, 'gallery_items?select=category,title,alt_text,image_url,ai_label,sort_order&is_published=eq.true&order=sort_order.asc&limit=200')]);
  const rows = async r => { if (!r.ok) return []; const j = await r.json().catch(() => []); return Array.isArray(j) ? j : []; };
  const social = (await rows(s)).filter(x => /^https:\/\//.test(x.url)).map(x => ({ p: String(x.platform).slice(0, 40), u: x.url }));
  const gallery = (await rows(g)).filter(x => /^https:\/\//.test(x.image_url)).map(x => ({ c: String(x.category).slice(0, 30), t: String((x.title && x.title.en) || '').slice(0, 140), l: String((x.alt_text && x.alt_text.en) || '').slice(0, 300), s: x.image_url, a: ['enhanced', 'generated'].includes(x.ai_label) ? x.ai_label : '' }));
  return json({ social, gallery }, 200, { 'cache-control': 'public, max-age=300' });
}
const lim = (v, n) => String(v == null ? '' : v).slice(0, n);
const tri = (o, n = 600) => ({ bn: lim(o && o.bn, n), hi: lim(o && o.hi, n), en: lim(o && o.en, n) });
const httpsOnly = u => (typeof u === 'string' && /^https:\/\//.test(u) ? u.slice(0, 500) : '');
async function rowsOf(env, path) { const r = await sbGet(env, path); if (!r.ok) return []; const j = await r.json().catch(() => []); return Array.isArray(j) ? j : []; }
async function services(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ services: [] });
  const rows = await rowsOf(env, 'services?select=slug,grp,title,summary,deliverables,price_from_inr,turnaround_days,revision_policy,payment_link&is_active=eq.true&order=sort_order.asc&limit=100');
  const dl = d => { const o = {}; for (const k of ['bn', 'hi', 'en']) o[k] = (d && Array.isArray(d[k]) ? d[k] : []).slice(0, 12).map(x => lim(x, 140)); return o; };
  const list = rows.map(x => ({ k: lim(x.slug, 60), g: x.grp === 'creative' ? 'creative' : 'studio', t: tri(x.title, 140), s: tri(x.summary), d: dl(x.deliverables),
    p: Number.isFinite(Number(x.price_from_inr)) && x.price_from_inr !== null ? Number(x.price_from_inr) : null, days: Number.isInteger(x.turnaround_days) ? x.turnaround_days : null, r: tri(x.revision_policy, 300), pay: httpsOnly(x.payment_link) })).filter(x => x.k && (x.t.en || x.t.bn || x.t.hi));
  return json({ services: list }, 200, { 'cache-control': 'public, max-age=300' });
}
async function products(env) {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) return json({ products: [] });
  const rows = await rowsOf(env, 'products?select=slug,kind,title,summary,price_inr,payment_link&is_active=eq.true&order=sort_order.asc&limit=100');
  const list = rows.map(x => ({ k: lim(x.slug, 60), kind: lim(x.kind, 20), t: tri(x.title, 140), s: tri(x.summary), p: Number.isFinite(Number(x.price_inr)) ? Number(x.price_inr) : 0, pay: httpsOnly(x.payment_link) })).filter(x => x.k && (x.t.en || x.t.bn || x.t.hi));
  return json({ products: list }, 200, { 'cache-control': 'public, max-age=300' });
}
// A customer can see the status of ONE order only by knowing both its code and the email used. Wrong guesses all look the same.
async function orderStatus(b, env) {
  const code = lim(b.code, 20).trim().toUpperCase(), email = lim(b.email, 200).trim().toLowerCase();
  if (!/^CD-[A-Z0-9]{6}$/.test(code) || !EMAIL.test(email)) return json({ error: 'not_found' }, 404);
  const rows = await rowsOf(env, `orders?order_code=eq.${encodeURIComponent(code)}&select=item_title,status,customer_email,updated_at&limit=1`);
  const o = rows[0];
  if (!o || String(o.customer_email).toLowerCase() !== email) return json({ error: 'not_found' }, 404);
  return json({ status: lim(o.status, 30), item: lim(o.item_title, 200), updated: lim(o.updated_at, 10) });
}
async function videos(env) {
  if (!env.YT_CHANNEL_ID) return json({ videos: [] });
  const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(env.YT_CHANNEL_ID)}`, { cf: { cacheTtl: 3600, cacheEverything: true } });
  if (!r.ok) return json({ videos: [] });
  const x = await r.text();
  const dec = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const list = x.split('<entry>').slice(1, 13).map(e => ({
    id: (e.match(/<yt:videoId>([^<]+)</) || [])[1],
    title: dec((e.match(/<title>([^<]*)</) || [])[1] || ''),
    published: (e.match(/<published>([^<]+)</) || [])[1]
  })).filter(v => v.id && /^[\w-]{11}$/.test(v.id));
  return json({ videos: list }, 200, { 'cache-control': 'public, max-age=1800' });
}

const POST = { '/api/contact': ['contact', 5, contact], '/api/newsletter': ['news', 5, newsletter], '/api/diya': ['diya', 20, diya], '/api/ai': ['ai', 30, ai], '/api/order-status': ['ordst', 10, orderStatus] };

export default {
  async fetch(req, env, ctx) {
    const cors = corsHeaders(req, env), p = new URL(req.url).pathname;
    const send = res => { for (const [k, v] of Object.entries(cors)) res.headers.set(k, v); return res; };
    if (req.method === 'OPTIONS') return send(new Response(null, { status: 204 }));
    try {
      if (p === '/api/newsletter/confirm' || p === '/api/newsletter/unsubscribe') return (req.method === 'GET' || req.method === 'POST') ? await nlLink(env, req, p.endsWith('confirm') ? 'confirm' : 'unsubscribe') : send(json({ error: 'method' }, 405));
      if (p === '/api/razorpay-webhook' && req.method === 'POST') return await razorpay(env, req);
      if (req.method === 'GET') {
        if (p === '/api/health') return send(json({ ok: true }));
        if (p === '/api/videos') return send(await videos(env));
        if (p === '/api/posts') return send(await posts(env));
        if (p === '/api/series-videos') return send(await seriesVideos(env));
        if (p === '/api/content') return send(await content(env));
        if (p === '/api/services') return send(await services(env));
        if (p === '/api/products') return send(await products(env));
        if (p === '/api/admin/setup-check') return send(await setupCheck(env, req));
        if (p === '/api/diya-count') {
          const r = await sbRpc(env, 'diya_count');
          return send(json({ count: r.ok ? Number(r.data) || 0 : 0 }, 200, { 'cache-control': 'public, max-age=30' }));
        }
        return send(json({ error: 'not_found' }, 404));
      }
      if (req.method !== 'POST') return send(json({ error: 'method' }, 405));
      if (req.headers.get('Origin') && !cors['Access-Control-Allow-Origin']) return json({ error: 'origin_not_allowed' }, 403);
      const route = POST[p];
      if (!route) return send(json({ error: 'not_found' }, 404));
      const text = await req.text();
      if (text.length > 12000) return send(json({ error: 'too_large' }, 413));
      let b; try { b = JSON.parse(text); } catch { return send(json({ error: 'bad_json' }, 400)); }
      if (!b || typeof b !== 'object' || Array.isArray(b)) return send(json({ error: 'invalid' }, 400));
      if (await limited(env, req, route[0], route[1], 3600)) return send(json({ error: 'rate_limited' }, 429));
      return send(await route[2](b, env, req, ctx));
    } catch { return send(json({ error: 'server_error' }, 500)); }
  }
};
