/* Thư viện dùng chung cho tao_ls_c1t1.js và tao_sd_c1t1.js (sinh nội dung Lớp Zoom của từng khoá).
   Nguồn nội dung: dữ liệu bài học của web cuộc thi (cuoc-thi-mua-3/bai-ls/little-seed-data.js, bai-sd/seedling-data.js).
   Chỉ dùng câu, tranh, giọng ĐÃ CÓ trong bài (không tạo thêm bằng Gemini, không chữ Trung mới).
   Mọi đường dẫn ghi ra tính từ thư mục lop-zoom/ (nơi đặt index.html). */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ZOOM = path.join(__dirname, '..'), REPO = path.join(ZOOM, '..');

function loadSD(file) { global.window = {}; new Function('window', fs.readFileSync(file, 'utf8'))(global.window); return global.window.SD; }

/* Tranh nhân vật cắt rời (dáng đứng cao, hoặc ảnh cả nhà dáng ngang) bị thẻ vuông cắt mất đầu: đặt vào khung vuông trong suốt (tranh_vuong.py),
   lưu ở lop-zoom/tranh/. Chỉ đổi khung, không vẽ lại. Tranh đã gần vuông thì giữ nguyên. imRel tính từ lop-zoom/. */
function vuong(imRel) {
  const dstRel = 'tranh/' + imRel.split('/').slice(-2).join('_').replace(/\.\w+$/, '') + '.webp';
  fs.mkdirSync(path.join(ZOOM, 'tranh'), { recursive: true });
  const kq = cp.execFileSync('python3', [path.join(__dirname, 'tranh_vuong.py'), path.join(ZOOM, imRel), path.join(ZOOM, dstRel)]).toString().trim();
  return kq === 'vuong' ? dstRel : imRel;
}

/* ngayToiDa: ngày cuối của buổi Zoom; ngayTu: ngày đầu (mặc định 1) – thẻ học chỉ lấy trong khoảng ngayTu…ngayToiDa;
   opt.vuong: đặt tranh thẻ nhân vật vào khung vuông (xem vuong) */
function bank(dataFile, ngayToiDa, ngayTu, opt) {
  const BOPT = opt || {};
  const SD = loadSD(dataFile), dir = path.dirname(dataFile), AM = SD.aumap || {}, miss = [];
  const ex = p => !!p && fs.existsSync(path.join(ZOOM, p));
  const rel = p => p ? path.relative(ZOOM, path.resolve(dir, p)).split(path.sep).join('/') : '';
  const look = (l, t) => { if (!t) return ''; for (const k of [l + ':' + t, l + ':' + t.replace(/[！!。.，,？?]+$/, '')]) if (AM[k]) return AM[k]; return ''; };
  const need = (what, p) => { if (!ex(p)) miss.push(what + ': ' + (p || '(trống)')); return p; };
  function mk(o, tag, v) {
    const ea = rel(o.a_en || look('en', o.en)), za = rel(o.a_zh || look('zh', o.zh));
    let im = rel(o.img);
    if (v) { im = im.replace(/_l1\.webp$/, ''); [1, 2, 3].forEach(i => need('tranh ' + tag, im + '_l' + i + '.webp')); } else need('tranh ' + tag, im);
    need('giọng EN ' + tag, ea); need('giọng ZH ' + tag, za);
    if (!o.zh) miss.push('thiếu chữ Trung: ' + tag);
    return { en: o.en, zh: o.zh, py: o.py || '', im, v: v ? 1 : 0, ea, za };
  }
  /* thẻ học (các ngày ngayTu…ngayToiDa), tìm theo cặp en + zh */
  function card(en, zh, opt) {
    opt = opt || {};
    const found = [];
    for (let d = ngayTu || 1; d <= ngayToiDa; d++) (SD.days[d].steps || []).forEach(s => (s.cards || []).forEach(c => { if (c && c.en === en && c.zh === zh) found.push(c); }));
    if (!found.length) { miss.push('không có thẻ: ' + en + ' | ' + zh); return { en, zh, py: '', im: '', v: 0, ea: '', za: '' }; }
    /* chỉ lấy thẻ của chương trình: bỏ thẻ mở rộng (plus) và thẻ chỉ dành cho lớp PreB (nen:'PreB') */
    const core = found.filter(x => !x.plus && x.nen !== 'PreB');
    if (!core.length) { miss.push('ngoài chương trình (chỉ có thẻ plus / PreB): ' + en + ' | ' + zh); return { en, zh, py: '', im: '', v: 0, ea: '', za: '' }; }
    const c = core.find(x => x.img && ex(rel(x.img))) || core[0];
    const r = mk(c, en + '|' + zh, opt.v);
    /* opt.s: chọn một kiểu vẽ cố định (_l1/_l2/_l3) cho từ có 3 kiểu, để tranh các từ khác nhau không giống nhau */
    if (opt.s && !opt.v) { const p = r.im.replace(/_l1\.webp$/, '_l' + opt.s + '.webp'); need('tranh ' + en + ' kiểu ' + opt.s, p); r.im = p; }
    if (BOPT.vuong && !opt.v && r.im) r.im = vuong(r.im);
    return r;
  }
  /* câu trong truyện: ngày d, thứ tự idx (đếm qua mọi bước "truyen" của ngày đó theo thứ tự xuất hiện) */
  function scene(d, idx) {
    const all = []; (SD.days[d].steps || []).forEach(s => { if (s.type === 'truyen') (s.scenes || []).forEach(c => all.push(c)); });
    const c = all[idx];
    if (!c) { miss.push('không có cảnh: ngày ' + d + ' #' + idx); return { en: '', zh: '', py: '', im: '', v: 0, ea: '', za: '' }; }
    return mk(c, 'cảnh ngày ' + d + ' #' + idx + ' ' + c.en.slice(0, 20), false);
  }
  return { SD, miss, ex, card, scene };
}

