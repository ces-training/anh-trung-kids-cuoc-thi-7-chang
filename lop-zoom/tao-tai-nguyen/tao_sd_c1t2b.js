/* Sinh lop-zoom/lz-sd-c1t2b.js – BẢN RIÊNG (khung mới, 10/12/2026) của Lớp Zoom Seedling · Chặng 1 · Zoom 2 "Sinh nhật của Vũ và The Body Show".
   Bản đã chốt (tao_sd_c1t2.js → lz-sd-c1t2.js, mã khoá sd-c1t2) giữ nguyên, không bị tệp này đụng tới.
   Khung buổi theo hai skill Little Seed / Canopy: Thẻ từ → Ghép thẻ cả lớp → Câu cá cả lớp → Máy bay thanh điệu → Nghe truyện, xếp tranh
   → Gameshow MC Leo → Hộp quà bí mật → Show and Tell → Huy hiệu. Chỉ dùng câu, tranh, giọng bài ngày 1–12; không chữ Trung mới.
   Phần W, TONES, NOI, STORY, XEP, BOSS chép y từ tao_sd_c1t2.js (nội dung bài không đổi).
   Chạy: node lop-zoom/tao-tai-nguyen/tao_sd_c1t2b.js */
const path = require('path');
const { bank, build, REPO } = require('./lib');
const b = bank(path.join(REPO, 'cuoc-thi-mua-3', 'bai-sd', 'seedling-data.js'), 12, 1, { vuong: true });
const C = (en, zh) => b.card(en, zh), S = (d, i) => b.scene(d, i);

/* ---------- từ, cụm, câu ----------
   Ba thẻ số two, five, six là ba chiếc bánh chỉ khác số nến (và birthday cũng là bánh) nên mỗi câu hỏi chỉ có tối đa một chiếc bánh.
   Thẻ fun và it's fun, name và what's your name?, you và what about you? dùng chung tranh nên chỉ lấy một thẻ trong câu hỏi chọn tranh.
   Các cảnh truyện cùng một khung công viên, chỉ khác nhân vật nên mỗi câu hỏi chọn tranh cảnh dùng những cảnh có nhân vật khác nhau. ---------- */
const W = {
  hello: C('hello', '你好'), goodbye: C('goodbye', '再见'), head: C('head', '头'), hand: C('hand', '手'),
  s_wow: S(12, 2),     // Wow!
  s_are6: S(12, 6),    // Are you six?
  s_welldone: S(7, 4), // Well done, kids! See you tomorrow!
  clap: C('clap your hands', '拍拍手'), stamp: C('stamp your feet', '跺跺脚'), fun: C('fun', '好玩'), sorry: C('sorry', '对不起'), write: C('write', '写'),
  small: C('small', '小'), friend: C('friend', '朋友'), puppy: C('puppy', '小狗'), foot: C('foot', '脚'), ear: C('ear', '耳朵'), eye: C('eye', '眼睛'), mouth: C('mouth', '嘴巴'),
  name: C('name', '名字'), six: C('six', '六'), five: C('five', '五'), two: C('two', '二'), nine: C('nine', '九'), birthday: C('birthday', '生日'), happy: C('happy', '高兴'),
  you: C('you', '你'), wow: C('wow', '哇'),
  // câu và cụm trong truyện (tranh cảnh truyện, mỗi cảnh một tranh khác nhau)
  s_bday: S(10, 1),    // Happy birthday, Vũ!
  s_name: S(10, 2),    // Thank you, Bông! What's your name?
  s_myname: S(10, 3),  // My name is Xiaomei.
  s_nice: S(10, 4),    // Nice to meet you, Xiaomei!
  s_old: S(11, 1),     // Hello, Xiaomei! How old are you?
  s_six: S(11, 2),     // I'm six years old. What about you, Anna?
  s_cake: S(12, 1),    // Look! A big cake!
  s_nine: S(12, 3),    // I'm nine years old!
  s_really: S(12, 4),  // Wow! Really? You are nine?
  s_sorry: S(7, 2),    // Sorry, Grandpa!
  s_fun: S(7, 3),      // Ha ha! It's fun!
};
const NM = C("what's your name?", '你叫什么名字');   // thẻ chỉ lấy giọng hỏi tên cho phần "Chào bạn mới"

