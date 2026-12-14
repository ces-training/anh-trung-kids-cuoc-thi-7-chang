/**
 * Lồng tiếng Anh – Trung 7 ngày (CES) — máy chủ ghi tiến độ học (khung Little Seed) (Google Apps Script)
 *
 * Cách cài (làm một lần):
 *  1. Mở Google Sheet dùng để theo dõi → Tiện ích mở rộng → Apps Script.
 *  2. Xoá hết mã có sẵn, dán toàn bộ tệp này vào, bấm Lưu.
 *  3. Chọn hàm "caiDat" ở thanh trên cùng → Chạy → cho phép quyền truy cập.
 *     Hàm này tạo các trang tính "Sự kiện", "Học sinh", "Cài đặt", "Bảng điểm", "Nông trại"
 *     và một mật khẩu giáo viên ngẫu nhiên (xem ở trang "Cài đặt").
 *  4. Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web
 *     · Thực thi với tư cách: Tôi   · Người có quyền truy cập: Bất kỳ ai
 *     → Triển khai → sao chép đường link kết thúc bằng /exec.
 *  5. Dán link đó vào dòng API ở đầu tệp assets/lc-track.js trên GitHub.
 *  6. Lượt đăng ký trên web còn được ghi thêm vào trang "Thử thách LỒNG TIẾNG ANH TRUNG KIDS - CHẶNG 1"
 *     của file "Anh Trung Kids Mùa 3" (MUA3_ID bên dưới). Tài khoản Google cài mã này phải có quyền sửa file đó.
 *     Chạy thử hàm "thuGhiMua3" một lần để cấp quyền và kiểm tra (nó ghi 1 dòng thử, chị xoá dòng đó đi).
 *  7. Khảo sát 3 mốc (Ngày 3, 7, 10) ghi vào trang "khảo sát" của cùng file Mùa 3 (KSV_ID, KSV_GID bên dưới).
 *     Chạy thử hàm "thuKhaoSat" một lần: nó ghi 1 dòng thử (cột Q = "Web lồng tiếng"), chị xoá dòng đó đi.
 *  8. Video con quay được gửi về Drive (thư mục "Lồng tiếng", VID_ROOT_ID bên dưới). Tài khoản cài mã phải có quyền sửa thư mục đó.
 *     ĐẶT thư mục gốc ở chế độ "Bị hạn chế" (không chia sẻ bằng đường link): thư mục con của bé thừa hưởng quyền này.
 *     Chạy thử hàm "thuVideo" một lần (cấp quyền Drive, tải lên 1 tệp nhỏ vào thư mục "Bé thử - 0900000000", rồi xoá thư mục đó);
 *     sau đó chạy "taoThuMucChoBeDaDangKy" để tạo thư mục cho các bé đã đăng ký trước. Bé đăng ký mới tự có thư mục.
 *
 * Khi sửa mã này về sau: Triển khai → Quản lý các bản triển khai → bút chì →
 * Phiên bản: Phiên bản mới → Triển khai (link /exec giữ nguyên).
 */

var SH_EV = 'Sự kiện', SH_HS = 'Học sinh', SH_CD = 'Cài đặt', SH_BD = 'Bảng điểm', SH_NT = 'Nông trại';
/* Gói học liệu 49k: mỗi mã dùng cho một số điện thoại phụ huynh (anh chị em cùng nhà dùng chung) */
var SH_MA = 'Mã học liệu', MA_HEAD = ['Mã', 'Trạng thái', 'SĐT phụ huynh', 'Mã bé', 'Tên bé', 'Ngày kích hoạt', 'Ngày tạo', 'Ghi chú (người cấp, đã nhận tiền…)'];
var NT_HEAD = ['Mã bé', 'Tên bé', 'Cập nhật', 'Dữ liệu nông trại'];
var TZ = 'Asia/Ho_Chi_Minh', CAP_DAY = 40, SAT_STARS = 5;
var EV_HEAD = ['Thời gian', 'Mã bé', 'Tên bé', 'Unit', 'Mục', 'Loại', 'Trò', 'Điểm', 'Tổng', '%', 'Giây', 'Ghi chú', 'Phiên'];
var HS_HEAD = ['Mã bé', 'Tên bé', 'SĐT phụ huynh', 'Lớp', 'Ngày đăng ký', 'Lần học gần nhất', 'Ghi chú', 'Độ tuổi', 'Tên phụ huynh', 'Muốn gói 49k', 'Nguồn đăng ký', 'Trình độ Anh', 'Trình độ Trung', 'Muốn tham gia'];
var TYPE = { open: 'Mở bài', time: 'Thời gian', score: 'Điểm', video: 'Video', audio: 'Ghi âm', game: 'Vào trò', gift: 'Tặng sao' };
var GIFT_MAX = 20;  // tối đa số sao mỗi lần tặng
/* Đăng ký (sửa 14/12 trưa): thêm H Trình độ Anh, I Trình độ Trung, Q "Ba mẹ muốn con tham gia (số ngày)" (7/21/50/100 ngày).
   Nơi đổ dữ liệu đăng ký (chị Duyên chốt 14/12/2026): file "Anh Trung Kids Mùa 3", trang tính gid 1406052818
   (cùng trang nhận câu trả lời Google Form thử thách). Cột: A Dấu thời gian · B Họ tên bé · C Độ tuổi · D Tên Zalo của Mẹ
   (web ghi Tên phụ huynh) · E SĐT · F–L để trống (web không hỏi) · M Gói 49k (đúng chữ của form) · N Nguồn đăng ký. */
var MUA3_ID = '1Icr3Kq4J77v4VMmu-CEbCFWQtSxnufAvZ5FEQGsjXH8', MUA3_GID = 1406052818;
var PKG_YES = 'Có, mình đăng ký gói học liệu bổ trợ', PKG_NO = 'Không, mình cho con tham gia lồng tiếng MIỄN PHÍ';
var SEC = { 'warm-up': 'Warm-up', 'vocab-bai-1': 'Vocab Bài 1', 'vocab-bai-2': 'Vocab Bài 2', 'story': 'Story', 'practice': 'Practice', 'show-and-tell': 'Show and Tell', 'long-tieng': 'Lồng tiếng' };

