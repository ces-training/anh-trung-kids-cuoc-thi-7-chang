/**
 * ĐĂNG KÝ LỊCH BUỔI ZOOM (Chặng 1 · Zoom 1, 5–6/12/2026) – tệp thứ tư của dự án "Cuộc thi mùa 3 – Máy chủ".
 * Dùng chung với Code.gs: ss_, json_, normPhone_, yes_, moChangDoc_ (cùng dự án Apps Script, dán thêm một tệp).
 *
 * Luật chị Duyên chốt (03/12/2026):
 *  - 10 lịch theo thứ tự ưu tiên. Mỗi lịch nhận tối đa 8 bé (cột "Số chỗ" trong tab "Khung giờ", sửa được ngay trên Sheet).
 *  - Ba mẹ chọn đối tượng: đang tham gia thử thách mùa 3 · đã tham gia mùa 2 · chỉ là thành viên cộng đồng.
 *      Cộng đồng chỉ có các lịch 1, 3, 6, 10. Mùa 3 và mùa 2 có các lịch 2, 4, 5, 7, 8, 9. Hai nhóm không xếp lẫn lịch của nhau.
 *  - Hệ thống tự hiện 3 lịch CÒN CHỖ đầu tiên (theo thứ tự ưu tiên) của đúng nhóm. Một lịch đủ 8 bé thì lịch kế tiếp của nhóm đó hiện ra.
 *  - Mọi phụ huynh điền khảo sát, tải ảnh bé lên trước (ảnh lưu vào thư mục Drive riêng, không chia sẻ công khai).
 *  - Đăng ký xong nhận mã phòng cố định của lịch đó (cột "Mã phòng"), cô mở đúng mã này (co.html?mo=MÃ).
 *
 * Tab (tự tạo, thêm cột nếu thiếu): "Khung giờ", "Đăng ký slot", "Ảnh nhỏ".
 *   - Một dòng ở "Đăng ký slot" = một bé (nhà có hai bé thì đăng ký hai lần). Đổi Trạng thái thành "Huỷ" để trả chỗ cho lịch.
 *   - Cột "Đã đăng ký", "Còn lại" của "Khung giờ" do máy chủ cập nhật sau mỗi lượt đăng ký; chỗ thật luôn đếm từ "Đăng ký slot".
 *   - Gõ giờ ở "Khung giờ" dạng 14:00 (các ô đã để dạng chữ). Ngày gõ dạng 06/12/2026. Cột "Mở đăng ký": Mở hoặc Đóng.
 *   - Tab dựng sẵn có ô chọn ở dòng trống vẫn dùng được (máy chủ tự tìm dòng cuối thật sự có chữ, không dùng getLastRow).
 *
 * Màn cô (co.html, từ 03/12/2026): danh sách bé đăng ký theo khung giờ, điểm danh, thêm bạn. Chỉ cô có "Mã cô lớp Zoom" mới xem được
 *   (tab "Cài đặt quản trị", dòng "Mã cô lớp Zoom"; để trống thì máy chủ tự tạo mã ngẫu nhiên 6 ký tự lần đầu dùng).
 *   Màn cô nhận tên bé, tuổi, trình độ, tên ba mẹ; KHÔNG nhận số Zalo hay ảnh. Cột "Điểm danh" của "Đăng ký slot": Có mặt / Vắng.
 *   Bạn cô thêm tại lớp ghi thành dòng mới, Trạng thái "Bổ sung tại lớp".
 * Giữ chỗ 24 giờ: mỗi dòng mới có "Hạn giữ chỗ (24h)" = giờ đăng ký + 24 giờ và "Xác nhận tham gia" = Chưa xác nhận (chọn trong danh sách thả xuống).
 *   BTC gọi xác nhận; quá hạn mà chưa xác nhận thì dòng tô đỏ, cô đổi Trạng thái thành "Huỷ" để nhường chỗ cho bạn khác (không tự huỷ).
 *
 * Đã nối sẵn trong Code.gs (bản trong kho):
 *   doPost (trước khoá chung, vì hàm tự khoá riêng): d0.action === 'zoomdk' → zoomDangKy_(d0); d0.action === 'zoomco' → zoomCo_(d0)
 *   doGet: action 'zoomlich' → zoomLich_(p); action 'zoomgd' → zoomGd_(p)
 */
const ZDK_ANH_THU_MUC_ID = '1iLKzf0P58r4I9v6KRAF_ZcH4iV_rbPZG';       // thư mục Drive nhận ảnh bé (chị Duyên gửi 03/12/2026)
const ZDK_CHO_MAC_DINH = 8;                                              // số bé tối đa mỗi lịch nếu ô "Số chỗ" để trống
const ZDK_CACHE_GIAY = 15;                                                // danh sách lịch giữ trong bộ nhớ đệm tối đa 15 giây, xoá ngay khi có đăng ký mới
const ZDK_SO_LICH_HIEN = 4;                                              // luôn thấy tối đa 4 lịch còn chỗ (11/12/2026: 3 → 4 để mở đủ 4 ca Zoom 2; lịch ngoài số này bị từ chối khi gửi đăng ký)
const ZDK_KHUNG_HEAD = ['Ngày', 'Bắt đầu', 'Kết thúc', 'Giáo viên', 'Số chỗ', 'Mở đăng ký', 'Đã đăng ký', 'Còn lại', 'Trên web', 'Mã lịch', 'Nhóm', 'Mã phòng', 'Link Zoom'];
const ZDK_DK_HEAD = ['Thời gian', 'Tên bé', 'Tuổi', 'SĐT / Zalo', 'Trình độ tiếng Anh', 'Học trên web', 'Mã gia đình', 'Ngày', 'Bắt đầu', 'Kết thúc', 'Giáo viên',
  'Ảnh trên Drive', 'Đồng ý chia sẻ hình ảnh', 'Mã đăng ký', 'Tên phụ huynh', 'Đối tượng', 'Mã lịch', 'Mã phòng', 'Trình độ tiếng Trung', 'Đã học ở đâu',
  'Mong muốn học tiếp', 'Ghi chú', 'Trạng thái', 'Điểm danh', 'Hạn giữ chỗ (24h)', 'Xác nhận tham gia', 'Tỉnh/thành'];
