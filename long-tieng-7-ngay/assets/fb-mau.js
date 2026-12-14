/* ============================================================
   Lời đăng bài lên nhóm Facebook sau khi bé lồng tiếng – Lồng tiếng Anh – Trung Kids (CES)
   ------------------------------------------------------------
   - 30 mẫu giọng tự nhiên, có tên và tuổi của bé. Mỗi tài khoản và mỗi ngày ra một mẫu khác nhau;
     ba mẹ bấm "Chọn mẫu khác" để sang mẫu kế tiếp (đủ 30 lần là qua hết 30 mẫu).
   - Ngày chia hết cho 5 (5, 10, 15, 20, ...): không có mẫu, ba mẹ tự viết cap; có gợi ý 5 ý.
   - Chỗ điền trong mẫu: {be}/{Be} = "bé Minh"/"Bé Minh" (chưa có tên → "bé nhà mình"), {con}/{Con},
     {tuoi} (phần [[ ... ]] chỉ hiện khi có tuổi), {bai} tên bài, {ngay} số ngày.
   - Buổi ôn (không có tên bài): "bài “…”" tự đổi thành "buổi ôn tập".
   - Không đưa tên bé, tuổi lên máy chủ: chỉ ghép chữ trên máy ba mẹ.

   Dùng: FBMAU.taoLoiDangBai({ ten, tuoi, bai, ngay, taiKhoan, lanDoi, buoiOn })
         FBMAU.laNgayTuViet(ngay) · FBMAU.taoGoiYTuViet({ ten, ngay })
         FBMAU.capMeVietDuDai(chu) · FBMAU.ghepHashtag(chu, { taiKhoan, ngay }) · FBMAU.tuoiTuChuoi("5 tuổi (2021)")
   ============================================================ */