/* ---------- Cài đặt lần đầu ---------- */
function caiDat() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Ho_Chi_Minh');
  var ev = sheet_(SH_EV, EV_HEAD);
  ev.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  var hs = sheet_(SH_HS, HS_HEAD);
  hs.getRange('C:C').setNumberFormat('@');
  hs.getRange('E:F').setNumberFormat('dd/MM/yyyy HH:mm');
  var cd = ss.getSheetByName(SH_CD);
  if (!cd) {
    cd = ss.insertSheet(SH_CD);
    var pass = String(Math.floor(100000 + Math.random() * 900000));
    cd.getRange('A1:B3').setValues([
      ['Mật khẩu giáo viên', pass],
      ['Danh sách lớp (cách nhau bằng dấu phẩy)', 'Lồng tiếng lứa 1, Lồng tiếng lứa 2'],
      ['Ghi chú', 'Mật khẩu dùng để mở trang dashboard giáo viên. Đổi số ở ô B1 nếu muốn. Lớp của từng bé điền ở cột "Lớp" trang "Học sinh" hoặc ngay trên dashboard.']
    ]);
    cd.getRange('A1:A3').setFontWeight('bold');
    cd.getRange('B1').setNumberFormat('@');
    cd.setColumnWidth(1, 300); cd.setColumnWidth(2, 420);
  }
  if (!cd.getRange('A4').getValue()) {
    cd.getRange('A4:B4').setValues([['Sao mục tiêu mỗi bé / tuần (Cây Đại Thụ của lớp)', 40]]);
    cd.getRange('A4').setFontWeight('bold');
  }
  if (!cd.getRange('A5').getValue()) cd.getRange('A5').setValue('Link form đăng ký (bố mẹ) — hàm taoForm tự điền').setFontWeight('bold');
  sheet_(SH_NT, NT_HEAD).getRange('C:C').setNumberFormat('dd/MM/yyyy HH:mm');
  var ma = sheet_(SH_MA, MA_HEAD); ma.getRange('C:C').setNumberFormat('@'); ma.getRange('F:G').setNumberFormat('dd/MM/yyyy HH:mm');
  var bd = ss.getSheetByName(SH_BD);
  if (!bd) {
    bd = ss.insertSheet(SH_BD);
    bd.getRange('A1').setFormula(
      "=QUERY('" + SH_EV + "'!A:M,\"select B, C, D, E, G, max(J), avg(J), count(J), max(A) where F = 'Điểm' group by B, C, D, E, G " +
      "label max(J) 'Cao nhất (%)', avg(J) 'Trung bình (%)', count(J) 'Số lần chơi', max(A) 'Lần gần nhất'\",1)");
  }
  var s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  Logger.log('Xong. Mật khẩu giáo viên: ' + cd.getRange('B1').getDisplayValue());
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
  s = String(s || '').toLowerCase();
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
function num_(v) { var x = Number(v); return isFinite(x) ? x : ''; }
function sameKid_(a, b) {
  return a === b || a.slice(-(b.length + 1)) === '-' + b || b.slice(-(a.length + 1)) === '-' + a;
}
function settings_() {
  var cd = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_CD);
  if (!cd) return { pass: '', classes: [], goal: 40, form: '' };
  var v = cd.getRange('B1:B5').getDisplayValues();
  return {
    form: String(v[4][0]).trim(),
    pass: String(v[0][0]).trim(),
    classes: String(v[1][0]).split(',').map(function (x) { return x.trim(); }).filter(String),
    goal: Number(v[3][0]) > 0 ? Number(v[3][0]) : 40
  };
}
function checkKey_(key) {
  var p = settings_().pass;
  if (!p || String(key || '').trim() !== p) throw new Error('Sai mật khẩu giáo viên');
}

/* Đọc danh sách học sinh; dòng nào giáo viên tự thêm mà chưa có mã thì điền mã */
function students_() {
  var sh = sheet_(SH_HS, HS_HEAD);
  var n = sh.getLastRow() - 1;
  if (n < 1) return { sh: sh, list: [] };
  var vals = sh.getRange(2, 1, n, HS_HEAD.length).getValues();
  var fixed = false;
  var list = vals.map(function (r, i) {
    var ph = phone_(r[2]);
    if (!r[0] && r[1] && ph) { r[0] = ph + '-' + slug_(r[1]); fixed = true; }
    return { row: i + 2, id: String(r[0]), name: String(r[1]), phone: ph, lop: String(r[3]), first: r[4], last: r[5], note: String(r[6]), age: String(r[7] || '') };
  });
  if (fixed) sh.getRange(2, 1, n, 1).setValues(vals.map(function (r) { return [r[0]]; }));
  return { sh: sh, list: list };
}

/* ---------- Web app ---------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.action === 'config') return json_({ ok: true, form: settings_().form });
    if (p.action === 'progress') return json_({ ok: true, progress: progress_(p.id) });
    if (p.action === 'kid') return json_(kid_(p.id));
    if (p.action === 'farm') return json_(farm_(p.id));
    if (p.action === 'ks') return json_({ ok: true, done: ksDone_(p.id) });
    if (p.action === 'pkg') return json_({ ok: true, pkg: pkg_(String(p.id || '').split('-')[0]) });
    if (p.action === 'data') { checkKey_(p.key); return json_(data_(p.days)); }
    return json_({ ok: true, app: 'lingocub-little-seed', time: new Date().toISOString() });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, error: 'Dữ liệu không đọc được' }); }
  /* Gửi từng mảnh video lên Drive: không đụng tới Sheet nên không cần khoá, để không làm các bé khác phải chờ */
  if (b.action === 'vidPut') { try { return json_(vidPut_(b)); } catch (pe) { return json_({ ok: false, error: String(pe.message || pe) }); } }
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    if (b.action === 'login') {
      try { return json_({ ok: true, student: login_(b.name, b.phone) }); }
      catch (le) { return json_({ ok: false, error: String(le.message || le), form: settings_().form }); }
    }
    if (b.action === 'register') {
      try { return json_({ ok: true, student: register_(b) }); }
      catch (re) { return json_({ ok: false, error: String(re.message || re) }); }
    }
    if (b.action === 'ks') { try { return json_({ ok: true, done: ksSave_(b.id, b.ans || {}) }); } catch (ke) { return json_({ ok: false, error: String(ke.message || ke) }); } }
    if (b.action === 'log') return json_({ ok: true, n: log_(b.events || []) });
    if (b.action === 'setClass') { checkKey_(b.key); return json_({ ok: true, student: setClass_(b.id, b.lop) }); }
    if (b.action === 'gift') { checkKey_(b.key); return json_({ ok: true, gifts: gift_(b.ids, b.n, b.why) }); }
    if (b.action === 'giftUndo') { checkKey_(b.key); return json_({ ok: true, removed: giftUndo_(b.gid) }); }
    if (b.action === 'farmSave') return json_(farmSave_(b.id, b.name, b.state));
    if (b.action === 'unlock') { try { return json_(unlock_(b.id, b.code)); } catch (er) { return json_({ ok: false, error: er.message }); } }
    if (b.action === 'vidStart') { try { return json_(vidStart_(b)); } catch (ve) { return json_({ ok: false, error: String(ve.message || ve) }); } }
    return json_({ ok: false, error: 'Không rõ yêu cầu' });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------- Đăng nhập: chỉ vào được khi tài khoản đã đăng ký (Google Form) ---------- */
function login_(name, phone) {
  name = cleanName_(name); phone = phone_(phone);
  if (!name) throw new Error('Bố mẹ nhập tên đăng nhập của bé nhé.');
  if (phone.length < 9 || phone.length > 11) throw new Error('Số điện thoại chưa đúng, bố mẹ kiểm tra lại nhé.');
  var id = phone + '-' + slug_(name), now = new Date();
  var st = students_(), hit = null;
  st.list.forEach(function (k) { if (!hit && k.id === id) hit = k; });
  if (!hit) st.list.forEach(function (k) { if (!hit && flat_(k.id) === flat_(id)) hit = k; });
  if (!hit) throw new Error('Tên của con hoặc số điện thoại chưa đúng, hoặc bé chưa đăng ký. Bố mẹ bấm "Đăng ký tham gia" nhé.');
  st.sh.getRange(hit.row, 6).setValue(now);
  return { id: hit.id, name: hit.name, phone: phone, lop: hit.lop, age: hit.age || '', pkg: pkg_(phone) };
}

/* Thêm một tài khoản mới (từ Google Form). Trả về 'moi' | 'trung' | 'loi' */
function themTaiKhoan_(name, phone) {
  name = cleanName_(name); phone = phone_(phone);
  if (!name || !slug_(name) || phone.length < 9 || phone.length > 11) return 'loi';
  var id = phone + '-' + slug_(name), st = students_(), exist = false;
  st.list.forEach(function (k) { if (k.id === id) exist = true; });
  if (exist) return 'trung';
  st.sh.appendRow([id, name, "'" + phone, '', new Date(), '', '']);
  return 'moi';
}

function flat_(id) { return String(id || '').replace(/-/g, ''); }

/* Đăng ký ngay trên web (trang /dang-ky/): tên con, độ tuổi, tên phụ huynh, SĐT, có muốn gói 49k.
   Đã có tài khoản cùng SĐT + tên thì cập nhật thông tin và đăng nhập luôn. */
