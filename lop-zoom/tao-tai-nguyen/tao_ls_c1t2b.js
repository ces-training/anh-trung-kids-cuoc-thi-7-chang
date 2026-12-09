/* Sinh lop-zoom/lz-ls-c1t2b.js – BẢN RIÊNG (khung mới, 10/12/2026) của Lớp Zoom Little Seed · Chặng 1 · Zoom 2 "Sinh nhật của Bông".
   Bản đã chốt (tao_ls_c1t2.js → lz-ls-c1t2.js, mã khoá ls-c1t2) giữ nguyên, không bị tệp này đụng tới.
   Khung buổi theo hai skill Little Seed / Canopy: Thẻ từ → Ghép thẻ cả lớp → Câu cá cả lớp → Máy bay thanh điệu → Nghe truyện, xếp tranh
   → Gameshow MC Leo → Hộp quà bí mật → Show and Tell → Huy hiệu. Chỉ dùng câu, tranh, giọng bài ngày 1–12; không chữ Trung mới.
   Phần W, TONES, NOI, STORY, XEP, BOSS chép y từ tao_ls_c1t2.js (nội dung bài không đổi).
   Chạy: node lop-zoom/tao-tai-nguyen/tao_ls_c1t2b.js */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-ls', 'little-seed-data.js'), 12, 1, { vuong: true });
const C = (en, zh) => b.card(en, zh), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu ----------
   Ba thẻ số one, two, three là ba chiếc bánh chỉ khác số nến nên không bao giờ đặt chung một câu hỏi.
   name, what, my, you, your là thẻ chữ (không có tranh). Thẻ "see you" (见) chỉ dùng cho máy bay thanh điệu. ---------- */
const W = {
  teacher: C('teacher', '老师'), friend: C('friend', '朋友'),
  s_all: S(8, 12),     // Hello, everyone!
  s_bye: S(8, 19),     // Goodbye, all! See you tomorrow!
  s_five: S(11, 0),    // One, two, three, four, five!
  s_sixyay: S(11, 3),  // Six! Yay!
  one: C('one', '一'), two: C('two', '二'), three: C('three', '三'),
  name: C('name', '名字'), what: C('what', '什么'), my: C('my', '我的'), you: C('you', '你'), your: C('your', '你的'),
  hello: C('hello', '你好'), goodbye: C('goodbye', '再见'), kitten: C('kitten', '小猫'), puppy: C('puppy', '小狗'), mommy: C('mommy', '妈妈'), daddy: C('daddy', '爸爸'),
  seeyou: C('see you', '见'),
  // câu và cụm trong truyện (tranh cảnh truyện, mỗi cảnh một tranh khác nhau)
  s_cake: S(10, 0),     // Hello, cake!
  s_count: S(10, 1),    // Let's count! One, two, three!
  s_yay: S(10, 2),      // One, two, three! Yay!
  s_three: S(10, 3),    // Mommy, Daddy, Bông! Three!
  s_no6: S(11, 1),      // No, Mommy! Six!
  s_six: S(11, 2),      // Four, five, six! I'm six!
  s_bday: S(12, 0),     // Happy birthday!
  s_name: S(12, 1),     // Hello! What's your name?
  s_puppy: S(12, 2),    // My name is Puppy! Woof!
  s_kitten: S(12, 3),   // My name is Kitten! Meow!
};

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ), mỗi câu một mục.
   Mỗi câu chỉ có tối đa một chiếc bánh (one, two, three). ---------- */
