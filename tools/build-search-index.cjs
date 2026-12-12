// Builds site/assets/search-index.json from the real page data (Peethas, series, Shringar, gallery) and the service seed.
// Run after changing any of that data:  cd tools && npm install jsdom && node build-search-index.cjs
const { JSDOM } = require('jsdom'); const fs = require('fs'); const path = require('path');
const site = path.join(__dirname, '..', 'site'), root = path.join(__dirname, '..');
const win = async f => { const d = await JSDOM.fromFile(path.join(site, f), { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://chandramukhi-deb.pages.dev/' + f }); await new Promise(r => setTimeout(r, 300)); return d.window; };
const T = (bn, hi, en) => ({ bn, hi, en });
(async () => {
  const idx = [];
  const add = (t, k, u, y) => idx.push({ t, k: String(k || '').replace(/\s+/g, ' ').trim(), u, y });
  // pages and home sections
  [[T('হোম', 'होम', 'Home'), 'chandramukhi deb df lifestyle devotion welcome', 'index.html'],
   [T('আমার যাত্রা', 'मेरी यात्रा', 'My journey'), 'one person many expressions devotion beauty music seva বহু প্রকাশ', 'index.html#journey'],
   [T('১০৮ মালা', 'माला १०८', '108 Mala'), 'mantra japa counter beads chamundaye om aim hreem klim', 'index.html#mala'],
   [T('শ্বাস ও দেবী-ভাবনা', 'साँस और देवी-विचार', 'Breath and Devi card'), 'breathing meditation pause reflection durga kali lakshmi saraswati radha', 'index.html#pause'],
   [T('সাম্প্রতিক ভিডিও', 'हाल के वीडियो', 'Latest videos'), 'youtube bhajan music video channel', 'index.html#videos'],
   [T('সাম্প্রতিক লেখা', 'हाल के लेख', 'Latest writings'), 'blog posts articles essays', 'index.html#writings'],
   [T('সহযোগিতা', 'सहयोग', 'Support my work'), 'support upi qr donate creator razorpay', 'index.html#support'],
   [T('যোগাযোগ ও নিউজলেটার', 'संपर्क और न्यूज़लेटर', 'Contact and newsletter'), 'contact email message newsletter subscribe collaboration media', 'index.html#connect'],
   [T('সাধারণ প্রশ্ন', 'सामान्य प्रश्न', 'Common questions'), 'faq ai companion images privacy donation', 'index.html#faq'],
   [T('কাজ ও সহযোগিতা', 'कार्य और सहयोग', 'Work and collaborations'), 'services store digital products order status ugc voiceover ebook campaigns studio', 'work.html'],
   [T('গ্যালারি', 'गैलरी', 'Media gallery'), 'photos portraits devotional behind the scenes ai art', 'gallery.html'],
   [T('সিরিজ', 'श्रृंखला', 'Series'), 'sacred conversations mahavidya navadurga episodes', 'series.html'],
   [T('শক্তিপীঠ', 'शक्तिपीठ', 'Shakti Peethas'), 'sacred places directory sati devi bhairava', 'peethas.html'],
   [T('ষোলো শৃঙ্গার', 'सोलह श्रृंगार', 'Solah Shringar'), 'sixteen adornments bindi sindoor saree jewellery', 'shringar.html'],
   [T('গোপনীয়তা নীতি', 'गोपनीयता नीति', 'Privacy policy'), 'privacy data consent delete', 'privacy.html']].forEach(a => add(a[0], a[1], a[2], 'page'));
  // Peethas
  const p = await win('peethas.html'); (p.P || []).forEach(x => add(T(x.d, x.d, x.d), `${x.p} ${x.r} ${x.c} ${x.b} ${x.h} peetha shakti`, `peethas.html#p${x.n}`, 'peetha'));
  // Series
  const s = await win('series.html'); const sn = { sc: 'sacred conversations', mv: 'mahavidya', nd: 'navadurga' };
  Object.keys(s.S || {}).forEach(k => s.S[k].forEach(x => add(T(x.bn, x.hi, x.en), sn[k], `series.html#${k}`, 'series')));
  // Shringar
  const h = await win('shringar.html'); (h.D || []).forEach(x => add(T(x.bn, x.hi, x.en), `${x.de} ${x.db} ${x.dh} shringar adornment`, `shringar.html#${x.n}`, 'adorn'));
  // Gallery
  const g = await win('gallery.html'); (g.G || []).forEach(x => add(T(x.t, x.t, x.t), x.l, 'gallery.html', 'photo'));
  // Services (titles from the seed; live services are merged by the menu script at run time)
  const seed = fs.readFileSync(path.join(root, 'supabase', 'seed-services.sql'), 'utf8');
  for (const m of seed.matchAll(/\('([^']+)','(?:studio|creative)','(\{.*?\})'::jsonb/g)) { const t = JSON.parse(m[2]); add(T(t.bn, t.hi, t.en), 'service work studio', 'work.html#services', 'service'); }
  fs.writeFileSync(path.join(site, 'assets', 'search-index.json'), JSON.stringify(idx));
  const by = {}; idx.forEach(x => by[x.y] = (by[x.y] || 0) + 1);
  console.log('search index:', idx.length, 'entries,', (JSON.stringify(idx).length / 1024).toFixed(1) + ' KB', JSON.stringify(by));
})();