function register_(b) {
  var name = cleanName_(b.name), phone = phone_(b.phone);
  var age = str_(b.age, 30).trim(), parent = cleanName_(b.parent), want = b.pkg ? 'Có' : '';
  var en = str_(b.en, 80).trim(), zh = str_(b.zh, 80).trim(), days = str_(b.days, 20).trim();
  if (!name || !slug_(name)) throw new Error('Bố mẹ điền tên của con nhé.');
  if (!age) throw new Error('Bố mẹ chọn độ tuổi của con nhé.');
  if (!parent) throw new Error('Bố mẹ điền tên phụ huynh nhé.');
  if (phone.length !== 10) throw new Error('Số điện thoại gồm 10 số, bố mẹ kiểm tra lại nhé.');
  var st = students_(), id = phone + '-' + slug_(name), now = new Date(), hit = null;
  var sh = st.sh;
  for (var hc = 8; hc <= HS_HEAD.length; hc++) if (!sh.getRange(1, hc).getValue()) sh.getRange(1, hc).setValue(HS_HEAD[hc - 1]).setFontWeight('bold').setBackground('#FFF1D6');
  st.list.forEach(function (k) { if (!hit && flat_(k.id) === flat_(id)) hit = k; });
  if (hit) {
    sh.getRange(hit.row, 6).setValue(now);
    sh.getRange(hit.row, 8, 1, 3).setValues([[age, parent, want]]);
    sh.getRange(hit.row, 12, 1, 3).setValues([[en, zh, days]]);
    ghiMua3_(now, name, age, parent, phone, !!b.pkg, en, zh, days);   /* đăng ký lại: cập nhật đúng dòng của bé */
  } else {
    sh.appendRow([id, name, "'" + phone, '', now, now, '', age, parent, want, 'Web', en, zh, days]);
    hit = { id: id, name: name, lop: '' };
    ghiMua3_(now, name, age, parent, phone, !!b.pkg, en, zh, days);
  }
  try { vidFolder_(name, phone); } catch (fe) { /* thư mục Drive lỗi thì bé vẫn đăng ký được; thư mục sẽ được tạo lại khi gửi video */ }
  return { id: hit.id, name: hit.name, phone: phone, lop: hit.lop || '', age: age, pkg: pkg_(phone) };
}

/* ---------- Video con quay → Drive của dự án (chị Duyên chốt 14/12/2026) ----------
   Thư mục gốc "Lồng tiếng" (VID_ROOT_ID). Mỗi bé có một thư mục con tên "Tên con - SĐT ba mẹ", tạo ngay lúc đăng ký
   (bé đăng ký trước đó thì tạo khi gửi video đầu tiên, hoặc chạy tay hàm taoThuMucChoBeDaDangKy).
   Web gửi video theo từng mảnh 3 MB (action vidStart rồi nhiều vidPut) vì một lần gửi cả video dễ vượt giới hạn của Apps Script.
   Máy chủ mở "phiên tải lên có thể tiếp tục" của Drive, rồi chuyển từng mảnh vào đó. */
var VID_ROOT_ID = '1qSfHjnfWZ7N3YZKrX31n6yemNVQGdzUN';   /* thư mục "Lồng tiếng" trên Drive */
var VID_CHUNK = 3 * 1024 * 1024;                          /* 12 × 256 KB, đúng bội số Drive yêu cầu */
var VID_MAX = 200 * 1024 * 1024;                          /* video lớn hơn 200 MB thì từ chối */
var VID_BURST = 20;                                       /* tối đa 20 lượt bắt đầu gửi / bé / 6 giờ */
var VID_UP = 'https://www.googleapis.com/upload/drive/v3/files?';

