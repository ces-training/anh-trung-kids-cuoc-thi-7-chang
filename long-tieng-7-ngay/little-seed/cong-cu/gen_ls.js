/* Sinh dữ liệu lộ trình Little Seed (99 ngày của web lớp offline + Big Book + Reader + ôn tự chọn + trang workbook).
   Nguồn: ls_off_data.js (little-seed/little-seed-data.js của kho lớp offline, chỉ đọc), wb/wb_map.json (trang workbook).
   Ra: out/ls-bai.js (window.LSB), out/lo-trinh.js (cập nhật đường Little Seed), out/assets_ready.txt (tệp cần cho các bài đã mở).
   Chạy: node gen_ls.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const SCR = __dirname, OUT = process.env.OUT || path.join(SCR, 'out'); fs.mkdirSync(OUT, { recursive: true });
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(SCR, 'ls_off_data.js'), 'utf8'), ctx);
const SD = ctx.window.SD, DAYS = SD.days, WB = JSON.parse(fs.readFileSync(path.join(SCR, 'wb_map.json'), 'utf8'));
/* nguon_files.txt = tên mọi tệp của kho lớp offline (git ls-tree -r --name-only HEAD của kho đó, chỉ đọc). Bản chụp có sẵn cùng thư mục; muốn mới hơn thì đặt NGUON_FILES=<đường dẫn tệp mới>. */
const FILES = new Set(fs.readFileSync(process.env.NGUON_FILES || path.join(SCR, 'nguon_files.txt'), 'utf8').split('\n'));

/* đường dẫn trong dữ liệu tính từ thư mục little-seed/ của kho lớp offline → đường dẫn từ gốc kho */
const norm1 = p => { if (!p || p === '@ten') return p; p = String(p); if (p.startsWith('../')) return p.slice(3); if (p.startsWith('tai-nguyen-ls/')) return 'little-seed/' + p; return p; };
const norm = p => p ? String(p).split('|').map(norm1).join('|') : '';   /* "tệp|@ten" = phát tệp rồi đọc tên con; "@ten|tệp" = đọc tên con trước */
const auOf = (l, t) => { const m = SD.aumap || {}, k = String(t || '').trim(); return m[l + ':' + k] || m[l + ':' + k.replace(/[!.?！。？]+$/, '')] || ''; };
const aEn = (t, a) => norm(a || auOf('en', t)), aZh = (t, a) => norm(a || auOf('zh', t));
const missing = new Set(), noAudio = { en: 0, zh: 0, tot: 0 };
const chk = p => { String(p || '').split('|').forEach(q => { if (q && q !== '@ten' && !FILES.has(q)) missing.add(q); }); return p; };

const WHO = {}; const who = k => { if (SD.who[k]) WHO[k] = [SD.who[k][0], norm(SD.who[k][1])]; return k; };

/* ---- bài theo ngày ---- */
const dayOfBuoi = {}; Object.keys(SD.lop).forEach(b => (SD.lop[b].days || []).forEach(d => dayOfBuoi[d] = +b));
const dayRec = {};
Object.keys(DAYS).map(Number).sort((a, b) => a - b).forEach(n => {
  const d = DAYS[n], r = { n, u: d.unit, un: d.unitname || '', k: d.kind, t: d.t, goal: d.goal || '', b: dayOfBuoi[n] || 0, cards: [], scenes: [], sents: [], story: '' };
  for (const s of d.steps) {
    if (s.type === 'the') s.cards.forEach(c => r.cards.push([c.en, c.zh, c.py || '', chk(norm(c.img)), chk(aEn(c.en, c.a_en)), chk(aZh(c.zh, c.a_zh))]));
    if (s.type === 'truyen') {
      if (s.title && !r.story) r.story = s.title + '|' + (s.title_zh || '');
      s.scenes.forEach(c => { noAudio.tot++; const ae = aEn(c.en, c.a_en), az = aZh(c.zh, c.a_zh); if (!ae) noAudio.en++; if (!az) noAudio.zh++;
        r.scenes.push([who(c.who), chk(norm(c.img)), c.en, c.zh, c.py || '', chk(ae), chk(az)]); });
    }
    if (s.type === 'noi') s.turns.forEach(t => { const e = t.say.find(x => x.l === 'en'), z = t.say.find(x => x.l === 'zh');
      if (e || z) r.sents.push([chk(norm(t.img)), e ? e.t : '', e ? chk(aEn(e.t, e.a)) : '', z ? z.t : '', z ? chk(aZh(z.t, z.a)) : '']); });
  }
  /* bỏ cảnh lặp liền nhau (nghe lại phần trước) */
  r.scenes = r.scenes.filter((s, i, a) => !(i && a[i - 1][2] === s[2] && a[i - 1][1] === s[1]));
  dayRec[n] = r;
});

