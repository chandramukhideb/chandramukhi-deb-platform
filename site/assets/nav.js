/* Chandramukhi site menu: a drawer with grouped sections, site-wide search and "More languages".
   Loaded on every public page. No cookies, no tracking; Google Translate is only opened when a visitor chooses a language. */
(function () {
  if (window.__cdnav) return; window.__cdnav = 1;
  var D = document, BLOG = 'https://chandramukhideb.blogspot.com/';
  var T = {
    bn: { menu: 'মেনু', srch: 'খুঁজুন', ph: 'সাইটে খুঁজুন…', close: 'বন্ধ', none: 'কিছু পাওয়া যায়নি।', blog: 'ব্লগে খুঁজুন: ', more: 'আরও ভাষা (গুগল অনুবাদ)', note: 'এটি গুগলের মেশিন অনুবাদ, নতুন ট্যাবে খুলবে। নাম ও মন্ত্র ঠিকভাবে অনূদিত নাও হতে পারে।', y: { page: 'পৃষ্ঠা', peetha: 'শক্তিপীঠ', series: 'সিরিজ', adorn: 'শৃঙ্গার', photo: 'ছবি', service: 'পরিষেবা' } },
    hi: { menu: 'मेनू', srch: 'खोजें', ph: 'साइट में खोजें…', close: 'बंद', none: 'कुछ नहीं मिला।', blog: 'ब्लॉग में खोजें: ', more: 'और भाषाएँ (गूगल अनुवाद)', note: 'यह गूगल का मशीन अनुवाद है और नए टैब में खुलेगा। नाम और मंत्र सही अनूदित न हों, यह संभव है।', y: { page: 'पृष्ठ', peetha: 'शक्तिपीठ', series: 'श्रृंखला', adorn: 'श्रृंगार', photo: 'चित्र', service: 'सेवा' } },
    en: { menu: 'Menu', srch: 'Search', ph: 'Search the site…', close: 'Close', none: 'Nothing found.', blog: 'Search the blog for: ', more: 'More languages (Google Translate)', note: 'This is Google machine translation and opens in a new tab. Names and mantras may not translate well.', y: { page: 'Page', peetha: 'Peetha', series: 'Series', adorn: 'Shringar', photo: 'Photo', service: 'Service' } }
  };
  var M = [
    ['home', ['হোম', 'होम', 'Home'], 'index.html'],
    ['journey', ['আমার যাত্রা', 'मेरी यात्रा', 'My journey'], 'index.html#journey'],
    ['spirit', ['আধ্যাত্মিকতা ও ভক্তি', 'अध्यात्म और भक्ति', 'Spirituality and devotion'], null, [
      ['series.html#mv', ['দশ মহাবিদ্যা', 'दस महाविद्या', 'The Ten Mahavidyas']], ['series.html#nd', ['নবদুর্গা', 'नवदुर्गा', 'Navadurga']],
      ['index.html#mala', ['১০৮ মালা', 'माला १०८', '108 Mala']], ['index.html#pause', ['শ্বাস ও দেবী-ভাবনা', 'साँस और देवी-विचार', 'Breath and Devi card']]]],
    ['conv', ['পবিত্র আলাপচারিতা', 'पवित्र संवाद', 'Sacred Conversations'], 'series.html#sc'],
    ['places', ['পবিত্র স্থান', 'पवित्र स्थान', 'Sacred places'], null, [['peethas.html', ['শক্তিপীঠ', 'शक्तिपीठ', 'Shakti Peethas']]]],
    ['life', ['জীবনযাপন ও সৌন্দর্য', 'जीवनशैली और सौंदर्य', 'Lifestyle and beauty'], null, [['shringar.html', ['ষোলো শৃঙ্গার', 'सोलह श्रृंगार', 'Solah Shringar']], ['gallery.html', ['গ্যালারি', 'गैलरी', 'Gallery']]]],
    ['music', ['গান ও শিল্প', 'संगीत और कला', 'Music and arts'], 'index.html#videos'],
    ['gallery', ['মিডিয়া গ্যালারি', 'मीडिया गैलरी', 'Media gallery'], 'gallery.html'],
    ['write', ['লেখা (ব্লগ)', 'लेख (ब्लॉग)', 'Writings (blog)'], BLOG],
    ['work', ['কাজ ও সহযোগিতা', 'कार्य और सहयोग', 'Work and collaborations'], 'work.html'],
    ['support', ['সহযোগিতা', 'सहयोग', 'Support'], 'index.html#support'],
    ['connect', ['যোগাযোগ', 'संपर्क', 'Connect'], null, [['index.html#connect', ['বার্তা ও নিউজলেটার', 'संदेश और न्यूज़लेटर', 'Message and newsletter']], ['https://www.youtube.com/@chandramukhideb', ['ইউটিউব', 'यूट्यूब', 'YouTube']], ['https://www.instagram.com/chandramukhideb', ['ইনস্টাগ্রাম', 'इंस्टाग्राम', 'Instagram']], ['privacy.html', ['গোপনীয়তা নীতি', 'गोपनीयता नीति', 'Privacy policy']]]]
  ];
  var LANGS = [['ta', 'தமிழ்'], ['te', 'తెలుగు'], ['mr', 'मराठी'], ['gu', 'ગુજરાતી'], ['pa', 'ਪੰਜਾਬੀ'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം'], ['or', 'ଓଡ଼ିଆ'], ['as', 'অসমীয়া'], ['ur', 'اردو'], ['ne', 'नेपाली'], ['fr', 'Français'], ['es', 'Español'], ['de', 'Deutsch'], ['pt', 'Português'], ['ru', 'Русский'], ['ar', 'العربية'], ['ja', '日本語'], ['zh-CN', '中文'], ['id', 'Bahasa Indonesia']];
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  function lang() { var l = D.documentElement.lang; return l === 'hi' || l === 'en' ? l : 'bn'; }
  function li() { return { bn: 0, hi: 1, en: 2 }[lang()]; }
  var css = el('style'); css.textContent = '.cdn-act{display:flex;gap:.4rem;align-items:center}.cdn-btn{background:none;border:1px solid #c9a24a;color:#e6c97a;padding:.25rem .7rem;cursor:pointer;font:inherit;font-size:.85rem;border-radius:2rem}.cdn-fix{position:fixed;top:8px;right:8px;z-index:90;background:#1b1814}' +
    '#cd-bd{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:99}#cd-dr{position:fixed;top:0;right:0;height:100%;width:min(400px,94vw);background:var(--bg,#f6efe2);color:var(--fg,#2b241c);border-left:1px solid #c9a24a;z-index:100;overflow:auto;padding:1rem 1.1rem 2rem;font:16px/1.6 "Hind Siliguri",system-ui,sans-serif}' +
    '#cd-dr h2{font:600 1.3rem "Cormorant Garamond","Noto Serif Bengali",serif;margin:0}#cd-dr .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:.8rem}#cd-dr .cdn-btn{color:var(--fg,#2b241c)}' +
    '#cd-dr input[type=search]{width:100%;font:inherit;padding:.55rem .8rem;border:1px solid #c9a24a;background:var(--card,#fffaf0);color:var(--fg,#2b241c)}#cd-dr ul{list-style:none;margin:.4rem 0;padding:0}#cd-dr li a{display:block;padding:.45rem .3rem;color:inherit;text-decoration:none;border-bottom:1px solid rgba(201,162,74,.35)}#cd-dr li a:hover,#cd-dr li a:focus-visible{background:rgba(201,162,74,.18)}#cd-dr small{opacity:.75;margin-left:.5rem}' +
    '#cd-dr details{border-bottom:1px solid rgba(201,162,74,.35)}#cd-dr summary{cursor:pointer;padding:.45rem .3rem}#cd-dr details ul{padding-left:1rem}#cd-dr .nt{font-size:.82rem;opacity:.8}#cd-dr .ml{display:grid;grid-template-columns:repeat(2,1fr);gap:0 .6rem}' +
    'body.cdn-lock{overflow:hidden}@media(max-width:899px){header nav{display:none}}#cd-dr :focus-visible,.cdn-btn:focus-visible{outline:2px solid #c9a24a;outline-offset:2px}@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
  D.head.appendChild(css);
  var host = D.querySelector('header nav') ? D.querySelector('header') : D.querySelector('.top'), act = el('div', 'cdn-act');
  var bS = el('button', 'cdn-btn'), bM = el('button', 'cdn-btn');
  bS.type = bM.type = 'button'; bS.id = 'cdn-search'; bM.id = 'cdn-open'; bM.setAttribute('aria-haspopup', 'dialog'); bM.setAttribute('aria-expanded', 'false'); bM.setAttribute('aria-controls', 'cd-dr');
  act.appendChild(bS); act.appendChild(bM);
  if (host) host.appendChild(act); else { act.className += ' cdn-fix'; D.body.appendChild(act); }
  var bd = el('div'); bd.id = 'cd-bd'; bd.hidden = true; var dr = el('div'); dr.id = 'cd-dr'; dr.hidden = true; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true');
  D.body.appendChild(bd); D.body.appendChild(dr);
  var idx = window.CD_SEARCH_INDEX || null, extra = [], q, rs, last;
  function labels() { var t = T[lang()]; bS.textContent = '🔍 ' + t.srch; bM.textContent = '☰ ' + t.menu; bS.setAttribute('aria-label', t.srch); bM.setAttribute('aria-label', t.menu); }
  function loadIdx(cb) {
    if (idx) return cb();
    if (!window.fetch) { idx = []; return cb(); }
    fetch('assets/search-index.json').then(function (r) { return r.json(); }).then(function (j) { idx = j; cb(); }).catch(function () { idx = []; cb(); });
    if (window.CD && CD.api && CD.services) CD.services().then(function (j) { extra = (j.services || []).map(function (s) { return { t: s.t, k: 'service', u: 'work.html#services', y: 'service' }; }); }).catch(function () {});
  }
  function find(s) {
    s = s.trim().toLowerCase(); if (!s) return []; var tk = s.split(/\s+/), out = [];
    (idx || []).concat(extra).forEach(function (x) {
      var tt = ((x.t.bn || '') + ' ' + (x.t.hi || '') + ' ' + (x.t.en || '')).toLowerCase(), all = tt + ' ' + (x.k || '').toLowerCase();
      if (tk.every(function (w) { return all.indexOf(w) > -1; })) out.push([tk.every(function (w) { return tt.indexOf(w) > -1; }) ? 3 : 1, x]);
    });
    out.sort(function (a, b) { return b[0] - a[0]; }); return out.slice(0, 12).map(function (a) { return a[1]; });
  }
  function showRes(val) {
    var t = T[lang()]; rs.replaceChildren(); var v = val.trim(); if (!v) return;
    var r = find(v);
    r.forEach(function (x) { var l = el('li'), a = el('a', '', x.t[lang()] || x.t.en || x.t.bn); a.href = x.u; a.appendChild(el('small', '', t.y[x.y] || '')); l.appendChild(a); rs.appendChild(l); });
    if (!r.length) rs.appendChild(el('li', '', t.none));
    var lb = el('li'), ab = el('a', '', t.blog + v); ab.href = BLOG + 'search?q=' + encodeURIComponent(v); ab.rel = 'noopener'; lb.appendChild(ab); rs.appendChild(lb);
  }
  function trUrl(code) {
    var h = location.hostname;
    if (!h || h.indexOf('.') < 0) return 'https://translate.google.com/?sl=auto&tl=' + code;
    return 'https://' + h.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog' + location.pathname + '?_x_tr_sl=auto&_x_tr_tl=' + code + '&_x_tr_hl=en&_x_tr_pto=wapp' + (location.hash || '');
  }
  function paint() {
    var t = T[lang()], k = li(), keep = q ? q.value : '';
    dr.replaceChildren(); dr.setAttribute('aria-label', t.menu);
    var hd = el('div', 'hd'); hd.appendChild(el('h2', '', t.menu)); var cl = el('button', 'cdn-btn', t.close); cl.type = 'button'; cl.id = 'cdn-close'; cl.onclick = close; hd.appendChild(cl); dr.appendChild(hd);
    q = el('input'); q.type = 'search'; q.placeholder = t.ph; q.setAttribute('aria-label', t.srch); q.id = 'cdn-q'; q.value = keep; dr.appendChild(q);
    rs = el('ul'); rs.id = 'cdn-res'; rs.setAttribute('aria-live', 'polite'); dr.appendChild(rs);
    q.oninput = function () { loadIdx(function () { showRes(q.value); }); };
    q.onkeydown = function (e) { if (e.key === 'Enter') { var a = rs.querySelector('a'); if (a) { e.preventDefault(); a.click(); } } };
    var nav = el('nav'); nav.setAttribute('aria-label', t.menu); var ul = el('ul'); nav.appendChild(ul); dr.appendChild(nav);
    M.forEach(function (m) {
      var li0 = el('li'); li0.setAttribute('data-top', m[0]);
      if (m[3]) { var d = el('details'); d.appendChild(el('summary', '', m[1][k])); var u2 = el('ul'); m[3].forEach(function (c) { var l2 = el('li'), a2 = el('a', '', c[1][k]); a2.href = c[0]; if (/^https?:/.test(c[0])) a2.rel = 'noopener'; l2.appendChild(a2); u2.appendChild(l2); }); d.appendChild(u2); li0.appendChild(d); }
      else { var a = el('a', '', m[1][k]); a.href = m[2]; if (/^https?:/.test(m[2])) a.rel = 'noopener'; li0.appendChild(a); }
      ul.appendChild(li0);
    });
    var mo = el('details'); mo.id = 'cdn-more'; mo.appendChild(el('summary', '', t.more)); mo.appendChild(el('p', 'nt', t.note)); var ml = el('div', 'ml');
    LANGS.forEach(function (g) { var a = el('a', '', g[1]); a.href = trUrl(g[0]); a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('translate', 'no'); a.setAttribute('lang', g[0]); ml.appendChild(a); }); mo.appendChild(ml); dr.appendChild(mo);
    if (keep) loadIdx(function () { showRes(keep); });
  }
  function focusables() { return [].slice.call(dr.querySelectorAll('a[href],button,input,summary')).filter(function (x) { if (x.disabled) return false; var d = x.closest('details'); if (d && !d.open) return x.tagName === 'SUMMARY' && x.parentNode === d; return true; }); }
  function open(s) { labels(); paint(); bd.hidden = false; dr.hidden = false; D.body.classList.add('cdn-lock'); bM.setAttribute('aria-expanded', 'true'); last = s ? bS : bM; setTimeout(function () { (s ? q : D.getElementById('cdn-close')).focus(); }, 0); if (s) loadIdx(function () {}); }
  function close() { bd.hidden = true; dr.hidden = true; D.body.classList.remove('cdn-lock'); bM.setAttribute('aria-expanded', 'false'); (last || bM).focus(); }
  bM.onclick = function () { open(false); }; bS.onclick = function () { open(true); }; bd.onclick = close;
  D.addEventListener('keydown', function (e) {
    if (dr.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') { var f = focusables(); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  D.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.lang button'); if (b) setTimeout(function () { labels(); if (!dr.hidden) paint(); }, 0); });
  dr.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"],a[href*=".html#"]'); if (a && !/^https?:/.test(a.getAttribute('href'))) setTimeout(close, 0); });
  labels();
})();