function vidFolder_(name, phone) {
  var fn = (cleanName_(name).replace(/[\\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim() || 'Bé') + ' - ' + phone;
  var root = DriveApp.getFolderById(VID_ROOT_ID), it = root.getFoldersByName(fn);
  return it.hasNext() ? it.next() : root.createFolder(fn);
}
function vidKid_(id) {
  id = String(id || '');
  if (!id) throw new Error('Bé chưa đăng nhập.');
  var list = students_().list, hit = null;
  list.forEach(function (k) { if (!hit && k.id === id) hit = k; });
  if (!hit) list.forEach(function (k) { if (!hit && flat_(k.id) === flat_(id)) hit = k; });
  if (!hit) throw new Error('Chưa thấy tài khoản của bé.');
  if (!hit.phone) hit.phone = phone_(String(hit.id).split('-')[0]);
  return hit;
}
function vidFile_(fn, mime) {
  var ext = mime === 'video/mp4' ? 'mp4' : mime === 'video/quicktime' ? 'mov' : 'webm';
  var s = String(fn || '').replace(/\.[A-Za-z0-9]{2,4}$/, '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90);
  return (s || Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd_HHmmss')) + '.' + ext;
}
function vidUnique_(folder, name) {
  if (!folder.getFilesByName(name).hasNext()) return name;
  var dot = name.lastIndexOf('.');
  return name.slice(0, dot) + '_' + Utilities.formatDate(new Date(), TZ, 'HHmmss') + name.slice(dot);
}
/* mở phiên tải lên; trả về địa chỉ phiên (Location) */
function vidSession_(folderId, name, mime, size) {
  var res = UrlFetchApp.fetch(VID_UP + 'uploadType=resumable&supportsAllDrives=true', {
    method: 'post', contentType: 'application/json; charset=UTF-8', muteHttpExceptions: true, followRedirects: false,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(size) },
    payload: JSON.stringify({ name: name, parents: [folderId], mimeType: mime })
  });
  var h = res.getAllHeaders(), loc = h['Location'] || h['location'];
  if (res.getResponseCode() !== 200 || !loc) throw new Error('Drive chưa mở được phiên tải lên (mã ' + res.getResponseCode() + ').');
  return String(loc);
}
/* gửi một mảnh vào phiên; bytes = null thì chỉ hỏi Drive đã nhận tới đâu */
function vidSend_(up, start, total, mime, bytes) {
  if (String(up).indexOf(VID_UP) !== 0) throw new Error('Phiên tải lên không hợp lệ.');
  var opt = { method: 'put', muteHttpExceptions: true, followRedirects: false };
  if (bytes) {
    opt.contentType = mime || 'video/webm'; opt.payload = bytes;
    opt.headers = { 'Content-Range': 'bytes ' + start + '-' + (start + bytes.length - 1) + '/' + total };
  } else {
    opt.payload = ''; opt.headers = { 'Content-Range': 'bytes */' + total };
  }
  var res = UrlFetchApp.fetch(up, opt), code = res.getResponseCode();
  if (code === 200 || code === 201) {
    var j = {}; try { j = JSON.parse(res.getContentText()); } catch (x) {}
    return { ok: true, done: true, id: j.id || '' };
  }
  if (code === 308) {
    var h = res.getAllHeaders(), rg = String(h['Range'] || h['range'] || ''), m = rg.match(/-(\d+)$/);
    return { ok: true, next: m ? Number(m[1]) + 1 : 0 };
  }
  throw new Error('Drive báo lỗi ' + code + '.');
}
function vidStart_(b) {
  var kid = vidKid_(b.id), size = Number(b.size), mime = String(b.mime || '').split(';')[0];
  if (!(size > 0) || size > VID_MAX) throw new Error('Video rỗng hoặc quá lớn (tối đa 200 MB).');
  if (!/^video\/(webm|mp4|quicktime)$/.test(mime)) throw new Error('Định dạng video chưa được hỗ trợ.');
  var cache = CacheService.getScriptCache(), ck = 'vid:' + flat_(kid.id), n = Number(cache.get(ck) || 0);
  if (n >= VID_BURST) throw new Error('Gửi nhiều lần quá, ba mẹ chờ một lúc rồi thử lại nhé.');
  cache.put(ck, String(n + 1), 21600);
  var folder = vidFolder_(kid.name, kid.phone), name = vidUnique_(folder, vidFile_(b.filename, mime));
  return { ok: true, up: vidSession_(folder.getId(), name, mime, size), chunk: VID_CHUNK, name: name, folder: folder.getName() };
}
function vidPut_(b) {
  var total = Number(b.total), start = Number(b.start) || 0;
  if (!(total > 0) || total > VID_MAX) throw new Error('Dữ liệu video không hợp lệ.');
  if (b.probe) return vidSend_(b.up, 0, total, '', null);
  var bytes = Utilities.base64Decode(String(b.data || ''));
  if (!bytes.length || start < 0 || start + bytes.length > total) throw new Error('Mảnh video không hợp lệ.');
  var r = vidSend_(b.up, start, total, String(b.mime || '').split(';')[0], bytes);
  if (!r.done && !r.next) r.next = start + bytes.length;
  return r;
}
/* Chạy tay MỘT LẦN sau khi dán mã: cấp quyền Drive + tạo thư mục cho các bé đã đăng ký từ trước */
function taoThuMucChoBeDaDangKy() {
  var n = 0, st = students_().list;
  st.forEach(function (k) { var ph = k.phone || phone_(String(k.id).split('-')[0]); if (k.name && ph) { vidFolder_(k.name, ph); n++; } });
  Logger.log('Đã có thư mục cho ' + n + ' bé.');
}
/* Chạy tay để thử: tạo thư mục "Bé thử", tải lên một video nhỏ, rồi báo kết quả. Chị xoá thư mục "Bé thử" sau khi thử. */
function thuVideo() {
  var root = DriveApp.getFolderById(VID_ROOT_ID);
  Logger.log('Thư mục gốc: ' + root.getName() + ' · chia sẻ: ' + root.getSharingAccess() + ' (nên là PRIVATE)');
  var folder = vidFolder_('Bé thử', '0900000000'), bytes = Utilities.newBlob('thu video ' + new Date(), 'video/webm').getBytes();
  var up = vidSession_(folder.getId(), 'thu-' + Utilities.formatDate(new Date(), TZ, 'yyyyMMdd-HHmmss') + '.webm', 'video/webm', bytes.length);
  var r = vidSend_(up, 0, bytes.length, 'video/webm', bytes);
  Logger.log(r.done ? 'OK: đã tải lên thư mục "' + folder.getName() + '", mã tệp ' + r.id : 'Chưa xong: ' + JSON.stringify(r));
}

/* Ghi một lượt đăng ký web vào trang thử thách của file Mùa 3. Lỗi ở đây không làm hỏng đăng ký của bé.
   Ba mẹ đăng ký lại từ đầu trên web (chị Duyên chốt 14/12/2026): đã có dòng cùng SĐT (cột E) + tên bé (cột B)
   — từ Google Form hay lần đăng ký trước — thì cập nhật dòng đó (giữ Gmail, Facebook, câu trả lời cũ), chưa có thì thêm dòng mới.
   Cột R "Kích hoạt học liệu": ô tick. CES tick khi đã nhận 49K → web mở gói cho mọi bé cùng SĐT. */
var MUA3_TICK = 18, MUA3_TICK_HEAD = 'Kích hoạt học liệu (tick khi đã nhận 49K)';
function mua3Prep_(sh) {
  var head = { 14: 'Nguồn đăng ký', 15: 'Khu vực sinh sống', 16: 'Mẹ biết thử thách qua đâu', 17: 'Ba mẹ muốn con tham gia (số ngày)' };
  head[MUA3_TICK] = MUA3_TICK_HEAD;
  Object.keys(head).forEach(function (c) { if (!sh.getRange(1, +c).getValue()) sh.getRange(1, +c).setValue(head[c]).setFontWeight('bold'); });
  var n = sh.getLastRow() - 1;
  if (n > 0) {
    var r = sh.getRange(2, MUA3_TICK, n, 1), dv = r.getDataValidations(), need = false;
    for (var i = 0; i < n; i++) if (!dv[i][0]) { need = true; break; }
    if (need) r.insertCheckboxes();
  }
}
function findMua3_(sh, name, phone) {
  var n = sh.getLastRow() - 1; if (n < 1) return 0;
  var v = sh.getRange(2, 2, n, 4).getDisplayValues(), want = flat_(slug_(name));
  for (var i = n - 1; i >= 0; i--) if (phone_(v[i][3]) === phone && flat_(slug_(v[i][0])) === want) return i + 2;
  return 0;
}
function ghiMua3_(when, name, age, parent, phone, pkg, en, zh, days) {
  try {
    var sh = mua3Sheet_(), row = findMua3_(sh, name, phone);
    if (row) {
      var cur = sh.getRange(row, 1, 1, 17).getValues()[0];
      var put = function (c, v) { if (v) cur[c - 1] = v; };
      put(2, name); put(3, age); put(4, parent); put(8, en); put(9, zh); put(17, days);
      if (pkg) cur[12] = PKG_YES;
      cur[4] = "'" + phone; cur[13] = cur[13] ? (String(cur[13]).indexOf('Web') >= 0 ? cur[13] : cur[13] + ' + Web lồng tiếng') : 'Web lồng tiếng';
      sh.getRange(row, 1, 1, 17).setValues([cur]);
    } else {
      var line = [when, name, age, parent, "'" + phone, '', '', en || '', zh || '', '', '', '', pkg ? PKG_YES : '', 'Web lồng tiếng', '', '', days || ''];
      sh.getRange(sh.getLastRow() + 1, 1, 1, line.length).setValues([line]);
    }
    mua3Prep_(sh);
    return true;
  } catch (e) { Logger.log('Ghi file Mùa 3 lỗi: ' + e); return false; }
}
/* ---------- Câu hỏi nhanh cho bố mẹ (hỏi dần ở ngày 2–4, mỗi ngày 2–3 câu) ----------
   Trả lời ghi vào đúng dòng của bé trong trang thử thách file Mùa 3 (tìm theo SĐT cột E + tên bé cột B),
   đúng cột của form: H Trình độ Anh · I Trình độ Trung · J Mong muốn · K Dùng video · L Lead Mom;
   2 cột mới: O Khu vực sinh sống · P Mẹ biết thử thách qua đâu. Câu nào ô đã có chữ (mẹ trả lời trong form) thì web không hỏi lại. */
var KS_COL = { en: 8, zh: 9, wish: 10, video: 11, lead: 12, pkg: 13, area: 15, src: 16 };
var KS_HEAD = { 15: 'Khu vực sinh sống', 16: 'Mẹ biết thử thách qua đâu' };
var SS_CACHE_ = {};   /* mở mỗi file một lần trong một lượt chạy (đỡ chậm khi một câu hỏi đọc cả hai trang) */
function ssById_(id) { return SS_CACHE_[id] || (SS_CACHE_[id] = SpreadsheetApp.openById(id)); }
function mua3Sheet_() {
  var sh = null;
  ssById_(MUA3_ID).getSheets().forEach(function (x) { if (x.getSheetId() === MUA3_GID) sh = x; });
  if (!sh) throw new Error('Không thấy trang thử thách trong file Mùa 3');
  return sh;
}
/* tìm dòng của bé: cùng SĐT và cùng tên (bỏ dấu, bỏ cách); nếu SĐT chỉ có 1 dòng thì lấy dòng đó */
function mua3Row_(sh, id) {
  id = String(id || ''); var phone = phone_(id.split('-')[0]), name = '';
  students_().list.forEach(function (k) { if (k.id === id) name = k.name; });
  var n = sh.getLastRow() - 1; if (n < 1 || !phone) return { row: 0, name: name, phone: phone };
  var v = sh.getRange(2, 2, n, 4).getDisplayValues(), same = [], want = flat_(slug_(name));
  for (var i = 0; i < n; i++) if (phone_(v[i][3]) === phone) {
    if (want && flat_(slug_(v[i][0])) === want) return { row: i + 2, name: name, phone: phone };
    same.push(i + 2);
  }
  return { row: same.length === 1 ? same[0] : 0, name: name, phone: phone };
}
/* ---------- Khảo sát 3 mốc (Ngày 3, Ngày 7, Ngày 10) — chị Duyên chốt 14/12/2026 ----------
   Câu trả lời ghi vào trang "khảo sát" của file Mùa 3 (cùng trang phiếu 21 ngày, cùng cột với câu hỏi tương ứng):
   B/C/D/F = 4 câu Ngày 3 · I/J/K = 3 câu Ngày 7 · L/N/M = 3 câu Ngày 10 · G tên con · H SĐT.
   Cột Q "Nguồn" = "Web lồng tiếng" là dấu của dòng do web tạo: web CHỈ cập nhật dòng có dấu này (cùng SĐT + tên bé),
   không bao giờ sửa dòng của phiếu 21 ngày cũ. Chưa có dòng thì thêm dòng mới. */
var KSV_ID = '1Icr3Kq4J77v4VMmu-CEbCFWQtSxnufAvZ5FEQGsjXH8', KSV_GID = 550119047;
var KSV_NAME = 7, KSV_PHONE = 8, KSV_SRC = 17, KSV_SRC_HEAD = 'Nguồn', KSV_SRC_VAL = 'Web lồng tiếng';
var KSV_COL = { s3_feel: 2, s3_fav: 3, s3_gain: 4, s3_better: 6, s7_change: 9, s7_sat: 10, s7_useful: 11, s10_goal: 12, s10_worry: 13, s10_path: 14 };
function ksvSheet_(grow) {
  var sh = null;
  ssById_(KSV_ID).getSheets().forEach(function (x) { if (x.getSheetId() === KSV_GID) sh = x; });
  if (!sh) throw new Error('Không thấy trang "khảo sát" trong file Mùa 3');
  if (sh.getMaxColumns() < KSV_SRC) {
    if (!grow) return null;
    sh.insertColumnsAfter(sh.getMaxColumns(), KSV_SRC - sh.getMaxColumns());
  }
  return sh;
}
/* ô nào bắt đầu bằng = + - @ thì thêm dấu ' để Sheet không hiểu thành công thức */
function safe_(v) { v = String(v == null ? '' : v); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function kidInfo_(id) {
  id = String(id || ''); var name = '';
  var list = students_().list;
  list.forEach(function (k) { if (k.id === id) name = k.name; });
  if (!name) list.forEach(function (k) { if (!name && flat_(k.id) === flat_(id)) name = k.name; });
  return { name: name, phone: phone_(id.split('-')[0]) };
}
/* dòng do web tạo của bé: cùng SĐT (cột H), cùng tên bé (cột G, bỏ dấu, bỏ cách) và cột Q = dấu nguồn */
function ksvRow_(sh, kid) {
  var n = sh.getLastRow() - 1; if (n < 1 || !kid.phone || !kid.name) return 0;
  var v = sh.getRange(2, KSV_NAME, n, KSV_SRC - KSV_NAME + 1).getDisplayValues(), want = flat_(slug_(kid.name));
  for (var i = n - 1; i >= 0; i--) {
    if (String(v[i][KSV_SRC - KSV_NAME]).trim() !== KSV_SRC_VAL) continue;
    if (phone_(v[i][KSV_PHONE - KSV_NAME]) === kid.phone && flat_(slug_(v[i][0])) === want) return i + 2;
  }
  return 0;
}
function ksvDone_(kid) {
  var out = [], sh = ksvSheet_(false); if (!sh) return out;
  var row = ksvRow_(sh, kid); if (!row) return out;
  var w = sh.getRange(row, 1, 1, KSV_SRC).getDisplayValues()[0];
  Object.keys(KSV_COL).forEach(function (k) { if (String(w[KSV_COL[k] - 1]).trim()) out.push(k); });
  return out;
}
function ksvSave_(kid, ans) {
  var sh = ksvSheet_(true);
  if (!sh.getRange(1, KSV_SRC).getValue()) sh.getRange(1, KSV_SRC).setValue(KSV_SRC_HEAD).setFontWeight('bold');
  var row = ksvRow_(sh, kid);
  if (!row) {
    var line = []; for (var c = 0; c < KSV_SRC; c++) line.push('');
    line[0] = new Date(); line[KSV_NAME - 1] = kid.name; line[KSV_PHONE - 1] = "'" + kid.phone; line[KSV_SRC - 1] = KSV_SRC_VAL;
    row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, KSV_SRC).setValues([line]);
  }
  Object.keys(ans).forEach(function (k) {
    if (!KSV_COL[k]) return;
    var val = Array.isArray(ans[k]) ? ans[k].join(', ') : String(ans[k] == null ? '' : ans[k]);
    val = val.trim().slice(0, 300);
    if (val) sh.getRange(row, KSV_COL[k]).setValue(safe_(val));
  });
}

function ksDone_(id) {
  var out = [];
  try {
    var sh = mua3Sheet_(), r = mua3Row_(sh, id);
    if (r.row) {
      var v = sh.getRange(r.row, 1, 1, 16).getDisplayValues()[0];
      Object.keys(KS_COL).forEach(function (k) { if (String(v[KS_COL[k] - 1]).trim()) out.push(k); });
    }
  } catch (e) {}
  try { out = out.concat(ksvDone_(kidInfo_(id))); } catch (e2) {}
  return out;
}
function ksSave_(id, ans) {
  if (!isReg_(id)) throw new Error('Bé chưa có tài khoản');
  var oldKeys = Object.keys(ans).filter(function (k) { return KS_COL[k]; });
  var newKeys = Object.keys(ans).filter(function (k) { return KSV_COL[k]; });
  if (oldKeys.length) {
    var sh = mua3Sheet_(), r = mua3Row_(sh, id);
    Object.keys(KS_HEAD).forEach(function (c) { if (!sh.getRange(1, +c).getValue()) sh.getRange(1, +c).setValue(KS_HEAD[c]).setFontWeight('bold'); });
    if (!r.row) {   /* chưa có dòng (ví dụ bé đăng ký trước khi nối file Mùa 3): thêm dòng mới */
      sh.getRange(sh.getLastRow() + 1, 1, 1, 14).setValues([[new Date(), r.name, '', '', "'" + r.phone, '', '', '', '', '', '', '', '', 'Web lồng tiếng']]);
      r.row = sh.getLastRow();
    }
    oldKeys.forEach(function (k) {
      var val = Array.isArray(ans[k]) ? ans[k].join(', ') : String(ans[k] || '');
      val = val.slice(0, 300).trim();
      if (val) sh.getRange(r.row, KS_COL[k]).setValue(safe_(val));
    });
  }
  if (newKeys.length) ksvSave_(kidInfo_(id), ans);
  return ksDone_(id);
}

/* Chạy tay một lần sau khi cài: cấp quyền mở file Mùa 3 và ghi 1 dòng thử (xoá dòng đó sau khi thấy) */
function thuGhiMua3() {
  try { mua3Prep_(mua3Sheet_()); Logger.log('Đã thêm cột R "' + MUA3_TICK_HEAD + '" (ô tick) cho mọi dòng.'); } catch (e) { Logger.log('Chưa mở được file Mùa 3: ' + e); }
  Logger.log(ghiMua3_(new Date(), 'Bé thử (xoá dòng này)', '5 tuổi (2021)', 'Thử', '0900000000', false) ? 'Đã ghi 1 dòng thử vào file Mùa 3.' : 'Chưa ghi được, xem lỗi ở trên.');
}

/* Chạy tay một lần sau khi dán mã mới: ghi 1 dòng thử vào trang "khảo sát" (cột Q = "Web lồng tiếng"), chị xoá dòng đó sau khi thấy */
function thuKhaoSat() {
  try {
    var kid = { name: 'Bé thử khảo sát (xoá dòng này)', phone: '0900000000' };
    ksvSave_(kid, { s3_feel: '🙂 Vui', s3_fav: 'Thử', s3_gain: ['Hứng thú học hơn', 'Thử'], s7_sat: '5', s10_path: 'Chưa có nhu cầu' });
    Logger.log('Đã ghi 1 dòng thử vào trang "khảo sát" (file Mùa 3). Đã có các câu: ' + ksvDone_(kid).join(', '));
  } catch (e) { Logger.log('Chưa ghi được vào trang "khảo sát": ' + e); }
}

function isReg_(id) {
  var ok = false;
  students_().list.forEach(function (k) { if (k.id === id) ok = true; });
  return ok;
}

function setClass_(id, lop) {
  var st = students_();
  for (var i = 0; i < st.list.length; i++) {
    if (st.list[i].id === id) {
      st.sh.getRange(st.list[i].row, 4).setValue(str_(lop, 40));
      return { id: id, lop: str_(lop, 40) };
    }
  }
  throw new Error('Không tìm thấy bé');
}

/* ---------- Giáo viên tặng sao ----------
   Mỗi lượt tặng là một dòng ở trang "Sự kiện": Loại = "Tặng sao", Điểm = số sao, Ghi chú = lời khen,
   cột Phiên = mã lượt tặng (để thu hồi). Sao tặng cộng vào ví sao Nông trại của bé,
   không tính vào giới hạn 40 sao học mỗi ngày và không tính vào Cây Đại Thụ của lớp. */
function gift_(ids, n, why) {
  n = Math.round(Number(n));
  if (!(n >= 1 && n <= GIFT_MAX)) throw new Error('Số sao mỗi lần tặng từ 1 đến ' + GIFT_MAX);
  if (!ids || !ids.length) throw new Error('Chưa chọn bé nào');
  why = str_(why, 120).trim();
  var st = students_(), byId = {}, now = new Date(), rows = [], out = [];
  st.list.forEach(function (k) { byId[k.id] = k; });
  ids.slice(0, 300).forEach(function (id, i) {
    var k = byId[String(id)]; if (!k) return;
    var gid = 'g' + now.getTime().toString(36) + i.toString(36) + Math.floor(Math.random() * 1296).toString(36);
    rows.push([now, k.id, k.name, '', 'Giáo viên', TYPE.gift, 'Tặng sao', n, '', '', '', why, gid]);
    out.push({ id: k.id, gid: gid, t: now.toISOString() });
  });
  if (!rows.length) throw new Error('Không tìm thấy bé nào trong danh sách học sinh');
  var sh = sheet_(SH_EV, EV_HEAD);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, EV_HEAD.length).setValues(rows);
  return out;
}
function giftUndo_(gid) {
  gid = String(gid || ''); if (!gid) throw new Error('Thiếu mã lượt tặng');
  var sh = sheet_(SH_EV, EV_HEAD), n = sh.getLastRow() - 1;
  if (n < 1) return 0;
  var v = sh.getRange(2, 6, n, 8).getValues();   // cột F (Loại) đến M (Phiên)
  for (var i = n - 1; i >= 0; i--) {
    if (String(v[i][0]) === TYPE.gift && String(v[i][7]) === gid) { sh.deleteRow(i + 2); return 1; }
  }
  return 0;
}

/* ---------- Ghi sự kiện ---------- */
function log_(events) {
  if (!events.length) return 0;
  events = events.slice(0, 300);
  var sh = sheet_(SH_EV, EV_HEAD);
  var cache = CacheService.getScriptCache();
  var now = new Date(), nowMs = now.getTime();
  var base = sh.getLastRow();
  var rows = [], local = {}, bump = [], seen = {};
  var st = students_(), reg = {};
  st.list.forEach(function (k) { reg[k.id] = true; });
  events.forEach(function (ev) {
    if (!ev || !ev.id || !reg[ev.id]) return;
    if (ev.type === 'gift' || ev.type === TYPE.gift) return;   // sao tặng chỉ do giáo viên ghi (cần mật khẩu)
    var secs = Math.max(0, Math.min(7200, Math.round(num_(ev.secs) || 0)));
    var sess = str_(ev.session, 40);
    if (ev.type === 'time') {
      if (!secs) return;
      if (sess && local[sess] != null) { rows[local[sess]][10] = (Number(rows[local[sess]][10]) || 0) + secs; return; }
      var r = sess ? Number(cache.get('s:' + sess)) : 0;
      if (r) { bump.push([r, sess, secs]); return; }
    }
    var t = Number(ev.t);
    var when = (t && t < nowMs + 5 * 60000 && t > nowMs - 60 * 86400000) ? new Date(t) : now;
    var sc = num_(ev.score), tot = num_(ev.total);
    var pct = (ev.type === 'score' && tot) ? Math.round(sc / tot * 100) : '';
    rows.push([
      when, str_(ev.id, 60), cleanName_(ev.name), num_(ev.unit), SEC[ev.sec] || str_(ev.sec, 40),
      TYPE[ev.type] || str_(ev.type, 20), str_(ev.game, 80),
      ev.type === 'score' ? sc : '', ev.type === 'score' ? tot : '', pct,
      secs || '', str_(ev.note, 120), sess
    ]);
    if (ev.type === 'open' && sess) local[sess] = rows.length - 1;
    seen[ev.id] = cleanName_(ev.name) || seen[ev.id] || true;
  });
  if (rows.length) sh.getRange(base + 1, 1, rows.length, EV_HEAD.length).setValues(rows);
  Object.keys(local).forEach(function (sess) { cache.put('s:' + sess, String(base + 1 + local[sess]), 21600); });
  bump.forEach(function (b) {
    var row = sh.getRange(b[0], 11, 1, 3).getValues()[0];
    if (String(row[2]) === b[1]) sh.getRange(b[0], 11).setValue((Number(row[0]) || 0) + b[2]);
  });
  st.list.forEach(function (k) { if (seen[k.id]) st.sh.getRange(k.row, 6).setValue(now); });
  return rows.length + bump.length;
}

/* ---------- Đọc dữ liệu ---------- */
function events_() {
  var sh = sheet_(SH_EV, EV_HEAD);
  var n = sh.getLastRow() - 1;
  return n < 1 ? [] : sh.getRange(2, 1, n, EV_HEAD.length).getValues();
}

function progress_(id) {
  var out = {}, back = {};
  Object.keys(SEC).forEach(function (k) { back[SEC[k]] = k; });
  if (!id) return out;
  events_().forEach(function (r) {
    if (String(r[1]) !== String(id) || !r[3]) return;
    var sec = back[r[4]];
    if (!sec) return;
    var u = String(r[3]);
    (out[u] = out[u] || []);
    if (out[u].indexOf(sec) < 0) out[u].push(sec);
  });
  return out;
}

function data_(days) {
  var since = Number(days) > 0 ? Date.now() - Number(days) * 86400000 : 0;
  var ev = events_().filter(function (r) { return r[0] instanceof Date && r[0].getTime() >= since; })
    .map(function (r) { return [r[0].toISOString()].concat(r.slice(1, 13)); });
  var st = students_().list.map(function (k) {
    return {
      id: k.id, name: k.name, phone: k.phone, lop: k.lop, note: k.note,
      first: k.first instanceof Date ? k.first.toISOString() : '',
      last: k.last instanceof Date ? k.last.toISOString() : ''
    };
  });
  var cfg = settings_();
  return { ok: true, students: st, classes: cfg.classes, goal: cfg.goal, events: ev, cols: EV_HEAD.slice(0, 13), time: new Date().toISOString() };
}

/* Trang "Tiến độ của bé" cho phụ huynh: chỉ trả dữ liệu của đúng một bé (biết SĐT + tên bé) */
function kid_(id) {
  id = String(id || '');
  if (!id) return { ok: false, error: 'Thiếu mã bé' };
  if (!isReg_(id)) return { ok: false, error: 'Bé chưa có tài khoản' };
  var ev = events_().filter(function (r) { return String(r[1]) === id && r[0] instanceof Date; })
    .map(function (r) { return [r[0].toISOString()].concat(r.slice(1, 13)); });
  var k = null;
  students_().list.forEach(function (s) { if (s.id === id) k = s; });
  return { ok: true, name: k ? k.name : '', lop: k ? k.lop : '', events: ev, time: new Date().toISOString() };
}

/* ---------- Nông trại của bé ----------
   Sao học: mỗi trò lấy điểm cao nhất trong ngày (1 câu đúng = 1 sao), tối đa 40 sao / ngày;
   video Show and Tell (mục Show and Tell hoặc Practice) +5 sao, mỗi Unit 1 lần.
   Sao cô tặng: ledger.g[mã] = [ngày, số sao, lời khen], cộng thẳng vào ví (ngoài giới hạn ngày). */
function day_(d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); }
function addDays_(s, n) { var d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function monday_(s) { var w = new Date(s + 'T12:00:00Z').getUTCDay(); return addDays_(s, -((w + 6) % 7)); }

/* dựng sổ sao của nhiều bé cùng lúc từ trang "Sự kiện" */
function ledgers_(ids) {
  var want = {}, back = {}, out = {};
  ids.forEach(function (id) { want[id] = true; out[id] = { d: {}, sat: {}, g: {} }; });
  Object.keys(SEC).forEach(function (k) { back[SEC[k]] = k; });
  events_().forEach(function (r) {
    var id = String(r[1]);
    if (!want[id] || !(r[0] instanceof Date)) return;
    var L = out[id], dd = day_(r[0]), sec = back[r[4]] || String(r[4]), unit = String(r[3] || 0);
    if (r[5] === TYPE.score) {
      var k = unit + '|' + sec + '|' + String(r[6]).slice(0, 80), sc = Number(r[7]) || 0;
      var t = L.d[dd] || (L.d[dd] = {});
      if (!(t[k] >= sc)) t[k] = sc;
    } else if (r[5] === TYPE.gift) {
      var gid = String(r[12] || '') || ('g' + r[0].getTime());
      L.g[gid] = [dd, Number(r[7]) || 0, String(r[11] || '')];
    } else if (r[5] === TYPE.video && (sec === 'show-and-tell' || sec === 'practice') && Number(unit)) {
      if (!L.sat[unit] || L.sat[unit] > dd) L.sat[unit] = dd;
    }
  });
  return out;
}
function dayStars_(L) {
  var out = {};
  Object.keys(L.d).forEach(function (dd) {
    var s = 0, t = L.d[dd];
    Object.keys(t).forEach(function (k) { s += Number(t[k]) || 0; });
    out[dd] = Math.min(CAP_DAY, s);
  });
  Object.keys(L.sat).forEach(function (u) { var dd = L.sat[u]; out[dd] = (out[dd] || 0) + SAT_STARS; });
  return out;
}

function farm_(id) {
  id = String(id || '');
  if (!id) return { ok: false, error: 'Thiếu mã bé' };
  var st = students_().list, me = null;
  st.forEach(function (k) { if (k.id === id) me = k; });
  var lop = me ? String(me.lop || '').trim() : '';
  var members = lop ? st.filter(function (k) { return String(k.lop || '').trim() === lop; }).map(function (k) { return k.id; }) : [];
  if (members.indexOf(id) < 0) members.push(id);
  var Ls = ledgers_(members);
  var res = { ok: true, ledger: Ls[id], state: farmGet_(id), time: new Date().toISOString(), today: day_(new Date()) };
  if (lop) {
    var cfg = settings_(), n = members.length, today = res.today, mon = monday_(today), weeks = [];
    var per = members.map(function (m) { return dayStars_(Ls[m]); });
    for (var w = 0; w < 9; w++) {
      var start = addDays_(mon, -7 * w), stars = 0, drops = [];
      for (var i = 0; i < 7; i++) {
        var dd = addDays_(start, i), played = 0;
        per.forEach(function (ds) { if (ds[dd]) { stars += ds[dd]; played++; } });
        if (dd <= today && played * 2 >= n && played > 0) drops.push(dd);
      }
      weeks.push({ start: start, stars: stars, drops: drops, ok: stars >= n * cfg.goal && drops.length >= 4 });
    }
    res.cls = { lop: lop, n: n, goal: n * cfg.goal, perKid: cfg.goal, weeks: weeks };
  }
  return res;
}

function farmGet_(id) {
  var sh = sheet_(SH_NT, NT_HEAD), n = sh.getLastRow() - 1;
  if (n < 1) return null;
  var ids = sh.getRange(2, 1, n, 1).getValues();
  for (var i = 0; i < n; i++) {
    if (String(ids[i][0]) === id) {
      try { return JSON.parse(String(sh.getRange(i + 2, 4).getValue() || 'null')); } catch (e) { return null; }
    }
  }
  return null;
}

function farmSave_(id, name, state) {
  id = str_(id, 60);
  if (!id || !state || typeof state !== 'object') return { ok: false, error: 'Thiếu dữ liệu nông trại' };
  if (!isReg_(id)) return { ok: false, error: 'Bé chưa có tài khoản' };
  var txt = JSON.stringify(state);
  if (txt.length > 45000) return { ok: false, error: 'Dữ liệu nông trại quá lớn' };
  var sh = sheet_(SH_NT, NT_HEAD), n = sh.getLastRow() - 1, row = 0;
  if (n > 0) {
    var ids = sh.getRange(2, 1, n, 1).getValues();
    for (var i = 0; i < n; i++) if (String(ids[i][0]) === id) { row = i + 2; break; }
  }
  if (row) {
    var old = null;
    try { old = JSON.parse(String(sh.getRange(row, 4).getValue() || 'null')); } catch (e) {}
    if (old && Number(old.t) > Number(state.t)) return { ok: false, stale: true, state: old };
    sh.getRange(row, 2, 1, 3).setValues([[cleanName_(name), new Date(), txt]]);
  } else {
    sh.appendRow([id, cleanName_(name), new Date(), txt]);
  }
  return { ok: true };
}

/* ================= ĐĂNG KÝ TÀI KHOẢN QUA GOOGLE FORM =================
   Chạy hàm "taoForm" một lần: tạo Form (tên đăng nhập + số điện thoại bố/mẹ làm mật khẩu),
   nối câu trả lời vào Sheet này và tự thêm mỗi lượt đăng ký vào trang "Học sinh".
   Link Form được ghi vào ô B5 trang "Cài đặt" và hiện ở màn đăng nhập của web. */
function taoForm() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(SH_CD)) caiDat();
  var cd = ss.getSheetByName(SH_CD);
  var old = String(cd.getRange('B5').getValue() || '').trim();
  if (old) { Logger.log('Đã có form đăng ký: ' + old + '  (muốn tạo form mới thì xóa ô B5 trang "Cài đặt" rồi chạy lại)'); return old; }
  var f = FormApp.create('Đăng ký tài khoản · Little Seed');
  f.setDescription('Bố mẹ đăng ký một lần cho bé. Sau đó bé vào web học, nhập đúng tên đăng nhập và số điện thoại này để vào học.');
  f.addTextItem().setTitle('Tên đăng nhập của bé')
    .setHelpText('Ví dụ: Minh An. Bé dùng đúng tên này mỗi lần vào học.').setRequired(true);
  var ph = f.addTextItem().setTitle('Số điện thoại bố hoặc mẹ (dùng làm mật khẩu)')
    .setHelpText('Chỉ nhập số, ví dụ 0912345678.').setRequired(true);
  ph.setValidation(FormApp.createTextValidation().setHelpText('Nhập số điện thoại gồm 9–11 chữ số.')
    .requireTextMatchesPattern('^[0-9 .+()-]{9,16}$').build());
  f.setConfirmationMessage('Đã đăng ký xong! Bé quay lại trang web, nhập tên đăng nhập và số điện thoại này để vào học nhé.');
  f.setCollectEmail(false); f.setLimitOneResponsePerUser(false); f.setAllowResponseEdits(false);
  f.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  ScriptApp.getProjectTriggers().forEach(function (tr) { if (tr.getHandlerFunction() === 'dangKyMoi') ScriptApp.deleteTrigger(tr); });
  ScriptApp.newTrigger('dangKyMoi').forSpreadsheet(ss).onFormSubmit().create();
  cd.getRange('B5').setValue(f.getPublishedUrl());
  Logger.log('LINK FORM ĐĂNG KÝ (gửi cho phụ huynh): ' + f.getPublishedUrl());
  Logger.log('Link chỉnh sửa form (chỉ chị dùng): ' + f.getEditUrl());
  return f.getPublishedUrl();
}