const QUIZ = [
  { k: 'one', l: 'en', o: ['one', 'kitten', 'daddy'] },
  { k: 'name', l: 'zh', o: ['name', 'what', 'kitten'] },
  { k: 'puppy', l: 'en', o: ['mommy', 'puppy', 'two'] },
  { k: 'you', l: 'zh', o: ['you', 'my', 'hello'] },
  { k: 'two', l: 'doc', chu: '二', a: 'zh', nghe: true, o: ['kitten', 'two', 'daddy'] },
  { k: 'what', l: 'en', o: ['what', 'your', 'puppy'] },
  { k: 'three', l: 'zh', o: ['mommy', 'three', 'goodbye'] },
  { k: 'my', l: 'en', o: ['my', 'you', 'three'] },
  { k: 'hello', l: 'doc', chu: '你好', a: 'zh', nghe: true, o: ['hello', 'goodbye', 'kitten'] },
  { k: 'kitten', l: 'zh', o: ['kitten', 'puppy', 'one'] },
];

/* ---------- Máy bay thanh điệu: các thẻ một chữ trong ngày 1–12 (các từ hai chữ như 名字, 什么, 我的, 你的 có thanh nhẹ; 你好 là hai thanh 3 nên không dùng).
   t = đường bay đúng: 1 ngang, 2 lên, 3 lượn, 4 xuống. ---------- */
