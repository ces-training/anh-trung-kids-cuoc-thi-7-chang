/* Sinh lop-zoom/lz-ls-c1t1.js – nội dung Lớp Zoom Little Seed · Chặng 1 · Zoom 1 "Chào hỏi – Một ngày của Bông".
   Nội dung lấy đúng ngày 1–6 của chặng 1 (cuoc-thi-mua-3/bai-ls/little-seed-data.js): chào buổi sáng, chào mẹ, mèo con, cô giáo,
   bạn, tạm biệt – hẹn ngày mai, chào ba, cún con, chúc ngủ ngon. Ngày 6 là cả truyện "Bông's Day".
   Chạy: node lop-zoom/tao-tai-nguyen/tao_ls_c1t1.js  (báo lỗi nếu thiếu tranh, giọng hoặc nội dung chưa hợp lệ) */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-ls', 'little-seed-data.js'), 6);
const C = (en, zh) => b.card(en, zh), P = (en, zh, kieu) => b.card(en, zh, { s: kieu }), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu (khớp thẻ học ngày 1–5) ---------- */
const W = {
  // từ có 3 kiểu vẽ (_l1 _l2 _l3) ở web học; trong buổi Zoom mỗi từ dùng MỘT kiểu cố định, chọn sao cho các tranh không giống nhau
  // (trước đây hello, friend, goodbye, everyone hay ra cùng cảnh thỏ và gấu nên con dễ nhầm):
  hello: P('hello', '你好', 2),        // thỏ và gấu vẫy tay trong vườn
  goodbye: P('goodbye', '再见', 2),    // bạn nhỏ vẫy tay trên xe buýt
  friend: P('friend', '朋友', 1),      // hai bạn nhỏ nắm tay
  everyone: P('everyone', '大家', 3),  // các bạn chơi ở sân chơi
  teacher: P('teacher', '老师', 1),    // cô hươu trong lớp
  kitten: P('kitten', '小猫', 2), puppy: P('puppy', '小狗', 3),
  // mẹ và ba của Bông: một tranh cố định (kiểu _l1, người thật như trong truyện Bông), không dùng thỏ / gấu
  mommy: C('mommy', '妈妈'), daddy: C('daddy', '爸爸'),
  // cụm (một tranh cố định)
  gm: C('good morning', '早上好'), gn: C('good night', '晚安'), lg: C("Let's go!", '走吧'),
  tmr: C('tomorrow', '明天'),
  // câu trong truyện (tranh cảnh truyện)
  s_gm: S(1, 0),    // Good morning, mommy!
  s_bk: S(1, 3),    // Goodbye, kitten!
  s_ht: S(2, 0),    // Hello, teacher!
  s_hf: S(3, 2),    // Hello, friend!
  s_ba: S(4, 1),    // Goodbye, all! See you tomorrow!
  s_hd: S(5, 0),    // Hello, daddy!
  s_hp: S(5, 3),    // Hello, puppy!
  s_gp: S(5, 5),    // Good night, puppy!
};

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ), mỗi câu một mục khác nhau
   (8 từ trừ everyone + good morning + Let's go!; good night có ở Máy bay thanh điệu). Tranh mỗi từ cố định, không có hai tranh giống nhau trong một câu;
   tranh Let's go! (Bông đi cùng ba) không đặt cạnh tranh daddy. ---------- */
const QUIZ = [
  { k: 'mommy', l: 'en', o: ['daddy', 'mommy', 'kitten'] },
  { k: 'teacher', l: 'zh', o: ['teacher', 'puppy', 'mommy'] },
  { k: 'goodbye', l: 'en', o: ['hello', 'kitten', 'goodbye'] },
  { k: 'kitten', l: 'zh', o: ['puppy', 'kitten', 'daddy'] },
  { k: 'daddy', l: 'doc', chu: '爸爸', a: 'zh', nghe: true, o: ['mommy', 'daddy', 'teacher'] },
  { k: 'puppy', l: 'en', o: ['puppy', 'teacher', 'goodbye'] },
  { k: 'hello', l: 'zh', o: ['goodbye', 'hello', 'kitten'] },
  { k: 'friend', l: 'en', o: ['puppy', 'kitten', 'friend'] },
  { k: 'gm', l: 'zh', o: ['gm', 'gn', 'kitten'] },
  { k: 'lg', l: 'doc', chu: '走吧', a: 'zh', nghe: true, o: ['gn', 'lg', 'gm'] },
];

/* ---------- Máy bay thanh điệu: từ hai chữ, thanh đầu + thanh sau đều rõ (bỏ từ có thanh nhẹ và biến điệu: 妈妈, 你好, 小狗…).
   Chỉ dùng từ nằm trong thẻ học ngày 1–6 (không dùng 男孩 / 女孩: chỉ có ở thẻ mở rộng hoặc thẻ PreB, lib.js tự chặn).
   Con chọn đường bay hai chặng của cả từ. t = thứ tự (1–4) của đường bay đúng trong o. Mã = thanh đầu×10 + thanh sau. ---------- */
const TONES = [
  { k: 'goodbye', c: '再见', py: 'zàijiàn', p0: 'zaijian', o: [14, 44, 21, 11], t: 2 },
  { k: 'teacher', c: '老师', py: 'lǎoshī', p0: 'laoshi', o: [31, 12, 41, 22], t: 1 },
  { k: 'everyone', c: '大家', py: 'dàjiā', p0: 'dajia', o: [11, 13, 24, 41], t: 4 },
  { k: 'tmr', c: '明天', py: 'míngtiān', p0: 'mingtian', o: [41, 21, 14, 11], t: 2 },
  { k: 'gn', c: '晚安', py: 'wǎn’ān', p0: 'wanan', o: [11, 13, 31, 41], t: 3 },
];
const TONE_TIP = 'Từ hai chữ: con chọn đường bay của <b>cả hai tiếng</b> (tiếng đầu bay rồi tiếng sau bay tiếp). 再见 (hai tiếng đều lao xuống), 老师 (lượn rồi ngang), 大家 (xuống rồi ngang), 明天 (lên rồi ngang), 晚安 (lượn rồi ngang).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'teacher', l: 'en', o: ['teacher', 'mommy', 'puppy'] },
  { k: 'puppy', l: 'zh', o: ['daddy', 'puppy', 'kitten'] },
  { k: 'mommy', l: 'en', o: ['mommy', 'teacher', 'goodbye'] },
  { k: 'kitten', l: 'zh', o: ['puppy', 'kitten', 'daddy'] },
  { k: 'goodbye', l: 'en', o: ['goodbye', 'hello', 'kitten'] },
  { k: 'daddy', l: 'zh', o: ['mommy', 'daddy', 'teacher'] },
  { k: 's_gp', l: 'en', o: ['s_hd', 's_gp', 's_gm'] },
  { k: 's_hd', l: 'zh', o: ['s_hd', 's_gp', 's_gm'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (16 mục, khoảng 4 phút) ---------- */
const NOI = [].concat(
  ['hello', 'goodbye', 'mommy', 'daddy', 'kitten', 'puppy', 'teacher', 'friend'].map(k => ({ k, g: 'tu' })),
  ['gm', 'gn', 'lg'].map(k => ({ k, g: 'cum' })),
  ['s_gm', 's_ht', 's_hf', 's_ba', 's_gp'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện "Một ngày của Bông": 8 cảnh, đúng giọng nhân vật của web học, mỗi cảnh một tranh khác hẳn nhau ---------- */
const STORY = [S(1, 0), S(1, 3), S(2, 0), S(3, 2), S(4, 1), S(5, 0), S(5, 3), S(5, 5)];
const XEP = [
  { title: 'Một ngày của Bông (phần 1): chào mẹ, đến lớp', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'Một ngày của Bông (phần 2): tạm biệt cô, về nhà', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  // chào cô, chào cả lớp, chào bạn đứng đầu danh sách để bé nào cũng được luyện (mỗi bé một bộ, tối đa 6 bé)
  { im: S(2, 0).im, lines: [S(2, 0), S(4, 0), S(4, 2)] },   // Hello, teacher! · Goodbye, teacher! · See you tomorrow, teacher!
  { im: S(2, 5).im, lines: [S(3, 0), S(4, 1)] },            // Hello, everyone! · Goodbye, all! See you tomorrow!  (ba bạn chào cô và cả lớp)
  { im: S(3, 2).im, lines: [S(3, 2), S(4, 3)] },            // Hello, friend! · Goodbye, friend!
  { im: S(1, 0).im, lines: [S(1, 0), S(1, 2)] },            // Good morning, mommy! · Goodbye, mommy!
  { im: S(5, 0).im, lines: [S(5, 0), S(5, 1)] },            // Hello, daddy! · Hello, Bông!
  { im: S(5, 5).im, lines: [S(5, 3), S(5, 5)] },            // Hello, puppy! · Good night, puppy!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai cô giáo ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const INTRO = {
  vai: 'Con đóng vai cô giáo nhé!',
  lb: ['Chào cô', 'Tạm biệt cô'], ve: ['chào cô', 'tạm biệt cô'],
  ask: { en: al(S(2, 0)), zh: zl(S(2, 0)) },           // Hello, teacher! / 老师，你好！
  model: { en: al(S(3, 0)), zh: zl(S(3, 0)) },         // Hello, everyone! / 大家好！
  dad: {
    ask: { en: al(S(4, 0)), zh: zl(S(4, 0)) },         // Goodbye, teacher! / 老师，再见！
    model: { en: al(S(4, 1)), zh: zl(S(4, 1)) }        // Goodbye, all! See you tomorrow! / 大家再见！明天见！
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai cô giáo</b> đứng trước lớp: cả lớp chào "<b>Hello, teacher!</b>" (hoặc tạm biệt "Goodbye, teacher!"), bạn nói lại như cô trong bài: <b>Hello, everyone!</b> / <b class="zh">大家好！</b> (hoặc <b>Goodbye, all! See you tomorrow!</b> / <b class="zh">大家再见！明天见！</b>). Nên xen kẽ hai nút. Con nói tiếng nào cũng khen; con nói được thì cô mời nói thêm tiếng kia, hoặc cô nói cùng con. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm).
   cum: good morning, good night, Let's go! hỏi trong nhóm riêng (không có daddy, vì tranh Let's go! có ba của Bông).
   sents2: chỉ để hỏi "Goodbye, all!" (tranh cô hươu), không có tranh "Hello, teacher!" (cũng có cô hươu) để con khỏi lẫn. ---------- */
const BOSS = {
  story: '🐭 Chuột khổng lồ chui lên làm lẫn lộn lời chào của Bông! Cả lớp cùng đập để biến chuột thành quả trứng nhé!',
  cats: {
    words: ['mommy', 'daddy', 'kitten', 'puppy', 'teacher', 'goodbye', 'hello', 'friend'],
    cum: ['gm', 'gn', 'lg', 'hello', 'goodbye'],
    sents: ['s_gm', 's_bk', 's_ht', 's_hf', 's_hd', 's_hp', 's_gp'],
    sents2: ['s_ba', 's_gm', 's_bk', 's_hf', 's_hd', 's_hp', 's_gp'],
  },
  ask: [['words', ['mommy', 'daddy', 'kitten', 'puppy', 'teacher', 'goodbye', 'hello', 'friend']], ['cum', ['gm', 'gn', 'lg']],
    ['sents', ['s_gm', 's_bk', 's_ht', 's_hf', 's_hd', 's_hp', 's_gp']], ['sents2', ['s_ba']]],
  doc: [['daddy', 'words'], ['mommy', 'words'], ['teacher', 'words'], ['kitten', 'words']],
};

build({
  id: 'ls-c1t1', file: 'lz-ls-c1t1.js', generator: 'tao_ls_c1t1.js', tieuDe: 'Little Seed · Chặng 1 · Zoom 1 "Chào hỏi – Một ngày của Bông"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Một ngày của Bông', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
});