/* ---- Reader ---- */
const readers = {};
Object.keys(SD.reader).forEach(u => { const R = SD.reader[u];
  readers[u] = { t: R.t, zh: R.zh, pages: R.pages.map(p => [who(p.who), chk(norm(p.img)), p.en, p.zh, p.py || '', chk(aEn(p.en, p.a_en)), chk(aZh(p.zh, p.a_zh)), p.part || 1]) }; });

/* ---- Big Book: có lời cho unit 1–3 (trong các bước bb của ngày); unit 4–12 chỉ có tranh + tiếng ---- */
const bigbooks = {};
Object.keys(DAYS).map(Number).sort((a, b) => a - b).forEach(n => { const d = DAYS[n], s = d.steps.find(x => x.type === 'bb'); if (s && !bigbooks[d.unit]) {
  bigbooks[d.unit] = { t: s.title, zh: s.title_zh, text: true, pages: s.pages.map(p => [chk(norm(p.img)), p.en, p.zh, p.py || '', chk(norm(p.a_en)), chk(norm(p.a_zh)), p.cover ? 1 : 0]) }; } });
for (let u = 1; u <= 12; u++) if (!bigbooks[u]) {
  const base = 'little-seed/tai-nguyen-ls/bigbook/u' + u + '/', pg = [];
  if (FILES.has(base + 'bia_khung.webp')) pg.push([base + 'bia_khung.webp', '', '', '', base + 'am/en_bia.mp3', base + 'am/zh_bia.mp3', 1]);
  for (let i = 1; FILES.has(base + 'p' + i + '.webp'); i++) pg.push([base + 'p' + i + '.webp', '', '', '', FILES.has(base + 'am/en_p' + i + '.mp3') ? base + 'am/en_p' + i + '.mp3' : '', FILES.has(base + 'am/zh_p' + i + '.mp3') ? base + 'am/zh_p' + i + '.mp3' : '', 0]);
  bigbooks[u] = { t: '', zh: '', text: false, pages: pg };
}

/* ---- đơn vị (unit): tên chủ đề ---- */
const UNIT = {}; Object.keys(dayRec).forEach(n => { const r = dayRec[n]; if (!UNIT[r.u]) UNIT[r.u] = r.un; });
const ZHU = { 1: '问好', 2: '名字和年龄', 3: '家人', 4: '身体', 5: '心情', 6: '学校', 7: '家', 8: '动物', 9: '食物', 10: '天气', 11: '颜色', 12: '数字' };

/* ---- lộ trình: ngày → Big Book → Reader theo từng unit; sau mỗi 6 bài mới có 1 buổi ôn tự chọn ---- */
const seq = [];  /* bài mới, đúng thứ tự */
const unitsNum = Object.keys(UNIT).filter(u => /^\d+$/.test(u)).map(Number).sort((a, b) => a - b);
const days = n => Object.keys(dayRec).map(Number).filter(k => dayRec[k].u == n).sort((a, b) => a - b);
unitsNum.forEach(u => {
  days(u).forEach(n => seq.push({ ls: 'd' + n, kind: 'bai', u, tag: dayRec[n].t.split(' – ')[0], t: dayRec[n].t.split(' – ')[0], sub: 'Unit ' + u + ' · ' + UNIT[u] }));
  seq.push({ ls: 'bb' + u, kind: 'bb', u, tag: 'Big Book', t: 'Big Book · ' + (bigbooks[u].t || 'Unit ' + u), sub: 'Unit ' + u + ' · ' + UNIT[u] + ' · ' + bigbooks[u].pages.length + ' trang', soon: !bigbooks[u].text });
  seq.push({ ls: 'rd' + u, kind: 'rd', u, tag: 'Reader', t: 'Reader · ' + readers[u].t, sub: 'Unit ' + u + ' · ' + UNIT[u] + ' · ' + readers[u].pages.length + ' trang' });
});
days('Ôn').forEach(n => seq.push({ ls: 'd' + n, kind: 'bai', u: 0, tag: dayRec[n].t.replace(/^Ôn cả khóa – /, 'Ôn cả khóa '), t: dayRec[n].t, sub: 'Ôn cả khóa' }));
const items = [], ON = {}; let k = 0, last = [];
seq.forEach((it, i) => { items.push(it); last.push(it.ls); if (last.length === 6 && i < seq.length - 1) { k++; const id = 'on' + k; ON[id] = last.slice(); items.push({ ls: id, kind: 'on', tag: 'Ôn tự chọn', t: 'Ôn tự chọn ' + k, sub: 'Con chọn bài muốn ôn trong 6 bài vừa học' }); last = []; } });