const ZDK_GIU_CHO_GIO = 24;                                              // giữ chỗ 24 giờ kể từ lúc đăng ký; BTC gọi xác nhận, không xác nhận được thì nhường chỗ cho bạn khác
const ZDK_XAC_NHAN = ['Chưa xác nhận', 'Đã xác nhận', 'Gọi chưa được', 'Không tham gia'];
/* 34 tỉnh, thành phố hiện hành (từ 01/07/2025) + "Ở nước ngoài": cùng danh sách với TINH trong lop-zoom/dk.js. Giá trị lạ thì cột để trống. */
const ZDK_TINH = ['Hà Nội', 'TP. Hồ Chí Minh', 'Hải Phòng', 'Đà Nẵng', 'Huế', 'Cần Thơ',
  'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng',
  'Lạng Sơn', 'Lào Cai', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long',
  'Ở nước ngoài'];
const ZDK_NHOM_CD = 'Cộng đồng', ZDK_NHOM_M = 'Mùa 3 + mùa 2';
/* 10 lịch: [ngày, bắt đầu, kết thúc, nhóm]. Chỉ dùng để tạo tab "Khung giờ" lần đầu; sau đó Sheet là nguồn đúng. */
const ZDK_LICH_MAU = [
  ['2026-12-05', '14:00', '15:00', ZDK_NHOM_CD], ['2026-12-05', '15:30', '16:30', ZDK_NHOM_M],
  ['2026-12-05', '19:00', '20:00', ZDK_NHOM_CD], ['2026-12-05', '20:30', '21:30', ZDK_NHOM_M],
  ['2026-12-06', '09:00', '10:00', ZDK_NHOM_M], ['2026-12-06', '10:30', '11:30', ZDK_NHOM_CD],
  ['2026-12-06', '14:00', '15:00', ZDK_NHOM_M], ['2026-12-06', '15:30', '16:30', ZDK_NHOM_M],
  ['2026-12-06', '19:00', '20:00', ZDK_NHOM_M], ['2026-12-06', '20:30', '21:30', ZDK_NHOM_CD]];
const ZDK_DOI_TUONG = { mua3: 'Đang tham gia mùa 3', mua2: 'Đã tham gia mùa 2', cd: 'Thành viên cộng đồng' };

/* Mở Sheet một lần cho cả lượt chạy (openById mỗi lần tốn cả giây) */
let ZDK_SS_ = null;
function zdkSs_() { return ZDK_SS_ || (ZDK_SS_ = ss_()); }
function zdkTxt_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  return String(v == null ? '' : v).trim();
}
function zdkGio_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, 'Asia/Ho_Chi_Minh', 'HH:mm');
  const m = String(v == null ? '' : v).match(/(\d{1,2}):(\d{2})/);
  return m ? ('0' + m[1]).slice(-2) + ':' + m[2] : '';
}
function zdkNhomKey_(s) { return /^c/i.test(String(s || '').trim()) ? 'cd' : 'm'; }   // "Cộng đồng" → cd, còn lại → m
/* Ngày ở ô có thể là ngày thật, "2026-12-05" hoặc "05/12/2026" → luôn trả "yyyy-MM-dd" */
function zdkNgay_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  const s = String(v == null ? '' : v).trim(), m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2) : s;
}
/* Ô "Mở đăng ký" / "Trên web": Đóng, Không, FALSE (bỏ tick) = tắt; để trống hoặc Mở, Có, TRUE = bật */
function zdkDaDong_(v) { return v === false || /^(false|đóng|dong|không|khong|tắt|tat|no)$/i.test(String(v == null ? '' : v).trim()); }
/* Số cột thật của tab = cột xa nhất trong tiêu đề */
function zdkRong_(col) { return Math.max.apply(null, Object.keys(col).map(k => col[k]).concat([1])); }
/* Dòng cuối THẬT SỰ có chữ ở các cột khoá. Không dùng getLastRow(): tab dựng sẵn có ô chọn / kiểm tra hợp lệ ở hàng trăm dòng trống
 * thì getLastRow trả về dòng cuối của vùng đó, làm lịch trông như đã có dữ liệu và dòng đăng ký mới bị ghi ra ngoài bảng. */
function zdkCuoi_(sh, cols) {
  let cuoi = 1; const n = sh.getMaxRows() - 1; if (n < 1) return cuoi;
  cols.forEach(c => {
    if (!c) return;
    const v = sh.getRange(2, c, n, 1).getValues();
    for (let i = v.length - 1; i >= 0; i--) if (String(v[i][0]).trim() !== '') { if (i + 2 > cuoi) cuoi = i + 2; break; }
  });
  return cuoi;
}

