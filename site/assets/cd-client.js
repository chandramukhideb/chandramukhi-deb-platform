/* Chandramukhi site client: AI companion widget + form helpers.
   Add to any page (the Blogger theme or the new site):
   <script src="https://YOUR-CDN/cd-client.js" data-api="https://cd-api.YOURNAME.workers.dev" data-chat="1" defer></script>  */
(function () {
  var s = document.currentScript, API = (s && s.getAttribute('data-api') || '').replace(/\/$/, '');
  var L = function () { try { return localStorage.getItem('cd-lang') || 'bn'; } catch (e) { return 'bn'; } };
  var S = {
    bn: { t: 'চন্দ্রমুখীর এআই সঙ্গী', n: 'আমি একটি এআই সঙ্গী — চন্দ্রমুখীর অনুমোদিত লেখা থেকে অনুপ্রাণিত। আমি চন্দ্রমুখী নই। ব্যক্তিগত তথ্য লিখবেন না; বার্তা এআই পরিষেবা প্রক্রিয়া করে।', p: 'আপনার প্রশ্ন লিখুন…', b: 'পাঠান', e: 'এখন উত্তর দিতে পারছি না। একটু পরে চেষ্টা করুন।', q: ['দেবীশক্তি কী?', 'ভক্তি আর যুক্তি কি একসঙ্গে চলে?', 'সোলাহ শৃঙ্গার কী?'], x: 'বন্ধ' },
    hi: { t: 'चन्द्रमुखी का एआई साथी', n: 'मैं एक एआई साथी हूँ — चन्द्रमुखी के स्वीकृत लेखन से प्रेरित। मैं चन्द्रमुखी नहीं हूँ। निजी जानकारी न लिखें; संदेश एआई सेवा द्वारा संसाधित होते हैं।', p: 'अपना प्रश्न लिखें…', b: 'भेजें', e: 'अभी उत्तर नहीं दे पा रहा हूँ। कृपया थोड़ी देर बाद प्रयास करें।', q: ['दिव्य नारीशक्ति क्या है?', 'क्या भक्ति और तर्क साथ चल सकते हैं?', 'सोलह श्रृंगार क्या हैं?'], x: 'बंद' },
    en: { t: "Chandramukhi's AI companion", n: "I'm an AI companion inspired by Chandramukhi's approved writing. I am not Chandramukhi. Please don't share private details; messages are processed by an AI service.", p: 'Type your question…', b: 'Send', e: "I can't answer right now. Please try again shortly.", q: ['What is the Divine Feminine?', 'Can devotion and reason walk together?', 'What is Solah Shringar?'], x: 'Close' }
  };
  function post(path, body) {
    return fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }); });
  }
  window.CD = { api: API,
    contact: function (o) { return post('/api/contact', o); },
    newsletter: function (o) { return post('/api/newsletter', o); },
    lightDiya: function (o) { return post('/api/diya', o || {}); },
    diyaCount: function () { return fetch(API + '/api/diya-count').then(function (r) { return r.json(); }); },
    orderStatus: function (o) { return post('/api/order-status', o); },
    services: function () { return fetch(API + '/api/services').then(function (r) { return r.json(); }); },
    products: function () { return fetch(API + '/api/products').then(function (r) { return r.json(); }); },
    content: function () { return fetch(API + '/api/content').then(function (r) { return r.json(); }); },
    posts: function () { return fetch(API + '/api/posts').then(function (r) { return r.json(); }); },
    videos: function () { return fetch(API + '/api/videos').then(function (r) { return r.json(); }); }
  };
  if (!s || s.getAttribute('data-chat') !== '1' || !API) return;
  var css = document.createElement('style');
  css.textContent = '#cdc-b{position:fixed;right:14px;bottom:64px;z-index:9999;width:54px;height:54px;border-radius:50%;border:1px solid #c9a24a;background:#1b1814;color:#e6c97a;font-size:24px;cursor:pointer}' +
    '#cdc-p{position:fixed;right:10px;bottom:10px;z-index:10000;width:min(380px,calc(100vw - 20px));height:min(520px,80vh);display:none;flex-direction:column;background:#fffaf0;color:#2b241c;border:1px solid #c9a24a;font:15px/1.5 system-ui,sans-serif}' +
    '#cdc-p header{background:#1b1814;color:#e6c97a;padding:.6rem .8rem;display:flex;justify-content:space-between;align-items:center}#cdc-p header button{background:none;border:1px solid #c9a24a;color:#e6c97a;cursor:pointer}' +
    '#cdc-n{font-size:.8rem;padding:.4rem .8rem;border-bottom:1px solid #e0cfa6}#cdc-m{flex:1;overflow:auto;padding:.6rem .8rem}' +
    '#cdc-m div{margin:.35rem 0;padding:.45rem .65rem;max-width:88%;white-space:pre-wrap}.u{margin-left:auto!important;background:#efe3c4}.a{background:#fff;border:1px solid #e0cfa6}' +
    '#cdc-q{display:flex;gap:.3rem;flex-wrap:wrap;padding:0 .8rem}#cdc-q button{border:1px solid #c9a24a;background:none;border-radius:1rem;padding:.2rem .6rem;font-size:.8rem;cursor:pointer}' +
    '#cdc-f{display:flex;gap:.3rem;padding:.6rem .8rem}#cdc-f input{flex:1;padding:.45rem;border:1px solid #c9a24a;font:inherit}#cdc-f button{border:1px solid #c9a24a;background:#c9a24a;cursor:pointer;padding:0 .8rem}';
  document.head.appendChild(css);
  var b = document.createElement('button'); b.id = 'cdc-b'; b.type = 'button'; b.textContent = '🪷'; b.setAttribute('aria-label', 'AI companion');
  var p = document.createElement('section'); p.id = 'cdc-p'; p.setAttribute('aria-label', 'AI companion');
  var hist = [], busy = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function build() {
    var t = S[L()] || S.bn; p.replaceChildren();
    var h = el('header'); h.appendChild(el('strong', '', t.t)); var c = el('button', '', t.x); c.type = 'button'; c.onclick = function () { p.style.display = 'none'; b.style.display = 'block'; }; h.appendChild(c);
    var m = el('div'); m.id = 'cdc-m'; m.setAttribute('aria-live', 'polite');
    var q = el('div'); q.id = 'cdc-q'; t.q.forEach(function (x) { var k = el('button', '', x); k.type = 'button'; k.onclick = function () { send(x); }; q.appendChild(k); });
    var f = el('form'); f.id = 'cdc-f'; var i = el('input'); i.maxLength = 500; i.placeholder = t.p; i.setAttribute('aria-label', t.p);
    var sb = el('button', '', t.b); f.appendChild(i); f.appendChild(sb);
    f.onsubmit = function (e) { e.preventDefault(); var v = i.value.trim(); if (v) { i.value = ''; send(v); } };
    var n = el('div', '', t.n); n.id = 'cdc-n';
    [h, n, m, q, f].forEach(function (x) { p.appendChild(x); });
    hist.forEach(function (x) { m.appendChild(el('div', x.role === 'user' ? 'u' : 'a', x.content)); });
  }
  function send(text) {
    if (busy) return; busy = true; var m = document.getElementById('cdc-m'), t = S[L()] || S.bn;
    hist.push({ role: 'user', content: text }); m.appendChild(el('div', 'u', text)); m.scrollTop = m.scrollHeight;
    post('/api/ai', { lang: L(), messages: hist.slice(-8) }).then(function (j) {
      var r = j.reply || t.e; if (j.reply) hist.push({ role: 'assistant', content: r }); else hist.pop();
      m.appendChild(el('div', 'a', r)); m.scrollTop = m.scrollHeight; busy = false;
    }).catch(function () { hist.pop(); m.appendChild(el('div', 'a', t.e)); busy = false; });
  }
  b.onclick = function () { build(); p.style.display = 'flex'; b.style.display = 'none'; };
  document.body.appendChild(b); document.body.appendChild(p);
})();
