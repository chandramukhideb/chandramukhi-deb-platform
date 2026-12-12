// Pre-renders every page so its text is already in the HTML (good for search engines, link previews and slow phones).
// The page scripts still run in the browser and take over. Safe to run again at any time.
// Use:  cd tools && npm install jsdom && node prerender.cjs
const { JSDOM } = require('jsdom'); const fs = require('fs'); const path = require('path');
const site = path.join(__dirname, '..', 'site');
(async () => {
  for (const f of fs.readdirSync(site).filter(x => x.endsWith('.html'))) {
    const file = path.join(site, f), before = fs.readFileSync(file, 'utf8');
    const dom = await JSDOM.fromFile(file, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://chandramukhi-deb.pages.dev/' + f });
    await new Promise(r => setTimeout(r, 400));
    const out = dom.serialize();
    const sc = s => (s.match(/<script/g) || []).length;
    if (sc(out) !== sc(before)) throw new Error(f + ': script count changed, refusing to write');
    fs.writeFileSync(file, out);
    console.log(f.padEnd(14), (before.length / 1024).toFixed(1) + ' KB ->', (out.length / 1024).toFixed(1) + ' KB');
  }
})();