/* Lấy tab, tạo nếu chưa có, thêm các cột còn thiếu vào cuối tiêu đề; trả về {sh, col:{tên→cột bắt đầu từ 1}} */
function zdkTab_(name, head) {
  const ss = zdkSs_();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  const w = Math.max(sh.getLastColumn(), 1);
  const cur = sh.getLastRow() ? sh.getRange(1, 1, 1, w).getValues()[0].map(x => String(x).trim()) : [];
  const col = {};
  cur.forEach((h, i) => { if (h) col[h] = i + 1; });
  let next = cur.length;
  while (next > 0 && !cur[next - 1]) next--;
  const them = head.filter(h => !col[h]);
  if (them.length) {                                   // thêm hết cột thiếu bằng một lần ghi
    const dau = next + 1;
    them.forEach((h, i) => { col[h] = dau + i; });
    if (sh.getMaxColumns() < next + them.length) sh.insertColumnsAfter(sh.getMaxColumns(), next + them.length - sh.getMaxColumns());
    sh.getRange(1, dau, 1, them.length).setValues([them]).setFontWeight('bold').setBackground('#FFF3C4');
    sh.setFrozenRows(1);
    if (name === 'Đăng ký slot') zdkTrangTri_(sh, col, them);
  }
  return { sh: sh, col: col };
}
function zdkChuCot_(n) { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
/* Chạy một lần khi hai cột giữ chỗ vừa được thêm: định dạng giờ + tô màu dòng theo xác nhận. Lỗi ở đây không được làm hỏng đăng ký. */
function zdkTrangTri_(sh, col, them) {
  try {
    if (them.indexOf('Hạn giữ chỗ (24h)') < 0 && them.indexOf('Xác nhận tham gia') < 0) return;
    const cH = col['Hạn giữ chỗ (24h)'], cX = col['Xác nhận tham gia'], cT = col['Trạng thái'], cN = col['Tên bé'];
    if (!cH || !cX || !cT || !cN) return;
    const sau = Math.max(sh.getMaxRows() - 1, 1);
    sh.getRange(2, cH, sau, 1).setNumberFormat('dd/MM HH:mm');
    const H = '$' + zdkChuCot_(cH) + '2', X = '$' + zdkChuCot_(cX) + '2', T = '$' + zdkChuCot_(cT) + '2', N = '$' + zdkChuCot_(cN) + '2';
    const chua = 'OR(' + X + '="",' + X + '="Chưa xác nhận",' + X + '="Gọi chưa được")', ok = 'NOT(REGEXMATCH(LOWER(' + T + '&""),"^(huỷ|huy)"))';
    const vung = sh.getRange(2, 1, sau, zdkRong_(col)), R = SpreadsheetApp.newConditionalFormatRule;
    const luat = sh.getConditionalFormatRules();
    luat.push(
      R().whenFormulaSatisfied('=AND(' + N + '<>"",' + H + '<>"",' + H + '<NOW(),' + chua + ',' + ok + ')').setBackground('#FFD6D6').setRanges([vung]).build(),
      R().whenFormulaSatisfied('=AND(' + N + '<>"",' + H + '<>"",' + H + '>=NOW(),' + chua + ',' + ok + ')').setBackground('#FFF6CC').setRanges([vung]).build(),
      R().whenFormulaSatisfied('=AND(' + N + '<>"",' + X + '="Đã xác nhận",' + ok + ')').setBackground('#DDF6E5').setRanges([vung]).build());
    sh.setConditionalFormatRules(luat);
  } catch (e) { }
}
function zdkMaPhong_(dung) {
  for (let k = 0; k < 200; k++) { const c = String(1000 + Math.floor(Math.random() * 9000)); if (!dung[c]) { dung[c] = 1; return c; } }
  return String(1000 + Math.floor(Math.random() * 9000));
}
/* Ghi một dòng theo tên cột (một lần setValues, nhanh hơn ghi từng ô) */
function zdkGhiDong_(sh, col, dong, obj, textCols) {
  const w = zdkRong_(col), arr = [];
  for (let i = 0; i < w; i++) arr.push('');
  Object.keys(obj).forEach(h => { if (col[h]) arr[col[h] - 1] = obj[h]; });
  (textCols || []).forEach(h => { if (col[h]) sh.getRange(dong, col[h]).setNumberFormat('@'); });
  sh.getRange(dong, 1, 1, w).setValues([arr]);
}
/* Đọc 10 lịch từ tab "Khung giờ". Tab còn trống thì gieo sẵn 10 lịch (có mã phòng ngẫu nhiên, mỗi lịch một mã).
 * daKhoa = true khi đã giữ khoá (đang đăng ký); khi chỉ xem (GET) thì tự xin khoá ngắn để hai ba mẹ mở trang cùng lúc không gieo hai lần. */
function zdkKhung_(daKhoa) {
  const t = zdkTab_('Khung giờ', ZDK_KHUNG_HEAD), keys = [t.col['Mã lịch'], t.col['Ngày']];
  let cuoi = zdkCuoi_(t.sh, keys);
  if (cuoi < 2) {
    const lock = daKhoa ? null : LockService.getScriptLock();
    if (lock) lock.waitLock(20000);
    try { if (zdkCuoi_(t.sh, keys) < 2) zdkGieoLich_(t); } finally { if (lock) lock.releaseLock(); }
    cuoi = zdkCuoi_(t.sh, keys);
  }
  const sh = t.sh, c = t.col, n = cuoi - 1, vals = n > 0 ? sh.getRange(2, 1, n, zdkRong_(c)).getValues() : [];
  const out = [];
  vals.forEach((r, i) => {
    const get = h => r[c[h] - 1];
    const ma = zdkTxt_(get('Mã lịch')); if (!ma) return;
    const cho = +get('Số chỗ'), mo = get('Mở đăng ký'), web = get('Trên web');
    out.push({
      dong: i + 2, ma: ma, ngay: zdkNgay_(get('Ngày')), bd: zdkGio_(get('Bắt đầu')), kt: zdkGio_(get('Kết thúc')), gv: zdkTxt_(get('Giáo viên')),
      cho: cho > 0 ? Math.floor(cho) : ZDK_CHO_MAC_DINH, nhom: zdkNhomKey_(get('Nhóm')), phong: zdkTxt_(get('Mã phòng')), zoom: zdkTxt_(get('Link Zoom')),
      mo: !zdkDaDong_(mo) && !zdkDaDong_(web)
    });
  });
  out.sort((a, b) => (+a.ma) - (+b.ma));
  return { list: out, sh: sh, col: c };
}
function zdkGieoLich_(t) {
  const sh = t.sh, c = t.col, dung = {}, w = zdkRong_(c), hang = [], rows = Math.max(sh.getMaxRows() - 1, 1);
  ['Bắt đầu', 'Kết thúc', 'Mã phòng', 'Mã lịch'].forEach(h => sh.getRange(2, c[h], rows, 1).setNumberFormat('@'));
  sh.getRange(2, c['Ngày'], rows, 1).setNumberFormat('dd/MM/yyyy');          // ngày thật, gõ lại dạng 06/12/2026 cũng được
  try { sh.getRange(2, c['Mở đăng ký'], rows, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Mở', 'Đóng'], true).setAllowInvalid(false).build()); } catch (e) { }
  ZDK_LICH_MAU.forEach((l, i) => {
    const r = new Array(w).fill(''), o = {
      'Ngày': Utilities.parseDate(l[0], 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd'), 'Bắt đầu': l[1], 'Kết thúc': l[2], 'Số chỗ': ZDK_CHO_MAC_DINH, 'Mở đăng ký': 'Mở', 'Đã đăng ký': 0, 'Còn lại': ZDK_CHO_MAC_DINH,
      'Trên web': 'Có', 'Mã lịch': String(i + 1), 'Nhóm': l[3], 'Mã phòng': zdkMaPhong_(dung)
    };
    Object.keys(o).forEach(h => { r[c[h] - 1] = o[h]; });
    hang.push(r);
  });
  sh.getRange(2, 1, hang.length, w).setValues(hang);
  try { const dk = zdkTab_('Đăng ký slot', ZDK_DK_HEAD).col; for (let i = 0; i < hang.length; i++) zdkGhiCongThucDem_(t, dk, i + 2); } catch (e) { }
}
/* Chạy tay một lần từ trình soạn Apps Script nếu muốn xem bảng "Khung giờ" trước khi mở link cho ba mẹ */
function khoiTaoLichZoom() { zdkKhung_(false); }

/* Dòng không còn giữ chỗ: Trạng thái "Huỷ", hoặc Xác nhận tham gia "Không tham gia".
 * Đếm chỗ, kiểm gửi trùng, danh sách bé của cô đều bỏ dòng này. */
function zdkHuy_(r, c) {
  const v = h => (c[h] ? String(r[c[h] - 1] || '').trim().normalize('NFC') : '');
  return /^huỷ|^huy/i.test(v('Trạng thái')) || /^không tham gia|^khong tham gia/i.test(v('Xác nhận tham gia'));
}
/* "Khung giờ": Đã đăng ký và Còn lại là công thức COUNTIFS đếm từ "Đăng ký slot" (bỏ Huỷ, bỏ Không tham gia),
 * nên cô đổi ô nào trong Sheet thì số cũng đổi ngay, không cần chờ máy chủ. */
function zdkGhiCongThucDem_(K, dk, dong) {
  const L = zdkChuCot_, rg = h => "'Đăng ký slot'!$" + L(dk[h]) + '$2:$' + L(dk[h]) + '$5000';
  const ml = '$' + L(K.col['Mã lịch']) + dong, cho = '$' + L(K.col['Số chỗ']) + dong, da = '$' + L(K.col['Đã đăng ký']) + dong;
  const tt = rg('Trạng thái'), xn = rg('Xác nhận tham gia');
  K.sh.getRange(dong, K.col['Đã đăng ký']).setFormula('=IF(' + ml + '="","",COUNTIFS(' + rg('Mã lịch') + ',' + ml + ',' + tt + ',"<>Huỷ*",' + tt + ',"<>Huy*",' + xn + ',"<>Không tham gia*",' + xn + ',"<>Khong tham gia*"))');
  K.sh.getRange(dong, K.col['Còn lại']).setFormula('=IF(' + ml + '="","",MAX(0,IF(' + cho + '="",' + ZDK_CHO_MAC_DINH + ',' + cho + ')-' + da + '))');
}
/* Đếm số bé đã đăng ký mỗi lịch (bỏ dòng Huỷ và dòng Không tham gia) */
function zdkDem_() {
  const t = zdkTab_('Đăng ký slot', ZDK_DK_HEAD), sh = t.sh, c = t.col, dem = {};
  const n = zdkCuoi_(sh, [c['Tên bé'], c['Mã đăng ký'], c['Mã lịch']]) - 1; if (n < 1) return { dem: dem, t: t, rows: [] };
  const vals = sh.getRange(2, 1, n, zdkRong_(c)).getValues();
  vals.forEach(r => {
    if (zdkHuy_(r, c)) return;
    const ma = zdkTxt_(r[c['Mã lịch'] - 1]); if (ma) dem[ma] = (dem[ma] || 0) + 1;
  });
  return { dem: dem, t: t, rows: vals };
}
/* 3 lịch còn chỗ đầu tiên của nhóm (mùa 3 và mùa 2 = 'm', cộng đồng = 'cd') */
function zdkHien_(khung, dem, nhom) {
  return khung.filter(k => k.mo && k.nhom === nhom && (dem[k.ma] || 0) < k.cho).slice(0, ZDK_SO_LICH_HIEN)
    .map(k => ({ ma: k.ma, ngay: k.ngay, bd: k.bd, kt: k.kt, con: k.cho - (dem[k.ma] || 0), cho: k.cho }));
}
function zdkNhomCua_(dt) { return dt === 'cd' ? 'cd' : (dt === 'mua3' || dt === 'mua2') ? 'm' : ''; }

/* GET ?action=zoomlich&dt=mua3|mua2|cd  → 3 lịch còn chỗ của nhóm đó */
function zoomLich_(p) {
  const nhom = zdkNhomCua_(String(p.dt || ''));
  if (!nhom) return { ok: false, err: 'doituong' };
  const cache = CacheService.getScriptCache(), key = 'zdk-lich-' + nhom;
  try { const hit = cache.get(key); if (hit) return JSON.parse(hit); } catch (e) { }
  const k = zdkKhung_(false), d = zdkDem_();
  const lich = zdkHien_(k.list, d.dem, nhom), out = { ok: true, lich: lich, het: lich.length === 0 };
  try { cache.put(key, JSON.stringify(out), ZDK_CACHE_GIAY); } catch (e) { }
  return out;
}
function zdkXoaDem_() { try { CacheService.getScriptCache().removeAll(['zdk-lich-cd', 'zdk-lich-m']); } catch (e) { } }
/* GET ?action=zoomgd&ma=GDxxxxxx  → kiểm mã gia đình đang học mùa 3; chỉ trả tên con, tuổi, khoá (không trả số Zalo, tên ba mẹ) */
function zoomGd_(p) {
  const ma = String(p.ma || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);
  if (ma.length < 4) return { ok: false, err: 'gd' };
  const sh = zdkSs_().getSheetByName('Gia đình');
  if (!sh || sh.getLastRow() < 2) return { ok: false, err: 'gd' };
  const w = Math.min(Math.max(COT_MO_CHANG, sh.getLastColumn()), sh.getMaxColumns());
  const vals = sh.getRange(2, 1, sh.getLastRow() - 1, w).getValues();
  for (let i = 0; i < vals.length; i++) {
    const r = vals[i];
    if (String(r[0]).trim().toUpperCase() !== ma) continue;
    if (moChangDoc_(r).length === 0) return { ok: false, err: 'gd_chua_mo' };
    return { ok: true, kid: String(r[7] || '').slice(0, 60), tuoi: String(r[8] || '').slice(0, 3), khoa: String(r[9] || '') };
  }
  return { ok: false, err: 'gd' };
}
function zdkMaDk_() { return 'DK' + Math.random().toString(36).slice(2, 8).toUpperCase(); }
function zdkLuuAnh_(dataUrl, maDk, ten) {
  if (!dataUrl || String(dataUrl).indexOf('data:image/') !== 0) return '';
  try {
    let folder; try { folder = DriveApp.getFolderById(ZDK_ANH_THU_MUC_ID); } catch (e) {
      const it = DriveApp.getFoldersByName('Lớp Zoom – Ảnh con (đăng ký lịch) – Mùa 3'); folder = it.hasNext() ? it.next() : DriveApp.createFolder('Lớp Zoom – Ảnh con (đăng ký lịch) – Mùa 3');
    }
    const blob = Utilities.newBlob(Utilities.base64Decode(String(dataUrl).split(',')[1]), 'image/jpeg', ('anh-' + maDk + '-' + ten).replace(/[^\w\-]+/g, '_').slice(0, 80) + '.jpg');
    return folder.createFile(blob).getUrl();
  } catch (e) { return 'Lỗi lưu ảnh: ' + e; }
}
function zdkKetQua_(k, ma, dup, han) {
  const r = { ok: true, dup: !!dup, ma: ma, lich: { ma: k.ma, ngay: k.ngay, bd: k.bd, kt: k.kt }, phong: k.phong, zoom: k.zoom };
  const h = han instanceof Date ? han.getTime() : 0; if (h > 0) r.han = h;       // giờ hết hạn giữ chỗ (ms), trang đăng ký hiển thị theo giờ Việt Nam
  return r;
}
/* POST {action:'zoomdk', dt, kid, tuoi, parent, sdt, anh, ls (trình độ Anh), zh (trình độ Trung), hoc, muon, ghi, ok, lich, nho} */
function zoomDangKy_(d) {
  const dt = String(d.dt || ''), nhom = zdkNhomCua_(dt);
  if (!nhom) return { ok: false, err: 'doituong' };
  const kid = String(d.kid || '').trim().slice(0, 60), parent = String(d.parent || '').trim().slice(0, 80), sdt = normPhone_(d.sdt);
  const tuoi = Math.floor(+d.tuoi);
  if (!kid) return { ok: false, err: 'thieu', truong: 'kid' };
  if (!parent) return { ok: false, err: 'thieu', truong: 'parent' };
  if (!sdt) return { ok: false, err: 'sdt' };
  if (!(tuoi >= 2 && tuoi <= 15)) return { ok: false, err: 'tuoi' };
  if (!d.ok) return { ok: false, err: 'dongy' };
  if (!d.anh || String(d.anh).indexOf('data:image/') !== 0) return { ok: false, err: 'anh' };
  if (String(d.anh).length > 1500000) return { ok: false, err: 'anh_lon' };
  const lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (e) { return { ok: false, err: 'ban' }; }
  try {
    const K = zdkKhung_(true), D = zdkDem_(), k = K.list.filter(x => x.ma === String(d.lich))[0];
    if (!k) return { ok: false, err: 'lich' };
    const c = D.t.col, sh = D.t.sh, ten = kid.toLowerCase().replace(/\s+/g, ' ');
    // gửi lại (bấm hai lần, tải lại trang): cùng số Zalo + cùng tên bé, chưa huỷ, chưa "Không tham gia" → trả lại đăng ký cũ, không chiếm thêm chỗ
    for (let i = 0; i < D.rows.length; i++) {
      const r = D.rows[i];
      if (zdkHuy_(r, c)) continue;
      if (normPhone_(r[c['SĐT / Zalo'] - 1]) === sdt && String(r[c['Tên bé'] - 1]).trim().toLowerCase().replace(/\s+/g, ' ') === ten) {
        const kk = K.list.filter(x => x.ma === zdkTxt_(r[c['Mã lịch'] - 1]))[0];
        if (kk) return zdkKetQua_(kk, zdkTxt_(r[c['Mã đăng ký'] - 1]), true, c['Hạn giữ chỗ (24h)'] ? r[c['Hạn giữ chỗ (24h)'] - 1] : null);
      }
    }
    // lịch phải thuộc nhóm của ba mẹ, đang mở, và nằm trong 3 lịch còn chỗ đang hiện
    const hien = zdkHien_(K.list, D.dem, nhom);
    if (!hien.some(x => x.ma === k.ma)) return { ok: false, err: 'day', lich: hien, het: hien.length === 0 };
    const maDk = zdkMaDk_(), link = zdkLuuAnh_(d.anh, maDk, kid);
    const cut = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
    const tinh = ZDK_TINH.indexOf(String(d.tinh == null ? '' : d.tinh).trim()) >= 0 ? String(d.tinh).trim() : '';
    let ghi = cut(d.ghi, 500), cauTinh = 'Tỉnh/thành: ' + tinh;       // trang gửi kèm câu "Tỉnh/thành: …" cho máy chủ cũ; đã có cột riêng thì bỏ câu đó khỏi Ghi chú
    if (tinh && ghi.indexOf(cauTinh) === 0) ghi = ghi.slice(cauTinh.length).replace(/^[;,.\s]+/, '');
    const dong = zdkCuoi_(sh, [c['Tên bé'], c['Mã đăng ký'], c['Mã lịch']]) + 1;
    if (sh.getMaxRows() < dong) sh.insertRowsAfter(sh.getMaxRows(), dong - sh.getMaxRows());
    zdkGhiDong_(sh, c, dong, {
      'Thời gian': new Date(), 'Tên bé': kid, 'Tuổi': tuoi, 'SĐT / Zalo': sdt, 'Trình độ tiếng Anh': cut(d.ls, 60), 'Học trên web': dt === 'mua3' ? 'Có' : 'Không',
      'Ngày': k.ngay, 'Bắt đầu': k.bd, 'Kết thúc': k.kt, 'Giáo viên': k.gv, 'Ảnh trên Drive': link, 'Đồng ý chia sẻ hình ảnh': 'Có',
      'Mã đăng ký': maDk, 'Tên phụ huynh': parent, 'Đối tượng': ZDK_DOI_TUONG[dt], 'Mã lịch': k.ma, 'Mã phòng': k.phong,
      'Trình độ tiếng Trung': cut(d.zh, 60), 'Đã học ở đâu': cut(d.hoc, 200), 'Mong muốn học tiếp': cut(d.muon, 300),
      'Ghi chú': ghi, 'Tỉnh/thành': tinh, 'Trạng thái': 'Đã đăng ký',
      'Hạn giữ chỗ (24h)': new Date(Date.now() + ZDK_GIU_CHO_GIO * 3600 * 1000), 'Xác nhận tham gia': ZDK_XAC_NHAN[0]
    }, ['SĐT / Zalo', 'Ngày', 'Bắt đầu', 'Kết thúc', 'Mã lịch', 'Mã phòng']);
    try { if (c['Xác nhận tham gia']) sh.getRange(dong, c['Xác nhận tham gia']).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ZDK_XAC_NHAN, true).setAllowInvalid(true).build()); } catch (e) { }
    if (d.nho && String(d.nho).indexOf('data:image/') === 0 && String(d.nho).length < 40000) {
      const nt = zdkTab_('Ảnh nhỏ', ['Mã đăng ký', 'Ảnh nhỏ (web dùng)']);
      const nd = zdkCuoi_(nt.sh, [nt.col['Mã đăng ký']]) + 1;
      if (nt.sh.getMaxRows() < nd) nt.sh.insertRowsAfter(nt.sh.getMaxRows(), nd - nt.sh.getMaxRows());
      nt.sh.getRange(nd, nt.col['Mã đăng ký']).setValue(maDk); nt.sh.getRange(nd, nt.col['Ảnh nhỏ (web dùng)']).setValue(String(d.nho));
    }
    // "Khung giờ": đặt công thức đếm cho dòng này (lỗi ở đây không được làm hỏng đăng ký)
    try { zdkGhiCongThucDem_(K, c, k.dong); } catch (e) { }
    SpreadsheetApp.flush();
    zdkXoaDem_();
    return zdkKetQua_(k, maDk, false, new Date(Date.now() + ZDK_GIU_CHO_GIO * 3600 * 1000));
  } finally { lock.releaseLock(); }
}

/* ======================= Màn cô: lịch đã đăng ký, danh sách bé, điểm danh ======================= */
const ZDK_MA_CO_MUC = 'Mã cô lớp Zoom';
const ZDK_BO_SUNG = 'Bổ sung tại lớp';
function zdkNgauNhien_(n) {
  const bo = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', u = (Utilities.getUuid() + Utilities.getUuid()).replace(/[^0-9a-f]/g, '');
  let s = ''; for (let i = 0; i < n; i++) s += bo[parseInt(u.substr(i * 2, 2), 16) % bo.length];
  return s;
}
function zdkChuanMa_(v) { return String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9]/g, ''); }
/* Mã cô nằm ở tab "Cài đặt quản trị" (cột Mục / Giá trị / Ghi chú). Chưa có thì tạo; tự khoá ngắn khi tạo */
function zdkMaCo_() {
  const t = zdkTab_('Cài đặt quản trị', ['Mục', 'Giá trị', 'Ghi chú']), sh = t.sh, cM = t.col['Mục'], cG = t.col['Giá trị'];
  const tim = () => {
    const cuoi = zdkCuoi_(sh, [cM]); if (cuoi < 2) return { dong: 0, cuoi: cuoi, ma: '' };
    const v = sh.getRange(2, cM, cuoi - 1, 1).getValues();
    for (let i = 0; i < v.length; i++) if (String(v[i][0]).trim() === ZDK_MA_CO_MUC) return { dong: i + 2, cuoi: cuoi, ma: String(sh.getRange(i + 2, cG).getValue() || '').trim() };
    return { dong: 0, cuoi: cuoi, ma: '' };
  };
  let r = tim(); if (r.ma) return r.ma;
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    r = tim(); if (r.ma) return r.ma;
    const ma = zdkNgauNhien_(6), dong = r.dong || r.cuoi + 1;
    if (!r.dong) {
      if (sh.getMaxRows() < dong) sh.insertRowsAfter(sh.getMaxRows(), dong - sh.getMaxRows());
      sh.getRange(dong, cM).setValue(ZDK_MA_CO_MUC);
      sh.getRange(dong, t.col['Ghi chú']).setValue('Mã để cô mở danh sách bé đăng ký và điểm danh ở màn cô (co.html). Đổi mã: sửa ô bên trái. Không gửi cho ba mẹ.');
    }
    sh.getRange(dong, cG).setNumberFormat('@').setValue(ma);
    return ma;
  } finally { lock.releaseLock(); }
}
/* Danh sách bé của một lịch (bỏ dòng Huỷ và dòng Không tham gia). Không trả số Zalo, ảnh. */
/* Ảnh nhỏ (tab "Ảnh nhỏ", dòng theo Mã đăng ký) của các mã cần: {mã: 'data:image/jpeg;base64,…'}. Chỉ lấy ảnh có đuôi hợp lệ và không quá lớn. */
function zdkAnhNho_(ids) {
  const want = {}; (ids || []).forEach(i => { if (i) want[i] = 1; });
  const out = {}; if (!Object.keys(want).length) return out;
  const nt = zdkTab_('Ảnh nhỏ', ['Mã đăng ký', 'Ảnh nhỏ (web dùng)']), cm = nt.col['Mã đăng ký'], ca = nt.col['Ảnh nhỏ (web dùng)'];
  const cuoi = zdkCuoi_(nt.sh, [cm, ca]); if (cuoi < 2) return out;
  nt.sh.getRange(2, 1, cuoi - 1, Math.max(cm, ca)).getValues().forEach(r => {
    const id = zdkTxt_(r[cm - 1]); if (!want[id]) return;
    const v = String(r[ca - 1] || '').trim();
    if (/^data:image\/(jpeg|png|webp);base64,/.test(v) && v.length < 45000) out[id] = v;
  });
  return out;
}
/* kemAnh = true (chỉ op "ds" của màn cô): thêm trường nho (ảnh nhỏ) cho bé ba mẹ đã đồng ý chia sẻ hình ảnh, để cô đưa vào chỗ ngồi cho bé chọn tên */
function zdkDanhSach_(k, D, kemAnh) {
  const c = D.t.col, out = [];
  D.rows.forEach((r, i) => {
    if (zdkTxt_(r[c['Mã lịch'] - 1]) !== k.ma || zdkHuy_(r, c)) return;
    const g = h => (c[h] ? zdkTxt_(r[c[h] - 1]) : '');
    out.push({ id: g('Mã đăng ký'), ten: g('Tên bé'), tuoi: g('Tuổi'), ph: g('Tên phụ huynh'), ls: g('Trình độ tiếng Anh'), zh: g('Trình độ tiếng Trung'),
      hoc: g('Đã học ở đâu'), muon: g('Mong muốn học tiếp'), dt: g('Đối tượng'), dd: g('Điểm danh'), xn: g('Xác nhận tham gia'), bs: g('Trạng thái') === ZDK_BO_SUNG, dong: i + 2,
      dy: g('Đồng ý chia sẻ hình ảnh') === 'Có' });
  });
  if (kemAnh) {
    let nho = {}; try { nho = zdkAnhNho_(out.filter(x => x.dy && !x.bs).map(x => x.id)); } catch (e) { nho = {}; }   // lỗi đọc ảnh thì danh sách vẫn trả, chỉ thiếu ảnh
    out.forEach(x => { if (x.dy && nho[x.id]) x.nho = nho[x.id]; });
  }
  out.forEach(x => { delete x.dy; });
  return out;
}
/* POST {action:'zoomco', op:'lich'|'ds'|'dd', mac:<mã cô>, ...} */
function zoomCo_(d) {
  const c = CacheService.getScriptCache(), n = +(c.get('zdk_f_co') || 0);
  if (n >= 8) return { ok: false, err: 'khoa' };                    // sai quá nhiều: khoá 15 phút
  const nhap = zdkChuanMa_(d.mac);
  if (!nhap || nhap !== zdkChuanMa_(zdkMaCo_())) { c.put('zdk_f_co', String(n + 1), 900); return { ok: false, err: 'ma_co' }; }
  const op = String(d.op || '');
  if (op === 'lich') {
    const K = zdkKhung_(false), D = zdkDem_();
    return { ok: true, lich: K.list.map(k => ({ ma: k.ma, ngay: k.ngay, bd: k.bd, kt: k.kt, phong: k.phong, gv: k.gv, nhom: k.nhom, cho: k.cho, mo: k.mo, dk: D.dem[k.ma] || 0 })) };
  }
  if (op === 'ds') {
    const K = zdkKhung_(false), D = zdkDem_(), k = K.list.filter(x => x.phong && x.phong === String(d.phong || '').trim())[0];
    if (!k) return { ok: false, err: 'phong' };
    return { ok: true, lich: { ma: k.ma, ngay: k.ngay, bd: k.bd, kt: k.kt, phong: k.phong, gv: k.gv }, ds: zdkDanhSach_(k, D, true) };
  }
  if (op === 'dd') return zdkDiemDanh_(d);
  return { ok: false, err: 'op' };
}
/* Lưu điểm danh: d.dd = {<mã đăng ký>: 'Có mặt'|'Vắng'|''}, d.them = [{id, ten, tuoi, dd}] (bạn cô thêm tại lớp). Trả danh sách mới. */
function zdkDiemDanh_(d) {
  const lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (e) { return { ok: false, err: 'ban' }; }
  try {
    const K = zdkKhung_(true), D = zdkDem_(), k = K.list.filter(x => x.phong && x.phong === String(d.phong || '').trim())[0];
    if (!k) return { ok: false, err: 'phong' };
    const c = D.t.col, sh = D.t.sh, dd = d.dd && typeof d.dd === 'object' ? d.dd : {}, them = Array.isArray(d.them) ? d.them.slice(0, 30) : [];
    const gia = v => v === 'Có mặt' || v === 'Vắng' ? v : '';
    const chuan = v => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
    const byId = {}, byTen = {};
    D.rows.forEach((r, i) => {
      if (zdkTxt_(r[c['Mã lịch'] - 1]) !== k.ma || zdkHuy_(r, c)) return;
      byId[zdkTxt_(r[c['Mã đăng ký'] - 1])] = i + 2; byTen[chuan(r[c['Tên bé'] - 1])] = i + 2;
    });
    let nDd = 0, nMoi = 0;
    Object.keys(dd).slice(0, 60).forEach(id => { const dong = byId[id]; if (!dong) return; sh.getRange(dong, c['Điểm danh']).setValue(gia(dd[id])); nDd++; });
    let dong = zdkCuoi_(sh, [c['Tên bé'], c['Mã đăng ký'], c['Mã lịch']]);
    them.forEach(t => {
      const ten = String(t && t.ten || '').trim().slice(0, 60); if (!ten) return;
      const trang = gia(t.dd) || 'Có mặt', co = byTen[chuan(ten)];
      if (co) { sh.getRange(co, c['Điểm danh']).setValue(trang); nDd++; return; }   // đã có tên này ở lịch: chỉ cập nhật điểm danh
      const tuoi = Math.floor(+t.tuoi);
      dong++; if (sh.getMaxRows() < dong) sh.insertRowsAfter(sh.getMaxRows(), dong - sh.getMaxRows());
      zdkGhiDong_(sh, c, dong, {
        'Thời gian': new Date(), 'Tên bé': ten, 'Tuổi': tuoi >= 2 && tuoi <= 15 ? tuoi : '', 'Ngày': k.ngay, 'Bắt đầu': k.bd, 'Kết thúc': k.kt, 'Giáo viên': k.gv,
        'Mã đăng ký': zdkMaDk_(), 'Đối tượng': 'Cô thêm tại lớp', 'Mã lịch': k.ma, 'Mã phòng': k.phong, 'Ghi chú': 'Cô thêm khi điểm danh', 'Trạng thái': ZDK_BO_SUNG, 'Điểm danh': trang
      }, ['Ngày', 'Bắt đầu', 'Kết thúc', 'Mã lịch', 'Mã phòng']);
      byTen[chuan(ten)] = dong; nMoi++;
    });
    SpreadsheetApp.flush();
    zdkXoaDem_();
    const D2 = zdkDem_();
    return { ok: true, n: nDd, moi: nMoi, ds: zdkDanhSach_(k, D2) };
  } finally { lock.releaseLock(); }
}