/* ---- workbook: bài nào hiện trang nào ---- */
const wbOf = {};   /* id bài → danh sách trang PDF */
Object.keys(dayRec).forEach(n => { const b = dayRec[n].b; if (b && WB.ws[b]) wbOf['d' + n] = [{ p: WB.ws[b], b, lab: 'Buổi ' + b }]; });
unitsNum.forEach(u => { const l = []; if (WB.chant[u]) l.push({ p: WB.chant[u], lab: 'Đồng dao · Unit ' + u }); if (WB.my[u]) l.push({ p: WB.my[u], lab: 'Trang của con · Unit ' + u }); wbOf['rd' + u] = l; });
if (WB.ws[48]) wbOf.d99 = wbOf.d99 || [{ p: WB.ws[48], b: 48, lab: 'Buổi 48' }];

/* ---- bài đã mở: theo CHẶNG. Mỗi chặng 7 nút = 6 bài mới + 1 buổi ôn tự chọn. CHANG=k mở k chặng đầu. ---- */
const CHANG = +(process.env.CHANG || 1), PER = 7, readyN = Math.min(items.length, CHANG * PER);
const readyIds = new Set(items.slice(0, readyN).filter(it => !it.soon).map(it => it.ls));
const visible = items.slice(0, Math.min(items.length, readyN + PER));   /* bản đồ hiện các bài đã mở và thêm một chặng "sắp có" */
items.forEach((it, i) => { it.chang = Math.floor(i / PER) + 1; });

/* ---- tệp tài nguyên cần cho bài đã mở ---- */
const assets = new Set();
const addP = p => { String(p || '').split('|').forEach(q => { if (q && q !== '@ten') assets.add(q); }); };
readyIds.forEach(id => {
  let m;
  if ((m = id.match(/^d(\d+)$/))) { const r = dayRec[+m[1]]; r.cards.forEach(c => { addP(c[3]); addP(c[4]); addP(c[5]); }); r.scenes.forEach(c => { addP(c[1]); addP(c[5]); addP(c[6]); }); r.sents.forEach(s => { addP(s[0]); addP(s[2]); addP(s[4]); }); }
  if ((m = id.match(/^rd(\d+)$/))) readers[m[1]].pages.forEach(p => { addP(p[1]); addP(p[5]); addP(p[6]); });
  if ((m = id.match(/^bb(\d+)$/))) bigbooks[m[1]].pages.forEach(p => { addP(p[0]); addP(p[4]); addP(p[5]); });
});
Object.keys(WHO).forEach(k => addP(WHO[k][1]));
/* nghe/audio/ls-sN.mp3 (mã QR của workbook) cho buổi của các bài đã mở */
const bu = new Set(); readyIds.forEach(id => (wbOf[id] || []).forEach(x => x.b && bu.add(x.b))); bu.forEach(b => addP('nghe/audio/ls-s' + b + '.mp3'));
const noFile = [...assets].filter(p => !FILES.has(p));