/* Chạy tự động mỗi khi có người gửi form */
function dangKyMoi(e) {
  var v = (e && e.values) || [];
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var r = themTaiKhoan_(v[1], v[2]);
    if (r === 'loi') Logger.log('Bỏ qua lượt đăng ký không hợp lệ: ' + JSON.stringify(v));
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

/* Dự phòng: thêm vào "Học sinh" mọi lượt đăng ký còn thiếu (chạy tay khi nghi ngờ bị sót) */
function dongBoDangKy() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), moi = 0, trung = 0, loi = 0;
  var skip = {}; skip[SH_EV] = skip[SH_HS] = skip[SH_CD] = skip[SH_BD] = skip[SH_NT] = true;
  ss.getSheets().forEach(function (sh) {
    if (skip[sh.getName()] || sh.getLastRow() < 2 || sh.getLastColumn() < 3) return;
    var a1 = String(sh.getRange(1, 1).getValue());
    if (a1 !== 'Dấu thời gian' && a1 !== 'Timestamp') return;
    sh.getRange(2, 1, sh.getLastRow() - 1, 3).getDisplayValues().forEach(function (r) {
      var k = themTaiKhoan_(r[1], r[2]);
      if (k === 'moi') moi++; else if (k === 'trung') trung++; else loi++;
    });
  });
  Logger.log('Thêm mới: ' + moi + ' · đã có: ' + trung + ' · không hợp lệ: ' + loi);
}

