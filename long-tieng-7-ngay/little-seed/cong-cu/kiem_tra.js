/* Kiểm tra một chặng Little Seed + bản đồ ba lộ trình bằng trình duyệt thật (Playwright).
   Dùng:  node kiem_tra.js <thư mục gốc site> <số chặng K> [cổng]
   "Thư mục gốc site" = thư mục chứa long-tieng-7-ngay/ và các tệp tranh/giọng ở gốc (little-seed/tai-nguyen-ls, seedling/tai-nguyen, xem-truoc, nghe).
   Thoát mã 1 nếu có tệp thiếu, lỗi JS hoặc tệp 404. */
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const { chromium } = require('playwright');
const ROOT = path.resolve(process.argv[2] || '.'), K = +(process.argv[3] || 1);
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', mp3: 'audio/mpeg', mp4: 'video/mp4', svg: 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' }); r.end(d); } }); });
const run = vm.runInContext, ctx = () => { const c = { window: {} }; vm.createContext(c); return c; };
const LS = ctx(); run(fs.readFileSync(path.join(ROOT, 'long-tieng-7-ngay/little-seed/ls-bai.js'), 'utf8'), LS); const D = LS.window.LSB;
const LT = ctx(); run(fs.readFileSync(path.join(ROOT, 'long-tieng-7-ngay/assets/lo-trinh.js'), 'utf8'), LT);
let fail = 0; const say = (...a) => console.log(...a);
say('chặng trong lo-trinh.js:', LT.window.LT_CHANG, '| trong ls-bai.js:', D.chang, '| yêu cầu:', K, '| bài Little Seed đã mở:', D.ready.length);
if (LT.window.LT_CHANG !== K || D.chang !== K) { say('SAI SỐ CHẶNG'); fail++; }
/* 1. mọi tệp mà bài đã mở nhắc tới đều có */
let miss = [], n = 0;
for (const id of D.ready) { const m = id.match(/^d(\d+)$/); const obj = m ? [D.days[+m[1]], D.wb[id]] : id.startsWith('rd') ? [D.readers[id.slice(2)], D.wb[id]] : id.startsWith('bb') ? [D.bigbooks[id.slice(2)]] : [D.on[id]];
  const files = new Set(JSON.stringify(obj).match(/[A-Za-z0-9_\-\/\.]+\.(?:webp|png|jpg|mp3)/g) || []);
  for (const f of files) { n++; if (!fs.existsSync(path.join(ROOT, f)) && !fs.existsSync(path.join(ROOT, 'long-tieng-7-ngay/little-seed', f))) miss.push(id + ' ' + f); } }
say('tệp tham chiếu:', n, '| thiếu:', miss.length, miss.slice(0, 8)); if (miss.length) fail++;
/* 2. trình duyệt */
(async () => {
  await new Promise(r => srv.listen(+(process.argv[4] || 0), r)); const port = srv.address().port, base = 'http://localhost:' + port + '/long-tieng-7-ngay/';
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); const c = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await c.newPage(); const errs = [], bad = [];
  p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts\.g|ERR_FAILED|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  /* tiếng nền và tiếng chạm của trang cũ (.mp3 ở assets/sfx, nong-trai/music) không có trong bản chép thưa: bỏ qua, không phải lỗi của bài mới */
  const BO_QUA = /\/long-tieng-7-ngay\/(assets\/sfx|nong-trai\/music)\//; let boQua = 0;
  p.on('response', r => { if (r.status() >= 400) { if (BO_QUA.test(r.url())) boQua++; else bad.push(r.status() + ' ' + r.url()); } });
  /* bản đồ ba lộ trình */
  for (const lt of ['little', 'seedling', 'canopy']) {
    await p.goto(base + 'hoc/index.html?xemtruoc=1&ct=ces&lt=' + lt); await p.waitForTimeout(1200);
    const st = await p.locator('.stop').evaluateAll(es => es.map(e => ({ n: (e.querySelector('.num,.mini') || {}).textContent || '', tag: (e.querySelector('.tag') || {}).textContent || '', c: e.className })).reverse());
    say(lt, '| nút trên bản đồ:', st.length, '| bài đầu:', st.slice(0, 2).map(x => x.n + ':' + x.tag.slice(0, 20)).join(' ; '), '| bài cuối:', st.slice(-1).map(x => x.n + ':' + x.tag.slice(0, 20)).join(''));
    if (!st.length) { say('  KHÔNG CÓ NÚT'); fail++; }
  }
  /* các bài của chặng K */
  const mới = D.items.filter(id => D.changOf[id] === K && D.ready.includes(id)); say('bài của chặng', K, ':', mới.join(' '));
  for (const id of mới) {
    await p.goto(base + 'little-seed/?xemtruoc=1#' + id); await p.waitForTimeout(600);
    const o = { id, chip: (await p.locator('#chip').innerText()).replace(/\n/g, ' '), tieude: (await p.locator('#ttl').innerText()).replace(/\n/g, ' ').slice(0, 50) };
    if (id.startsWith('on')) { const nút = await p.locator('.pick button').count(); o.oN = nút; if (nút) { await p.click('.pick button >> nth=0'); await p.waitForTimeout(500); o.moBai = (await p.locator('#chip').innerText()).replace(/\n/g, ' '); o.veOn = await p.locator('#backOn').count(); } }
    else {
      o.trang = await p.locator('.dots button').count(); for (let i = 0; i < o.trang - 1; i++) await p.click('#bNext');
      if (await p.locator('[data-t=tu]').count()) { await p.click('[data-t=tu]'); await p.waitForTimeout(250); o.the = await p.locator('.card').count(); o.cau = await p.locator('.sent').count(); }
      if (await p.locator('[data-t=phieu]').count()) { await p.click('[data-t=phieu]'); await p.waitForTimeout(600); o.phieu = await p.evaluate(() => (document.querySelector('.ws img') || {}).naturalWidth || 0); if (!o.phieu) { say('  PHIẾU KHÔNG HIỆN', id); fail++; } }
      if (!o.trang) { say('  KHÔNG CÓ TRANG TRUYỆN', id); fail++; }
    }
    say(JSON.stringify(o));
  }
  say('LỖI JS:', errs.length, errs.slice(0, 5)); say('404:', bad.length, bad.slice(0, 8), '| bỏ qua (tiếng nền/tap):', boQua); if (errs.length || bad.length) fail++;
  await b.close(); srv.close(); say(fail ? 'KẾT QUẢ: CÓ VẤN ĐỀ' : 'KẾT QUẢ: ĐẠT'); process.exit(fail ? 1 : 0);
})();
