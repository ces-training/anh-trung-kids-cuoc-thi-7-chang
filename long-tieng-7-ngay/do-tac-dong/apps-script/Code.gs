/**
 * Đo tác động Anh – Trung 7 ngày (CES) — máy chủ ghi kết quả bài Đầu vào / Đầu ra vào Google Sheet.
 *
 * Cách cài (làm một lần, khoảng 5 phút):
 *  1. Tạo Google Sheet mới, đặt tên "Đo tác động – Chặng 1" (hoặc dùng file có sẵn).
 *  2. Tiện ích mở rộng → Apps Script. Xoá hết mã có sẵn, dán toàn bộ tệp này vào, bấm Lưu.
 *  3. Chọn hàm "caiDat" ở thanh trên → Chạy → cho phép quyền truy cập. Hàm tạo 4 trang tính:
 *       Học sinh · Bài làm · Điểm từng mục · Tổng hợp.
 *  4. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *       Thực thi với tư cách: Tôi · Người có quyền truy cập: Bất kỳ ai → Triển khai → sao chép link kết thúc bằng /exec.
 *  5. Dán link đó vào tệp config.js của web đo tác động (dòng window.DTD_API = "…").
 *
 * Khi sửa mã về sau: Triển khai → Quản lý các bản triển khai → bút chì → Phiên bản mới → Triển khai (link /exec giữ nguyên).
 *
 * Dữ liệu:
 *  - Mã bé = SĐT ba mẹ + "-" + tên không dấu (cùng quy ước với web lồng tiếng, để nối dữ liệu sau này).
 *  - "Bài làm": mỗi lượt làm bài một dòng (cập nhật nhiều lần trong lượt, không tạo dòng trùng).
 *  - "Điểm từng mục": mỗi bé × mỗi lần (Đầu vào / Đầu ra) một dòng, 1 = đúng, 0 = chưa, trống = chưa làm; làm lại mục nào thì mục đó ghi đè.
 *  - "Tổng hợp": mỗi bé một dòng, tự tính Đầu vào, Đầu ra và mức tăng trên các mục cả hai lần đều đã làm.
 */

var TZ = 'Asia/Ho_Chi_Minh';
var SH_HS = 'Học sinh', SH_LUOT = 'Bài làm', SH_DIEM = 'Điểm từng mục', SH_TH = 'Tổng hợp';
var HS_HEAD = ['Mã bé', 'Tên bé', 'SĐT ba mẹ', 'Tuổi', 'Lần đầu vào web', 'Lần gần nhất', 'Số lượt làm bài'];
var LUOT_HEAD = ['Cập nhật', 'Mã lượt', 'Mã bé', 'Tên bé', 'SĐT ba mẹ', 'Tuổi', 'Người làm bài', 'Lần', 'Ngày làm', 'Số mục đã làm', 'Đúng', 'Tiếng Anh đúng', 'Tiếng Trung đúng', 'Số mục nhắc lại', 'Kết thúc', 'Bản test', 'Chi tiết (JSON)'];
var DIEM_FIX = ['Mã bé', 'Tên bé', 'SĐT ba mẹ', 'Lần', 'Cập nhật', 'Số mục đã làm', 'Đúng'];
var TH_HEAD = ['Mã bé', 'Tên bé', 'SĐT ba mẹ', 'Tuổi',
  'Đầu vào: cập nhật', 'Đầu vào: số mục', 'Đầu vào: đúng', 'Đầu vào: Anh', 'Đầu vào: Trung',
  'Đầu ra: cập nhật', 'Đầu ra: số mục', 'Đầu ra: đúng', 'Đầu ra: Anh', 'Đầu ra: Trung',
  'So sánh: số mục cả hai lần', 'So sánh: Đầu vào đúng', 'So sánh: Đầu ra đúng', 'Tăng (điểm)', 'Tăng Anh', 'Tăng Trung', 'Mục mới làm được', 'Ghi chú'];
var PHASE = { truoc: 'Đầu vào', sau: 'Đầu ra' };
var MIN_CV = 6;

