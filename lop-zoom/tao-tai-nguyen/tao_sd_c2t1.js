/* Sinh lop-zoom/lz-sd-c2t1.js – nội dung Lớp Zoom Seedling · Chặng 2 · Zoom 1 "Sinh nhật của Vũ và ảnh gia đình".
   Nội dung lấy đúng ngày 15–20 (cuoc-thi-mua-3/bai-sd/seedling-data.js): truyện "Vũ's Birthday" (số 1–10, hỏi tuổi, lớn hơn – nhỏ hơn)
   và truyện "Our Family Photos" (ảnh gia đình: ông, bà, mẹ, anh, chị, em, em bé). Thẻ học chỉ lấy trong ngày 15–20; câu lấy từ cảnh truyện ngày 16–20.
   Trên web cuộc thi khoá này tên là "Seedling" (tên nội bộ trong dữ liệu và máy chủ vẫn là 'canopy').
   Chạy: node lop-zoom/tao-tai-nguyen/tao_sd_c2t1.js  (báo lỗi nếu thiếu tranh, giọng hoặc nội dung chưa hợp lệ) */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-sd', 'seedling-data.js'), 20, 15, { vuong: true });
const C = (en, zh) => b.card(en, zh), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu ----------
   Ba thẻ số one, three, four dùng chung một tranh chiếc bánh chỉ khác số nến nên không đưa vào câu hỏi chọn tranh.
   Thẻ 学, 中国人, 越南人, 大于, 小于 chưa có tranh nên chỉ xuất hiện trong câu của truyện (cảnh có tranh), không làm thẻ riêng. ---------- */
const W = {
  // số và vật
  ten: C('ten', '十'), eight: C('eight', '八'), three: C('three', '三'), number: C('number', '数字'), photo: C('photo', '照片'), family: C('family', '家庭'),
  // người thân (tranh nhân vật; anh, chị, em dùng tranh ảnh trong album: mỗi người một tranh khác hẳn)
  grandpa: C('grandpa', '爷爷'), grandma: C('grandma', '奶奶'), mother: C('mother', '妈妈'), girl: C('girl', '女孩'), baby: C('baby', '宝宝'),
  bbro: C('big brother', '哥哥'), bsis: C('big sister', '姐姐'), lsis: C('little sister', '妹妹'), lbro: C('little brother', '弟弟'),
  older: C('older', '大'), young: C('young', '小'),
  // cụm và câu (tranh cảnh truyện; mỗi cảnh một tranh)
  s_bday: S(16, 1),    // Happy birthday, Vũ!
  s_nice: S(16, 4),    // Nice to meet you, Xiaomei!
  s_cake: S(16, 12),   // Look! A big cake!
  s_lbaby: S(19, 4),   // Look! A baby!
  s_big: S(17, 8),     // Wow! Eight is bigger than seven!
  s_look: S(18, 1),    // Look, kids! A family photo! Who has got a photo?  (câu dài: chỉ làm tranh gây nhiễu ở Đọc theo cô, không đọc thành câu hỏi)
  s_mom: S(18, 4),     // She is my mother.
  s_older: S(19, 1),   // No! He is my older brother.
  s_baby: S(19, 5),    // Yes! He is my baby brother.
};

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ).
   Mỗi câu có nhiều nhất một tranh trong album (anh, chị, em) cạnh các tranh nhân vật đứng, trừ câu 7 cố ý đặt anh và em gái cạnh nhau như trong bài. ---------- */
const QUIZ = [
  { k: 'grandpa', l: 'en', o: ['grandma', 'grandpa', 'baby'] },
  { k: 'baby', l: 'zh', o: ['photo', 'baby', 'grandma'] },
  { k: 'ten', l: 'en', o: ['eight', 'ten', 'mother'] },
  { k: 'mother', l: 'zh', o: ['mother', 'girl', 'grandma'] },
  { k: 'family', l: 'doc', chu: '家庭', a: 'zh', nghe: true, o: ['family', 'photo', 'baby'] },
  { k: 'bbro', l: 'en', o: ['bbro', 'grandpa', 'mother'] },
  { k: 'lsis', l: 'zh', o: ['bbro', 'lsis', 'grandma'] },
  { k: 'number', l: 'zh', o: ['number', 'ten', 'photo'] },
  { k: 'eight', l: 'doc', chu: '八', a: 'zh', nghe: true, o: ['ten', 'eight', 'number'] },
  { k: 'girl', l: 'en', o: ['girl', 'mother', 'baby'] },
];

