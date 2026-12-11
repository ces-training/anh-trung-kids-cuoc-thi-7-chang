/* Đăng ký lịch buổi Zoom (Chặng 1 · Zoom 2, kết thúc chặng 1: 12–13/12/2026) – trang cho ba mẹ.
   Luồng: ① chọn 1 trong 2 khung giờ đang mở (không chia theo nhóm) → ② thông tin + chọn nhóm của con (để thống kê) + khảo sát + ảnh bé
   → ③ nhận mã phòng, xem video hướng dẫn thao tác trên Thiết bị 2.
   Máy chủ (apps-script/LopZoomDangKy.gs) quyết định khung giờ nào còn chỗ, mỗi khung tối đa 12 bé (cột Số chỗ); trang hiển thị tối đa 4 khung còn chỗ,
   khung đủ bé thì tự ẩn; ca dự phòng (DU_PHONG) chỉ hiện khi mọi ca chính đã đầy hoặc đóng. */
const DK_API = "https://script.google.com/macros/s/AKfycbxAB02PlRrsWfpiDUFgQMEkIuc3jzepoKraCitsBVRl4nLA9josgvnRiCYIMWUGSY1u/exec";   // cùng máy chủ với lz-core.js (LZ_API)
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const app = $('#app');
const PAGE = location.origin + location.pathname.replace(/[^/]*$/, '');       // thư mục lop-zoom/

const NHOM = [
  { id: 'mua3', ic: '🌟', t: 'Con đang tham gia thử thách mùa 3', s: 'Con đang học trên web cuộc thi' },
  { id: 'mua2', ic: '🏅', t: 'Con đã tham gia thử thách mùa 2', s: 'Con từng học cùng thử thách mùa trước' },
  { id: 'cd', ic: '🌱', t: 'Mình là thành viên cộng đồng', s: 'Con chưa tham gia thử thách nào' }
];
const MUC_EN = ['Chưa biết gì', 'Biết vài từ, vài câu', 'Nói được câu ngắn', 'Nói khá tự tin'];
const MUC_ZH = ['Chưa biết gì', 'Biết vài từ, vài câu', 'Nói được câu ngắn', 'Nói khá tự tin'];
const MUON = ['Con học vui, thích học', 'Con nói tự tin hơn', 'Cân bằng cả Anh và Trung', 'Có lộ trình rõ ràng, giáo viên theo sát', 'Học online linh hoạt tại nhà', 'Chuẩn bị vào lớp 1 / chuyển cấp'];
const BUOC = ['Chọn lịch', 'Thông tin', 'Mã phòng'];
const SO_HIEN = 4;                       // hiện tối đa 4 khung giờ còn chỗ (11/12/2026: mở đủ 4 ca T7 19:00, 20:30, CN 9:00, 10:30; máy chủ cần ZDK_SO_LICH_HIEN = 4)
const DU_PHONG = ['15'];                 // Mã lịch của ca dự phòng (T7 12/12 15:30): chỉ hiện khi mọi ca chính đã đầy hoặc đóng
/* Ca dự phòng chỉ hiện khi không còn ca chính nào còn chỗ */
function chonLich(ds) { ds = ds || []; const chinh = ds.filter(l => DU_PHONG.indexOf(String(l.ma)) < 0); return (chinh.length ? chinh : ds).slice(0, SO_HIEN); }
const KHOA_LUU = 'lz-dk2';               // đăng ký của buổi Zoom này (khoá 'lz-dk' là của buổi Zoom 1, không lẫn)
const VIDEO = { src: 'video/huong-dan-thiet-bi-2.mp4', poster: 'video/huong-dan-thiet-bi-2.jpg', gio: 'chưa đầy 2 phút' };
const DOI_TUONG = { mua3: 'Đang tham gia mùa 3', mua2: 'Đã tham gia mùa 2', cd: 'Thành viên cộng đồng' };
/* Máy chủ chia lịch theo nhóm "mùa 3 + mùa 2" / "cộng đồng"; các khung giờ lần này thuộc nhóm mùa 3 + mùa 2 nhưng mở cho mọi ba mẹ.
   Nên trang luôn lấy lịch bằng dt=mua3, còn nhóm thật của con gửi kèm ở dtthat (máy chủ v23 ghi cột Đối tượng đúng) và ở Ghi chú (máy chủ cũ). Nhóm cộng đồng
   gửi dt=mua2 để máy chủ cũ vẫn nhận (Học trên web = Không đúng với nhóm này). */