/* Ngân hàng đề (tự sinh từ web; mã mục + chữ để đặt tên cột). kind: W = từ, P = cụm */
var BANK = [{"id": "A1", "day": 1, "kind": "W", "en": "mom", "zh": "妈妈"}, {"id": "A2", "day": 1, "kind": "W", "en": "dad", "zh": "爸爸"}, {"id": "A3", "day": 1, "kind": "W", "en": "love", "zh": "爱"}, {"id": "A4", "day": 2, "kind": "W", "en": "big sister", "zh": "姐姐"}, {"id": "A5", "day": 2, "kind": "W", "en": "TV", "zh": "电视"}, {"id": "A6", "day": 2, "kind": "W", "en": "draw pictures", "zh": "画画"}, {"id": "A7", "day": 2, "kind": "W", "en": "friend", "zh": "朋友"}, {"id": "A8", "day": 2, "kind": "W", "en": "steamed bun", "zh": "包子"}, {"id": "A9", "day": 2, "kind": "W", "en": "cold", "zh": "冷"}, {"id": "A10", "day": 2, "kind": "W", "en": "hot", "zh": "热"}, {"id": "A11", "day": 3, "kind": "W", "en": "family", "zh": "家人"}, {"id": "A12", "day": 3, "kind": "W", "en": "three", "zh": "三"}, {"id": "A13", "day": 3, "kind": "W", "en": "four", "zh": "四"}, {"id": "A14", "day": 3, "kind": "W", "en": "five", "zh": "五"}, {"id": "A15", "day": 3, "kind": "W", "en": "six", "zh": "六"}, {"id": "A16", "day": 3, "kind": "W", "en": "ten", "zh": "十"}, {"id": "A17", "day": 4, "kind": "W", "en": "giant panda", "zh": "大熊猫"}, {"id": "A18", "day": 4, "kind": "W", "en": "Singapore", "zh": "新加坡"}, {"id": "A19", "day": 4, "kind": "W", "en": "puppy", "zh": "小狗"}, {"id": "A20", "day": 4, "kind": "W", "en": "kitten", "zh": "小猫"}, {"id": "A21", "day": 4, "kind": "W", "en": "little bird", "zh": "小鸟"}, {"id": "A22", "day": 4, "kind": "W", "en": "little fish", "zh": "小鱼"}, {"id": "A23", "day": 4, "kind": "W", "en": "bunny", "zh": "小兔子"}, {"id": "A24", "day": 5, "kind": "W", "en": "zoo", "zh": "动物园"}, {"id": "A25", "day": 5, "kind": "W", "en": "tiger", "zh": "老虎"}, {"id": "A26", "day": 5, "kind": "W", "en": "giraffe", "zh": "长颈鹿"}, {"id": "A27", "day": 5, "kind": "W", "en": "hippo", "zh": "河马"}, {"id": "A28", "day": 5, "kind": "W", "en": "monkey", "zh": "猴子"}, {"id": "A29", "day": 5, "kind": "W", "en": "koala", "zh": "树熊"}, {"id": "A30", "day": 5, "kind": "W", "en": "sleep", "zh": "睡觉"}, {"id": "A31", "day": 6, "kind": "W", "en": "animal", "zh": "动物"}, {"id": "A32", "day": 6, "kind": "W", "en": "frog", "zh": "青蛙"}, {"id": "A33", "day": 6, "kind": "W", "en": "jump", "zh": "跳"}, {"id": "A34", "day": 6, "kind": "W", "en": "one", "zh": "一"}, {"id": "A35", "day": 4, "kind": "W", "en": "two", "zh": "两"}, {"id": "A36", "day": 6, "kind": "W", "en": "seven", "zh": "七"}, {"id": "A37", "day": 6, "kind": "W", "en": "eight", "zh": "八"}, {"id": "A38", "day": 6, "kind": "W", "en": "nine", "zh": "九"}, {"id": "B1", "day": 1, "kind": "P", "en": "dad and mom", "zh": "爸爸和妈妈"}, {"id": "B2", "day": 2, "kind": "P", "en": "watch TV", "zh": "看电视"}, {"id": "B3", "day": 3, "kind": "P", "en": "four people", "zh": "四个人"}, {"id": "B4", "day": 4, "kind": "P", "en": "two kittens", "zh": "两只小猫"}, {"id": "B5", "day": 5, "kind": "P", "en": "love to sleep", "zh": "爱睡觉"}, {"id": "B6", "day": 6, "kind": "P", "en": "jump together", "zh": "一起跳"}];