/* ---------- Ôn nhanh: 10 câu (4 nghe tiếng Anh, 4 nghe tiếng Trung, 2 vừa nghe vừa nhìn chữ).
   Mỗi câu có nhiều nhất một chiếc bánh (two, five, six, birthday) và một khuôn mặt cận cảnh (eye, mouth, happy, wow). ---------- */
const QUIZ = [
  { k: 'foot', l: 'en', o: ['foot', 'six', 'friend'] },
  { k: 'eye', l: 'zh', o: ['ear', 'eye', 'puppy'] },
  { k: 'puppy', l: 'en', o: ['puppy', 'small', 'nine'] },
  { k: 'birthday', l: 'zh', o: ['clap', 'birthday', 'foot'] },
  { k: 'name', l: 'doc', chu: '名字', a: 'zh', nghe: true, o: ['name', 'write', 'friend'] },
  { k: 'happy', l: 'en', o: ['happy', 'ear', 'stamp'] },
  { k: 'five', l: 'zh', o: ['five', 'fun', 'mouth'] },
  { k: 'wow', l: 'en', o: ['wow', 'sorry', 'puppy'] },
  { k: 'nine', l: 'doc', chu: '九', a: 'zh', nghe: true, o: ['nine', 'small', 'eye'] },
  { k: 'sorry', l: 'zh', o: ['sorry', 'two', 'foot'] },
];

/* ---------- Máy bay thanh điệu: các thẻ một chữ (哇, 小, 六, 九, 二, 你) và hai từ có hai thanh đều rõ (好玩 3+2, 生日 1+4).
   Bỏ 眼睛, 耳朵, 嘴巴, 名字, 朋友, 认识, 你呢 vì có thanh nhẹ. Mã = thanh đầu×10 + thanh sau; t = vị trí đáp án đúng trong o (1–4). ---------- */
const TONES = [
  { k: 'wow', c: '哇', py: 'wā', p0: 'wa', t: 1 },
  { k: 'small', c: '小', py: 'xiǎo', p0: 'xiao', t: 3 },
  { k: 'six', c: '六', py: 'liù', p0: 'liu', t: 4 },
  { k: 'fun', c: '好玩', py: 'hǎowán', p0: 'haowan', o: [14, 32, 41, 22], t: 2 },
  { k: 'nine', c: '九', py: 'jiǔ', p0: 'jiu', t: 3 },
  { k: 'birthday', c: '生日', py: 'shēngrì', p0: 'shengri', o: [41, 21, 14, 33], t: 3 },
  { k: 'two', c: '二', py: 'èr', p0: 'er', t: 4 },
  { k: 'you', c: '你', py: 'nǐ', p0: 'ni', t: 3 },
];
const TONE_TIP = '哇, 小, 六, 九, 二, 你 một chữ: chọn thẳng đường bay 1–4 (哇 bay ngang, 小 九 你 lượn, 六 二 lao xuống). Từ hai chữ: con chọn đường bay của <b>cả hai tiếng</b>: 好玩 (lượn rồi bay lên), 生日 (ngang rồi xuống).';

/* ---------- Đọc theo cô (8 lượt): đọc theo EN rồi ZH, rồi chọn tranh; lượt chẵn hỏi tiếng Anh, lượt lẻ hỏi tiếng Trung ---------- */
const DTC = [
  { k: 'name', l: 'en', o: ['name', 'foot', 'puppy'] },
  { k: 'birthday', l: 'zh', o: ['birthday', 'small', 'ear'] },
  { k: 'happy', l: 'en', o: ['stamp', 'happy', 'friend'] },
  { k: 'fun', l: 'zh', o: ['fun', 'eye', 'nine'] },
  { k: 'six', l: 'en', o: ['mouth', 'six', 'write'] },
  { k: 'nine', l: 'zh', o: ['nine', 'sorry', 'ear'] },
  { k: 's_name', l: 'en', o: ['s_name', 's_old', 's_cake'] },
  { k: 's_old', l: 'zh', o: ['s_name', 's_old', 's_cake'] },
];