const dtLay = () => 'mua3';
const dtGui = () => S.dt === 'cd' ? 'mua2' : S.dt;
/* 34 tỉnh, thành phố hiện hành (từ 01/07/2025): 6 thành phố trực thuộc trung ương trước, 28 tỉnh theo vần, rồi "Ở nước ngoài". Máy chủ giữ cùng danh sách (ZDK_TINH). */
const TINH = ['Hà Nội', 'TP. Hồ Chí Minh', 'Hải Phòng', 'Đà Nẵng', 'Huế', 'Cần Thơ',
  'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng',
  'Lạng Sơn', 'Lào Cai', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long',
  'Ở nước ngoài'];

/* trạng thái đang điền (giữ khi quay lại bước trước) */
const S = {
  dt: '', lich: [], lichMa: '', het: false,
  kid: '', tuoi: '', parent: '', sdt: '', tinh: '', ls: '', zh: '', hoc: '', muon: [], muonKhac: '', ghi: '', ok: false, anh: '', nho: '', ava: ''
};
const mem = lsGet('lz-dk-me', {}); S.parent = mem.parent || ''; S.sdt = mem.sdt || ''; S.tinh = TINH.indexOf(mem.tinh) >= 0 ? mem.tinh : '';

/* ---------- tiện ích ---------- */
const TH = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
function ngayTxt(iso) { const p = String(iso).split('-').map(Number); if (p.length < 3 || !p[0]) return String(iso); return TH[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()] + ' ' + p[2] + '/' + p[1]; }
function buoi(bd) { const h = +String(bd).slice(0, 2); return h < 12 ? 'Sáng' : h < 18 ? 'Chiều' : 'Tối'; }
function hanTxt(ms) {
  if (!(+ms > 0)) return '';
  try {
    const p = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' }).formatToParts(new Date(+ms)).reduce((o, x) => (o[x.type] = x.value, o), {});
    return p.hour + ':' + p.minute + ' ngày ' + p.day + '/' + p.month;
  } catch (e) { return ''; }
}
/* Quy định giữ chỗ: hiện ở form và ở màn thành công */
const GIU_CHO = 'Ban tổ chức giữ chỗ cho con trong vòng 24 giờ và sẽ gọi điện xác nhận qua số ba mẹ đã nhập (ba mẹ nhớ nghe máy). Nếu ban tổ chức gọi xác nhận mà chưa được, chỗ sẽ nhường cho bạn khác.';
function lichTxt(l) { return ngayTxt(l.ngay) + ' · ' + l.bd + '–' + l.kt; }
function phone(s) { let d = String(s || '').replace(/\D/g, ''); if (d.indexOf('84') === 0 && d.length >= 11) d = '0' + d.slice(2); if (d.length === 9) d = '0' + d; return /^0\d{9,10}$/.test(d) ? d : ''; }
function head(n) { return `<ol class="dk-steps">${BUOC.map((b, i) => `<li class="${i + 1 === n ? 'on' : i + 1 < n ? 'done' : ''}">${i + 1 < n ? '✓ ' : (i + 1) + '. '}${b}</li>`).join('')}</ol>`; }
let waitTimer = 0;
function wait(t) {
  clearTimeout(waitTimer);
  app.innerHTML = `<div class="wrap dk"><div class="card dk-wait"><div class="sp"></div><p>${esc(t)}</p><p class="mini" id="waitHint"></p></div></div>`; scrollTo(0, 0);
  waitTimer = setTimeout(() => { const h = $('#waitHint'); if (h) h.textContent = 'Máy chủ đang chậm hơn thường một chút, ba mẹ đợi thêm vài giây nhé.'; }, 6000);
}
async function layGet(q) {
  const ac = new AbortController(), to = setTimeout(() => ac.abort(), 25000);
  try {
    const r = await fetch(DK_API + '?' + q + '&t=' + Date.now(), { signal: ac.signal });
    if (!r.ok) throw new Error('http ' + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}
async function layPost(body) {
  const ac = new AbortController(), to = setTimeout(() => ac.abort(), 45000);
  try { const r = await fetch(DK_API, { method: 'POST', body: JSON.stringify(body), signal: ac.signal }); if (!r.ok) throw new Error('http ' + r.status); return await r.json(); }
  finally { clearTimeout(to); }
}
function shrink(file, size) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const s = Math.min(im.width, im.height), c = document.createElement('canvas');
        c.width = c.height = size;
        c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, size, size);
        res(c.toDataURL('image/jpeg', .72));
      };
      im.onerror = rej; im.src = fr.result;
    };
    fr.onerror = rej; fr.readAsDataURL(file);
  });
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) { }
  try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
}