var IDS = [];
BANK.forEach(function (t) { IDS.push(t.id + 'e'); IDS.push(t.id + 'z'); });
var IDSET = {};
IDS.forEach(function (id) { IDSET[id] = 1; });

/* ---------- Cài đặt lần đầu ---------- */
function caiDat() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(TZ);
  sheet_(SH_HS, HS_HEAD).getRange('C:C').setNumberFormat('@');
  sheet_(SH_LUOT, LUOT_HEAD).getRange('E:E').setNumberFormat('@');
  var d = sheet_(SH_DIEM, diemHead_()); d.getRange('C:C').setNumberFormat('@');
  sheet_(SH_TH, TH_HEAD).getRange('C:C').setNumberFormat('@');
  var s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  Logger.log('Xong. Bây giờ: Triển khai → Ứng dụng web → dán link /exec vào config.js.');
}
function diemHead_() {
  var h = DIEM_FIX.slice();
  BANK.forEach(function (t) {
    h.push(t.id + ' ' + t.en + ' (Anh)');
    h.push(t.id + ' ' + t.en + ' (Trung)');
  });
  return h;
}
function sheet_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#FFF1D6');
    sh.setFrozenRows(1);
  }
  return sh;
}

/* ---------- Tiện ích ---------- */
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
var VI_FROM = 'àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ';
var VI_TO   = 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd';
function slug_(s) {
  s = String(s || '');
  if (s.normalize) s = s.normalize('NFC');
  s = s.toLowerCase();
  var out = '';
  for (var i = 0; i < s.length; i++) {
    var k = VI_FROM.indexOf(s[i]);
    out += k >= 0 ? VI_TO[k] : s[i];
  }
  return out.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function phone_(p) {
  var d = String(p || '').replace(/\D/g, '');
  if (d.indexOf('84') === 0 && d.length === 11) d = '0' + d.slice(2);
  if (d.length === 9 && d.charAt(0) !== '0') d = '0' + d;
  return d;
}
function cleanName_(n) { return String(n || '').replace(/\s+/g, ' ').trim().slice(0, 60); }
function str_(v, n) { return v == null ? '' : String(v).slice(0, n || 120); }
/* chống chèn công thức vào ô tính */
function safe_(v) { v = String(v == null ? '' : v); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function bad_(msg) { var e = new Error(msg); e.permanent = true; return e; }
function kid_(b) {
  var k = b.kid || b;
  var name = cleanName_(k.name), phone = phone_(k.phone), sl = slug_(name);
  if (!name || !sl) throw bad_('Chưa có tên bé.');
  if (!/^0\d{9}$/.test(phone)) throw bad_('Số điện thoại chưa đúng (10 số).');
  return { id: phone + '-' + sl, name: name, phone: phone };
}

/* ---------- Web app ---------- */
function doGet(e) {
  return json_({ ok: true, app: 'do-tac-dong-anh-trung', items: IDS.length, time: new Date().toISOString() });
}

function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, permanent: true, error: 'Dữ liệu không đọc được' }); }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    if (b.action === 'start') return json_(start_(b));
    if (b.action === 'save') return json_(save_(b));
    return json_({ ok: false, permanent: true, error: 'Không rõ yêu cầu' });
  } catch (err) {
    return json_({ ok: false, permanent: !!err.permanent, error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* Bé vào web: ghi/cập nhật dòng Học sinh, trả về điểm đã có để web chọn Đầu vào/Đầu ra và ngày còn thiếu */
function start_(b) {
  var k = kid_(b), now = new Date(), age = str_(b.age, 10);
  touchKid_(k, age, now, false);
  return { ok: true, kid: k, progress: progress_(k.id) };
}

function touchKid_(k, age, now, newSitting) {
  var sh = sheet_(SH_HS, HS_HEAD);
  var row = findRow_(sh, 1, k.id);
  if (!row) {
    sh.getRange(sh.getLastRow() + 1, 1, 1, HS_HEAD.length).setValues([[k.id, safe_(k.name), k.phone, safe_(age), now, now, newSitting ? 1 : 0]]);
    return;
  }
  var cur = sh.getRange(row, 1, 1, HS_HEAD.length).getValues()[0];
  cur[1] = safe_(k.name); cur[3] = age || cur[3]; cur[5] = now;
  if (newSitting) cur[6] = (Number(cur[6]) || 0) + 1;
  sh.getRange(row, 1, 1, HS_HEAD.length).setValues([cur]);
}

function findRow_(sh, col, val) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  var v = sh.getRange(2, col, n, 1).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === String(val)) return i + 2;
  return 0;
}

/* ---------- Điểm từng mục ---------- */
function diemRow_(sh, kidId, phase) {
  var n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  var v = sh.getRange(2, 1, n, 4).getValues(), lab = PHASE[phase];
  for (var i = 0; i < v.length; i++) if (String(v[i][0]) === kidId && String(v[i][3]) === lab) return i + 2;
  return 0;
}
function diemScores_(vals) {      // vals: một dòng đầy đủ → {mã mục: 0/1}
  var sc = {};
  for (var i = 0; i < IDS.length; i++) {
    var v = vals[DIEM_FIX.length + i];
    if (v === 1 || v === 0 || v === '1' || v === '0') sc[IDS[i]] = Number(v);
  }
  return sc;
}
function progress_(kidId) {
  var sh = sheet_(SH_DIEM, diemHead_()), out = { truoc: { scores: {}, ts: '' }, sau: { scores: {}, ts: '' } };
  ['truoc', 'sau'].forEach(function (ph) {
    var r = diemRow_(sh, kidId, ph);
    if (!r) return;
    var vals = sh.getRange(r, 1, 1, DIEM_FIX.length + IDS.length).getValues()[0];
    out[ph].scores = diemScores_(vals);
    var t = vals[4]; out[ph].ts = (t instanceof Date) ? t.toISOString() : '';
  });
  return out;
}
function stat_(sc, ids) {
  var r = { n: 0, T: 0, en: 0, zh: 0 };
  (ids || IDS).forEach(function (id) {
    if (sc[id] === undefined) return;
    r.n++; r.T += sc[id];
    if (id.charAt(id.length - 1) === 'e') r.en += sc[id]; else r.zh += sc[id];
  });
  return r;
}

/* ---------- Lưu một lượt làm bài (có thể gửi nhiều lần cùng mã lượt, ghi đè đúng dòng đó) ---------- */
function save_(b) {
  var k = kid_(b), now = new Date();
  var sid = String(b.sid || '');
  if (!/^[A-Za-z0-9]{6,40}$/.test(sid)) throw bad_('Mã lượt không hợp lệ.');
  var phase = b.phase === 'sau' ? 'sau' : (b.phase === 'truoc' ? 'truoc' : '');
  if (!phase) throw bad_('Chưa rõ Đầu vào hay Đầu ra.');
  var cv = Number(b.cv) || 0;
  if (cv < MIN_CV) throw bad_('Bản web quá cũ, mở lại trang rồi làm lại.');
  var age = str_(b.age, 10), who = str_(b.who, 30);
  var inScores = (b.scores && typeof b.scores === 'object') ? b.scores : {};
  var sc = {}, nIn = 0;
  Object.keys(inScores).forEach(function (id) {
    if (!IDSET[id]) return;
    var v = inScores[id];
    if (v === 1 || v === 0 || v === true || v === false) { sc[id] = v ? 1 : 0; nIn++; }
  });
  if (!nIn) throw bad_('Chưa có mục nào được làm.');
  var reps = (b.reps && typeof b.reps === 'object') ? b.reps : {}, nRep = 0;
  Object.keys(reps).forEach(function (id) { if (IDSET[id] && reps[id] === 'ok') nRep++; });
  var picks = {};
  Object.keys((b.picks && typeof b.picks === 'object') ? b.picks : {}).forEach(function (id) {
    if (IDSET[id]) picks[id] = str_(b.picks[id], 8);
  });
  var days = (Array.isArray(b.days) ? b.days : []).map(Number).filter(function (d) { return d >= 1 && d <= 6; });

  /* 1. Điểm từng mục: ghi đè mục nào làm lại, giữ mục khác */
  var dsh = sheet_(SH_DIEM, diemHead_()), width = DIEM_FIX.length + IDS.length;
  var r = diemRow_(dsh, k.id, phase), vals;
  if (r) vals = dsh.getRange(r, 1, 1, width).getValues()[0];
  else { vals = []; for (var i = 0; i < width; i++) vals.push(''); }
  Object.keys(sc).forEach(function (id) { vals[DIEM_FIX.length + IDS.indexOf(id)] = sc[id]; });
  var all = diemScores_(vals), st = stat_(all);
  vals[0] = k.id; vals[1] = safe_(k.name); vals[2] = k.phone; vals[3] = PHASE[phase]; vals[4] = now; vals[5] = st.n; vals[6] = st.T;
  if (!r) r = dsh.getLastRow() + 1;
  dsh.getRange(r, 1, 1, width).setValues([vals]);

  /* 2. Bài làm: một dòng cho mỗi mã lượt */
  var lsh = sheet_(SH_LUOT, LUOT_HEAD), lr = findRow_(lsh, 2, sid), isNew = !lr;
  var sst = stat_(sc);
  var detail = JSON.stringify({ picks: picks, reps: reps, t0: Number(b.t0) || 0 }).slice(0, 45000);
  var lrow = [now, sid, k.id, safe_(k.name), k.phone, safe_(age), safe_(who), PHASE[phase], days.join(','), sst.n, sst.T, sst.en, sst.zh, nRep,
    b.final ? (b.stopped ? 'Dừng giữa chừng' : 'Hoàn thành') : 'Đang làm', 'cv' + cv, detail];
  if (!lr) lr = lsh.getLastRow() + 1;
  lsh.getRange(lr, 1, 1, LUOT_HEAD.length).setValues([lrow]);

  /* 3. Học sinh và Tổng hợp */
  touchKid_(k, age, now, isNew);
  tongHop_(k, age);
  return { ok: true, progress: progress_(k.id) };
}

function tongHop_(k, age) {
  var dsh = sheet_(SH_DIEM, diemHead_()), width = DIEM_FIX.length + IDS.length;
  var p = { truoc: {}, sau: {} }, ts = { truoc: '', sau: '' };
  ['truoc', 'sau'].forEach(function (ph) {
    var r = diemRow_(dsh, k.id, ph);
    if (!r) return;
    var v = dsh.getRange(r, 1, 1, width).getValues()[0];
    p[ph] = diemScores_(v); ts[ph] = v[4];
  });
  var a = stat_(p.truoc), z = stat_(p.sau);
  var both = IDS.filter(function (id) { return p.truoc[id] !== undefined && p.sau[id] !== undefined; });
  var sb = stat_(p.truoc, both), sa = stat_(p.sau, both), fresh = 0;
  both.forEach(function (id) { if (p.truoc[id] === 0 && p.sau[id] === 1) fresh++; });
  var note = !a.n ? 'Chưa có Đầu vào' : (!z.n ? 'Chưa có Đầu ra' : (both.length < IDS.length ? 'So sánh một phần: chỉ các mục cả hai lần đã làm' : ''));
  var row = [k.id, safe_(k.name), k.phone, safe_(age),
    ts.truoc || '', a.n, a.T, a.en, a.zh,
    ts.sau || '', z.n, z.T, z.en, z.zh,
    both.length || '', both.length ? sb.T : '', both.length ? sa.T : '', both.length ? sa.T - sb.T : '', both.length ? sa.en - sb.en : '', both.length ? sa.zh - sb.zh : '', both.length ? fresh : '', note];
  var sh = sheet_(SH_TH, TH_HEAD), r2 = findRow_(sh, 1, k.id) || (sh.getLastRow() + 1);
  sh.getRange(r2, 1, 1, TH_HEAD.length).setValues([row]);
}