/* ---------- Nói theo cô: từ → cụm → câu (17 mục) ---------- */
const NOI = [].concat(
  ['clap', 'stamp', 'fun', 'sorry', 'name', 'birthday', 'happy', 'six', 'nine'].map(k => ({ k, g: 'tu' })),
  ['s_bday', 's_nice', 's_cake', 's_sorry'].map(k => ({ k, g: 'cum' })),
  ['s_myname', 's_old', 's_six', 's_really'].map(k => ({ k, g: 'cau' })));

/* ---------- Truyện: 4 cảnh "Sinh nhật của Vũ" + 4 cảnh "The Body Show · phần 4", mỗi cảnh một tranh khác hẳn nhau ---------- */
const STORY = [S(10, 0), S(11, 1), S(12, 1), S(12, 3), S(7, 0), S(7, 1), S(7, 2), S(7, 3)];
const XEP = [
  { title: 'Sinh nhật của Vũ (phần 1): tuổi của các bạn', from: 'en', to: 'zh', s: [0, 1, 2, 3] },
  { title: 'The Body Show (phần 4): vỗ tay, giậm chân, xin lỗi ông', from: 'zh', to: 'en', s: [4, 5, 6, 7] },
];
const GIFTS = [{ s: 1, from: 'en' }, { s: 3, from: 'zh' }, { s: 5, from: 'en' }, { s: 7, from: 'zh' }];

/* ---------- Cô nói, con nói tiếng kia: mỗi bạn một tranh, 2 câu trong bài ---------- */
const CN = [
  { im: S(10, 1).im, lines: [S(10, 1), S(10, 2)] },    // Happy birthday, Vũ! · Thank you, Bông! What's your name?
  { im: S(10, 3).im, lines: [S(10, 3), S(10, 4)] },    // My name is Xiaomei. · Nice to meet you, Xiaomei!
  { im: S(11, 1).im, lines: [S(11, 1), S(11, 2)] },    // Hello, Xiaomei! How old are you? · I'm six years old. What about you, Anna?
  { im: S(12, 3).im, lines: [S(12, 3), S(12, 4)] },    // I'm nine years old! · Wow! Really? You are nine?
  { im: S(12, 5).im, lines: [S(12, 5), S(12, 6)] },    // Ha ha! No. Try again! · Are you six?
  { im: S(7, 2).im, lines: [S(7, 2), S(7, 3)] },       // Sorry, Grandpa! · Ha ha! It's fun!
];

/* ---------- Chào bạn mới: bạn được quay trúng đóng vai Xiaomei, cả lớp HỎI, bạn trả lời ---------- */
const al = (o) => ({ t: o.en, a: o.ea }), zl = (o) => ({ t: o.zh, a: o.za });
const INTRO = {
  chao: false,
  vai: 'Con đóng vai Xiaomei nhé!',
  lb: ['Hỏi tuổi', 'Hỏi tên'], ve: ['hỏi tuổi bạn', 'hỏi tên bạn'],
  ask: { en: al(S(11, 1)), zh: zl(S(11, 1)) },                                  // Hello, Xiaomei! How old are you? / 你好，Xiaomei！你几岁？
  model: { en: al(S(11, 2)), zh: zl(S(11, 2)) },                                // I'm six years old. What about you, Anna? / 我六岁。你呢，Anna？
  dad: {
    ask: { en: { t: "What's your name?", a: NM.ea }, zh: { t: '你叫什么名字？', a: NM.za } },   // What's your name? / 你叫什么名字？
    model: { en: al(S(10, 3)), zh: zl(S(10, 3)) }                               // My name is Xiaomei. / 我叫Xiaomei。
  },
  tip: 'Mỗi lượt cô quay chọn một bạn. Bạn được chọn <b>đóng vai Xiaomei</b>: cả lớp hỏi "<b>' + S(11, 1).en + '</b>" / <b class="zh">' + S(11, 1).zh + '</b> (hoặc hỏi tên "<b>What\'s your name?</b>" / <b class="zh">你叫什么名字？</b>), bạn trả lời như Xiaomei: <b>' + S(11, 2).en + '</b> / <b class="zh">' + S(11, 2).zh + '</b> (hoặc <b>' + S(10, 3).en + '</b> / <b class="zh">' + S(10, 3).zh + '</b>). Bạn nói được thì cô mời nói thêm tuổi hoặc tên thật của mình, nói tiếng nào cũng khen. Nên xen kẽ hai nút. Không sửa lỗi riêng, chưa nói được thì cả lớp nói cùng bạn.'
};