/* ---------- ① chọn lịch (tối đa 4 khung giờ đang mở; ca dự phòng chỉ hiện khi các ca chính đầy) ---------- */
async function stepLich(msg) {
  wait('Đang tìm khung giờ còn chỗ…');
  let r;
  try { r = await layGet('action=zoomlich&dt=' + dtLay()); clearTimeout(waitTimer); }
  catch (e) { clearTimeout(waitTimer); app.innerHTML = `<div class="wrap dk">${head(1)}<div class="card"><p class="msg err">Chưa tải được lịch (mạng hoặc máy chủ đang chậm). Ba mẹ bấm Thử lại nhé.</p><button class="btn wide" id="again">Thử lại</button></div></div>`; $('#again').onclick = () => stepLich(); return; }
  if (!r || !r.ok) { clearTimeout(waitTimer); app.innerHTML = `<div class="wrap dk">${head(1)}<div class="card"><p class="msg err">Máy chủ chưa sẵn sàng. Ba mẹ thử lại sau ít phút nhé.</p><button class="btn wide" id="again">Thử lại</button></div></div>`; $('#again').onclick = () => stepLich(); return; }
  S.lich = chonLich(r.lich); S.het = !S.lich.length;
  if (S.lichMa && !S.lich.some(l => l.ma === S.lichMa)) S.lichMa = '';
  drawLich(msg);
}
function drawLich(msg) {
  const saved = lsGet(KHOA_LUU, []);
  app.innerHTML = `<div class="wrap dk">${head(1)}
    ${saved.length ? `<div class="dk-saved"><b>Ba mẹ đã đăng ký</b>${saved.map((x, i) => `<div class="it"><span>${esc(x.kid)} · ${esc(x.lichTxt)}<br><span class="mini">Mã phòng ${esc(x.phong)}</span></span><button class="btn ghost" data-v="${i}">Xem thẻ</button></div>`).join('')}</div>` : ''}
    <div class="card">
    <h2>Đăng ký buổi Zoom cùng cô · kết thúc Chặng 1</h2>
    <p class="lead">Mỗi buổi chỉ nhận tối đa <b>12 bạn</b> để cô chú ý được từng bé. Ba mẹ chọn 1 khung giờ (giờ Việt Nam), điền thông tin của con rồi nhận mã phòng và video hướng dẫn tham gia.</p>
    ${msg ? `<p class="msg err">${esc(msg)}</p>` : ''}
    ${S.het ? `<p class="msg">Các khung giờ của buổi Zoom này hiện đã đủ bé. Đội sẽ báo ba mẹ khi có khung giờ mới nhé.</p>` : `
    <div class="slots">${S.lich.map(l => `<button class="slot ${l.ma === S.lichMa ? 'on' : ''}" data-m="${esc(l.ma)}"><span class="rd"></span><span><span class="d">${esc(ngayTxt(l.ngay))}</span><br><span class="t">${esc(buoi(l.bd))} · ${esc(l.bd)}–${esc(l.kt)}</span></span><span class="left ${l.con <= 2 ? 'few' : ''}">${l.con <= 2 ? 'Sắp đầy · ' : ''}còn ${l.con} chỗ</span></button>`).join('')}</div>
    <p class="dk-note">Khung giờ nào đủ bé sẽ tự ẩn đi.</p>
    <button class="btn wide red sub-btn" id="nx" ${S.lichMa ? '' : 'disabled'}>Tiếp tục</button>`}
  </div></div>`;
  $$('.slot').forEach(b => b.onclick = () => { S.lichMa = b.dataset.m; $$('.slot').forEach(x => x.classList.toggle('on', x === b)); $('#nx').disabled = false; });
  if ($('#nx')) $('#nx').onclick = () => { if (S.lichMa) stepForm(); };
  $$('[data-v]').forEach(b => b.onclick = () => stepXong(saved[+b.dataset.v], false));
}