/* ================= XÓA DỮ LIỆU CŨ =================
   Sau khi xóa, chỉ tài khoản đăng ký mới (qua Form) mới đăng nhập được.
   Lỡ tay: Tệp → Lịch sử phiên bản của Google Sheet khôi phục lại được. */
function xoaCot_(name) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return 0;
  var n = sh.getLastRow() - 1;
  sh.getRange(2, 1, n, Math.max(1, sh.getLastColumn())).clearContent();
  return n;
}
/* (1) Chỉ xóa tài khoản cũ (trang "Học sinh"). Điểm và nông trại cũ vẫn còn nhưng không ai đăng nhập được nữa. */
function xoaTaiKhoanCu() {
  Logger.log('Đã xóa ' + xoaCot_(SH_HS) + ' tài khoản cũ. Hãy chạy tiếp hàm dongBoDangKy nếu Form đã có người đăng ký.');
}
/* (2) Xóa sạch dữ liệu thử: tài khoản + nhật ký điểm (Sự kiện) + nông trại. */
function xoaToanBoDuLieuThu() {
  var a = xoaCot_(SH_HS), b = xoaCot_(SH_EV), c = xoaCot_(SH_NT);
  Logger.log('Đã xóa: ' + a + ' tài khoản, ' + b + ' dòng nhật ký điểm, ' + c + ' nông trại.');
}