(function () {
'use strict';

const MAU_BAI_DANG = [
  // 1
  '{Be}[[ ({tuoi} tuổi)]] vừa lồng tiếng Anh – Trung xong bài “{bai}” (Ngày {ngay}) nè cả nhà. Mỗi ngày 15 phút, học 1 được 2 ngôn ngữ. Mọi người xem giúp bé nhé 🎬',
  // 2
  'Hôm nay là Ngày {ngay} của {be}[[ ({tuoi} tuổi)]]: bài “{bai}”, lồng cả tiếng Anh lẫn tiếng Trung trên web Lồng tiếng Anh – Trung Kids của CES. Mời cả nhà xem video của bé nha 😊',
  // 3
  'Cả nhà ơi, xem {be}[[ {tuoi} tuổi]] lồng tiếng bài “{bai}” này! Bé lồng bằng cả tiếng Anh và tiếng Trung, làm trên web của CES. Cho bé xin cái tim nha ❤️',
  // 4
  'Mình đăng video {be}[[ ({tuoi} tuổi)]] lồng tiếng bài “{bai}” (Ngày {ngay}) cho cả nhóm xem chung ạ. Web Lồng tiếng Anh – Trung Kids của CES, mỗi ngày chỉ 15 phút thôi. Ai góp ý thì nhẹ nhàng giúp bé nha 🙏',
  // 5
  '{Con}[[ {tuoi} tuổi]] lồng tiếng xong bài “{bai}” rồi, Ngày {ngay} của con đây ạ. Học 1 được 2 ngôn ngữ, mỗi ngày 15 phút. Mời cả nhà xem 🌟',
  // 6
  'Bài “{bai}” (Ngày {ngay}) của {be}[[ ({tuoi} tuổi)]] đây ạ. Bé lồng bằng tiếng Anh và tiếng Trung trên web Lồng tiếng Anh – Trung Kids của CES. Mọi người ghé xem nha 🎤',
  // 7
  'Xin phép khoe chút xíu: {be}[[ {tuoi} tuổi]] vừa lồng tiếng Anh – Trung bài “{bai}” (Ngày {ngay}). Mỗi ngày chỉ 15 phút thôi, cả nhà thử xem sao nhé. Cảm ơn mọi người đã xem ạ 😄',
  // 8
  '{Be}[[ ({tuoi} tuổi)]] hôm nay làm “diễn viên lồng tiếng” nè 🎭 Bài “{bai}” (Ngày {ngay}) trên web Lồng tiếng Anh – Trung Kids của CES. Cả nhà xem rồi khen bé vài câu với nhé!',
  // 9
  'Ngày {ngay} ✅ Bài “{bai}” ✅ {Be}[[ {tuoi} tuổi]] đã lồng tiếng Anh – Trung xong. Mỗi ngày 15 phút trên web của CES, học 1 được 2 ngôn ngữ. Mọi người xem video của bé giúp mình nha',
  // 10
  'Có nhà nào đang cho con học tiếng Anh với tiếng Trung cùng lúc không ạ? Nhà mình đang cho {be}[[ ({tuoi} tuổi)]] lồng tiếng mỗi ngày trên web Lồng tiếng Anh – Trung Kids của CES. Hôm nay là bài “{bai}” (Ngày {ngay}), mời cả nhà xem 🎬',
  // 11
  'Video lồng tiếng Ngày {ngay} của {be}[[ {tuoi} tuổi]]: bài “{bai}”. Bé lồng cả tiếng Anh và tiếng Trung. Học 1 được 2 ngôn ngữ, mỗi ngày 15 phút. Cả nhà xem vui nhé 😊',
  // 12
  'Đăng video mới của {be}[[ ({tuoi} tuổi)]] đây ạ 🎉 Bài “{bai}” (Ngày {ngay}), lồng tiếng Anh – Trung trên web của CES. Mong cả nhà xem và ủng hộ bé nha',
  // 13
  '{Be} lồng tiếng bài “{bai}” (Ngày {ngay}) xong rồi, cả nhà vào xem giúp bé nhé![[ Năm nay bé {tuoi} tuổi.]] Mỗi ngày 15 phút trên web Lồng tiếng Anh – Trung Kids của CES, học 1 được 2 ngôn ngữ 💖',
  // 14
  'Chia sẻ với các mẹ chút: nhà mình đang cho {be}[[ ({tuoi} tuổi)]] học tiếng Anh với tiếng Trung bằng cách lồng tiếng, mỗi ngày 15 phút. Hôm nay là bài “{bai}” (Ngày {ngay}) trên web của CES. Mọi người xem thử nhé 📚',
  // 15
  'Ngày {ngay} của {be}: “{bai}” 🎬 Bé lồng bằng tiếng Anh và tiếng Trung trên web Lồng tiếng Anh – Trung Kids của CES.[[ Năm nay bé {tuoi} tuổi.]] Cả nhà xem và cho bé xin tim nha',
  // 16
  'Mời cả nhà xem {be}[[ {tuoi} tuổi]] lồng tiếng Anh – Trung nè! Bài “{bai}” (Ngày {ngay}), mỗi ngày chỉ 15 phút mà học 1 được 2 ngôn ngữ. Cảm ơn mọi người đã ghé xem 🌼',
  // 17
  'Hôm nay {be}[[ {tuoi} tuổi]] lồng bài “{bai}” (Ngày {ngay}) bằng tiếng Anh và tiếng Trung. Web Lồng tiếng Anh – Trung Kids của CES, mỗi ngày 15 phút. Cả nhà xem video giúp bé nhé!',
  // 18
  'Một video nhỏ của {be}[[ ({tuoi} tuổi)]] nè: bài “{bai}” (Ngày {ngay}), lồng tiếng cả Anh lẫn Trung. Làm trên web Lồng tiếng Anh – Trung Kids của CES, mỗi ngày 15 phút. Cho bé xin vài lời động viên nha 💪',
  // 19
  'Các ba mẹ ơi, nhà mình vừa làm xong bài “{bai}” (Ngày {ngay}) trên web Lồng tiếng Anh – Trung Kids của CES. {Be}[[ {tuoi} tuổi]] lồng cả tiếng Anh và tiếng Trung. Ai có con nhỏ ghé xem chơi nhé 📱',
  // 20
  '{Be}[[ ({tuoi} tuổi)]] đang tập lồng tiếng Anh – Trung mỗi ngày. Hôm nay là bài “{bai}” (Ngày {ngay}) trên web của CES. Mình đăng lên để cả nhóm xem cùng, cảm ơn mọi người ạ 🙏',
  // 21
  'Học mà chơi nè cả nhà 🎈 {Be}[[ {tuoi} tuổi]] lồng tiếng Anh – Trung bài “{bai}” (Ngày {ngay}), mỗi ngày 15 phút trên web Lồng tiếng Anh – Trung Kids của CES. Học 1 được 2 ngôn ngữ luôn đó',
  // 22
  'Bài “{bai}” – Ngày {ngay} 🎙️ {Be}[[ ({tuoi} tuổi)]] vừa thu xong, lồng cả tiếng Anh và tiếng Trung. Mọi người xem rồi để lại cho bé một cái tim nhé',
  // 23
  'Xin chào cả nhóm 👋 Đây là video lồng tiếng Anh – Trung của {be}[[ {tuoi} tuổi]], bài “{bai}” (Ngày {ngay}) trên web Lồng tiếng Anh – Trung Kids của CES. Mỗi ngày 15 phút thôi ạ, mời cả nhà xem',
  // 24
  '{Be}[[ ({tuoi} tuổi)]] hoàn thành bài của Ngày {ngay} rồi nha 🎉 Bài “{bai}”, lồng tiếng Anh – Trung trên web của CES. Mỗi ngày 15 phút, học 1 được 2 ngôn ngữ. Cả nhà xem giúp bé với',
  // 25
  'Nghe {be}[[ {tuoi} tuổi]] lồng tiếng bài “{bai}” (Ngày {ngay}) nè cả nhà ơi 🎧 Bé lồng cả tiếng Anh và tiếng Trung, làm trên web Lồng tiếng Anh – Trung Kids của CES. Cho bé xin ít lời khen nha',
  // 26
  'Cả nhà mình có thêm một video mới 🎬 {Be}[[ ({tuoi} tuổi)]] lồng tiếng Anh – Trung bài “{bai}” (Ngày {ngay}) trên web của CES. Học 1 được 2 ngôn ngữ, mỗi ngày 15 phút. Mời mọi người xem',
  // 27
  'Góc khoe con: {be}[[ {tuoi} tuổi]] lồng tiếng bài “{bai}” (Ngày {ngay}) bằng cả tiếng Anh và tiếng Trung. Web Lồng tiếng Anh – Trung Kids của CES, mỗi ngày 15 phút. Ai ghé xem nhớ thả tim cho bé nha 💛',
  // 28
  'Mình xin chia sẻ video Ngày {ngay} của {be}[[ ({tuoi} tuổi)]], bài “{bai}” lồng tiếng Anh – Trung trên web của CES. Mỗi ngày 15 phút, học 1 được 2 ngôn ngữ. Cảm ơn cả nhà đã xem 🌷',
  // 29
  '{Be}[[ {tuoi} tuổi]] lên sóng rồi đây 🎬 Bài “{bai}” (Ngày {ngay}) lồng tiếng Anh – Trung trên web Lồng tiếng Anh – Trung Kids của CES. Cả nhà vào xem giúp bé với nha',
  // 30
  'Thêm một ngày học vui: Ngày {ngay}, {be}[[ ({tuoi} tuổi)]] lồng tiếng Anh – Trung bài “{bai}” trên web của CES. Mỗi ngày 15 phút, học 1 được 2 ngôn ngữ. Mọi người xem và cho bé xin tim nha 🥰',
];

// 3 hashtag, đổi thứ tự và cách xuống dòng theo từng tài khoản
const HASHTAG_GOC = ['#LongTiengAnhTrung', '#AnhTrungKids', '#CES'];
const HOAN_VI = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]];