/* ---------- Đập chuột: các nhóm chỉ gồm tranh khác hẳn nhau (3 đáp án rút ngẫu nhiên trong nhóm).
   Bốn chiếc bánh (two, five, six, birthday) và các khuôn mặt cận cảnh (eye, mouth, happy, wow) mỗi cái nằm ở một nhóm riêng. ---------- */
const BOSS = {
  story: '🎣 Vũ mời cả lớp đi câu cá về làm tiệc sinh nhật! Cả lớp cùng câu thật nhiều cá nhé!',
  cats: {
    a: ['foot', 'ear', 'puppy', 'friend', 'stamp', 'clap'],
    b: ['small', 'eye', 'sorry', 'name', 'nine'],
    c: ['fun', 'mouth', 'birthday', 'you'],
    d: ['write', 'happy', 'foot', 'puppy', 'ear'],
    e: ['wow', 'stamp', 'friend', 'foot', 'puppy'],
    f2: ['two', 'foot', 'puppy', 'sorry', 'stamp'],
    f5: ['five', 'foot', 'puppy', 'friend', 'stamp', 'wow'],
    f6: ['six', 'ear', 'clap', 'small', 'write'],
    sents: ['s_bday', 's_nice', 's_old', 's_cake', 's_nine', 's_sorry'],
  },
  ask: [['a', ['foot', 'ear', 'puppy', 'friend', 'stamp', 'clap']], ['b', ['small', 'eye', 'sorry', 'name', 'nine']], ['c', ['fun', 'mouth', 'birthday', 'you']],
    ['d', ['write', 'happy']], ['e', ['wow']], ['f2', ['two']], ['f5', ['five']], ['f6', ['six']],
    ['sents', ['s_bday', 's_nice', 's_old', 's_cake', 's_nine', 's_sorry']]],
  doc: [['nine', 'b'], ['two', 'f2'], ['foot', 'a'], ['happy', 'd']],
};

/* ======================= Phần riêng của bản khung mới ======================= */
/* Ghép thẻ cả lớp (Matching Tiles, BRIDGE 1): 4 vòng × 4 cặp tranh ↔ thẻ chữ có loa; vòng lẻ thẻ tiếng Anh, vòng chẵn thẻ tiếng Trung.
   Chỉ từ đơn; mỗi vòng nhiều nhất một chiếc bánh (two, five, six, nine, birthday) và không để hai tranh bạn gái giơ tay (head, happy) chung vòng. */
const MATCH = [
  { l: 'en', k: ['foot', 'ear', 'puppy', 'six'] },
  { l: 'zh', k: ['eye', 'friend', 'birthday', 'write'] },
  { l: 'en', k: ['mouth', 'small', 'nine', 'hand'] },
  { l: 'zh', k: ['head', 'five', 'sorry', 'puppy'] },
];
/* Gameshow MC Leo (BRIDGE 1–3), 8 câu từ truyện "Sinh nhật của Vũ" và "The Body Show":
   t 'pic' = nghe câu truyện, chọn tranh cảnh (các cảnh có nhân vật khác nhau); t 'xl' = nghe câu một tiếng, chọn câu đúng ở tiếng kia. Câu cuối là CÂU HỎI VÀNG. */