/* ---------- Gói học liệu 49k: tạo mã, kiểm mã ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Gói học liệu')
    .addItem('Tạo 20 mã mới', 'taoMaHocLieu')
    .addToUi();
}
/* CES tick ô "Kích hoạt học liệu" (cột R) ở dòng nào có SĐT này → mở gói cho cả nhà */
function pkgTick_(phone) {
  try {
    var sh = mua3Sheet_(), n = sh.getLastRow() - 1; if (n < 1) return false;
    var ph = sh.getRange(2, 5, n, 1).getDisplayValues(), tk = sh.getRange(2, MUA3_TICK, n, 1).getValues();
    for (var i = 0; i < n; i++) if (tk[i][0] === true && phone_(ph[i][0]) === phone) return true;
  } catch (e) { Logger.log('Đọc cột kích hoạt lỗi: ' + e); }
  return false;
}
function maKey_(c) { return String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
/* Tạo 20 mã dạng CES-7K4P (bỏ chữ dễ nhầm O/0, I/1), ghi vào trang "Mã học liệu" */
function taoMaHocLieu() {
  var sh = sheet_(SH_MA, MA_HEAD), have = {}, n = sh.getLastRow() - 1;
  if (n > 0) sh.getRange(2, 1, n, 1).getValues().forEach(function (r) { have[maKey_(r[0])] = 1; });
  var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', rows = [], now = new Date();
  while (rows.length < 20) {
    var c = 'CES-'; for (var i = 0; i < 4; i++) c += A.charAt(Math.floor(Math.random() * A.length));
    if (have[maKey_(c)]) continue; have[maKey_(c)] = 1;
    rows.push([c, 'Chưa dùng', '', '', '', '', now, '']);
  }
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, MA_HEAD.length).setValues(rows);
}
function pkg_(phone) {
  phone = phone_(phone); if (!phone) return false;
  if (pkgTick_(phone)) return true;
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_MA); if (!sh || sh.getLastRow() < 2) return false;
  return sh.getRange(2, 1, sh.getLastRow() - 1, 3).getDisplayValues().some(function (r) { return r[1] === 'Đã dùng' && phone_(r[2]) === phone; });
}
function unlock_(id, code) {
  id = String(id || ''); var phone = phone_(id.split('-')[0]), key = maKey_(code);
  if (!phone || !key) throw new Error('Bố mẹ đăng nhập rồi nhập mã nhé.');
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = sheet_(SH_MA, MA_HEAD), n = sh.getLastRow() - 1;
    if (n < 1) throw new Error('Mã chưa đúng, bố mẹ kiểm tra lại nhé.');
    var vals = sh.getRange(2, 1, n, 3).getDisplayValues();
    for (var i = 0; i < n; i++) {
      if (maKey_(vals[i][0]) !== key) continue;
      if (vals[i][1] === 'Đã dùng') {
        if (phone_(vals[i][2]) === phone) return { ok: true, pkg: true };
        throw new Error('Mã này đã dùng cho một gia đình khác. Bố mẹ nhắn BTC để được hỗ trợ nhé.');
      }
      var name = '';
      students_().list.forEach(function (k) { if (k.id === id) name = k.name; });
      sh.getRange(i + 2, 2, 1, 5).setValues([['Đã dùng', phone, id, name, new Date()]]);
      return { ok: true, pkg: true };
    }
    throw new Error('Mã chưa đúng, bố mẹ kiểm tra lại nhé.');
  } finally { lock.releaseLock(); }
}