// Băm chuỗi thành số (FNV-1a) để cùng tài khoản luôn ra cùng kết quả
function bamChuoi(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Viết hoa chữ cái đầu mỗi từ của tên (ba mẹ gõ "minh an" → "Minh An")
function chuanHoaTen(ten) {
  return String(ten).trim().replace(/\s+/g, ' ').replace(/(^|\s)(\S)/g, (_, kt, c) => kt + c.toUpperCase());
}

// "5 tuổi (2021)" → "5"; "Trên 12 tuổi" hoặc không đọc được → "" (bỏ phần tuổi)
function tuoiTuChuoi(s) {
  s = String(s == null ? '' : s);
  if (/trên/i.test(s)) return '';
  const m = s.match(/\d+/);
  return m && +m[0] > 0 && +m[0] <= 20 ? m[0] : '';
}

// Hashtag cuối bài: đổi thứ tự và cách xuống dòng theo từng tài khoản + ngày
function taoHashtag(hat, ngay, lanDoi) {
  const h2 = bamChuoi(hat + '|' + ngay + '|' + lanDoi);
  const thuTu = HOAN_VI[h2 % HOAN_VI.length].map((i) => HASHTAG_GOC[i]);
  const noiTag = (h2 >>> 4) % 2 === 0 ? '\n' : '\n\n';
  return noiTag + thuTu.join(' ');
}

// ---------- NGÀY CHIA HẾT CHO 5: ba mẹ tự viết cap ----------
function laNgayTuViet(ngay) {
  const n = parseInt(ngay, 10);
  return n > 0 && n % 5 === 0;
}

function hoaDau(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function taoGoiYTuViet({ ten = '', ngay = '' } = {}) {
  ten = chuanHoaTen(ten);
  const con = ten ? 'con ' + ten : 'con';
  const goiY = [
    'Ba mẹ thấy chương trình thế nào?',
    hoaDau(con) + ' thích nhất phần nào?',
    hoaDau(con) + ' tiến bộ nhất ở phần nào?',
    'Gần đây, điều gì làm ba mẹ vui nhất trong hành trình đồng hành cùng con?',
    'Gửi lời cảm ơn đến Ban tổ chức (BTC)',
  ];
  return {
    tieuDe: 'Ngày ' + String(ngay).trim() + ' là ngày đặc biệt: ba mẹ tự viết vài dòng chia sẻ nhé!',
    buoc2: 'Ba mẹ tự viết vài dòng vào khung bên dưới (có gợi ý), rồi bấm Sao chép nội dung.',
    goiY,
    placeholder: 'Ba mẹ viết vài dòng của riêng mình nhé. Chỉ cần chọn 1–2 ý ba mẹ muốn kể nhất, ví dụ:\n- ' + goiY.join('\n- '),
  };
}

// Đủ dài để coi là ba mẹ đã tự viết (không tính hashtag)
function capMeVietDuDai(noiDung, toiThieu = 30) {
  return String(noiDung).replace(/#\S+/g, '').trim().length >= toiThieu;
}

// Thêm 3 hashtag vào cuối cap ba mẹ tự viết (nếu ba mẹ chưa gõ)
function ghepHashtag(noiDung, { taiKhoan = '', ngay = '', lanDoi = 0 } = {}) {
  const nd = String(noiDung).trim();
  if (!nd) return '';
  if (/#(LongTiengAnhTrung|AnhTrungKids|CES)/i.test(nd)) return nd;
  const hat = String(taiKhoan).trim() || 'khong-ten';
  return nd + taoHashtag(hat, String(ngay).trim(), lanDoi);
}

function taoLoiDangBai({ ten = '', tuoi = '', bai = '', ngay = '', taiKhoan = '', lanDoi = 0, buoiOn = false } = {}) {
  ten = chuanHoaTen(ten);
  tuoi = String(tuoi).trim();
  bai = String(bai).trim();
  ngay = String(ngay).trim();

  // Ngày 5, 10, 15, 20...: để khung trống cho ba mẹ tự viết (xem taoGoiYTuViet)
  if (laNgayTuViet(ngay)) return '';

  const be = ten ? 'bé ' + ten : 'bé nhà mình';
  const con = ten ? 'con ' + ten : 'con';

  // Không có tài khoản thì lấy ngẫu nhiên
  const hat = String(taiKhoan).trim() || Math.random().toString(36).slice(2);
  const goc = bamChuoi(hat);

  // Cùng một tài khoản: mỗi ngày một mẫu khác (30 ngày liên tiếp không lặp).
  // Các tài khoản khác nhau: bắt đầu từ các mẫu khác nhau. lanDoi +1 mỗi lần bấm "Chọn mẫu khác".
  const viTri = (goc + (parseInt(ngay, 10) || 0) + (parseInt(lanDoi, 10) || 0)) % MAU_BAI_DANG.length;

  let mau = MAU_BAI_DANG[viTri];
  // Buổi ôn không có tên bài: "bài “…”" → "buổi ôn tập"
  if (buoiOn) {
    mau = mau
      .replace(/([Bb])ài “\{bai\}”/g, (_, c) => (c === 'B' ? 'Buổi ôn tập' : 'buổi ôn tập'))
      .replace(/“\{bai\}”/g, 'buổi ôn tập');
  }

  const noiDung = mau
    .replace(/\[\[(.*?)\]\]/g, (_, phan) => (tuoi ? phan : ''))
    .replace(/\{Be\}/g, () => hoaDau(be))
    .replace(/\{be\}/g, () => be)
    .replace(/\{Con\}/g, () => hoaDau(con))
    .replace(/\{con\}/g, () => con)
    .replace(/\{tuoi\}/g, () => tuoi)
    .replace(/\{bai\}/g, () => bai)
    .replace(/\{ngay\}/g, () => ngay)
    .replace(/\s+\)/g, ')')
    .replace(/ {2,}/g, ' ')
    .trim();

  return noiDung + taoHashtag(hat, ngay, lanDoi);
}

const api = { MAU_BAI_DANG, taoLoiDangBai, laNgayTuViet, taoGoiYTuViet, capMeVietDuDai, ghepHashtag, tuoiTuChuoi };
(typeof window !== 'undefined' ? window : globalThis).FBMAU = api;
if (typeof module !== 'undefined') module.exports = api;
})();