const TONE_CHAR = { 'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4, 'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4 };
const toneOfPy = py => [...py].filter(ch => TONE_CHAR[ch]).map(ch => TONE_CHAR[ch]);

/* cfg: { id, file, ten, tieuDe, W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE, GIFTS, XEP, CN, INTRO, BOSS:{story,cats,words,sents,doc}, miss } */
function build(cfg) {
  const miss = cfg.miss, W = cfg.W;
  /* thẻ chỉ có chữ (name, what, my, you, your) → tranh minh hoạ riêng của lớp Zoom (tao_the_chu.py → lop-zoom/tranh/the_<từ>.webp) */
  Object.values(W).forEach(w => { const m = /\/the\/(name|what|my|you|your)\.webp$/.exec(w.im || ''); if (m && fs.existsSync(path.join(ZOOM, 'tranh', 'the_' + m[1] + '.webp'))) { w.im = 'tranh/the_' + m[1] + '.webp'; w.v = 0; } });
  const has = k => { if (!W[k]) { miss.push('thiếu khoá ' + k); return false; } return true; };
  const picOf = (k, v) => W[k].v ? W[k].im + '_l' + (v || 2) + '.webp' : W[k].im;
  /* các câu hỏi chọn tranh: khoá có thật, đáp án nằm trong lựa chọn, không trùng tranh, không trùng khoá */
  [['QUIZ', cfg.QUIZ], ['DTC', cfg.DTC]].forEach(([n, list]) => list.forEach((q, i) => {
    q.o.forEach(has);
    if (q.o.indexOf(q.k) < 0) miss.push(n + ' ' + (i + 1) + ': đáp án không nằm trong lựa chọn ' + q.k);
    if (new Set(q.o).size < q.o.length) miss.push(n + ' ' + (i + 1) + ': trùng khoá trong lựa chọn');
    const ims = q.o.filter(k => W[k]).map(k => picOf(k)); if (new Set(ims).size < ims.length) miss.push(n + ' ' + (i + 1) + ': trùng tranh trong một câu (' + q.o.join(',') + ')');
    if (n === 'QUIZ' && q.l === 'doc' && !q.chu) miss.push('QUIZ ' + (i + 1) + ': câu nhìn chữ thiếu chữ');
  }));
  /* thanh điệu: mã thanh khớp pinyin; đáp án o[t-1] đúng; bốn mã khác nhau */
  cfg.TONES.forEach(x => {
    has(x.k);
    const tn = toneOfPy(x.py);
    if (x.o) {
      const code = tn[0] * 10 + tn[1];
      if (tn.length !== 2) miss.push('thanh điệu ' + x.c + ': pinyin ' + x.py + ' không có đúng 2 dấu thanh');
      if (x.o.length !== 4 || new Set(x.o).size !== 4) miss.push('thanh điệu ' + x.c + ': cần 4 đường bay khác nhau');
      if (x.o[x.t - 1] !== code) miss.push('thanh điệu ' + x.c + ': đáp án o[' + (x.t - 1) + ']=' + x.o[x.t - 1] + ' ≠ ' + code + ' (' + x.py + ')');
    } else if (tn.length !== 1 || tn[0] !== x.t) miss.push('thanh điệu ' + x.c + ': t=' + x.t + ' không khớp ' + x.py);
    if (W[x.k] && !W[x.k].za) miss.push('thanh điệu ' + x.c + ': thiếu giọng');
  });
  cfg.NOI.forEach(x => has(x.k));
  /* Đập chuột */
  const B = cfg.BOSS, items = [];
  Object.entries(B.cats).forEach(([cn, ks]) => {
    ks.forEach(has);
    const ims = ks.filter(k => W[k]).map(k => picOf(k)); if (new Set(ims).size < ims.length) miss.push('Đập chuột nhóm ' + cn + ': trùng tranh');
  });
  B.ask.forEach(([cn, ks]) => ks.forEach(k => ['en', 'zh'].forEach(l => items.push({ k, l, cat: B.cats[cn] }))));
  (B.doc || []).forEach(([k, cn]) => { has(k); items.push({ k, l: 'doc', chu: W[k] ? W[k].zh : '', nghe: true, cat: B.cats[cn] }); });
  items.forEach(it => { if (it.cat.indexOf(it.k) < 0) miss.push('Đập chuột: ' + it.k + ' không nằm trong nhóm của nó'); });
  /* dải truyện */
  cfg.STORY.forEach((s, i) => { if (!s.im || !s.ea || !s.za) miss.push('truyện cảnh ' + (i + 1) + ' thiếu tranh/giọng'); });
  if (new Set(cfg.STORY.map(s => s.im)).size < cfg.STORY.length) miss.push('truyện: hai cảnh dùng cùng một tranh');
  cfg.XEP.forEach(r => { const ims = r.s.map(i => cfg.STORY[i].im); if (new Set(ims).size < ims.length) miss.push('xếp tranh: trùng tranh'); });
  if (miss.length) { console.error('Chưa đủ tài nguyên / nội dung chưa hợp lệ:\n - ' + miss.join('\n - ')); process.exit(1); }

  const J = v => JSON.stringify(v);
  const line = o => ({ en: o.en, zh: o.zh, py: o.py, ea: o.ea, za: o.za });
  const WOUT = {}; Object.keys(W).forEach(k => { const w = W[k]; WOUT[k] = { en: w.en, zh: w.zh, py: w.py, im: w.im, v: w.v, ea: w.ea, za: w.za }; });
  const SOUT = cfg.STORY.map(s => ({ img: s.im, en: s.en, zh: s.zh, ea: s.ea, za: s.za }));
  const CNOUT = cfg.CN.map(c => ({ img: c.im, lines: c.lines.map(line) }));
  const I = cfg.INTRO, ia = o => ({ t: o.t, a: o.a });
  /* chao: true (mặc định) = cả lớp NÓI câu chào cùng bạn; chao: false = cả lớp HỎI bạn (hỏi tên, hỏi tuổi…) */
  const CHAO = I.chao !== false;
  const INTROOUT = { chao: CHAO, vai: I.vai, lb: I.lb, ve: I.ve, ask: { en: ia(I.ask.en), zh: ia(I.ask.zh) }, model: { en: ia(I.model.en), zh: ia(I.model.zh) },
    dad: { chao: CHAO, vai: I.vai, ask: { en: ia(I.dad.ask.en), zh: ia(I.dad.ask.zh) }, model: { en: ia(I.dad.model.en), zh: ia(I.dad.model.zh) } }, tip: I.tip };
  const out = `/* Lớp Zoom – ${cfg.tieuDe}.
   TỆP SINH TỰ ĐỘNG từ tao-tai-nguyen/${cfg.generator} – sửa nội dung ở tệp đó rồi chạy lại, đừng sửa tay.
   Chỉ dùng câu, tranh, giọng đã có trong bài học (${cfg.phamVi || 'ngày 1–6 của chặng 1'}): không tạo thêm bằng AI, không có chữ Trung mới
   (chỉ mã thanh điệu suy từ pinyin của bài, đã kiểm bằng từ điển CC-CEDICT).
   Chỉ chạy khi trang mở với ?lop=${cfg.id}: gán lại các biến nội dung của lz-core.js. Mạch buổi 40 phút giữ y như lớp Zoom cùng cô trước đây. */
if (LZ_LOP === '${cfg.id}') (function () {
  W = ${J(WOUT)};
  pic = function (k, v) { const w = W[k]; return w.v ? w.im + '_l' + (v || 2) + '.webp' : w.im; };
  aud = function (k, l) { const w = W[k]; return (w && (l === 'zh' ? w.za : w.ea)) || ''; };
  txt = function (k, l) { return l === 'zh' ? W[k].zh : W[k].en; };

  QUIZ = ${J(cfg.QUIZ)};
  quizPics = function (q) { return q.o.map(k => pic(k, 2)); };
  quizAudio = function (q) { return q.audio || aud(q.k, q.l === 'doc' ? q.a : q.l); };

  TONES = ${J(cfg.TONES.map(x => { const y = Object.assign({}, x); delete y.tones; return y; }))};
  toneAudio = function (x) { return aud(x.k, 'zh'); };
  tonePic = function (x) { return pic(x.k, 1); };
  TONE_TIP = ${J(cfg.TONE_TIP)};
  /* đường bay hai chặng cho từ hai chữ: mỗi chữ một nửa khung (cùng cách với lớp Zoom Canopy trước đây) */
  const half = (d, dx) => d.replace(/(-?\\d+(?:\\.\\d+)?) (-?\\d+(?:\\.\\d+)?)/g, (m, x, y) => (x * 0.44 + dx).toFixed(1) + ' ' + y);
  const NAME = { 1: 'ngang', 2: 'lên', 3: 'lượn', 4: 'xuống' };
  TONES.forEach(x => (x.o || []).forEach(c => {
    if (TONE_PATH[c]) return;
    const a = Math.floor(c / 10), b = c % 10;
    TONE_PATH[c] = half(TONE_PATH[a], 2) + ' ' + half(TONE_PATH[b], 54);
    TONE_NAME[c] = NAME[a][0].toUpperCase() + NAME[a].slice(1) + ' + ' + NAME[b];
  }));

  PAIR_POOL = ${J(cfg.DTC.map(x => ({ k: x.k, o: x.o })))};
  DTC_SEED = ${J(cfg.DTC)};
  DTC_N = DTC_SEED.length;
  NOI = ${J(cfg.NOI)};

  STORY = ${J(SOUT)};
  STORY_TITLE = ${J(cfg.STORY_TITLE)};
  sceneImg = function (i) { return STORY[i].img; };
  sceneAud = function (i, l) { return l === 'zh' ? STORY[i].za : STORY[i].ea; };
  GIFTS = ${J(cfg.GIFTS)};
  XEP = ${J(cfg.XEP.map(r => ({ title: r.title, from: r.from, to: r.to, s: r.s })))}.map(r => ({ title: r.title, from: r.from, to: r.to, scenes: r.s.map(i => STORY[i]) }));

  const CN = ${J(CNOUT)};
  cnSets = function () { return CN; };

  /* Chào bạn mới: bạn được quay trúng đóng vai cô giáo, cả lớp nói câu chào, bạn đáp lại bằng câu của cô trong bài */
  INTRO = ${J(INTROOUT)};

  BOSS = Object.assign({}, BOSS, { story: ${J(B.story)} });
  BOSS_ITEMS = ${J(items)};${cfg.extra ? `
  /* bản buổi học riêng (khung khác): ghép thẻ, gameshow, hộp quà bí mật, Show and Tell */
${Object.entries(cfg.extra).map(([k, v]) => `  ${k} = ${J(v)};`).join('\n')}` : ''}
})();
`;
  fs.writeFileSync(path.join(ZOOM, cfg.file), out);
  console.log('Đã ghi ' + cfg.file + ': ' + Object.keys(WOUT).length + ' từ/câu, ' + cfg.QUIZ.length + ' câu ôn, ' + cfg.TONES.length + ' thanh điệu, ' + cfg.DTC.length + ' lượt Đọc theo cô, ' + cfg.NOI.length + ' mục Nói theo cô, ' + cfg.STORY.length + ' cảnh truyện, ' + items.length + ' câu đập chuột, ' + cfg.CN.length + ' tranh Cô nói – con nói.');
  /* tóm tắt cho trang hướng dẫn giáo viên */
  const tomtat = { id: cfg.id, W: WOUT, QUIZ: cfg.QUIZ, TONES: cfg.TONES, DTC: cfg.DTC, NOI: cfg.NOI, STORY: SOUT, STORY_TITLE: cfg.STORY_TITLE, XEP: cfg.XEP, CN: CNOUT, INTRO: INTROOUT, BOSS: { story: B.story, soCau: items.length } };
  fs.writeFileSync(path.join(__dirname, cfg.id + '.json'), J(tomtat, null, 1) + '\n');
}
module.exports = { bank, build, REPO, ZOOM };
