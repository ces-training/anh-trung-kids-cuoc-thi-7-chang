/* Sinh lop-zoom/lz-sd-c1t1.js – nội dung Lớp Zoom Seedling · Chặng 1 · Zoom 1 "Chào hỏi và cơ thể – Cô Lan, ông và Bông".
   Nội dung lấy đúng ngày 1–6 của chặng 1 (cuoc-thi-mua-3/bai-sd/seedling-data.js): Phần Greeting (chào cô Lan, chào ông, xin lỗi, hẹn ngày mai)
   và Phần Body (đầu, mắt, mũi, tóc, tay, chân, ngón tay, miệng, tai, vai, đầu gối).
   Trên web cuộc thi khoá này tên là "Seedling" (tên nội bộ trong dữ liệu và máy chủ vẫn là 'canopy').
   Chạy: node lop-zoom/tao-tai-nguyen/tao_sd_c1t1.js  (báo lỗi nếu thiếu tranh, giọng hoặc nội dung chưa hợp lệ) */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-sd', 'seedling-data.js'), 6);
const C = (en, zh) => b.card(en, zh), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu (khớp thẻ học ngày 1–6; mỗi từ một tranh cố định, đúng bộ tranh của web học) ---------- */
const W = {
  // chào hỏi
  hello: C('hello', '你好'), goodbye: C('goodbye', '再见'), mommy: C('mommy', '妈妈'), daddy: C('daddy', '爸爸'), kitten: C('kitten', '小猫'),
  teacher: C('teacher', '老师'), everyone: C('everyone', '大家'),
  gm: C('good morning', '早上好'), lan: C('Mrs Lan', 'Lan老师'), sorry: C('sorry', '对不起'), kids: C('Hello, kids!', '你们好'),
  // cơ thể
  head: C('head', '头'), eyes: C('eyes', '眼睛'), nose: C('nose', '鼻子'), body: C('body', '身体'), hair: C('hair', '头发'),
  arm: C('arm', '胳膊'), leg: C('leg', '腿'), finger: C('finger', '手指'), mouth: C('mouth', '嘴巴'), ears: C('ears', '耳朵'),
  feet: C('feet', '脚'), toe: C('toe', '脚趾'), shoulder: C('shoulder', '肩膀'), knee: C('knee', '膝盖'), open: C('open your mouth', '张大口'),
  // câu
  s_gm: S(1, 1),                                  // Good morning, Mrs Lan!
  s_gpa: C('Hello, Grandpa!', '爷爷，您好！'),
  s_bye: C('Goodbye, Mrs Lan!', 'Lan老师再见'),
  s_tmr: C('See you tomorrow!', '明天见'),
};

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ). Không đặt cạnh nhau các tranh dễ nhầm
   (chân – đầu gối, bàn chân – ngón chân, tóc – đầu; cảnh có cô Lan – cảnh cô Lan một mình). ---------- */
const QUIZ = [
  { k: 'head', l: 'en', o: ['head', 'knee', 'nose'] },
  { k: 'eyes', l: 'zh', o: ['nose', 'eyes', 'mouth'] },
  { k: 'sorry', l: 'en', o: ['sorry', 'kids', 'lan'] },
  { k: 'arm', l: 'zh', o: ['finger', 'arm', 'ears'] },
  { k: 'head', l: 'doc', chu: '头', a: 'zh', nghe: true, o: ['mouth', 'head', 'feet'] },
  { k: 'gm', l: 'zh', o: ['gm', 'sorry', 'kids'] },
  { k: 'shoulder', l: 'en', o: ['shoulder', 'finger', 'toe'] },
  { k: 'leg', l: 'zh', o: ['hair', 'leg', 'ears'] },
  { k: 'ears', l: 'doc', chu: '耳朵', a: 'zh', nghe: true, o: ['ears', 'eyes', 'nose'] },
  { k: 'knee', l: 'en', o: ['head', 'knee', 'feet'] },
];

/* ---------- Máy bay thanh điệu: 头 và 腿 một chữ, còn lại từ hai chữ có thanh đầu + thanh sau đều rõ
   (bỏ từ có thanh nhẹ và biến điệu 3+3: 眼睛, 鼻子, 头发, 嘴巴, 手指, 脚趾). Mã = thanh đầu×10 + thanh sau. ---------- */