const TONES = [
  { k: 'you', c: '你', py: 'nǐ', p0: 'ni', t: 3 },
  { k: 'two', c: '二', py: 'èr', p0: 'er', t: 4 },
  { k: 'three', c: '三', py: 'sān', p0: 'san', t: 1 },
  { k: 'seeyou', c: '见', py: 'jiàn', p0: 'jian', t: 4 },
  { k: 'one', c: '一', py: 'yī', p0: 'yi', t: 1 },
];
const TONE_TIP = 'Cả năm chữ đều là chữ một tiếng: con chọn thẳng đường bay 1–4. 你 (lượn xuống rồi lên), 二 (lao xuống), 三 (bay ngang), 见 (lao xuống), 一 (bay ngang).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'name', l: 'en', o: ['name', 'what', 'my'] },
  { k: 'you', l: 'zh', o: ['you', 'your', 'what'] },
  { k: 'three', l: 'en', o: ['three', 'kitten', 'mommy'] },
  { k: 'puppy', l: 'zh', o: ['mommy', 'puppy', 'daddy'] },
  { k: 'what', l: 'en', o: ['you', 'what', 'your'] },
  { k: 'two', l: 'zh', o: ['puppy', 'two', 'hello'] },
  { k: 's_name', l: 'en', o: ['s_cake', 's_name', 's_six'] },
  { k: 's_six', l: 'zh', o: ['s_cake', 's_name', 's_six'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (16 mục) ---------- */
const NOI = [].concat(
  ['name', 'what', 'my', 'you', 'your', 'one', 'two', 'three'].map(k => ({ k, g: 'tu' })),
  ['s_cake', 's_count', 's_bday'].map(k => ({ k, g: 'cum' })),
  ['s_name', 's_puppy', 's_kitten', 's_no6', 's_three'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện: 4 cảnh sinh nhật của Bông + 4 cảnh ôn lời chào của Bông (Leo, Anna, Xiaomei, Vũ), mỗi cảnh một tranh khác hẳn nhau ---------- */
const STORY = [S(10, 0), S(10, 3), S(11, 2), S(12, 0), S(8, 8), S(8, 9), S(8, 10), S(8, 16)];
const XEP = [
  { title: 'Sinh nhật của Bông (phần 1): bánh, đếm số, sáu tuổi', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'Bông chào các bạn: Leo, Anna, Xiaomei, Vũ', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  { im: S(10, 0).im, lines: [S(10, 0), S(10, 1)] },     // Hello, cake! · Let's count! One, two, three!
  { im: S(11, 2).im, lines: [S(11, 1), S(11, 2)] },     // No, Mommy! Six! · Four, five, six! I'm six!
  { im: S(12, 0).im, lines: [S(11, 3), S(12, 0)] },     // Six! Yay! · Happy birthday!
  { im: S(12, 2).im, lines: [S(12, 1), S(12, 2)] },     // Hello! What's your name? · My name is Puppy! Woof!
  { im: S(12, 3).im, lines: [S(12, 1), S(12, 3)] },     // Hello! What's your name? · My name is Kitten! Meow!
  { im: S(8, 12).im, lines: [S(8, 12), S(8, 19)] },     // Hello, everyone! · Goodbye, all! See you tomorrow!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai bạn nhỏ trong truyện, cả lớp nói trước, bạn đáp ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const INTRO = {
  chao: false,
  vai: 'Con đóng vai bạn nhỏ trong truyện nhé!',
  lb: ['Hỏi tên', 'Cùng đếm'], ve: ['hỏi tên bạn', 'cùng đếm'],
  ask: { en: al(S(12, 1)), zh: zl(S(12, 1)) },          // Hello! What's your name? / 你好！你叫什么名字？
  model: { en: al(S(12, 2)), zh: zl(S(12, 2)) },        // My name is Puppy! Woof! / 我叫小狗！汪汪！
  dad: {
    ask: { en: al(S(10, 1)), zh: zl(S(10, 1)) },        // Let's count! One, two, three! / 我们数一数！一、二、三！
    model: { en: al(S(10, 2)), zh: zl(S(10, 2)) }       // One, two, three! Yay! / 一、二、三！耶！
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai bạn nhỏ trong truyện</b>: cả lớp hỏi "<b>Hello! What\'s your name?</b>" / <b class="zh">你好！你叫什么名字？</b>, bạn trả lời như trong bài: <b>My name is Puppy! Woof!</b> / <b class="zh">我叫小狗！汪汪！</b> (bạn nói được thì mời nói thêm tên thật của mình). Hoặc bấm "Cùng đếm": cả lớp nói "<b>Let\'s count! One, two, three!</b>" / <b class="zh">我们数一数！一、二、三！</b>, bạn đáp "<b>One, two, three! Yay!</b>" / <b class="zh">一、二、三！耶！</b>. Nên xen kẽ hai nút, nói tiếng nào cũng khen. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm).
   Ba chiếc bánh (one, two, three) mỗi cái nằm ở một nhóm riêng nên không bao giờ chung một câu hỏi. ---------- */
const BOSS = {
  story: '🎣 Bông mời cả lớp đi câu cá về làm tiệc sinh nhật! Cả lớp cùng câu thật nhiều cá nhé!',
  cats: {
    c1: ['one', 'kitten', 'puppy', 'mommy', 'daddy', 'hello'],
    c2: ['two', 'kitten', 'puppy', 'mommy', 'goodbye', 'daddy'],
    c3: ['three', 'hello', 'daddy', 'puppy', 'goodbye', 'kitten'],
    t1: ['name', 'what', 'my', 'you', 'your'],
    sents: ['s_cake', 's_six', 's_name', 's_puppy'],
  },
  ask: [['c1', ['one', 'kitten', 'puppy', 'mommy', 'daddy', 'hello']], ['c2', ['two', 'goodbye']], ['c3', ['three']], ['t1', ['name', 'what', 'my', 'you', 'your']],
    ['sents', ['s_cake', 's_six', 's_name', 's_puppy']]],
  doc: [['two', 'c2'], ['hello', 'c1'], ['three', 'c3'], ['daddy', 'c1']],
};

/* ======================= Phần riêng của bản khung mới ======================= */
/* Ghép thẻ cả lớp (Matching Tiles, BRIDGE 1): 4 vòng × 4 cặp tranh ↔ thẻ chữ có loa; vòng lẻ thẻ tiếng Anh, vòng chẵn thẻ tiếng Trung.
   Chỉ từ đơn có tranh (bỏ thẻ chữ name, what, my, you, your); mỗi vòng nhiều nhất một chiếc bánh (one, two, three). */
const MATCH = [
  { l: 'en', k: ['puppy', 'kitten', 'mommy', 'one'] },
  { l: 'zh', k: ['daddy', 'hello', 'goodbye', 'two'] },
  { l: 'en', k: ['three', 'teacher', 'friend', 'goodbye'] },
  { l: 'zh', k: ['puppy', 'mommy', 'one', 'friend'] },
];
/* Gameshow MC Leo (BRIDGE 1–3), 8 câu từ truyện "Sinh nhật của Bông":
   t 'pic' = nghe câu truyện, chọn tranh cảnh; t 'xl' = nghe câu một tiếng, chọn câu đúng ở tiếng kia (mỗi lựa chọn có loa). Câu cuối là CÂU HỎI VÀNG. */
const GS = [
  { t: 'pic', k: 's_bday', l: 'zh', o: ['s_bday', 's_name', 's_count'] },
  { t: 'xl', k: 's_puppy', l: 'en', o: ['s_puppy', 's_kitten', 's_bday'] },
  { t: 'pic', k: 's_six', l: 'en', o: ['s_cake', 's_six', 's_kitten'] },
  { t: 'xl', k: 's_count', l: 'zh', o: ['s_count', 's_bday', 's_cake'] },
  { t: 'pic', k: 's_kitten', l: 'zh', o: ['s_three', 's_bday', 's_kitten'] },
  { t: 'xl', k: 's_no6', l: 'en', o: ['s_three', 's_no6', 's_name'] },
  { t: 'pic', k: 's_name', l: 'en', o: ['s_name', 's_yay', 's_no6'] },
  { t: 'xl', k: 's_name', l: 'zh', o: ['s_kitten', 's_sixyay', 's_name'] },
];
/* Hộp quà bí mật (Thực hành BRIDGE 1): bạn trong truyện nói một từ, 3 hộp quà có loa ở tiếng kia, bé nghe rồi mở đúng hộp. */
const HOP = [
  { nv: 'leo', k: 'puppy', l: 'en', o: ['kitten', 'puppy', 'mommy'] },
  { nv: 'xiaomei', k: 'three', l: 'zh', o: ['three', 'two', 'mommy'] },
  { nv: 'anna', k: 'daddy', l: 'en', o: ['mommy', 'hello', 'daddy'] },
  { nv: 'bong', k: 'goodbye', l: 'zh', o: ['goodbye', 'kitten', 'hello'] },
  { nv: 'leo', k: 'one', l: 'en', o: ['three', 'one', 'puppy'] },
  { nv: 'xiaomei', k: 'kitten', l: 'zh', o: ['puppy', 'daddy', 'kitten'] },
];
/* Show and Tell: bạn được quay trúng giơ đồ vật / tranh lên camera Zoom và nói 4 bước (câu mẫu là câu trong bài, chỗ … là của con). */
const SHOW = {
  vat: 'Con giơ lên một món con thích (thú bông, ảnh ba mẹ, tranh bánh sinh nhật con vẽ) và nói tên bằng tiếng Anh hoặc tiếng Trung.',
  buoc: [
    { n: 'Chào cả lớp', k: 's_all', en: 'Hello, everyone!', zh: '大家好！' },
    { n: 'Tên con', k: 's_puppy', en: 'My name is …', zh: '我叫……', mau: true },
    { n: 'Tuổi con', k: 's_six', en: "I'm … !", zh: '我……岁！', mau: true },
    { n: 'Khoe đồ vật', vat: true, tu: ['puppy', 'kitten', 'mommy', 'daddy', 'friend', 'one', 'two', 'three'] },
    { n: 'Chào tạm biệt', k: 'goodbye', en: 'Goodbye!', zh: '再见！' },
  ],
};
require('./kiem_b')(W, b.miss, { MATCH, GS, HOP, SHOW });

build({
  id: 'ls-c1t2b', file: 'lz-ls-c1t2b.js', generator: 'tao_ls_c1t2b.js', phamVi: 'ngày 7–12 của chặng 1',
  tieuDe: 'Little Seed · Chặng 1 · Zoom 2 · bản khung mới "Sinh nhật của Bông"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Sinh nhật của Bông', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
  extra: { MATCH, GS, HOP, SHOW },
});