/* ---------- ③ thông tin + khảo sát + ảnh ---------- */
function chipGroup(id, arr, cur, multi) {
  return `<div class="chips" id="${id}">${arr.map(x => `<button type="button" data-v="${esc(x)}" class="${(multi ? cur.indexOf(x) >= 0 : cur === x) ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>`;
}
function stepForm(msg, bad) {
  bad = bad || {};
  const l = S.lich.find(x => x.ma === S.lichMa) || { ngay: '', bd: '', kt: '' };
  app.innerHTML = `<div class="wrap dk">${head(3)}<form class="card" id="fm" novalidate>
    <button class="dk-back" id="bk" type="button">← Đổi khung giờ</button>
    <div class="dk-sched"><b>${esc(ngayTxt(l.ngay))}</b>${esc(buoi(l.bd))} · ${esc(l.bd)} – ${esc(l.kt)} (giờ Việt Nam)</div>
    <h2 style="margin-top:14px">Con thuộc nhóm nào?</h2>
    <fieldset class="dk-dt ${bad.dt ? 'bad' : ''}"><legend>Ba mẹ chọn 1 nhóm (để đội thống kê, không ảnh hưởng đến khung giờ)</legend>
      <div class="dtopts" id="dtopts">${NHOM.map(n => `<button type="button" class="opt ${S.dt === n.id ? 'on' : ''}" data-n="${n.id}"><span class="ic">${n.ic}</span><span><b>${esc(n.t)}</b><small>${esc(n.s)}</small></span></button>`).join('')}</div></fieldset>
    <h2>Thông tin của con</h2>
    <div class="two">
      <label class="field ${bad.kid ? 'bad' : ''}"><span>Tên của con</span><input id="kid" autocomplete="off" value="${esc(S.kid)}" placeholder="Ví dụ: Bông"></label>
      <label class="field ${bad.tuoi ? 'bad' : ''}"><span>Tuổi</span><select id="tuoi"><option value="">Chọn tuổi</option>${[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(a => `<option value="${a}" ${String(S.tuoi) === String(a) ? 'selected' : ''}>${a} tuổi</option>`).join('')}</select></label>
    </div>
    <div class="two">
      <label class="field ${bad.parent ? 'bad' : ''}"><span>Tên ba hoặc mẹ</span><input id="parent" autocomplete="name" value="${esc(S.parent)}" placeholder="Ví dụ: Mẹ Hoa"></label>
      <label class="field ${bad.sdt ? 'bad' : ''}"><span>Số Zalo / điện thoại</span><input id="sdt" type="tel" inputmode="tel" autocomplete="tel" value="${esc(S.sdt)}" placeholder="09xx xxx xxx"></label>
    </div>
    <p class="mini" style="margin:-6px 0 14px">Đội chỉ dùng số này để gửi thông tin buổi học. Không hiện ra trang công khai.</p>
    <label class="field ${bad.tinh ? 'bad' : ''}"><span>Tỉnh / thành phố đang sống</span><select id="tinh" autocomplete="address-level1"><option value="">Chọn tỉnh / thành phố</option>${TINH.map(t => `<option value="${esc(t)}" ${S.tinh === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>

    <h2>Khảo sát nhanh cho cô</h2>
    <fieldset class="${bad.ls ? 'bad' : ''}"><legend>Trình độ tiếng Anh của con</legend>${chipGroup('ls', MUC_EN, S.ls)}</fieldset>
    <fieldset class="${bad.zh ? 'bad' : ''}"><legend>Trình độ tiếng Trung của con</legend>${chipGroup('zh', MUC_ZH, S.zh)}</fieldset>
    <label class="field"><span>Con đã hoặc đang học ở đâu? <small class="small">(không bắt buộc)</small></span><input id="hoc" autocomplete="off" value="${esc(S.hoc)}" placeholder="Ví dụ: học ở trường, ứng dụng, trung tâm…"></label>
    <fieldset class="${bad.muon ? 'bad' : ''}"><legend>Ba mẹ mong muốn tìm chương trình học như thế nào cho con?</legend>${chipGroup('muon', MUON, S.muon, true)}</fieldset>
    <label class="field"><span>Mong muốn khác <small class="small">(không bắt buộc)</small></span><textarea id="muonKhac" rows="2" placeholder="Ba mẹ viết thêm nếu muốn">${esc(S.muonKhac)}</textarea></label>

    <h2>Ảnh của con</h2>
    <div class="field ${bad.anh ? 'bad' : ''}"><div class="photo-box">
      ${S.nho ? `<img id="pv" src="${esc(S.nho)}" alt="Ảnh của con">` : '<div class="ph" id="pv0">📷</div>'}
      <label class="btn ghost" style="font-size:16px" id="phBtn">${S.nho ? 'Đổi ảnh' : '📷 Tải ảnh của con'}<input type="file" id="ph" accept="image/*" hidden></label></div>
      <p class="mini" style="margin:8px 0 0">Ba mẹ tải ảnh rõ mặt của con (bắt buộc) để cô nhận ra con trong lớp. Ảnh lưu riêng cho đội, không công khai.</p></div>
    <label class="chk ${bad.ok ? 'bad' : ''}"><input type="checkbox" id="ok" ${S.ok ? 'checked' : ''}><span>Mình đồng ý cho cô và các bạn trong buổi Zoom nhìn thấy ảnh, hình ảnh của con, và cho đội lưu ảnh để chuẩn bị lớp.</span></label>
    <div class="dk-hold" id="hold"><b>⏰ Giữ chỗ trong 24 giờ</b>${esc(GIU_CHO)}</div>
    ${msg ? `<p class="msg err" id="fmMsg">${esc(msg)}</p>` : '<div id="fmMsg"></div>'}
    <button class="btn wide red sub-btn" id="go">Đăng ký lịch này</button>
  </form></div>`;
  const keep = () => {
    S.kid = $('#kid').value.trim(); S.tuoi = $('#tuoi').value; S.parent = $('#parent').value.trim(); S.sdt = $('#sdt').value.trim(); S.tinh = $('#tinh').value;
    S.hoc = $('#hoc').value.trim(); S.muonKhac = $('#muonKhac').value.trim(); S.ok = $('#ok').checked;
  };
  ['kid', 'tuoi', 'parent', 'sdt', 'tinh', 'hoc', 'muonKhac', 'ok'].forEach(id => { $('#' + id).onchange = keep; $('#' + id).oninput = keep; });
  $('#fm').addEventListener('input', e => { const f = e.target.closest('.field,.chk'); if (f) f.classList.remove('bad'); });
  $('#fm').addEventListener('click', e => { const g = e.target.closest('fieldset'); if (g && e.target.closest('button')) g.classList.remove('bad'); });
  $('#bk').onclick = () => { keep(); drawLich(); };
  $$('#dtopts .opt').forEach(b => b.onclick = () => { S.dt = b.dataset.n; $$('#dtopts .opt').forEach(x => x.classList.toggle('on', x === b)); b.closest('fieldset').classList.remove('bad'); });
  $$('#ls button, #zh button').forEach(b => b.onclick = () => { const g = b.parentNode.id; S[g] = b.dataset.v; $$('button', b.parentNode).forEach(x => x.classList.toggle('on', x === b)); });
  $$('#muon button').forEach(b => b.onclick = () => { const v = b.dataset.v, i = S.muon.indexOf(v); if (i >= 0) S.muon.splice(i, 1); else S.muon.push(v); b.classList.toggle('on'); });
  $('#ph').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      S.anh = await shrink(f, 480); S.nho = await shrink(f, 160);
      let pv = $('#pv'); if (!pv) { const ph = $('#pv0'); pv = document.createElement('img'); pv.id = 'pv'; pv.alt = 'Ảnh của con'; ph.replaceWith(pv); }
      pv.src = S.nho; $('#phBtn').firstChild.nodeValue = 'Đổi ảnh'; $('#phBtn').closest('.field').classList.remove('bad');
    } catch (er) { $('#fmMsg').innerHTML = '<p class="msg err">Chưa mở được ảnh này. Ba mẹ chọn ảnh khác (JPG hoặc PNG) nhé.</p>'; }
  };
  $('#fm').onsubmit = e => { e.preventDefault(); keep(); guiDangKy(); };
}
function kiemForm() {
  const bad = {};
  if (!DOI_TUONG[S.dt]) bad.dt = 1;
  if (!S.kid) bad.kid = 1;
  if (!S.tuoi) bad.tuoi = 1;
  if (!S.parent) bad.parent = 1;
  if (!phone(S.sdt)) bad.sdt = 1;
  if (!S.tinh) bad.tinh = 1;
  if (!S.ls) bad.ls = 1;
  if (!S.zh) bad.zh = 1;
  if (!S.muon.length && !S.muonKhac) bad.muon = 1;
  if (!S.anh) bad.anh = 1;
  if (!S.ok) bad.ok = 1;
  return bad;
}
const LOI = { dt: 'Nhóm của con', kid: 'Tên của con', tuoi: 'Tuổi', parent: 'Tên ba hoặc mẹ', sdt: 'Số Zalo / điện thoại (ví dụ 0912 345 678)', tinh: 'Tỉnh / thành phố', ls: 'Trình độ tiếng Anh', zh: 'Trình độ tiếng Trung', muon: 'Mong muốn tìm chương trình học', anh: 'Ảnh của con', ok: 'Ô đồng ý' };
async function guiDangKy() {
  const bad = kiemForm(), ks = Object.keys(bad);
  if (ks.length) {
    stepForm('Ba mẹ xem lại các ô màu đỏ nhé: ' + ks.map(k => LOI[k]).join(', ') + '.', bad);
    const el = $('#fm .bad'); if (el) el.scrollIntoView({ block: 'center' });
    return;
  }
  wait('Đang giữ chỗ và lưu ảnh của con… (khoảng vài giây, ba mẹ đừng đóng trang nhé)');
  let r;
  try {
    // ghi: cầu nối cho máy chủ cũ: "Tỉnh/thành: …" (từ v22 máy chủ lưu cột riêng và bỏ câu này) + "Đối tượng thật: …" (máy chủ cũ chỉ biết dt=mua3/mua2; từ v23 đọc dtthat)
    r = await layPost({
      action: 'zoomdk', dt: dtGui(), dtthat: S.dt, lich: S.lichMa, kid: S.kid, tuoi: +S.tuoi, parent: S.parent, sdt: phone(S.sdt), tinh: S.tinh, ghi: 'Tỉnh/thành: ' + S.tinh + '; Đối tượng thật: ' + DOI_TUONG[S.dt], ls: S.ls, zh: S.zh, hoc: S.hoc,
      muon: S.muon.concat(S.muonKhac ? ['Khác: ' + S.muonKhac] : []).join('; '), ok: true, anh: S.anh, nho: S.nho
    });
  } catch (e) {
    return stepForm('Mạng chập chờn nên chưa biết đã giữ chỗ được chưa. Ba mẹ bấm "Đăng ký lịch này" thêm một lần nữa: nếu đã đăng ký rồi, hệ thống sẽ trả lại đúng mã của con, không bị trùng chỗ.');
  }
  if (r && r.ok) {
    const l = S.lich.find(x => x.ma === r.lich.ma) || r.lich;
    const rec = { ma: r.ma, phong: r.phong, zoom: r.zoom || '', kid: S.kid, lichTxt: lichTxt(r.lich), ngay: r.lich.ngay, bd: r.lich.bd, kt: r.lich.kt, nho: S.nho, dup: !!r.dup, han: r.han || 0 };
    const saved = lsGet(KHOA_LUU, []).filter(x => x.ma !== rec.ma); saved.push(rec); lsSet(KHOA_LUU, saved);
    lsSet('lz-dk-me', { parent: S.parent, sdt: S.sdt, tinh: S.tinh });
    if (!lsGet('lz-me', null)) lsSet('lz-me', { kid: S.kid, parent: S.parent, ava: 'bong', photo: S.nho, ok: true, web: '', t: Date.now() });   // máy này vào lớp là có sẵn tên con
    return stepXong(rec, !!r.dup);
  }
  const er = (r && r.err) || '';
  if (er === 'day') {
    S.lich = chonLich(r.lich); S.het = !S.lich.length; S.lichMa = '';
    return drawLich(S.het ? '' : 'Khung giờ ba mẹ chọn vừa đủ chỗ. Mời ba mẹ chọn một khung giờ khác nhé, thông tin đã điền vẫn được giữ.');
  }
  const m = { sdt: 'Số Zalo / điện thoại chưa đúng.', tuoi: 'Tuổi của con chưa hợp lệ.', thieu: 'Ba mẹ điền đủ các ô bắt buộc nhé.', anh: 'Ba mẹ tải ảnh của con lên trước nhé.', anh_lon: 'Ảnh hơi lớn, ba mẹ chọn ảnh khác nhé.', dongy: 'Ba mẹ tích đồng ý để tiếp tục nhé.', ban: 'Hệ thống đang nhiều ba mẹ đăng ký cùng lúc. Ba mẹ đợi vài giây rồi bấm lại nhé.', lich: 'Khung giờ này không còn nữa, ba mẹ chọn lại nhé.', doituong: 'Ba mẹ chọn lại nhóm của con nhé.' }[er] || 'Chưa đăng ký được. Ba mẹ thử lại sau ít phút nhé.';
  if (er === 'lich') return stepLich(m);
  stepForm(m);
}

/* ---------- ④ mã phòng ---------- */
function stepXong(rec, dup) {
  const zl = rec.zoom || '';
  app.innerHTML = `<div class="wrap dk">${head(4)}
    <div class="card ok-top"><div class="big">🎉</div><h2 style="margin:4px 0">${dup ? 'Con đã có chỗ rồi' : 'Đăng ký thành công!'}</h2>
      <p class="lead" style="margin-bottom:8px">${esc(rec.kid)} sẽ học cùng cô vào:</p>
      <div class="dk-sched"><b>${esc(ngayTxt(rec.ngay))}</b>${esc(buoi(rec.bd))} · ${esc(rec.bd)} – ${esc(rec.kt)} (giờ Việt Nam)</div>
      <div class="dk-hold" id="holdOk"><b>⏰ Chỗ của con được giữ ${hanTxt(rec.han) ? 'đến ' + esc(hanTxt(rec.han)) : 'trong 24 giờ'}</b>${esc(GIU_CHO)}</div>
      <p class="mini" style="margin:14px 0 0"><b>MÃ PHÒNG CỦA CON</b></p>
      <div class="dk-code" aria-label="Mã phòng ${esc(rec.phong)}">${String(rec.phong).split('').map(c => `<span>${esc(c)}</span>`).join('')}</div>
      <div class="dk-actions">
        <button class="btn red" id="cp">📋 Sao chép mã phòng</button>
        <button class="btn y" id="dl">⬇️ Tải thẻ tham gia về máy</button>
      </div>
      <div id="act"></div>
      <p class="mini" style="margin-top:10px">Ba mẹ lưu mã này lại (chụp màn hình hoặc tải thẻ). Đến giờ học, mã dùng để con vào lớp.</p>
    </div>
    <div class="card dk-video"><h2>🎬 Xem video hướng dẫn thao tác</h2>
      <p class="lead" style="margin-bottom:10px">Ba mẹ xem trước video ${esc(VIDEO.gio)} này để biết cách bấm trên <b>Thiết bị 2</b> (màn tương tác của con): vào lớp bằng mã phòng, chọn tên con, bấm đáp án, đập chuột, và cách xử lý khi màn hình không phản hồi.</p>
      <video id="vd" controls playsinline preload="metadata" poster="${esc(VIDEO.poster)}" src="${esc(VIDEO.src)}"></video>
      <p class="mini" style="margin:8px 0 0">Video không chạy được? Ba mẹ <a href="${esc(VIDEO.src)}" target="_blank" rel="noopener">mở video ở cửa sổ mới</a> nhé.</p>
    </div>
    <div class="card"><h2>Chuẩn bị 2 thiết bị</h2>
      <div class="dev"><span class="ic">📺</span><div><b class="dt">Thiết bị 1: xem và nói chuyện với cô</b>Máy tính, laptop hoặc iPad (màn càng to càng tốt). Cài sẵn Zoom, bật camera và micro.
        ${zl ? `<br>Link Zoom: <a class="zl" href="${esc(zl)}" target="_blank" rel="noopener">${esc(zl)}</a>` : '<br><span class="mini">Link Zoom của buổi này đội sẽ gửi ba mẹ trước giờ học.</span>'}</div></div>
      <div class="dev"><span class="ic">📱</span><div><b class="dt">Thiết bị 2: để con chơi cùng cô</b>Điện thoại hoặc máy tính bảng. Mở trang lớp học rồi nhập mã phòng <b>${esc(rec.phong)}</b>, con sẽ thấy tên mình và vào lớp.
        <br><a class="btn ghost" style="font-size:15px;padding:8px 16px;margin-top:8px" href="${esc(PAGE)}?phong=${esc(rec.phong)}">Mở trang lớp học</a></div></div>
      <p class="mini">Chỉ có 1 thiết bị cũng không sao: con giơ ngón tay 1-2-3 để cô bấm hộ.</p>
    </div>
    <div class="card"><h2>Buổi Zoom diễn ra thế nào?</h2>
      <ol class="how">
        <li>Ba mẹ vào Zoom và mở trang lớp học <b>trước giờ 5–10 phút</b>, thử tiếng và hình.</li>
        <li>Cô chào cả nhóm (tối đa 12 bạn), cùng hát chào và nói theo cô bằng tiếng Anh và tiếng Trung.</li>
        <li>Con chơi các trò trả lời trên thiết bị 2: chọn tranh, nghe và chọn, đập chuột… Cô nhìn thấy kết quả và khen ngay.</li>
        <li>Cuối buổi con nhận huy hiệu và sao. Buổi học khoảng 40 phút trong khung giờ 1 tiếng.</li>
      </ol>
      <p class="mini">Ba mẹ ngồi cạnh con, giúp con bấm màn hình, và để con tự trả lời nhé.</p>
    </div>
    <div class="card" style="text-align:center"><button class="btn ghost" id="more">Đăng ký thêm bé khác</button></div>
  </div>`;
  scrollTo(0, 0);
  $('#cp').onclick = async () => { const ok = await copyText(rec.phong); $('#act').innerHTML = `<p class="msg">${ok ? '✅ Đã sao chép mã phòng ' + esc(rec.phong) : 'Chưa sao chép được, ba mẹ chụp màn hình giúp cô nhé.'}</p>`; };
  $('#dl').onclick = async () => { $('#dl').disabled = true; try { await taiThe(rec); $('#act').innerHTML = '<p class="msg">✅ Đã tạo thẻ. Nếu máy không tự lưu, ba mẹ nhấn giữ vào ảnh rồi chọn Lưu ảnh nhé.</p>'; } catch (e) { $('#act').innerHTML = '<p class="msg err">Chưa tạo được thẻ, ba mẹ chụp màn hình giúp cô nhé.</p>'; } $('#dl').disabled = false; };
  $('#more').onclick = () => { S.kid = ''; S.tuoi = ''; S.ls = ''; S.zh = ''; S.hoc = ''; S.muon = []; S.muonKhac = ''; S.ghi = ''; S.ok = false; S.anh = ''; S.nho = ''; S.lichMa = ''; stepLich(); };
}

/* Thẻ tham gia: ảnh PNG để ba mẹ lưu về máy */
async function taiThe(rec) {
  try { await Promise.race([document.fonts.load('800 80px "Baloo 2"'), new Promise(r => setTimeout(r, 1500))]); } catch (e) { }
  const W = 1080, H = 1760, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const F = (w, s) => `${w} ${s}px "Baloo 2","Be Vietnam Pro",system-ui,sans-serif`;
  const rr = (X, Y, w, h, r, fill, stroke, lw) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.lineWidth = lw || 6; x.strokeStyle = stroke; x.stroke(); } };
  const T = (t, X, Y, font, col, al) => { x.font = font; x.fillStyle = col; x.textAlign = al || 'center'; x.fillText(t, X, Y); };
  x.fillStyle = '#FFFBF0'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#E3262E'; x.fillRect(0, 0, W, 250);
  x.fillStyle = '#B8141C'; x.fillRect(0, 250, W, 12);
  T('Lớp Zoom cùng cô', W / 2, 135, F(800, 92), '#fff');
  T('Cuộc thi Anh – Trung – Kids · Mùa 3', W / 2, 205, F(600, 42), '#FFE9A8');
  let y = 330;
  if (rec.nho) {
    await new Promise(res => { const im = new Image(); im.onload = () => { x.save(); x.beginPath(); x.arc(W / 2, y + 120, 120, 0, Math.PI * 2); x.closePath(); x.clip(); x.drawImage(im, W / 2 - 120, y, 240, 240); x.restore(); x.beginPath(); x.arc(W / 2, y + 120, 120, 0, Math.PI * 2); x.lineWidth = 12; x.strokeStyle = '#FFC72C'; x.stroke(); res(); }; im.onerror = res; im.src = rec.nho; });
    y += 345;
  } else y += 60;
  T(rec.kid, W / 2, y, F(800, 92), '#3A2A1A'); y += 70;
  T('đã có chỗ trong buổi Zoom', W / 2, y, F(600, 44), '#7A6A58'); y += 60;
  rr(90, y, W - 180, 190, 36, '#FFF4CC');
  T(ngayTxt(rec.ngay), W / 2, y + 90, F(800, 80), '#3A2A1A');
  T(buoi(rec.bd) + ' · ' + rec.bd + ' – ' + rec.kt + ' (giờ Việt Nam)', W / 2, y + 156, F(600, 46), '#3A2A1A'); y += 270;
  T('MÃ PHÒNG', W / 2, y, F(800, 52), '#7A6A58'); y += 40;
  const digits = String(rec.phong).split(''), bw = 190, gap = 26, x0 = (W - (4 * bw + 3 * gap)) / 2;
  digits.forEach((d, i) => { rr(x0 + i * (bw + gap), y, bw, 240, 36, '#fff', '#E3262E', 10); T(d, x0 + i * (bw + gap) + bw / 2, y + 185, F(800, 190), '#E3262E'); }); y += 330;
  T('Nhớ chuẩn bị 2 thiết bị', W / 2, y, F(800, 52), '#3A2A1A'); y += 62;
  T('① Zoom: xem và nói chuyện với cô', W / 2, y, F(600, 42), '#3A2A1A'); y += 56;
  T('② Trang lớp học: nhập mã phòng ở trên', W / 2, y, F(600, 42), '#3A2A1A'); y += 70;
  if (rec.zoom) { T('Link Zoom: ' + rec.zoom.replace(/^https?:\/\//, ''), W / 2, y, F(600, 34), '#1a6aa8'); y += 50; }
  T(PAGE.replace(/^https?:\/\//, ''), W / 2, y, F(600, 34), '#7A6A58');
  const blob = await new Promise(res => c.toBlob(res, 'image/png'));
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = 'the-vao-lop-zoom-' + rec.phong + '.png'; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

stepLich();