/* ---------- Máy bay thanh điệu: 十, 小, 八, 大, 三 một chữ; 数字, 家庭, 女孩 hai chữ có thanh đầu + thanh sau đều rõ
   (bỏ 爷爷, 奶奶, 哥哥, 姐姐, 妹妹, 弟弟, 妈妈, 宝宝 vì có thanh nhẹ, bỏ 比我小 vì là cụm; bỏ 照片 vì từ điển ghi zhàopiàn còn
   pypinyin ghi zhàopiān, tránh con nghe một đằng đáp án một nẻo). Mã = thanh đầu×10 + thanh sau. ---------- */
const TONES = [
  { k: 'ten', c: '十', py: 'shí', p0: 'shi', t: 2 },
  { k: 'number', c: '数字', py: 'shùzì', p0: 'shuzi', o: [13, 41, 44, 11], t: 3 },
  { k: 'young', c: '小', py: 'xiǎo', p0: 'xiao', t: 3 },
  { k: 'family', c: '家庭', py: 'jiātíng', p0: 'jiating', o: [14, 31, 21, 12], t: 4 },
  { k: 'eight', c: '八', py: 'bā', p0: 'ba', t: 1 },
  { k: 'girl', c: '女孩', py: 'nǚhái', p0: 'nvhai', o: [41, 32, 13, 11], t: 2 },
  { k: 'older', c: '大', py: 'dà', p0: 'da', t: 4 },
  { k: 'three', c: '三', py: 'sān', p0: 'san', t: 1 },
];
const TONE_TIP = '十, 小, 八, 大, 三 một chữ: chọn thẳng đường bay 1–4 (十 bay lên, 小 lượn, 八 và 三 bay ngang, 大 lao xuống). Từ hai chữ: con chọn đường bay của <b>cả hai tiếng</b>: 数字 (xuống rồi xuống), 家庭 (ngang rồi lên), 女孩 (lượn rồi lên).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'photo', l: 'en', o: ['photo', 'mother', 'ten'] },
  { k: 'family', l: 'zh', o: ['family', 'baby', 'eight'] },
  { k: 'mother', l: 'en', o: ['grandma', 'mother', 'girl'] },
  { k: 'baby', l: 'zh', o: ['girl', 'baby', 'grandpa'] },
  { k: 'ten', l: 'en', o: ['eight', 'ten', 'number'] },
  { k: 'number', l: 'zh', o: ['ten', 'number', 'photo'] },
  { k: 's_mom', l: 'en', o: ['s_look', 's_mom', 's_baby'] },
  { k: 's_baby', l: 'zh', o: ['s_look', 's_mom', 's_baby'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (17 mục) ---------- */
const NOI = [].concat(
  ['ten', 'eight', 'number', 'photo', 'family', 'mother', 'grandpa', 'grandma', 'baby'].map(k => ({ k, g: 'tu' })),
  ['s_bday', 's_nice', 's_cake', 's_lbaby'].map(k => ({ k, g: 'cum' })),
  ['s_mom', 's_older', 's_baby', 's_big'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện: 4 cảnh "Sinh nhật của Vũ" + 4 cảnh "Ảnh gia đình", mỗi cảnh một tranh khác hẳn nhau ---------- */
const STORY = [S(16, 0), S(16, 3), S(16, 11), S(17, 3), S(18, 1), S(18, 4), S(19, 3), S(19, 5)];
const XEP = [
  { title: 'Sinh nhật của Vũ (phần 1): công viên, bánh, số tuổi', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'Ảnh gia đình (phần 2): mẹ, em gái, em bé', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  { im: S(16, 1).im, lines: [S(16, 1), S(16, 4)] },    // Happy birthday, Vũ! · Nice to meet you, Xiaomei!
  { im: S(16, 12).im, lines: [S(16, 11), S(16, 12)] }, // Vũ's mother has got a big cake. · Look! A big cake!
  { im: S(17, 8).im, lines: [S(17, 8), S(17, 9)] },    // Wow! Eight is bigger than seven! · And seven is smaller than eight!
  { im: S(18, 4).im, lines: [S(18, 3), S(18, 4)] },    // Who is she? · She is my mother.
  { im: S(19, 1).im, lines: [S(19, 0), S(19, 1)] },    // Who is he? Is he your father? · No! He is my older brother.
  { im: S(20, 4).im, lines: [S(20, 2), S(20, 4)] },    // She is my mother! Hello, Mummy! · I'm Vietnamese!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai Xiaomei, cả lớp HỎI, bạn trả lời ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const I1 = [S(16, 7), S(16, 8)], I2 = [S(18, 3), S(18, 4)];
const INTRO = {
  chao: false,
  vai: 'Con đóng vai Xiaomei nhé!',
  lb: ['Hỏi tuổi', 'Hỏi người thân'], ve: ['hỏi tuổi bạn', 'hỏi về người thân'],
  ask: { en: al(I1[0]), zh: zl(I1[0]) },               // Hello, Xiaomei! How old are you? / 你好，Xiaomei！你几岁？
  model: { en: al(I1[1]), zh: zl(I1[1]) },             // I'm six years old. What about you, Anna? / 我六岁。你呢，Anna？
  dad: {
    ask: { en: al(I2[0]), zh: zl(I2[0]) },             // Who is she? / 她是谁？
    model: { en: al(I2[1]), zh: zl(I2[1]) }            // She is my mother. / 她是我妈妈。
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai Xiaomei</b>: cả lớp hỏi "<b>' + I1[0].en + '</b>" / <b class="zh">' + I1[0].zh + '</b> (hoặc hỏi về người trong ảnh "<b>' + I2[0].en + '</b>" / <b class="zh">' + I2[0].zh + '</b>), bạn trả lời như Xiaomei: <b>' + I1[1].en + '</b> / <b class="zh">' + I1[1].zh + '</b> (hoặc <b>' + I2[1].en + '</b> / <b class="zh">' + I2[1].zh + '</b>). Bạn nói được thì cô mời nói thêm tuổi thật của mình, nói tiếng nào cũng khen. Nên xen kẽ hai nút. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm).
   Anh, chị, em gái, em trai là tranh ảnh trong album nên mỗi người được hỏi trong một nhóm riêng, chung với các tranh nhân vật đứng, không đặt hai tranh album chung một câu. ---------- */
const BOSS = {
  story: '🐭 Chuột khổng lồ chui lên làm rối tung bữa tiệc sinh nhật và tấm ảnh gia đình! Cả lớp cùng đập để biến chuột thành quả trứng nhé!',
  cats: {
    people: ['grandpa', 'grandma', 'mother', 'girl', 'baby'],
    things: ['ten', 'eight', 'number', 'photo', 'family'],
    sib1: ['bbro', 'grandpa', 'mother', 'baby', 'ten'],
    sib2: ['lsis', 'grandma', 'girl', 'number', 'eight'],
    sib3: ['bsis', 'grandpa', 'mother', 'baby', 'ten'],
    sib4: ['lbro', 'grandma', 'girl', 'number', 'eight'],
    sents: ['s_bday', 's_cake', 's_big', 's_mom', 's_older', 's_baby'],
  },
  ask: [['people', ['grandpa', 'grandma', 'mother', 'girl', 'baby']], ['things', ['ten', 'eight', 'number', 'photo', 'family']], ['sib1', ['bbro']], ['sib2', ['lsis']], ['sib3', ['bsis']], ['sib4', ['lbro']],
    ['sents', ['s_bday', 's_cake', 's_big', 's_mom', 's_older', 's_baby']]],
  doc: [['grandpa', 'people'], ['ten', 'things'], ['bbro', 'sib1'], ['baby', 'people']],
};

build({
  id: 'sd-c2t1', file: 'lz-sd-c2t1.js', generator: 'tao_sd_c2t1.js', phamVi: 'ngày 15–20 của chặng 2',
  tieuDe: 'Seedling · Chặng 2 · Zoom 1 "Sinh nhật của Vũ và ảnh gia đình"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Sinh nhật của Vũ và ảnh gia đình', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
});