/* ---- ghi tệp ---- */
const LSB = { chang: CHANG, perChang: PER, days: dayRec, readers, bigbooks, who: WHO, units: UNIT, unitsZh: ZHU, on: ON, wb: wbOf, ready: [...readyIds], items: items.map(x => x.ls), changOf: Object.fromEntries(items.map(x => [x.ls, x.chang])), ws: WB.ws, wbPages: 86, gen: new Date().toISOString().slice(0, 10) };
fs.writeFileSync(path.join(OUT, 'ls-bai.js'), '/* Dữ liệu bài Little Seed (99 ngày web lớp offline + Big Book + Reader + trang workbook). SINH TỰ ĐỘNG bằng gen_ls.js, đừng sửa tay.\n   Đường dẫn tệp tính từ gốc kho; trang bài nối thêm "../../". */\nwindow.LSB=' + JSON.stringify(LSB) + ';\n');
fs.writeFileSync(path.join(OUT, 'assets_ready.txt'), [...assets].sort().join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'items.json'), JSON.stringify({ items, on: ON, ready: [...readyIds] }));
console.log('ngày', Object.keys(dayRec).length, '| bài mới', seq.length, '| ôn', k, '| tổng nút', items.length);
console.log('Reader', Object.keys(readers).length, 'Big Book', Object.keys(bigbooks).length, '(có lời:', Object.values(bigbooks).filter(b => b.text).length + ')');
console.log('cảnh truyện trong 99 ngày:', noAudio.tot, '· thiếu tệp giọng EN:', noAudio.en, 'ZH:', noAudio.zh);
console.log('tệp không có trong kho lớp offline:', missing.size, [...missing].slice(0, 5));
console.log('bài đã mở:', readyIds.size, '| tệp cần:', assets.size, '| thiếu:', noFile.length, noFile.slice(0, 5));

/* ---- lo-trinh.js: thay đường Little Seed, giữ nguyên Seedling và Canopy ---- */
const octx = { window: {} }; vm.createContext(octx); vm.runInContext(fs.readFileSync(path.join(SCR, 'lo-trinh.goc.js'), 'utf8'), octx);
const LT = octx.window.LOTRINH, little = LT.find(t => t.id === 'little');
little.mota = 'Học qua truyện và bài của lớp Little Seed: từ, cụm từ, câu, truyện lật trang có tiếng; cuối mỗi unit có Big Book và Reader; cứ 6 bài mới có 1 buổi ôn tự chọn.';
little.items = visible.map(it => { const o = { ls: it.ls, kind: it.kind, tag: it.tag, t: it.t, sub: it.sub }; if (!readyIds.has(it.ls)) o.soon = 1; return o; });
little.tong = { bai: seq.length, on: k, nut: items.length, moChang: CHANG, moNut: readyN };
/* Seedling và Canopy: chỉ mở theo chặng, giống Little Seed. Nút nằm ngoài các chặng đã mở được đánh dấu soon và chỉ hiện thêm một chặng kế tiếp. */
LT.filter(t => t.id !== 'little').forEach(t => { const tot = t.items.length; t.items = t.items.slice(0, readyN + PER).map((it, i) => i < readyN ? it : Object.assign({}, it, { soon: 1 })); t.tong = { nut: tot, moChang: CHANG, moNut: Math.min(readyN, tot) }; });
const hdr = '/* Lộ trình 3 đường (Little Seed · Seedling · Canopy). SINH TỰ ĐỘNG từ lich.js + bảng đo YCT (Seedling, Canopy) và từ gen_ls.js (Little Seed), đừng sửa tay.\n   items {n} = buổi của lịch 100 buổi (giữ nguyên số buổi, đường dẫn unit-N và ô nhớ cũ); items {ls} = bài Little Seed (trang little-seed/#id): d = ngày của web lớp offline, bb = Big Book, rd = Reader, on = ôn tự chọn. soon = sắp có. */\n';
fs.writeFileSync(path.join(OUT, 'lo-trinh.js'), hdr + 'window.LT_BUILT=' + JSON.stringify(octx.window.LT_BUILT) + ';\nwindow.LT_CHANG=' + CHANG + ';\nwindow.LS_READY=' + JSON.stringify([...readyIds]) + ';\nwindow.LOTRINH=' + JSON.stringify(LT) + ';\n');
fs.writeFileSync(path.join(OUT, 'plan.json'), JSON.stringify(items.map(x => ({ id: x.ls, k: x.kind, c: x.chang, t: x.t, s: x.sub, soon: !!x.soon, ready: readyIds.has(x.ls) }))));
console.log('chặng mở:', CHANG, '| nút mở:', readyN, '| hiện trên bản đồ:', visible.length);