const GS = [
  { t: 'pic', k: 's_bday', l: 'zh', o: ['s_bday', 's_sorry', 's_nine'] },
  { t: 'xl', k: 's_myname', l: 'en', o: ['s_six', 's_myname', 's_cake'] },
  { t: 'pic', k: 's_cake', l: 'en', o: ['s_fun', 's_myname', 's_cake'] },
  { t: 'xl', k: 's_old', l: 'zh', o: ['s_old', 's_nice', 's_sorry'] },
  { t: 'pic', k: 's_sorry', l: 'zh', o: ['s_old', 's_sorry', 's_bday'] },
  { t: 'xl', k: 's_nine', l: 'en', o: ['s_nine', 's_six', 's_wow'] },
  { t: 'pic', k: 's_fun', l: 'en', o: ['s_nice', 's_nine', 's_fun'] },
  { t: 'xl', k: 's_really', l: 'zh', o: ['s_are6', 's_really', 's_cake'] },
];
/* Hộp quà bí mật (Thực hành BRIDGE 1): bạn trong truyện nói một từ, 3 hộp quà có loa ở tiếng kia, bé nghe rồi mở đúng hộp. */
const HOP = [
  { nv: 'leo', k: 'foot', l: 'en', o: ['ear', 'foot', 'eye'] },
  { nv: 'xiaomei', k: 'six', l: 'zh', o: ['six', 'nine', 'friend'] },
  { nv: 'anna', k: 'birthday', l: 'en', o: ['friend', 'sorry', 'birthday'] },
  { nv: 'bong', k: 'mouth', l: 'zh', o: ['mouth', 'ear', 'foot'] },
  { nv: 'leo', k: 'friend', l: 'en', o: ['puppy', 'friend', 'small'] },
  { nv: 'xiaomei', k: 'happy', l: 'zh', o: ['small', 'sorry', 'happy'] },
];
/* Show and Tell "The Body Show": bạn được quay trúng giới thiệu mình rồi chỉ và gọi tên bộ phận cơ thể trước camera Zoom. */
const SHOW = {
  vat: 'Con chỉ vào hai bộ phận trên người con (đầu, mắt, tai, miệng, tay, chân) và nói tên bằng tiếng Anh hoặc tiếng Trung, như The Body Show.',
  buoc: [
    { n: 'Chào cả lớp', k: 'hello', en: 'Hello!', zh: '你好！' },
    { n: 'Tên con', k: 's_myname', en: 'My name is …', zh: '我叫……', mau: true },
    { n: 'Tuổi con', k: 's_nine', en: "I'm … years old!", zh: '我……岁！', mau: true },
    { n: 'The Body Show', vat: true, tu: ['head', 'eye', 'ear', 'mouth', 'hand', 'foot'] },
    { n: 'Chào bạn', k: 's_nice', en: 'Nice to meet you!', zh: '很高兴认识你！', bo: true },
  ],
};
require('./kiem_b')(W, b.miss, { MATCH, GS, HOP, SHOW });

build({
  id: 'sd-c1t2b', file: 'lz-sd-c1t2b.js', generator: 'tao_sd_c1t2b.js', phamVi: 'ngày 7–12 của chặng 1',
  tieuDe: 'Seedling · Chặng 1 · Zoom 2 · bản khung mới "Sinh nhật của Vũ và The Body Show"',
  W, QUIZ, TONES, TONE_TIP, DTC, NOI, STORY, STORY_TITLE: 'Sinh nhật của Vũ', GIFTS, XEP, CN, INTRO, BOSS, miss: b.miss,
  extra: { MATCH, GS, HOP, SHOW },
});
