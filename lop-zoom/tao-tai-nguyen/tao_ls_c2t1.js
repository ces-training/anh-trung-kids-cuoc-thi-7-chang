/* Sinh lop-zoom/lz-ls-c2t1.js – nội dung Lớp Zoom Little Seed · Chặng 2 · Zoom 1 "Sinh nhật của Bông – Ai đây?".
   Nội dung lấy đúng ngày 15–20 (cuoc-thi-mua-3/bai-ls/little-seed-data.js): truyện "Bông's Birthday" (đếm 1–6, hỏi tên, hỏi tuổi, chúc mừng sinh nhật)
   và Phần "Ai đây?" (ông, bà, anh, chị, em gái; he / she; who). Thẻ học chỉ lấy trong ngày 15–20; câu lấy từ cảnh truyện ngày 15, 18, 19, 20.
   Chạy: node lop-zoom/tao-tai-nguyen/tao_ls_c2t1.js  (báo lỗi nếu thiếu tranh, giọng hoặc nội dung chưa hợp lệ) */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-ls', 'little-seed-data.js'), 20, 15, { vuong: true });
const C = (en, zh) => b.card(en, zh), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu ----------
   Thẻ người (ông, bà, anh, chị, em gái) và hai chiếc bánh (1 nến, 2 nến) có tranh thật; name, what, my, you, your, who, he, she là thẻ chữ.
   Hai thẻ 他 (he) và 她 (she) đọc giống nhau (tā): chỉ đặt chung một câu hỏi khi con nghe tiếng Anh. */
const W = {
  grandpa: C('grandpa', '爷爷'), grandma: C('grandma', '奶奶'),
  bbro: C('big brother', '哥哥'), bsis: C('big sister', '姐姐'), lsis: C('little sister', '妹妹'),
  one: C('one', '一'), two: C('two', '二'),
  name: C('name', '名字'), what: C('what', '什么'), my: C('my', '我的'), you: C('you', '你'), your: C('your', '你的'),
  who: C('who', '谁'), he: C('he', '他'), she: C('she', '她'),
  // câu và cụm trong truyện (tranh cảnh truyện, mỗi cảnh một tranh khác nhau)
  s_cake: S(15, 0),    // Hello, cake!
  s_six: S(15, 6),     // Four, five, six! I'm six!
  s_bday: S(15, 8),    // Happy birthday!
  s_name: S(15, 14),   // What's your name?
  s_anna: S(15, 15),   // My name is Anna!
  s_old: S(15, 16),    // How old are you, Bông?
  s_im6: S(15, 17),    // I'm six!
  s_hbb: S(15, 19),    // Happy birthday, Bông!
  s_gpa: S(18, 3),     // He is my grandpa!
  s_gma: S(19, 2),     // She is my grandma!
};

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ), mỗi câu một mục.
   Không đặt cạnh nhau hai chiếc bánh (1 nến – 2 nến), không đặt he và she khi con nghe tiếng Trung. ---------- */
const QUIZ = [
  { k: 'grandpa', l: 'en', o: ['grandma', 'grandpa', 'bbro'] },
  { k: 'bsis', l: 'zh', o: ['bsis', 'lsis', 'grandpa'] },
  { k: 'one', l: 'en', o: ['grandma', 'one', 'lsis'] },
  { k: 'who', l: 'zh', o: ['name', 'who', 'what'] },
  { k: 'two', l: 'doc', chu: '二', a: 'zh', nghe: true, o: ['grandpa', 'two', 'bbro'] },
  { k: 'lsis', l: 'en', o: ['lsis', 'grandma', 'one'] },
  { k: 'grandma', l: 'zh', o: ['bsis', 'grandma', 'two'] },
  { k: 'she', l: 'en', o: ['she', 'he', 'you'] },
  { k: 'bbro', l: 'doc', chu: '哥哥', a: 'zh', nghe: true, o: ['bbro', 'lsis', 'one'] },
  { k: 'what', l: 'zh', o: ['what', 'my', 'name'] },
];

/* ---------- Máy bay thanh điệu: các từ một chữ trong thẻ ngày 15–20 (các từ hai chữ như 爷爷, 奶奶, 哥哥, 什么 đều có thanh nhẹ nên không dùng).
   t = đường bay đúng: 1 ngang, 2 lên, 3 lượn, 4 xuống. ---------- */