const TONES = [
  { k: 'head', c: '头', py: 'tóu', p0: 'tou', t: 2 },
  { k: 'shoulder', c: '肩膀', py: 'jiānbǎng', p0: 'jianbang', o: [31, 13, 11, 14], t: 2 },
  { k: 'leg', c: '腿', py: 'tuǐ', p0: 'tui', t: 3 },
  { k: 'knee', c: '膝盖', py: 'xīgài', p0: 'xigai', o: [14, 41, 13, 11], t: 1 },
  { k: 'body', c: '身体', py: 'shēntǐ', p0: 'shenti', o: [11, 31, 41, 13], t: 4 },
  { k: 'teacher', c: '老师', py: 'lǎoshī', p0: 'laoshi', o: [13, 11, 31, 41], t: 3 },
  { k: 'goodbye', c: '再见', py: 'zàijiàn', p0: 'zaijian', o: [14, 44, 41, 11], t: 2 },
  { k: 'everyone', c: '大家', py: 'dàjiā', p0: 'dajia', o: [41, 11, 14, 31], t: 1 },
];
const TONE_TIP = '头 và 腿 một chữ: chọn thẳng đường bay 1–4 (头 bay lên, 腿 lượn xuống rồi lên). Từ hai chữ: con chọn đường bay của <b>cả hai tiếng</b>: 肩膀 (ngang rồi lượn), 膝盖 (ngang rồi xuống), 身体 (ngang rồi lượn), 老师 (lượn rồi ngang), 再见 (xuống rồi xuống), 大家 (xuống rồi ngang).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'nose', l: 'en', o: ['hair', 'nose', 'ears'] },
  { k: 'eyes', l: 'zh', o: ['eyes', 'mouth', 'nose'] },
  { k: 'arm', l: 'en', o: ['leg', 'arm', 'finger'] },
  { k: 'mouth', l: 'zh', o: ['ears', 'mouth', 'hair'] },
  { k: 'feet', l: 'en', o: ['feet', 'finger', 'head'] },
  { k: 'toe', l: 'zh', o: ['toe', 'shoulder', 'ears'] },
  { k: 'knee', l: 'en', o: ['knee', 'hair', 'arm'] },
  { k: 'hair', l: 'zh', o: ['hair', 'mouth', 'finger'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (17 mục) ---------- */
const NOI = [].concat(
  ['head', 'eyes', 'nose', 'hair', 'arm', 'leg', 'finger', 'shoulder', 'knee'].map(k => ({ k, g: 'tu' })),
  ['gm', 'lan', 'sorry', 'open'].map(k => ({ k, g: 'cum' })),
  ['s_gm', 's_gpa', 's_bye', 's_tmr'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện: 8 cảnh của bài, mỗi cảnh một tranh khác hẳn nhau.
   Phần 1 (Greeting): chào cô Lan · "Cảm ơn ba" · xin lỗi Leo · tạm biệt cả lớp. Phần 2 (Body): đầu · tay chân dài · năm ngón chân · vỗ tay, giậm chân. ---------- */
const STORY = [S(1, 1), S(2, 6), S(3, 2), S(3, 4), S(4, 5), S(5, 1), S(6, 3), S(6, 4)];
const XEP = [
  { title: 'Cô Lan và các bạn (phần 1): chào cô, xin lỗi, tạm biệt', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'Bông và ông xem biểu diễn (phần 2): cơ thể', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  { im: S(1, 1).im, lines: [S(1, 1), S(1, 2)] },     // Good morning, Mrs Lan! · Good morning, Bông! Hello, Grandpa!
  { im: S(2, 4).im, lines: [S(2, 4), S(2, 5)] },     // Hello, kids! · Hello!
  { im: S(3, 2).im, lines: [S(3, 2), S(3, 3)] },     // Sorry, sorry, Leo! · OK, Bông!
  { im: S(3, 4).im, lines: [S(3, 4), S(3, 5)] },     // Goodbye, class! See you tomorrow! · Goodbye, Mrs Lan!
  { im: S(4, 5).im, lines: [S(4, 5), S(4, 6)] },     // This is my head. · I've got long black hair.
  { im: S(5, 1).im, lines: [S(5, 1), S(5, 3)] },     // Look, Grandpa! Long arms, long legs! · Five fingers!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai cô Lan ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const INTRO = {
  vai: 'Con đóng vai cô Lan nhé!',
  lb: ['Chào buổi sáng', 'Tạm biệt cô'], ve: ['chào cô Lan buổi sáng', 'tạm biệt cô Lan'],
  ask: { en: al(S(1, 1)), zh: zl(S(1, 1)) },           // Good morning, Mrs Lan! / Lan老师，早上好！
  model: { en: al(S(2, 0)), zh: zl(S(2, 0)) },         // Good morning, class! / 小朋友们，早上好！
  dad: {
    ask: { en: al(S(3, 5)), zh: zl(S(3, 5)) },         // Goodbye, Mrs Lan! / Lan老师再见！
    model: { en: al(S(3, 4)), zh: zl(S(3, 4)) }        // Goodbye, class! See you tomorrow! / 小朋友们，再见！明天见！
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai cô Lan</b> đứng trước lớp: cả lớp chào "<b>Good morning, Mrs Lan!</b>" (hoặc tạm biệt "Goodbye, Mrs Lan!"), bạn nói lại như cô Lan trong bài: <b>Good morning, class!</b> / <b class="zh">小朋友们，早上好！</b> (hoặc <b>Goodbye, class! See you tomorrow!</b> / <b class="zh">小朋友们，再见！明天见！</b>). Nên xen kẽ hai nút. Con nói tiếng nào cũng khen; con nói được thì cô mời nói thêm tiếng kia, hoặc cô nói cùng con. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm) ---------- */
const BOSS = {
  story: '🐭 Chuột khổng lồ chui lên làm rối tung lời chào ở trường và các bộ phận cơ thể! Cả lớp cùng đập để biến chuột thành quả trứng nhé!',
  cats: {
    faces: ['head', 'eyes', 'nose', 'mouth', 'ears', 'hair', 'finger', 'shoulder'],
    legs: ['knee', 'feet', 'arm', 'head', 'nose', 'ears'],
    toes: ['leg', 'arm', 'toe', 'eyes', 'mouth', 'hair'],
    greet: ['kids', 'sorry', 'gm'],
  },
  ask: [['faces', ['head', 'eyes', 'nose', 'mouth', 'ears', 'hair', 'finger', 'shoulder']], ['legs', ['knee', 'feet']], ['toes', ['leg', 'arm', 'toe']], ['greet', ['kids', 'sorry', 'gm']]],
  doc: [['head', 'faces'], ['ears', 'faces'], ['leg', 'toes'], ['feet', 'legs']],
};

build({
  id: 'sd-c1t1', file: 'lz-sd-c1t1.js', generator: 'tao_sd_c1t1.js', tieuDe: 'Seedling · Chặng 1 · Zoom 1 "Chào hỏi và cơ thể – Cô Lan, ông và Bông"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Cô Lan, ông và Bông', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
});