const TONES = [
  { k: 'you', c: '你', py: 'nǐ', p0: 'ni', t: 3 },
  { k: 'two', c: '二', py: 'èr', p0: 'er', t: 4 },
  { k: 'he', c: '他', py: 'tā', p0: 'ta', t: 1 },
  { k: 'who', c: '谁', py: 'shéi', p0: 'shei', t: 2 },
  { k: 'one', c: '一', py: 'yī', p0: 'yi', t: 1 },
];
const TONE_TIP = 'Cả năm chữ đều là chữ một tiếng: con chọn thẳng đường bay 1–4. 你 (lượn xuống rồi lên), 二 (lao xuống), 他 (bay ngang), 谁 (bay lên), 一 (bay ngang).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'grandma', l: 'en', o: ['grandma', 'grandpa', 'lsis'] },
  { k: 'bbro', l: 'zh', o: ['lsis', 'bbro', 'bsis'] },
  { k: 'bsis', l: 'en', o: ['bsis', 'bbro', 'grandma'] },
  { k: 'grandpa', l: 'zh', o: ['grandma', 'grandpa', 'bbro'] },
  { k: 'lsis', l: 'en', o: ['grandpa', 'lsis', 'bsis'] },
  { k: 'one', l: 'zh', o: ['grandpa', 'one', 'lsis'] },
  { k: 's_anna', l: 'en', o: ['s_cake', 's_anna', 's_hbb'] },
  { k: 's_hbb', l: 'zh', o: ['s_cake', 's_anna', 's_hbb'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (16 mục) ---------- */
const NOI = [].concat(
  ['grandpa', 'grandma', 'bbro', 'bsis', 'lsis', 'one', 'two', 'who'].map(k => ({ k, g: 'tu' })),
  ['s_cake', 's_bday', 's_im6'].map(k => ({ k, g: 'cum' })),
  ['s_name', 's_anna', 's_old', 's_gpa', 's_gma'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện: 4 cảnh sinh nhật của Bông + 4 cảnh "Ai đây?", mỗi cảnh một tranh khác hẳn nhau ---------- */
const STORY = [S(15, 0), S(15, 6), S(15, 15), S(15, 19), S(18, 3), S(19, 2), S(20, 1), S(20, 3)];
const XEP = [
  { title: 'Sinh nhật của Bông (phần 1): đếm số, kết bạn', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'Ai đây? (phần 2): ông, bà, anh, chị', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  { im: S(15, 0).im, lines: [S(15, 0), S(15, 8)] },     // Hello, cake! · Happy birthday!
  { im: S(15, 15).im, lines: [S(15, 14), S(15, 15)] },  // What's your name? · My name is Anna!
  { im: S(15, 16).im, lines: [S(15, 16), S(15, 17)] },  // How old are you, Bông? · I'm six!
  { im: S(18, 3).im, lines: [S(18, 2), S(18, 3)] },     // Who is he? · He is my grandpa!
  { im: S(19, 2).im, lines: [S(19, 1), S(19, 2)] },     // Who is she? · She is my grandma!
  { im: S(20, 3).im, lines: [S(20, 1), S(20, 3)] },     // My big brother! · My big sister! She is six!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai bạn nhỏ trong truyện, cả lớp HỎI, bạn trả lời ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const INTRO = {
  chao: false,
  vai: 'Con đóng vai bạn nhỏ trong truyện nhé!',
  lb: ['Hỏi tên', 'Hỏi tuổi'], ve: ['hỏi tên bạn', 'hỏi tuổi bạn'],
  ask: { en: al(S(15, 14)), zh: zl(S(15, 14)) },        // What's your name? / 你叫什么名字？
  model: { en: al(S(15, 15)), zh: zl(S(15, 15)) },      // My name is Anna! / 我叫Anna！
  dad: {
    ask: { en: al(S(15, 16)), zh: zl(S(15, 16)) },      // How old are you, Bông? / Bông，你几岁？
    model: { en: al(S(15, 17)), zh: zl(S(15, 17)) }     // I'm six! / 我六岁！
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai bạn nhỏ trong truyện</b>: cả lớp hỏi "<b>What\'s your name?</b>" / <b class="zh">你叫什么名字？</b> (hoặc hỏi tuổi "<b>How old are you, Bông?</b>" / <b class="zh">Bông，你几岁？</b>), bạn trả lời như trong bài: <b>My name is Anna!</b> / <b class="zh">我叫Anna！</b> (hoặc <b>I\'m six!</b> / <b class="zh">我六岁！</b>). Bạn nói được thì cô mời nói thêm tên thật hoặc tuổi thật của mình, nói tiếng nào cũng khen. Nên xen kẽ hai nút. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm).
   Hai thẻ chữ he và she nằm ở hai nhóm khác nhau để khi con nghe tiếng Trung (cùng đọc tā) không có câu nào chứa cả hai.
   Hai chiếc bánh: one ở nhóm words, two ở nhóm nums, không bao giờ chung một câu hỏi. ---------- */
const BOSS = {
  story: '🐭 Chuột khổng lồ chui lên làm lẫn lộn tên và người thân trong nhà Bông! Cả lớp cùng đập để biến chuột thành quả trứng nhé!',
  cats: {
    words: ['grandpa', 'grandma', 'bbro', 'bsis', 'lsis', 'one'],
    nums: ['two', 'grandpa', 'bbro', 'lsis', 'grandma'],
    c1: ['name', 'what', 'my', 'you', 'who', 'he'],
    c2: ['she', 'your', 'name', 'what', 'who'],
    sents: ['s_cake', 's_six', 's_anna', 's_hbb', 's_gpa', 's_gma'],
  },
  ask: [['words', ['grandpa', 'grandma', 'bbro', 'bsis', 'lsis', 'one']], ['nums', ['two']], ['c1', ['name', 'what', 'my', 'you', 'who', 'he']], ['c2', ['she', 'your']],
    ['sents', ['s_cake', 's_six', 's_anna', 's_hbb', 's_gpa', 's_gma']]],
  doc: [['grandpa', 'words'], ['bbro', 'words'], ['two', 'nums'], ['lsis', 'words']],
};

build({
  id: 'ls-c2t1', file: 'lz-ls-c2t1.js', generator: 'tao_ls_c2t1.js', phamVi: 'ngày 15–20 của chặng 2',
  tieuDe: 'Little Seed · Chặng 2 · Zoom 1 "Sinh nhật của Bông – Ai đây?"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Sinh nhật của Bông – Ai đây?', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
});
