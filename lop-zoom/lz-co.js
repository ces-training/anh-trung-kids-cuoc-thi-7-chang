/* Lớp Zoom – màn cô: mở phòng, thêm bé, điều khiển 6 phần của buổi học, chấm, xem và gửi kết quả. */

const app = $('#app');
let CODE = '', room = {}, TAB = 'lop', dirty = false, tick = null;
const HUOU = TN + 'nhan-vat/huou_huou1_a.webp';
const base = () => roomPath(CODE);
const setState = patch => DB.update(base() + '/state', patch).catch(err);
const mark = (seat, path, v) => DB.set(base() + '/marks/' + seat + '/' + path, v).catch(err);
function err(e) { console.error(e); toast('Chưa lưu được: ' + (e && e.message || e)); }
function toast(t) { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'msg'; el.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99;box-shadow:var(--shadow)'; document.body.appendChild(el); } el.textContent = t; el.style.display = 'block'; clearTimeout(el._t); el._t = setTimeout(() => el.style.display = 'none', 3200); }
const kidLink = () => location.href.replace(/co\.html.*$/, '');

/* ======================= mở phòng ======================= */
function homeScreen(msg) {
  const old = (lsGet('lz-co-rooms', []) || []).slice(0, 4);
  app.innerHTML = `<div class="wrap"><div class="card"><h2>Mở lớp Zoom</h2>
    <p>Buổi 40 phút, không giới hạn số bé trong phòng. Cô chọn khoá của buổi học: <a href="huong-dan.html?lop=${LZ_LOP}" target="_blank" rel="noopener">📖 Hướng dẫn giáo viên</a></p>
    ${msg ? `<p class="msg err">${esc(msg)}</p>` : ''}
    <h3 style="margin-top:14px">📅 Lịch đã đăng ký · cô chọn đúng khung giờ</h3>
    <div id="lichBox"><p class="small">Đang tải…</p></div>
    <h3 style="margin-top:18px">Mở phòng theo mã đã cấp cho lịch đăng ký</h3>
    <p class="tip">Ba mẹ đã nhận mã phòng lúc đăng ký lịch. Mã nằm ở tab "Khung giờ" của Sheet (cột Mã phòng). Cô mở phòng bằng đúng mã đó, nên mở sớm trước giờ học để giữ mã. Một lịch có cả Little Seed và Seedling thì cô bấm đúng khoá của buổi.</p>
    <input id="fxc" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Mã phòng 4 số" aria-label="Mã phòng 4 số" style="width:100%;max-width:240px;padding:10px 14px;font-size:24px;font-weight:800;text-align:center;border:2px solid var(--line);border-radius:14px" value="${esc(QS.get('mo') || '')}">
    <div class="ctl">${Object.entries(LZ_LOPS).map(([id, c]) => `<button class="btn${id === LZ_LOP ? ' red' : ' ghost'}" data-fx="${id}">Mở mã này · ${esc(c.ten)}</button>`).join('')}</div>
    <div class="ctl">${Object.entries(LZ_LOPS).map(([id, c]) => `<button class="btn${id === LZ_LOP ? ' red' : ''}" data-mk="${id}">Mở phòng mới · ${esc(c.ten)}<br><small style="font-weight:500">${esc(c.chude)}</small></button>`).join('')}</div>
    ${old.length ? `<h3 style="margin-top:18px">Phòng đã mở trên máy này</h3><div class="ctl">${old.map(r => `<button class="btn ghost" data-r="${r.code}">Phòng ${r.code} · ${esc((LZ_LOPS[r.lop] || LZ_LOPS[LZ_DEFAULT]).ten)} · ${esc(r.d || '')}</button>`).join('')}</div>` : ''}
    <p class="tip">Cô dùng <b>cùng một trình duyệt</b> trên máy này từ lúc mở phòng đến hết buổi. Máy khác hoặc cửa sổ ẩn danh không điều khiển được phòng.</p>
    ${LZ_MOCK ? '<p class="tip">Đang ở <b>chế độ thử trên máy</b> (?mock=1): không dùng Firebase, mở thêm tab <code>index.html?mock=1</code> để làm bé.</p>' : ''}
  </div></div>`;
  lichBox();
  $$('[data-mk]').forEach(b => b.onclick = () => b.dataset.mk === LZ_LOP ? createRoom() : location.assign(lopUrl(b.dataset.mk, { moi: 1, phong: null })));
  $$('[data-r]').forEach(b => b.onclick = () => openRoom(b.dataset.r));
  $$('[data-fx]').forEach(b => b.onclick = () => {
    const code = $('#fxc').value.replace(/\D/g, '').slice(0, 4);
    if (code.length !== 4) return homeScreen('Mã phòng có 4 số. Cô nhập lại giúp em nhé.');
    if (b.dataset.fx === LZ_LOP) openFixed(code); else location.assign(lopUrl(b.dataset.fx, { mo: code, phong: null, moi: null }));
  });
}
async function createRoom() {
  for (let k = 0; k < 8; k++) {
    const code = String(1000 + Math.floor(Math.random() * 9000));
    const t = await DB.get(roomPath(code) + '/teacher');
    if (t && t !== DB.uid) continue;
    try {
      await DB.set(roomPath(code) + '/teacher', DB.uid);
      await DB.set(roomPath(code) + '/state', { ph: 'cho', run: 0, duyet: false, amCo: true, made: DB.now(), lop: LZ_LOP, ngay: today() });
    } catch (e) { continue; }
    const list = (lsGet('lz-co-rooms', []) || []).filter(r => r.code !== code);
    list.unshift({ code, lop: LZ_LOP, d: new Date().toLocaleDateString('vi-VN') }); lsSet('lz-co-rooms', list.slice(0, 8));
    return openRoom(code);
  }
  homeScreen('Chưa mở được phòng. Cô kiểm tra mạng rồi thử lại nhé.');
}
/* Mở phòng bằng mã cố định của lịch đăng ký (apps-script/LopZoomDangKy.gs, tab "Khung giờ", cột Mã phòng).
   Chưa ai mở: trình duyệt này nhận phòng. Trình duyệt này đã mở rồi: mở lại, giữ nguyên buổi đang chạy. Trình duyệt khác đã mở: báo. */
async function openFixed(code) {
  code = String(code || '').replace(/\D/g, '').slice(0, 4);
  if (code.length !== 4) return homeScreen('Mã phòng có 4 số. Cô nhập lại giúp em nhé.');
  let t;
  try { t = await DB.get(roomPath(code) + '/teacher'); } catch (e) { return homeScreen('Chưa kết nối được. Cô kiểm tra mạng rồi thử lại nhé.'); }
  if (t && t !== DB.uid) return homeScreen('Phòng ' + code + ' đang do một trình duyệt khác mở. Cô mở bằng đúng trình duyệt đã mở phòng này, hoặc báo đội đổi mã phòng của lịch.');
  if (!t) {
    try {
      await DB.set(roomPath(code) + '/teacher', DB.uid);
      await DB.set(roomPath(code) + '/state', { ph: 'cho', run: 0, duyet: false, amCo: true, made: DB.now(), lop: LZ_LOP, ngay: today() });
    } catch (e) { return homeScreen('Chưa mở được phòng ' + code + '. Cô kiểm tra mạng rồi thử lại nhé.'); }
  }
  /* cô mở lại phòng của mình bằng link ghi rõ khoá (&lop=…), khác khoá phòng đang nhớ (ví dụ đổi sang bản khung mới): phòng theo khoá cô chọn */
  else if (QS.get('lop') === LZ_LOP) { try { const cur = await DB.get(roomPath(code) + '/state/lop'); if (cur && cur !== LZ_LOP) await DB.set(roomPath(code) + '/state/lop', LZ_LOP); } catch (e) { } }
  const list = (lsGet('lz-co-rooms', []) || []).filter(r => r.code !== code);
  list.unshift({ code, lop: LZ_LOP, d: new Date().toLocaleDateString('vi-VN') }); lsSet('lz-co-rooms', list.slice(0, 8));
  return openRoom(code);
}
async function openRoom(code) {
  const t = await DB.get(roomPath(code) + '/teacher');
  if (t !== DB.uid) return homeScreen('Phòng ' + code + ' không do trình duyệt này mở nên không điều khiển được. Cô mở phòng mới nhé.');
  /* phòng của khoá khác: tải lại màn cô với đúng nội dung */
  const lop = (await DB.get(roomPath(code) + '/state/lop')) || LZ_DEFAULT;
  if (LZ_LOPS[lop] && lop !== LZ_LOP) { location.replace(lopUrl(lop, { phong: code, moi: null })); return; }
  history.replaceState(null, '', lopUrl(LZ_LOP, { phong: code, moi: null, mo: null }));
  document.title = 'Màn cô – ' + LZ_CFG.ten;
  CODE = code;
  $('#hdr').innerHTML = `<span class="pill">${esc(LZ_CFG.ten)}</span><span class="code-big" title="Mã phòng">${code}</span>
    <button class="pill y" id="shareBtn">🖥 Chia sẻ lên Zoom</button><button class="pill" id="chieu" title="Mở màn chiếu ở cửa sổ riêng">📺 Cửa sổ riêng</button><button class="pill y" id="mcBtn" title="Lấy link màn chiếu để mở trên máy khác, rồi share máy đó lên Zoom">📲 Màn chiếu máy khác</button><button class="pill" id="cp">🔗 Chép link cho ba mẹ</button><a class="pill" href="huong-dan.html?lop=${LZ_LOP}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">📖 Hướng dẫn</a>`;
  $('#chieu').onclick = () => window.open(kidLink() + 'index.html?chieu=' + code + '&lop=' + LZ_LOP + (LZ_MOCK ? '&mock=1' : ''), 'lz-chieu', 'width=1100,height=760');
  $('#shareBtn').onclick = openShare;
  $('#mcBtn').onclick = () => mcOpen(code);
  $('#cp').onclick = () => { const l = kidLink() + '?phong=' + code + '&lop=' + LZ_LOP + (LZ_MOCK ? '&mock=1' : ''); navigator.clipboard && navigator.clipboard.writeText(`Lớp Zoom cùng cô: ${l}  (mã phòng ${code})`); toast('Đã chép: ' + l); };
  app.innerHTML = `<nav class="tabs" id="tabs"></nav><div id="body"></div>`;
  dkReset();
  DB.on(base(), v => { room = v || {}; draw(); if (!DK.tried) { DK.tried = true; seedLink(); if (maCo()) loadDK(false); } });
  clearInterval(tick); tick = setInterval(drawTimer, 1000);
}

/* ======================= vẽ ======================= */
function seatsAll() { return buildSeats(room.players); }
function seatsIn() { return seatsAll().filter(s => s.ok); }
/* "Cô nói, con nói tiếng kia": mỗi bé một lượt, nhưng lớp ít bé (hoặc thử 1 bé) vẫn đủ ít nhất CN_MIN_TURNS lượt, các bé xoay vòng (mỗi lượt một tranh mới, tự đổi chiều) */
const CN_MIN_TURNS = 4;
function cnTurns(seats) { return Math.max((seats || []).length, CN_MIN_TURNS); }
function draw() {
  const waiting = seatsAll().filter(s => !s.ok).length;
  const chuaDd = DK.ok ? seatsIn().filter(s => ((room.marks || {})[s.id] || {}).dd === undefined).length : 0;
  $('#tabs').innerHTML = [['lop', 'Buổi học'], ['dd', 'Điểm danh' + (chuaDd ? `<span class="n">${chuaDd}</span>` : '')], ['them', 'Thêm bé' + (waiting ? `<span class="n">${waiting}</span>` : '')], ['kq', 'Kết quả']]
    .map(([id, n]) => `<button data-t="${id}" class="${TAB === id ? 'on' : ''}">${n}</button>`).join('');
  $$('#tabs button').forEach(b => b.onclick = () => { TAB = b.dataset.t; dirty = false; if (sharing && TAB !== 'lop') { sharing = false; $('#share').classList.add('hide'); } draw(); });
  // đang gõ trong ô nhập thì để yên, vẽ lại khi rời ô
  const ae = document.activeElement;
  if (ae && $('#body').contains(ae) && (/TEXTAREA|SELECT/.test(ae.tagName) || (ae.tagName === 'INPUT' && !/^(checkbox|radio|button|submit)$/.test(ae.type)))) { dirty = true; return; }   // ô tích không chặn vẽ lại
  dirty = false;
  if (TAB === 'dd') return drawDD();
  if (TAB === 'them') return drawAdd();
  if (TAB === 'kq') return drawResults();
  drawClass();
}
document.addEventListener('focusout', () => setTimeout(() => { if (dirty) draw(); }, 50));

function drawTimer() {
  const el = $('#timer'); if (!el) return;
  const st = room.state || {};
  if (!st.t0) { el.textContent = '00:00'; return; }
  const s = Math.max(0, Math.floor((DB.now() - st.t0) / 1000)), m = Math.floor(s / 60);
  el.textContent = String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const ph = PHASES.find(p => p.id === st.ph), end = ph && ph.m ? +ph.m.split('–')[1] : 99;
  el.classList.toggle('late', m >= end);
}

function drawClass() {
  const st = room.state || { ph: 'cho' };
  $('#body').innerHTML = `<div class="co-grid">
    <div class="panel"><div class="timer" id="timer">00:00</div><div class="phases">${PHASES.map(p => `<button data-ph="${p.id}" class="${st.ph === p.id ? 'on' : ''}"><span>${p.ic}</span><span>${p.n}<small>${p.m ? 'phút ' + p.m : 'trước giờ học'}</small></span></button>`).join('')}</div></div>
    <div class="panel" id="ctl"></div>
    <div class="panel"><h3>Các bé (${seatsIn().length})${seatsAll().some(s => !s.ok) ? ` · <span style="color:var(--red)">${seatsAll().filter(s => !s.ok).length} bé chờ cô duyệt</span>` : ''}</h3><div class="kids" id="kids"></div></div></div>`;
  $$('[data-ph]').forEach(b => b.onclick = () => goPhase(b.dataset.ph, true));
  drawTimer();
  if (st.ph === 'story') { goPhase('xep', true); return; }   // phòng mở từ bản cũ
  const c = CTL[st.ph] || CTL.cho;
  $('#ctl').innerHTML = c.html(st);
  /* bản khung mới: nút "Tiếp: …" / "Sang …" ghi tên phần kế tiếp theo danh sách phần của bản này */
  if (LZ_CFG.ban === 'b') { const nx = PHASES[PHASES.findIndex(p => p.id === st.ph) + 1]; if (nx) $$('#ctl button').forEach(b => { const t = b.textContent.trim(); if (/^(Tiếp: |Sang )/.test(t) && /▶$/.test(t)) b.textContent = 'Tiếp: ' + nx.n + ' ▶'; }); }
  if (HEAD_PHASES.indexOf(st.ph) >= 0) {
    $('#ctl').insertAdjacentHTML('beforeend', `<label class="toggle" style="margin-top:10px"><input type="checkbox" id="hdIn" ${headAllowed(st) ? 'checked' : ''}> 🙆 Phần này các con chọn bằng cách quay đầu (máy đã bật camera; chạm vẫn được)</label>`);
    $('#hdIn').onchange = e => setState({ ['headIn/' + st.ph]: e.target.checked });
  }
  loiDraw(st.ph);
  c.bind && c.bind(st);
  drawKids(st, c);
  drawBar(st);
}

/* ---------- Lời cô nói với bé (Anh / Trung + pinyin), dữ liệu sinh ở lz-loi-co.js ---------- */
let loiLang = 'both', loiOpen = true;
try { const g = localStorage.getItem('lz-loi-lang'); if (g === 'en' || g === 'zh' || g === 'both') loiLang = g; } catch (e) { }
/* Giọng mẫu để cô tập nói trước buổi: dùng giọng có sẵn của trình duyệt (Chrome/Edge trên máy tính thường có tiếng Anh và tiếng Trung phổ thông). Không phải giọng thu cho bé. */
function loiVoice(lang) {
  let vs = []; try { vs = speechSynthesis.getVoices() || []; } catch (e) { }
  const L = v => String(v.lang || '').replace('_', '-').toLowerCase();
  const rank = lang === 'zh' ? ['zh-cn', 'cmn-cn', 'zh-hans-cn', 'zh-tw', 'cmn-tw'] : ['en-us', 'en-gb'];
  const ok = vs.filter(v => { const l = L(v); return lang === 'zh' ? (/^(zh|cmn)/.test(l) && !/hk|yue/.test(l)) : /^en/.test(l); });
  const score = v => { const i = rank.indexOf(L(v)); return (i < 0 ? 9 : i) * 10 + (/natural|online|google|xiao|yun|siri|premium|enhanced/i.test(v.name) ? 0 : 5); };
  return ok.sort((a, b) => score(a) - score(b))[0] || null;
}
let loiTok = 0;
function loiSpeak(t, lang, btn) {
  const note = m => { const n = $('#loiNote'); if (n) { n.textContent = m; n.hidden = !m; } };
  note('');
  const ss = window.speechSynthesis;
  if (!ss) return note('Trình duyệt này không có giọng đọc. Cô dùng Chrome hoặc Edge trên máy tính nhé.');
  const was = btn.classList.contains('speaking');
  loiTok++; try { ss.cancel(); } catch (e) { }
  $$('.spk.speaking').forEach(b => b.classList.remove('speaking'));
  if (was) return;   // bấm lại câu đang đọc thì dừng
  const v = loiVoice(lang);
  if (!v) return note(lang === 'zh' ? 'Máy này chưa có giọng tiếng Trung. Cô thử Chrome hoặc Edge trên máy tính, hoặc cài giọng tiếng Trung trong cài đặt giọng nói của máy.' : 'Máy này chưa có giọng tiếng Anh. Cô thử Chrome hoặc Edge trên máy tính.');
  // [name] là tên bé: đọc mẫu bằng "Lily" / "小朋友"; Lan老师 đọc là 兰老师 để giọng Trung không đánh vần chữ cái
  const say = lang === 'zh' ? t.replace(/\[name\]/g, '小朋友').replace(/Lan老师/g, '兰老师') : t.replace(/\[name\]/g, 'Lily');
  const u = new SpeechSynthesisUtterance(say); u.voice = v; u.lang = v.lang; u.rate = 0.9;
  const tk = ++loiTok, done = () => { if (tk === loiTok) btn.classList.remove('speaking'); };   // chỉ câu mới nhất được tắt đèn
  u.onend = done; u.onerror = done;
  btn.classList.add('speaking');
  setTimeout(done, 3000 + say.length * 250);   // phòng khi trình duyệt không báo xong
  ss.speak(u);
}
try { if (window.speechSynthesis) speechSynthesis.getVoices(); } catch (e) { }   // gọi sớm để trình duyệt nạp danh sách giọng
let khenOpen = true;
try { if (localStorage.getItem('lz-khen-open') === '0') khenOpen = false; } catch (e) { }
function loiDraw(ph) {
  const D = typeof LOI_CO !== 'undefined' ? (LOI_CO[LZ_LOP] || LOI_CO[LZ_LOP.slice(0, 2)]) : null, items = D && D[ph];
  if (!items || !items.length) return;
  const spk = [];   // các câu có nút 🔊 trong hai khung này: {t, lang}
  const sb = (t, lang) => { spk.push({ t, lang }); return `<button class="spk" data-spk="${spk.length - 1}" title="Nghe giọng mẫu" aria-label="Nghe giọng mẫu">🔊</button>`; };
  const say = x => `<div class="bi">${loiLang !== 'zh' ? `<span class="en">${sb(x.en, 'en')}“${esc(x.en)}”</span>` : ''}${loiLang !== 'en' ? `<span class="zh zl">${sb(x.zh, 'zh')}${esc(x.zh)}</span><span class="py">${esc(x.py)}</span>` : ''}</div>`;
  const lb = it => it.lb || it.nt ? `<div class="lb">${it.lb ? `<b>${esc(it.lb)}</b>` : ''}${it.nt ? ` <span class="nt">${esc(it.nt)}</span>` : ''}</div>` : '';
  const row = (it, chip) => it.vi ? `<li><b>${esc(it.lb)}:</b> “${esc(it.vi)}”</li>`
    : `<li>${lb(it)}${chip ? `<div class="kh">${it.say.map(say).join('')}</div>` : it.say.map(say).join('')}</li>`;
  const sw = [['en', 'English'], ['zh', '中文 + pinyin'], ['both', 'Cả hai']].map(([k, t]) => `<button data-loi="${k}" class="${loiLang === k ? 'on' : ''}">${t}</button>`).join('');
  const kh = D.khen;
  $('#ctl').insertAdjacentHTML('beforeend', `<div class="loi-note" id="loiNote" hidden></div>
    <div class="loi-box"><div class="loi-h"><b>🗣 Cô nói</b><span class="loi-sw">${sw}</span><button class="loi-tg" id="loiTg">${loiOpen ? 'Ẩn' : 'Hiện'}</button></div>${loiOpen ? `<ul class="loi">${items.map(it => row(it)).join('')}</ul>` : ''}</div>
    ${kh && kh.length ? `<div class="loi-box"><div class="loi-h"><b>👏 Lời khen</b><span class="nt">chọn tiếng ở nút phía trên</span><button class="loi-tg" id="khenTg">${khenOpen ? 'Ẩn' : 'Hiện'}</button></div>${khenOpen ? `<ul class="loi">${kh.map(it => row(it, true)).join('')}</ul>` : ''}</div>` : ''}`);
  $$('[data-spk]').forEach(b => b.onclick = () => { const o = spk[+b.dataset.spk]; loiSpeak(o.t, o.lang, b); });
  $$('[data-loi]').forEach(b => b.onclick = () => { loiLang = b.dataset.loi; try { localStorage.setItem('lz-loi-lang', loiLang); } catch (e) { } draw(); });
  $('#loiTg').onclick = () => { loiOpen = !loiOpen; draw(); };
  const kt = $('#khenTg'); if (kt) kt.onclick = () => { khenOpen = !khenOpen; try { localStorage.setItem('lz-khen-open', khenOpen ? '1' : '0'); } catch (e) { } draw(); };
}

/* ---------- Chế độ chia sẻ lên Zoom ----------
   Cả màn hình là màn chiếu (tranh to, có tiếng, không hiện ai đúng ai sai); thanh nút ở dưới bấm hộ các nút của màn điều khiển.
   Phím tắt: → câu tiếp · ← câu trước · Space hiện đáp án · R phát lại · Esc thoát. */
let sharing = false;
function openShare() {
  TAB = 'lop'; sharing = true;
  const fr = $('#shareFr'), src = 'index.html?chieu=' + CODE + '&lop=' + LZ_LOP + '&nhung=1' + (LZ_MOCK ? '&mock=1' : '');
  if (!fr.getAttribute('src')) fr.src = src;
  $('#share').classList.remove('hide');
  draw();
  toast('Trong Zoom: Chia sẻ màn hình → chọn cửa sổ này, tích "Chia sẻ âm thanh". Bấm nút đỏ giữa màn để bật tiếng.');
}
function closeShare() { sharing = false; $('#share').classList.add('hide'); draw(); }
const BAR = [
  ['#go', '▶ Bắt đầu', 'red'], ['#sg', '▶ Phát bài hát', 'y'], ['#sgst', '⏹ Dừng video', 'ghost'], ['[data-spin="en"]', '🎡 Quay · EN', ''], ['[data-spin="zh"]', '🎡 Quay · 中文', 'red'], ['[data-spin="en|dad"]', '🎡 Ba · EN', ''], ['[data-spin="zh|dad"]', '🎡 Ba · 中文', 'red'],
  ['#pv', '◀', 'ghost'], ['#rp', '🔁 Phát lại', 'ghost'], ['#rv', '👁 Hiện đáp án', 'y'], ['#au', '⏯ Tự chạy', 'y'], ['#ag', '↺ Hỏi lại', 'ghost'],
  ['#bst', '🔨 Bắt đầu trận đập chuột', 'red'], ['#ben', '🏁 Kết thúc ngay', 'ghost'], ['#bre', '↺ Chơi lại', 'ghost'],
  ['#cna', '👂 Hiện câu tiếng kia', 'y'], ['#cnn', 'Tiếp ▶', ''], ['#cnd', '⇄ Đổi chiều', 'ghost'], ['#dgo', '👉 Cho các con chọn tranh', 'y'], ['#dsay', '◀ Đọc theo lại', 'ghost'], ['#xgo', '🧩 Cho các con xếp tranh', 'y'], ['#xback', '◀ Nghe lại truyện', 'ghost'],
  ['#pbf', '⚡ Chữ tiếp', 'y'], ['#pbv1', 'Câu tiếp ▶', ''], ['#pbi1', 'Bài tiếp ▶', ''],
  ['#vdn', '🏆 Vinh danh ▶', 'y'], ['#vdp', '◀ Bạn trước', 'ghost'], ['#op', '🎁 Mở hộp quà', 'y'], ['#an', '👂 Nghe đáp án', 'y'], ['#nx', 'Tiếp ▶', ''], ['#kq', 'Xem kết quả', 'red']];
if (typeof BAR_B !== 'undefined') BAR_B.forEach(b => BAR.push(b));   // nút thanh chia sẻ của bản khung mới
/* nhãn nút quay theo khoá (Canopy: mẹ / ba, Vòng 3: he / she) */
if (INTRO.lb) BAR.forEach(b => { if (/^\[data-spin/.test(b[0])) b[1] = '🎡 ' + (b[0].indexOf('dad') > 0 ? INTRO.lb[1] : INTRO.lb[0]) + (b[0].indexOf('zh') > 0 ? ' · 中文' : ' · EN'); });
function drawBar(st) {
  if (!sharing) return;
  const ph = PHASES.find(p => p.id === st.ph) || PHASES[0];
  let lb = ph.ic + ' ' + ph.n;
  if (st.ph === 'on') lb += ` ${(st.i || 0) + 1}/${QUIZ.length}`;
  if (st.ph === 'dtc') lb += ` ${(st.i || 0) + 1}/${DTC_N}`;
  if (st.ph === 'pb') { const p = st.pb || {}; lb += ` · ${PB.buoc[p.s || 0]}` + ((p.s || 0) === 5 ? ` ${(p.i || 0) + 1}/${PB.luyen.length}` : ''); }
  if (st.ph === 'noi') lb += ` ${(st.i || 0) + 1}/${NOI.length}`;
  if (st.ph === 'tone') lb += st.step === 'gt' ? ' · Giới thiệu' : ` ${(st.i || 0) + 1}/${TONES.length}`;
  if (st.ph === 'story') lb += ` ${(st.scene || 0) + 1}/${STORY.length}`;
  if (st.ph === 'xep') lb += ` · lượt ${((st.xep || {}).r || 0) + 1}/2`;
  const qid = (CTL[st.ph] || {}).qid ? CTL[st.ph].qid(st) : '';
  const only = (CTL[st.ph] || {}).only ? CTL[st.ph].only(st) : null;
  if (qid) { const ss = seatsIn().filter(x => !only || only.indexOf(x.id) >= 0); lb += ` · ${ss.filter(x => answerOf(room, x, qid)).length}/${ss.length} đã chọn`; }
  $('#shareBar').innerHTML = `<span class="lb">${esc(lb)}</span>` + BAR.map(([sel, t, c], j) => $('#ctl ' + sel) ? `<button class="btn ${c}" data-bar="${j}">${t}</button>` : '').join('') + `<button class="btn ghost x" id="shX">✖ Về màn điều khiển</button>`;
  $$('[data-bar]').forEach(b => b.onclick = () => { const sel = BAR[+b.dataset.bar][0], el = $('#ctl ' + sel); if (sel === '#kq') { sharing = false; $('#share').classList.add('hide'); } el && el.click(); });
  $('#shX').onclick = closeShare;
  const amOn = st.amCo !== false;
  $('#shX').insertAdjacentHTML('beforebegin', `<button class="btn ghost" id="shAm" title="Bấm để đổi">${amOn ? '🔈 Tiếng: chỉ máy cô' : '🔊 Tiếng: mọi máy'}</button>`);
  $('#shAm').onclick = () => setState({ amCo: !amOn });
}
window.lzKey = e => {
  if (!sharing) return;
  const k = { ArrowRight: '#nx', ArrowLeft: '#pv', ' ': (room.state || {}).ph === 'noi' ? '#au' : '#rv', r: '#rp', R: '#rp' }[e.key];
  if (e.key === 'Escape') return closeShare();
  if (k) { const el = $('#ctl ' + k); if (el) { e.preventDefault(); el.click(); } }
};
document.addEventListener('keydown', e => { if (!/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) window.lzKey(e); });

/* chuyển phần */
function goPhase(ph, direct) {
  const st = room.state || {};
  /* bản khung mới: các nút "Tiếp" luôn sang phần kế tiếp trong danh sách phần của bản này (bấm thẳng ở cột trái thì đi đúng phần đó) */
  if (LZ_CFG.ban === 'b' && !direct && ph !== 'hat') { const ids = PHASES.map(x => x.id), cur = ids.indexOf(st.ph); if (cur >= 0 && cur + 1 < ids.length) ph = ids[cur + 1]; }
  const p = { ph, step: 'ask', rp: 0 };
  if (!st.t0 && ph !== 'cho') p.t0 = DB.now();
  if (ph === 'on' || ph === 'tone' || ph === 'noi') p.i = 0;
  if (ph === 'tone') p.step = 'gt';
  if (ph === 'dtc') { p.i = 0; p.step = 'say'; }
  if (ph === 'pb') { p.pb = { s: 0, i: 0, v: 0, f: 0 }; p.run = (st.run || 0) + 1; }
  if (ph === 'noi') p.auto = false;
  if (ph === 'story') { p.scene = 0; p.l = 'both'; }
  if (ph === 'badge') p.vinh = -1;
  if (ph === 'cn') { const s0 = seatsIn()[0]; p.cn = { t: 0, j: 0, ans: false, from: 'en', seat: s0 ? s0.id : null }; }
  if (ph === 'xep') { p.xep = { r: 0, step: 'nghe', sc: 0 }; p.run = (st.run || 0) + 1; }
  if (ph === 'gift') p.gift = { k: 0, open: false, ans: false, seat: pickRandom('pd') || null };
  if (ph === 'boss') { const b = st.boss || {}; p.boss = { run: b.t0 ? (b.run || 0) : (b.run || 0), dur: b.dur || 120000 }; }
  if (ph === 'lop') { const turns = lopTurns(onlineSeats()); p.lturns = turns; p.run = (st.run || 0) + 1; Object.assign(p, lopPatch(turns, 0, p.run)); }
  if (ph === 'pair') { const turns = pairTurns(onlineSeats()); p.turns = turns; p.run = (st.run || 0) + 1; Object.assign(p, pairPatch(turns, 0, p.run)); }
  if (typeof PH_INIT !== 'undefined' && PH_INIT[ph]) Object.assign(p, PH_INIT[ph](st));   // phần riêng của bản khung mới (lz-co-b.js)
  setState(p);
}
/* bé đang có mặt: máy bé đang trực tuyến, hoặc chỗ cô tạo cho bé chỉ có 1 máy (cô bấm hộ) */
function lopPatch(turns, n, run) {
  const t = turns[n]; if (!t) return {};
  const o = { lop: Object.assign({ n }, t), step: 'ask', rp: 0 };
  o['llog/' + n + '_' + run] = t;
  return o;
}
function onlineSeats() { const s = seatsIn(); const on = s.filter(x => x.on || (/^t_/.test(x.id) && x.ids.length < 2)); return on.length >= 2 ? on : s; }
function pairPatch(turns, n, run) {
  const t = turns[n]; if (!t) return {};
  const o = { pair: Object.assign({ n }, t), step: 'ask', rp: 0 };
  o['plog/' + n + '_' + run] = t;
  return o;
}
/* chọn ngẫu nhiên một bé chưa được chọn ở phần này (vòng quay, phiên dịch nhí) */
function pickRandom(kind) {
  const s = onlineSeats(); if (!s.length) return '';
  const marks = room.marks || {};
  const done = kind === 'pd' ? (id => marks[id] && marks[id].pd) : (id => marks[id] && marks[id].intro);
  const fresh = s.filter(x => !done(x.id));
  const pool = fresh.length ? fresh : s;
  return pool[Math.floor(Math.random() * pool.length)].id;
}

/* ======================= điều khiển từng phần ======================= */
const pv = (src, ok) => `<img src="${src}" class="${ok ? 'ans' : ''}" alt="">`;
const CTL = {
  cho: {
    html: st => `<h2>🚪 Chờ vào lớp</h2>
      <p>Đọc mã phòng <span class="code-big">${CODE}</span> cho ba mẹ, hoặc dán link vào khung chat Zoom (nút <b>Chép link cho ba mẹ</b>).</p>
      <p class="tip">Bé chỉ có 1 máy: con xem màn chiếu cô chia sẻ, giơ ngón tay 1-2-3, cô bấm hộ ở cột bên phải. Cô thêm bé ở thẻ <b>Thêm bé</b> (dán danh sách người tham gia Zoom).</p>
      <label class="toggle"><input type="checkbox" id="dy" ${st.duyet ? 'checked' : ''}> Cô duyệt từng bé tự vào bằng mã phòng</label>
      <label class="toggle" style="margin-top:8px"><input type="checkbox" id="amco" ${st.amCo !== false ? 'checked' : ''}> Tiếng chỉ phát ở máy cô (màn chiếu cô chia sẻ). Máy các con im lặng, trừ tiếng mẫu bí mật của bạn đang nói.</label>
      <div class="ctl"><button class="btn red" id="go">▶ Bắt đầu: Hát chào</button></div>`,
    bind() { $('#dy').onchange = e => setState({ duyet: e.target.checked }); $('#amco').onchange = e => setState({ amCo: e.target.checked }); $('#go').onclick = () => goPhase('hat'); }
  },
  hat: {
    html: st => {
      const sg = st.song || {};
      return `<h2>🎵 Hát chào: ${esc(SONG.ten)}</h2>
        <div class="tip"><b>Cô Hươu giới thiệu</b> (cô đọc):<ol style="margin:6px 0 0 18px;padding:0">${SONG.gioiThieu.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
        ${songLyrics(false)}
        <div class="ctl">${sg.on ? '<button class="btn ghost" id="sgst">⏹ Dừng video</button><button class="btn y" id="sg">🔁 Hát lại từ đầu</button>' : '<button class="btn y" id="sg">▶ Phát bài hát</button>'}
          <button class="btn" id="nx">Tiếp: Chào bạn mới ▶</button></div>
        <p class="tip">Video phát trên <b>màn chiếu</b> (máy chia sẻ Zoom, nhớ tích "Chia sẻ âm thanh"). Máy các con chỉ hiện lời bài hát. Hát xong cô nói: <b>${esc(SONG.sauBai)}</b><br>
          Video không chạy? Trên máy chiếu bấm vào khung video, hoặc mở <a href="https://www.youtube.com/watch?v=${SONG.id}" target="_blank" rel="noopener">bài hát trên YouTube</a> rồi chia sẻ cửa sổ đó.</p>`;
    },
    bind(st) {
      const sg = st.song || {};
      $('#sg').onclick = () => setState({ song: { on: true, n: (sg.n || 0) + 1 } });
      $('#sgst') && ($('#sgst').onclick = () => setState({ song: { on: false, n: sg.n || 0 } }));
      $('#nx').onclick = () => { setState({ song: { on: false, n: sg.n || 0 } }); goPhase('intro'); };
    }
  },
  intro: {
    html: st => {
      const sp = st.spin || {}, s = seatsIn().find(x => x.id === sp.seat);
      const D = INTRO.dad, LB = INTRO.lb || ['Hỏi mẹ', 'Hỏi ba'], VE = INTRO.ve || ['hỏi về mẹ', 'hỏi về ba'], qa = I => `Cả lớp ${INTRO.chao ? 'nói' : 'hỏi'} <b>${esc(I.ask.en.t)}</b> / <b class="zh">${esc(I.ask.zh.t)}</b>, bạn trả lời <b>${esc(I.model.en.t)}</b> / <b class="zh">${esc(I.model.zh.t)}</b>`;
      return `<h2>🎡 Chào bạn mới</h2><p>Cô quay vòng chọn bạn. ${D ? LB[0] + ': ' + qa(INTRO) + '.<br>' + LB[1] + ': ' + qa(D) + '.' : qa(INTRO)}</p>${INTRO.tip ? `<p class="tip">${INTRO.tip}</p>` : ''}
      <div class="ctl"><button class="btn" data-spin="en">🎡 ${D ? LB[0] : 'Quay'} · tiếng Anh</button><button class="btn red" data-spin="zh">🎡 ${D ? LB[0] : 'Quay'} · tiếng Trung</button></div>
      ${D ? `<div class="ctl"><button class="btn" data-spin="en|dad">🎡 ${LB[1]} · tiếng Anh</button><button class="btn red" data-spin="zh|dad">🎡 ${LB[1]} · tiếng Trung</button></div>` : ''}
      ${s ? `<div class="tip">Vừa chọn: <b>${esc(s.kid)}</b> (${D ? (sp.q === 'dad' ? VE[1] : VE[0]) + ', ' : ''}${sp.l === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}). Chấm ở cột bên phải: <b>EN</b>/<b>ZH</b> = con nói được, bấm lần nữa = nói cùng cô.</div>` : ''}
      <p class="small">Bấm 🎯 cạnh tên bé để chọn đúng bạn đó.</p>
      <div class="ctl"><button class="btn ghost" id="nx">Tiếp: Nói theo cô ▶</button></div>`;
    },
    bind(st) {
      $$('[data-spin]').forEach(b => b.onclick = () => spin(pickRandom('intro'), b.dataset.spin));
      $('#nx').onclick = () => goPhase('noi');
    },
    kid(s, st) {
      const m = ((room.marks || {})[s.id] || {}).intro || {};
      const lv = v => v === 2 ? ' on' : v === 1 ? ' on y' : '';
      return `<button class="ic-btn" title="Chọn bạn này" data-pick="${s.id}">🎯</button>
        <button class="mk${lv(m.en)}" data-intro="${s.id}|en">EN ${m.en === 2 ? '✓' : m.en === 1 ? '~' : ''}</button>
        <button class="mk${lv(m.zh)}" data-intro="${s.id}|zh">ZH ${m.zh === 2 ? '✓' : m.zh === 1 ? '~' : ''}</button>`;
    },
    kbind(st) {
      $$('[data-pick]').forEach(b => b.onclick = () => spin(b.dataset.pick, ((st.spin || {}).l || 'en') + ((st.spin || {}).q === 'dad' ? '|dad' : '')));
      $$('[data-intro]').forEach(b => b.onclick = () => {
        const [id, l] = b.dataset.intro.split('|'), cur = ((((room.marks || {})[id] || {}).intro) || {})[l] || 0;
        mark(id, 'intro/' + l, cur === 2 ? 1 : cur === 1 ? null : 2);
      });
    }
  },
  noi: {
    html: st => {
      const N = NOI.length, i = Math.min(N - 1, st.i || 0), it = NOI[i], od = st.od === 'zh' ? 'zh' : 'en', w = W[it.k] || {};
      const grp = Object.keys(NOI_GRP).filter(g => NOI.some(x => x.g === g));
      return `<h2>🗣️ Nói theo cô · ${i + 1}/${N}</h2>
        <p>Cô Hươu đọc mẫu trên màn chiếu, mỗi tiếng xong có tiếng “tách” và khoảng lặng để <b>cả lớp nói theo</b> (cô bật mic cho các con nói cùng lúc, hoặc mời từng bạn). Đi từ từ → cụm → câu, rồi mới sang Ôn nhanh chạm tranh.</p>
        <div class="prev"><img src="${pic(it.k, 2)}" class="ans" alt=""><div><span class="flag doc">${NOI_GRP[it.g]}</span>
          <div class="bigtxt">${esc(txt(it.k, 'en'))}</div><div class="bigtxt zh" style="color:var(--red)">${esc(txt(it.k, 'zh'))}</div>${w.py ? `<div class="small">${esc(w.py)}</div>` : ''}</div></div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Trước</button><button class="btn ghost" id="rp">🔁 Đọc lại</button>
          <button class="btn ${st.auto ? 'red' : 'y'}" id="au">${st.auto ? '⏸ Dừng tự chạy' : '▶ Tự chạy'}</button>
          <button class="btn" id="nx">${i + 1 < N ? 'Tiếp ▶' : PB ? 'Sang ' + esc(PB.ten) + ' ▶' : 'Sang Ôn nhanh ▶'}</button></div>
        <div class="ctl">${grp.map(g => `<button class="btn ghost sm" data-g="${g}">${NOI_GRP[g]} (${NOI.filter(x => x.g === g).length})</button>`).join('')}
          <button class="btn ghost sm" id="od">Đọc trước: ${od === 'zh' ? '中文' : 'English'} ⇄</button></div>
        <p class="tip"><b>Tự chạy</b>: web tự sang câu sau khi các con nói theo xong; đến câu cuối thì dừng. Không chấm, không sửa lỗi riêng: bạn chưa nói được thì cả lớp nói lại cùng cô (bấm Đọc lại).</p>`;
    },
    bind(st) {
      const N = NOI.length, i = st.i || 0;
      $('#pv').onclick = () => i > 0 && setState({ i: i - 1, rp: 0 });
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#nx').onclick = () => i + 1 < N ? setState({ i: i + 1, rp: 0 }) : goPhase(PB ? 'pb' : 'on');
      $('#au').onclick = () => setState({ auto: !st.auto, rp: (st.rp || 0) + (st.auto ? 0 : 1) });
      $('#od').onclick = () => setState({ od: st.od === 'zh' ? 'en' : 'zh', rp: (st.rp || 0) + 1 });
      $$('[data-g]').forEach(b => b.onclick = () => setState({ i: NOI.findIndex(x => x.g === b.dataset.g), rp: 0 }));
      noiAuto(st);
    }
  },
  on: {
    html: st => {
      const i = st.i || 0, q = QUIZ[i], rv = st.step === 'rv', a = quizAns(q);
      return `<h2>⚡ Ôn nhanh · câu ${i + 1}/${QUIZ.length}</h2>
        <p><span class="flag ${quizLang(q)}">${{ en: 'English', zh: '中文', doc: q.nghe ? 'Nghe và nhìn chữ' : 'Nhìn chữ' }[quizLang(q)]}</span> <span class="bigtxt ${q.l === 'zh' ? 'zh' : ''}">${esc(q.l === 'doc' ? q.chu : txt(q.k, q.l))}</span></p>
        <div class="prev">${quizPics(q).map((s, c) => pv(s, c === a)).join('')}<button class="btn ghost sm" id="lp">🔊 Nghe trên máy cô</button></div>
        ${qButtons(st, i, QUIZ.length, rv)}
        <p class="tip">Mỗi câu đúng làm đầy thanh năng lượng chung. Bé chưa đúng thì cả lớp nghe lại, không sửa lỗi riêng.</p>`;
    },
    bind(st) { qBind(st, QUIZ.length, 'tone'); $('#lp').onclick = () => SND.play([quizAudio(QUIZ[st.i || 0])]); },
    qid: st => `on_${st.i || 0}_${st.run || 0}`, opts: 3
  },
  tone: {
    html: st => {
      if (st.step === 'gt') return `<h2>✈️ Máy bay thanh điệu · Giới thiệu</h2>
        <p>Màn chiếu đang hiện <b>4 đường bay</b> bay mẫu liên tục: 1 bay ngang (ā), 2 bay lên (á), 3 lượn xuống rồi lên (ǎ), 4 lao xuống (à). Chưa có câu hỏi, các con chưa chọn gì.</p>
        <p>Cô giới thiệu hoạt động, cho cả lớp đưa tay bay theo từng đường. Sẵn sàng thì bấm <b>Bắt đầu câu 1</b>.</p>
        ${TONE_TIP ? `<p class="tip">${TONE_TIP}</p>` : ''}
        <div class="ctl"><button class="btn" id="nx">▶ Bắt đầu câu 1</button></div>`;
      const i = st.i || 0, x = TONES[i], rv = st.step === 'rv';
      return `<h2>✈️ Máy bay thanh điệu · ${i + 1}/${TONES.length}</h2>
        <p><span class="bigtxt zh">${toneChar(x)}</span> <span class="bigtxt" style="color:var(--red)">${x.py}</span> · ${x.o ? 'đường bay ' + x.t + ': ' : 'thanh ' + x.t + ' – '}${TONE_NAME[toneOpt(x, x.t)]}</p>
        ${toneAudio(x) ? '' : '<p class="tip">Chữ này chưa có file giọng riêng: <b>cô đọc trên Zoom</b>.</p>'}
        ${TONE_TIP ? `<p class="tip">${TONE_TIP}</p>` : ''}
        ${qButtons(st, i, TONES.length, rv)}
        <label class="toggle"><input type="checkbox" id="tayOn" ${st.tayOn !== false ? 'checked' : ''}> ✋ Cho các con <b>bay bằng tay</b> trước camera (máy bé nhận đường tay bay, chọn đường bay giống nhất). Con vẫn chạm được.</label>
        <p class="tip">Sau khi hiện đáp án: cả lớp đưa tay bay theo, nói theo. Cô chấm từng bé ở cột phải: <b>Chuẩn</b> / <b>Gần</b> / <b>Luyện</b>. Bé 1 máy: bấm hộ số đường bay 1–4.</p>`;
    },
    bind(st) {
      if (st.step === 'gt') { $('#nx').onclick = () => setState({ i: 0, step: 'ask', rp: 0 }); return; }
      qBind(st, TONES.length, 'dtc'); $('#tayOn').onchange = e => setState({ tayOn: e.target.checked });
      if (!(st.i || 0)) $('#pv').onclick = () => setState({ step: 'gt', rp: 0 });   /* câu 1: ◀ về slide giới thiệu */
    },
    qid: st => st.step === 'gt' ? '' : `tone_${st.i || 0}_${st.run || 0}`, opts: 4,
    kid(s, st) {
      if (st.step === 'gt') return '';
      const v = ((((room.marks || {})[s.id] || {}).tone) || {})[st.i || 0];
      return [[2, 'Chuẩn', ''], [1, 'Gần', ' y'], [0, 'Luyện', ' o']].map(([n, t, c]) => `<button class="mk${v === n ? ' on' + c : ''}" data-tone="${s.id}|${n}">${t}</button>`).join('');
    },
    kbind(st) { $$('[data-tone]').forEach(b => b.onclick = () => { const [id, n] = b.dataset.tone.split('|'); const cur = ((((room.marks || {})[id] || {}).tone) || {})[st.i || 0]; mark(id, 'tone/' + (st.i || 0), cur === +n ? null : +n); }); }
  },
  cn: {
    html: st => {
      const c = st.cn || {}, sets = cnSets(), t = c.t || 0, set = sets[t % sets.length], d = cnDir(c), j = Math.min(set.lines.length - 1, c.j || 0), seats = seatsIn();
      const kid = seats.find(x => x.id === c.seat), last = j + 1 >= set.lines.length, v = kid ? ((((room.marks || {})[kid.id] || {}).cn || {})[t + '_' + j]) : undefined;
      return `<h2>🔁 Cô nói, con nói tiếng kia · lượt ${t + 1}/${cnTurns(seats)}</h2>
        <p>Bạn nói: <select id="cnk">${seats.map(x => `<option value="${x.id}" ${x.id === c.seat ? 'selected' : ''}>${esc(x.kid)}</option>`).join('')}</select>
          · Chiều: <b>cô ${d.from === 'zh' ? '中文' : 'EN'} → con ${d.to === 'zh' ? '中文' : 'EN'}</b> <button class="btn ghost sm" id="cnd">⇄ Đổi chiều</button></p>
        <div class="prev"><img src="${set.img}" class="ans" alt="" style="width:150px;height:auto"><div>${set.lines.map((x, k) => `<div style="${k === j ? 'font-weight:800' : 'opacity:.6'}">${k + 1}. ${esc(x.en)} · <span class="zh" style="color:var(--red)">${esc(x.zh)}</span>${x.py ? ` <small>${esc(x.py)}</small>` : ''}</div>`).join('')}</div></div>
        <div class="ctl"><button class="btn ghost" id="cnp">◀ Câu trước</button><button class="btn ghost" id="rp">🔁 Phát lại (màn chiếu)</button><button class="btn ghost" id="cnl">🔊 Nghe trên máy cô</button>
          ${c.ans ? '' : `<button class="btn y" id="cna">👂 Hiện câu ${d.to === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}</button>`}
          <button class="btn" id="cnn">${!last ? 'Câu tiếp ▶' : t + 1 < cnTurns(seats) ? (seats.length > 1 ? 'Bạn tiếp ▶' : 'Lượt tiếp ▶') : 'Tiếp: Huy hiệu ▶'}</button></div>
        ${kid ? `<p>Chấm câu ${j + 1} của <b>${esc(kid.kid)}</b>: ${[[2, 'Tự nói'], [1, 'Nói cùng cô'], [0, 'Chưa']].map(([n, x]) => `<button class="mk${v === n ? ' on' + (n === 1 ? ' y' : n === 0 ? ' o' : '') : ''}" data-cn="${n}">${x}</button>`).join(' ')} <span class="small">(Tự nói / Nói cùng cô = +1 🎤)</span></p>` : ''}
        <p class="tip">Mỗi bạn một tranh và 2–3 câu mẫu; lớp ít bạn thì các bạn xoay vòng, luôn có ít nhất ${CN_MIN_TURNS} lượt. Cô Hươu nói câu bằng ${d.from === 'zh' ? 'tiếng Trung' : 'tiếng Anh'} trên màn chiếu, bạn nói lại bằng ${d.to === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}; cô bấm <b>Hiện câu</b> để cả lớp nghe câu đúng và nói theo. Lượt sau tự đổi chiều. Bạn chưa nói được thì cô nói cùng con, không sửa lỗi riêng.</p>`;
    },
    bind(st) {
      const c = st.cn || {}, sets = cnSets(), t = c.t || 0, set = sets[t % sets.length], j = c.j || 0, seats = seatsIn();
      const set_ = o => setState({ cn: Object.assign({}, c, o), rp: 0 });
      $('#cnk').onchange = e => set_({ seat: e.target.value, j: 0, ans: false });
      $('#cnd').onclick = () => set_({ from: cnDir(c).to, ans: false });
      $('#cnp').onclick = () => j > 0 && set_({ j: j - 1, ans: false });
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#cnl').onclick = () => { const L = set.lines[j], d = cnDir(c); SND.play([d.from === 'zh' ? L.za : L.ea, 1200, d.to === 'zh' ? L.za : L.ea]); };
      $('#cna') && ($('#cna').onclick = () => set_({ ans: true }));
      $('#cnn').onclick = () => {
        if (j + 1 < set.lines.length) return set_({ j: j + 1, ans: false });
        if (t + 1 >= cnTurns(seats)) return goPhase('badge');
        const i = seats.findIndex(x => x.id === c.seat), nx = seats[(i + 1) % seats.length];
        set_({ t: t + 1, j: 0, ans: false, seat: nx ? nx.id : null, from: cnDir(c).to });
      };
      $$('[data-cn]').forEach(b => b.onclick = () => { if (!c.seat) return; const cur = ((((room.marks || {})[c.seat] || {}).cn) || {})[t + '_' + j]; mark(c.seat, 'cn/' + t + '_' + j, cur === +b.dataset.cn ? null : +b.dataset.cn); });
    }
  },
  pb: {
    html: st => {
      const p = st.pb || {}, s = p.s || 0, A = PB.a, Bq = PB.b, rv = st.step === 'rv';
      const tabs = `<div class="ctl">${PB.buoc.map((b, j) => `<button class="btn ${j === s ? 'red' : 'ghost'} sm" data-pbs="${j}">${j + 1}. ${esc(b)}</button>`).join('')}</div>`;
      const loi = keys => `<div class="tip">🦌 <b>Lời cô Hươu</b> (${keys.every(k => hd(PB.loi[k])) ? 'màn chiếu tự đọc' : coGiongMayVi() ? '<b>tạm đọc bằng giọng máy</b> để duyệt nội dung, sẽ thay giọng cô Hươu sau' : '<b>máy này không có giọng tiếng Việt: cô đọc trên Zoom</b> (Chrome/Edge trên máy tính thường có sẵn)'}): ${keys.map(k => '“' + esc(PB.loi[k]) + '”').join(' ')}</div>`;
      let body = '';
      if (s === 0) body = `<p>Màn chiếu hiện ${A.chu} (he) và ${Bq.chu} (she), phát tiếng <b>tā</b> của cả hai: các con nhận ra hai chữ đọc giống hệt nhau, nên phải <b>nhìn chữ</b>.</p>${loi(['nghe1', 'nghe2'])}`;
      if (s === 1 || s === 2) { const x = s === 1 ? A : Bq; body = `<div class="prev">${pbEq(x)}</div><p>Bộ <b class="zh">${x.bo}</b> bên trái: ${esc(x.nghia)}. Phần bên phải <b class="zh">${x.ben}</b> giống nhau ở cả hai chữ. Động tác: <b>${esc(x.dongtac)}</b>. Cả lớp làm theo và nói <b class="zh">${x.chu}</b> – <b>${x.g}</b>.</p>${loi(s === 1 ? ['chuA', 'tayA'] : ['chuB', 'tayB'])}`; }
      if (s === 3) { const f = p.f || 0; body = `<p>Cô bấm <b>⚡ Chữ tiếp</b>: màn chiếu hiện thật to ${A.chu} hoặc ${Bq.chu} (có tiếng tā). Các con làm động tác theo chữ: ${A.chu} <b>${esc(A.dongtac)}</b>, ${Bq.chu} <b>${esc(Bq.dongtac)}</b>. Cô nói "he!" / "she!" cùng các con. Không chấm.</p>
        <div class="ctl"><button class="btn y" id="pbf">⚡ Chữ tiếp (${f}/${PB.flash.length})</button>${f ? '<button class="btn ghost" id="pbf0">↺ Về hai chữ</button>' : ''}</div>${f ? '' : loi(['tpr'])}`; }
      if (s === 4) { const v = Math.min(PB.vd.length - 1, p.v || 0), it = PB.vd[v]; body = `<div class="prev"><img src="${it.img}" class="ans" alt=""><div><div class="bigtxt">${esc(it.en)}</div><div class="bigtxt zh">${pbColor(it.zh)}</div><div class="small">${esc(it.py)}</div></div></div>
        <p>Câu ${v + 1}/${PB.vd.length}. Cô Hươu đọc tiếng Anh rồi tiếng Trung, có khoảng lặng để cả lớp nói theo. Cô chỉ vào chữ ${it.g === 'he' ? A.chu : Bq.chu} và hỏi lại: "he hay she?".</p>
        <div class="ctl"><button class="btn ghost" id="pbv0">◀ Câu trước</button><button class="btn" id="pbv1">Câu tiếp ▶</button></div>${v === 0 ? loi(['vd']) : ''}`; }
      if (s === 5) { const i = Math.min(PB.luyen.length - 1, p.i || 0), it = PB.luyen[i];
        body = `<div class="prev"><img src="${it.img}" alt=""><div><div class="bigtxt zh">${pbColor(it.zh)}</div><div class="small">${esc(it.py)} · ${esc(it.en)}</div><div>Đáp án: <b class="bigtxt ${it.g === 'he' ? 'pb-he' : 'pb-she'}">${it.g === 'he' ? A.chu : Bq.chu}</b></div></div></div>
        <p>Bài ${i + 1}/${PB.luyen.length}: màn chiếu phát câu tiếng Trung (nghe đều là tā), các con nhìn tranh rồi chạm chữ <b>${A.chu}</b> hoặc <b>${Bq.chu}</b>${i < (PB.goiY || 0) ? ' (bài đầu có hình bộ chữ gợi ý)' : ''}. Hiện đáp án: màn chiếu đọc câu tiếng Anh rồi tiếng Trung, cả lớp nói lại.</p>
        <div class="ctl"><button class="btn ghost" id="pbi0">◀ Bài trước</button><button class="btn ghost" id="rp">🔁 Phát lại</button><button class="btn ghost" id="lp">🔊 Nghe trên máy cô</button>
          ${rvBtns(rv, '↺ Hỏi lại')}
          <button class="btn" id="pbi1">${i + 1 < PB.luyen.length ? 'Bài tiếp ▶' : 'Tiếp: Ôn nhanh ▶'}</button></div>${i === 0 ? loi(['luyen']) : ''}
        <p class="small">Bé 1 máy: giơ 1 ngón tay là ${A.chu}, 2 ngón là ${Bq.chu}; cô bấm hộ <b>1</b> / <b>2</b> ở cột phải.</p>`; }
      return `<h2>🔍 ${esc(PB.ten)} · ${s + 1}/${PB.buoc.length} ${esc(PB.buoc[s])}</h2>${tabs}${body}
        <div class="ctl"><button class="btn ghost" id="pv">◀ Bước trước</button>${s === 5 ? '' : '<button class="btn ghost" id="rp">🔁 Phát lại</button>'}<button class="btn" id="nx">${s + 1 < PB.buoc.length ? 'Bước tiếp ▶' : 'Tiếp: Ôn nhanh ▶'}</button></div>
        <p class="tip">Mục tiêu: hai chữ đọc giống nhau (<b>tā</b>) nên con nhìn <b>bộ bên trái</b>: <b class="zh">${A.bo}</b> người – he, <b class="zh">${Bq.bo}</b> nữ – she. Không sửa lỗi riêng: bạn chọn chưa đúng thì cả lớp cùng nhìn lại bộ chữ.</p>`;
    },
    bind(st) {
      const p = st.pb || {}, s = p.s || 0, set_ = o => setState({ pb: Object.assign({}, p, o), rp: 0, step: 'ask' });
      $$('[data-pbs]').forEach(b => b.onclick = () => set_({ s: +b.dataset.pbs }));
      $('#pv').onclick = () => s > 0 && set_({ s: s - 1 });
      $('#nx').onclick = () => s + 1 < PB.buoc.length ? set_({ s: s + 1 }) : goPhase('on');
      $('#rp') && ($('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 }));
      $('#pbf') && ($('#pbf').onclick = () => set_({ f: (p.f || 0) % PB.flash.length + 1 }));
      $('#pbf0') && ($('#pbf0').onclick = () => set_({ f: 0 }));
      const v = p.v || 0, i = p.i || 0;
      $('#pbv0') && ($('#pbv0').onclick = () => v > 0 && set_({ v: v - 1 }));
      $('#pbv1') && ($('#pbv1').onclick = () => v + 1 < PB.vd.length ? set_({ v: v + 1 }) : set_({ s: 5, i: 0 }));
      $('#pbi0') && ($('#pbi0').onclick = () => i > 0 && set_({ i: i - 1 }));
      $('#pbi1') && ($('#pbi1').onclick = () => i + 1 < PB.luyen.length ? set_({ i: i + 1 }) : goPhase('on'));
      $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' })); bindRh();
      $('#ag') && ($('#ag').onclick = () => setState({ step: 'ask', run: (st.run || 0) + 1, rp: 0 }));
      $('#lp') && ($('#lp').onclick = () => { const it = PB.luyen[i]; SND.play([it.za]); });
    },
    qid: st => ((st.pb || {}).s || 0) === 5 ? `pb_${(st.pb || {}).i || 0}_${st.run || 0}` : '', opts: 2
  },
  dtc: {
    html: st => {
      const i = st.i || 0, it = dtcItem(i), step = st.step || 'say', rv = step === 'rv', l = it.l, w = W[it.k] || {};
      return `<h2>📖 Đọc theo cô · ${i + 1}/${DTC_N} · ${step === 'say' ? 'đọc theo' : 'chọn tranh'}</h2>
        <div class="prev"><img src="${pic(it.k, 2)}" alt=""><div><div class="bigtxt">${esc(txt(it.k, 'en'))}</div><div class="bigtxt zh" style="color:var(--red)">${esc(txt(it.k, 'zh'))}</div>${w.py ? `<div class="small">${esc(w.py)}</div>` : ''}</div></div>
        ${step === 'say' ? `<p>Cô Hươu đọc tiếng Anh rồi tiếng Trung, sau mỗi tiếng có khoảng lặng để <b>cả lớp đọc theo</b> (cô bật mic cho các con, hoặc mời từng bạn; bạn đọc tốt cô bấm 🎤).</p>
          <div class="ctl"><button class="btn ghost" id="pv">◀ Trước</button><button class="btn ghost" id="rp">🔁 Đọc lại (màn chiếu)</button><button class="btn ghost" id="dlp">🔊 Nghe mẫu trên máy cô</button><button class="btn y" id="dgo">👉 Cho các con chọn tranh</button></div>`
          : `<p>Cô Hươu đọc lại bằng <span class="flag ${l}">${l === 'zh' ? '中文' : 'English'}</span>, các con chạm 1 trong 3 tranh trên máy mình (bé 1 máy: giơ ngón tay, cô bấm hộ).</p>
          <div class="prev">${it.o.map((k, c) => pv(pic(k, 3), k === it.k)).join('')}</div>
          <div class="ctl"><button class="btn ghost" id="dsay">◀ Đọc theo lại</button><button class="btn ghost" id="rp">🔁 Phát lại (màn chiếu)</button><button class="btn ghost" id="dlp">🔊 Nghe trên máy cô</button>
            ${rvBtns(rv, '↺ Hỏi lại')}
            <button class="btn" id="nx">${i + 1 < DTC_N ? 'Lượt tiếp ▶' : 'Tiếp: Đập chuột ▶'}</button></div>`}
        <p class="tip">Mỗi lượt: đọc theo trước, rồi chọn tranh để kiểm tra con nghe hiểu. Câu chọn tranh luân phiên tiếng Anh / tiếng Trung.<br>Giọng cô Hươu tự phát trên <b>màn chiếu</b> (máy chia sẻ Zoom, đã bấm "Bắt đầu chiếu", không tắt tiếng). Nút <b>🔊 Nghe trên máy cô</b> để cô nghe ngay trên máy này.</p>`;
    },
    bind(st) {
      const i = st.i || 0;
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#pv') && ($('#pv').onclick = () => i > 0 && setState({ i: i - 1, step: 'ask', rp: 0 }));
      $('#dgo') && ($('#dgo').onclick = () => setState({ step: 'ask', rp: 0 }));
      $('#dlp').onclick = () => { const it = dtcItem(i); SND.play((st.step || 'say') === 'say' ? [aud(it.k, 'en'), 1500, aud(it.k, 'zh')] : [aud(it.k, it.l)]); };
      $('#dsay') && ($('#dsay').onclick = () => setState({ step: 'say', rp: (st.rp || 0) + 1 }));
      $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' })); bindRh();
      $('#ag') && ($('#ag').onclick = () => setState({ step: 'ask', run: (st.run || 0) + 1, rp: 0 }));
      $('#nx') && ($('#nx').onclick = () => i + 1 < DTC_N ? setState({ i: i + 1, step: 'say', rp: 0 }) : goPhase('boss'));
    },
    qid: st => (st.step || 'say') === 'say' ? '' : `dtc_${st.i || 0}_${st.run || 0}`, opts: 3
  },
  pair: {
    html: st => {
      const p = st.pair || {}, turns = st.turns || [], it = PAIR_POOL[p.k || 0], s = seatsAll(), nm = id => id === 'co' ? 'Cô' : ((s.find(x => x.id === id) || {}).kid || '…');
      if (!turns.length) return `<h2>🤝 Trò chơi đôi bạn</h2><p>Cần ít nhất 1 bé trong lớp.</p><div class="ctl"><button class="btn" id="re">Ghép đôi</button></div>`;
      const rv = st.step === 'rv', l = p.l === 'zh' ? 'zh' : 'en';
      return `<h2>🤝 Trò chơi đôi bạn · lượt ${(p.n || 0) + 1}/${turns.length}</h2>
        <p><b>${esc(nm(p.a))}</b> nói 🗣️ → <b>${esc(nm(p.b))}</b> nghe và chạm · <span class="flag ${l}">${l === 'zh' ? '中文' : 'English'}</span> <span class="bigtxt ${l}">${esc(txt(it.k, l))}</span></p>
        <div class="prev">${it.o.map((k, c) => pv(pic(k, 3), k === it.k)).join('')}</div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Lượt trước</button>
          ${rv ? '' : '<button class="btn y" id="rv">👁 Hiện đáp án</button>'}
          <button class="btn" id="nx">${(p.n || 0) + 1 < turns.length ? 'Lượt tiếp ▶' : 'Tiếp: Cô giáo nhỏ ▶'}</button>
          <button class="btn ghost" id="lg">Đổi sang ${l === 'zh' ? 'tiếng Anh' : 'tiếng Trung'}</button>
          <button class="btn ghost" id="re">🔀 Ghép đôi lại</button></div>
        <p class="small">Thứ tự: ${turns.map((t, j) => `<span style="${j === p.n ? 'font-weight:800;color:var(--red)' : ''}">${esc(nm(t.a))}→${esc(nm(t.b))}</span>`).join(' · ')}</p>
        <p class="tip">Bạn nói thấy tranh trên máy mình; bạn nghe chọn 1 trong 3 tranh. Các bạn khác cũng đoán cho vui (không tính vào kết quả đôi bạn). Bé lẻ sẽ chơi với cô. Bạn nói chỉ có 1 máy: cô nhắn riêng tranh hoặc gợi ý cho con; bạn nghe chỉ có 1 máy: con giơ ngón tay, cô bấm hộ.</p>`;
    },
    bind(st) {
      const turns = st.turns || [], n = (st.pair || {}).n || 0, run = st.run || 0;
      const go = k => setState(pairPatch(turns, k, run));
      $('#re') && ($('#re').onclick = () => { const t = pairTurns(onlineSeats()), r = run + 1; setState(Object.assign({ turns: t, run: r }, pairPatch(t, 0, r))); });
      if (!turns.length) return;
      $('#pv').onclick = () => n > 0 && go(n - 1);
      $('#nx').onclick = () => n + 1 < turns.length ? go(n + 1) : goPhase('lop');
      $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' }));
      $('#lg').onclick = () => { const t = Object.assign({}, turns[n], { l: (st.pair || {}).l === 'zh' ? 'en' : 'zh' }); const tt = turns.slice(); tt[n] = t; setState(Object.assign({ turns: tt }, pairPatch(tt, n, run))); };
    },
    qid: st => `pair_${(st.pair || {}).n || 0}_${st.run || 0}`, opts: 3,
    only: st => [(st.pair || {}).b]
  },
  lop: {
    html: st => {
      const p = st.lop || {}, turns = st.lturns || [], it = PAIR_POOL[p.k || 0], s = seatsAll(), nm = id => (s.find(x => x.id === id) || {}).kid || '…';
      if (!turns.length) return `<h2>📣 Cô giáo nhỏ</h2><p>Cần ít nhất 1 bé trong lớp.</p><div class="ctl"><button class="btn" id="re">Xếp lượt</button></div>`;
      const rv = st.step === 'rv', l = p.l === 'zh' ? 'zh' : 'en', to = l === 'zh' ? 'en' : 'zh';
      return `<h2>📣 Cô giáo nhỏ (cả lớp) · lượt ${(p.n || 0) + 1}/${turns.length}</h2>
        <p><b>${esc(nm(p.a))}</b> nói cho cả lớp 🗣️ <span class="flag ${l}">${l === 'zh' ? '中文' : 'English'}</span> <span class="bigtxt ${l}">${esc(txt(it.k, l))}</span>
          → cả lớp chạm tranh, rồi cùng nói <span class="bigtxt ${to}" style="color:var(--red)">${esc(txt(it.k, to))}</span></p>
        <div class="prev">${it.o.map((k, c) => pv(pic(k, 3), k === it.k)).join('')}</div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Lượt trước</button><button class="btn ghost" id="rp">🔁 Phát lại</button>
          ${rv ? '' : '<button class="btn y" id="rv">👁 Hiện đáp án</button>'}
          <button class="btn" id="nx">${(p.n || 0) + 1 < turns.length ? 'Lượt tiếp ▶' : 'Tiếp: Đập chuột ▶'}</button>
          <button class="btn ghost" id="lg">Đổi sang ${l === 'zh' ? 'tiếng Anh' : 'tiếng Trung'}</button>
          <button class="btn ghost" id="re">🔀 Xếp lượt lại</button></div>
        <p class="small">Thứ tự: ${turns.map((t, j) => `<span style="${j === p.n ? 'font-weight:800;color:var(--red)' : ''}">${esc(nm(t.a))}</span>`).join(' · ')}</p>
        <p class="tip">Mỗi bạn một lượt làm cô giáo nhỏ: con thấy tranh trên máy mình và nói cho cả lớp nghe; các bạn còn lại cùng chạm 1 trong 3 tranh. Hiện đáp án xong, cả lớp cùng nói câu đó bằng tiếng kia (chuyển ngữ). Màn của bạn nói hiện "N bạn hiểu con rồi!". Bạn nói chỉ có 1 máy: cô nhắn riêng tranh cho con.</p>`;
    },
    bind(st) {
      const turns = st.lturns || [], n = (st.lop || {}).n || 0, run = st.run || 0;
      const go = k => setState(lopPatch(turns, k, run));
      $('#re').onclick = () => { const t = lopTurns(onlineSeats()), r = run + 1; setState(Object.assign({ lturns: t, run: r }, lopPatch(t, 0, r))); };
      if (!turns.length) return;
      $('#pv').onclick = () => n > 0 && go(n - 1);
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#nx').onclick = () => n + 1 < turns.length ? go(n + 1) : goPhase('boss');
      $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' }));
      $('#lg').onclick = () => { const tt = turns.slice(); tt[n] = Object.assign({}, turns[n], { l: (st.lop || {}).l === 'zh' ? 'en' : 'zh' }); setState(Object.assign({ lturns: tt }, lopPatch(tt, n, run))); };
    },
    qid: st => `lop_${(st.lop || {}).n || 0}_${st.run || 0}`, opts: 3,
    only: st => seatsIn().map(x => x.id).filter(id => id !== (st.lop || {}).a)
  },
  boss: {
    html: st => {
      const b = st.boss || {}, info = bossInfo(room), dur = (b.dur || 120000) / 1000;
      const state = info.pre ? 'pre' : info.done ? 'done' : 'run';
      return `<h2>🔨 Cả lớp đập chuột khổng lồ (tự chơi)</h2>
        <p>Mỗi bạn tự trả lời câu hỏi ngẫu nhiên trên máy mình, câu nọ nối câu kia: ba chú chuột cầm ba tranh, con nghe rồi đập đúng chú chuột cầm đúng tranh. Mỗi câu đúng là một búa +1 🔨 của cả lớp đánh <b>chuột khổng lồ</b>: màn chiếu hiện búa mang mặt bé vừa đập trúng. Giữa trận chuột nổi giận, cả lớp <b>sắp thua</b> (nhạc dồn dập, màn đỏ), rồi <b>Búa Vàng</b> xuất hiện giúp cả lớp bứt phá; hết giờ cả lớp thắng và chuột khổng lồ <b>biến thành quả trứng</b>. Câu hỏi, sao thưởng và báo cáo kết quả vẫn tính như các buổi trước.</p>
        <p class="tip">Trước khi bắt đầu: bấm <b>Tắt tiếng tất cả</b> trên Zoom/Meet. Trong trận các con nghe câu hỏi trên máy mình, cô không cần nói. Nhạc nền và tiếng đập chạy ở <b>màn chiếu</b> (chia sẻ kèm âm thanh; nếu thấy nút vàng "🔊 Bấm để bật nhạc" thì bấm một lần). Máy bé chỉ có tiếng "bốp" rất ngắn; muốn máy bé cũng có nhạc thì bỏ chọn "Tiếng chỉ phát ở máy cô" ở thẻ Chờ vào lớp.</p>
        ${state === 'pre' ? `<p>Thời gian: ${[90, 120, 150, 180].map(x => `<button class="btn ${x === dur ? 'y' : 'ghost'} sm" data-dur="${x}">${x < 120 ? x + ' giây' : (x / 60) + ' phút'}</button>`).join(' ')}</p>
          <div class="ctl"><button class="btn red" id="bst">🔨 Bắt đầu trận đập chuột</button></div>`
        : state === 'run' ? `<p class="bigtxt">🔨 ${info.H} · còn ${Math.ceil(info.left / 1000)} giây${info.surge ? (info.t >= 0.55 ? ' · 😱 cả lớp sắp thua' : ' · ⚠️ chuột nổi giận') : info.t > 0.733 && info.t < 0.85 ? ' · ✨ Búa Vàng' : ''}</p>
          <div class="ctl"><button class="btn ghost" id="ben">🏁 Kết thúc ngay (cả lớp thắng)</button></div>`
        : `<p class="bigtxt">🎉 Cả lớp thắng với 🔨 ${info.H}, chuột khổng lồ biến thành quả trứng</p>`}
        <div class="ctl">${state !== 'pre' ? '<button class="btn ghost" id="bre">↺ Chơi lại</button>' : ''}<button class="btn" id="nx">Tiếp: Nghe truyện, xếp tranh ▶</button></div>`;
    },
    bind(st) {
      const b = st.boss || {};
      $$('[data-dur]').forEach(x => x.onclick = () => setState({ boss: Object.assign({}, b, { dur: +x.dataset.dur * 1000 }) }));
      $('#bst') && ($('#bst').onclick = () => setState({ boss: { run: (b.run || 0) + 1, dur: b.dur || 120000, t0: DB.now() } }));
      $('#ben') && ($('#ben').onclick = () => setState({ boss: Object.assign({}, b, { end: true }) }));
      $('#bre') && ($('#bre').onclick = () => setState({ boss: { run: (b.run || 0), dur: b.dur || 120000 } }));
      $('#nx').onclick = () => goPhase('xep');
      clearTimeout(this._t); if (b.t0 && !b.end && DB.now() - b.t0 < (b.dur || 120000) + 1500) this._t = setTimeout(() => { if (TAB === 'lop' && (room.state || {}).ph === 'boss') draw(); }, 1000);
    },
    kid(s, st) {
      const b = st.boss || {}, pre = 'boss_' + (b.run || 0) + '_'; let a = 0, ok = 0;
      Object.entries(room.answers || {}).forEach(([q, o]) => { if (q.indexOf(pre) !== 0) return; s.ids.forEach(id => { if (o && o[id]) { a++; if (o[id].ok) ok++; } }); });
      const bx = Object.keys(((room.marks || {})[s.id] || {}).bx || {}).filter(k => k.indexOf((b.run || 0) + '_') === 0).length;
      return b.t0 ? `<span class="st ${a || bx ? 'ok' : 'none'}">🔨 ${ok} đúng / ${a} câu${bx ? ` · cô +${bx}` : ''}</span> <button class="mk" data-bx="${s.id}" title="Bé chỉ có 1 máy: con trả lời đúng trên Zoom thì cô bấm">🔨 +1</button>` : '';
    },
    kbind(st) {
      const b = st.boss || {};
      $$('[data-bx]').forEach(x => x.onclick = () => mark(x.dataset.bx, 'bx/' + (b.run || 0) + '_' + Date.now().toString(36), DB.now()));
    }
  },
  xep: {
    html: st => {
      const x = st.xep || {}, r = x.r || 0, S = XEP[r], step = x.step || 'nghe', sc = x.sc || 0, qid = `xep_${r}_${st.run || 0}`;
      const L = l => l === 'zh' ? 'tiếng Trung' : 'tiếng Anh';
      let body;
      if (step === 'nghe') body = `<div class="prev"><img class="scene-s" src="${S.scenes[sc].img}" alt=""><div><div class="small">Cảnh ${sc + 1}/4 · cô phát ${L(S.from)}</div><div class="bigtxt ${S.from}">${esc(S.scenes[sc][S.from])}</div></div></div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Cảnh trước</button><button class="btn ghost" id="rp">🔁 Đọc lại</button>
          ${sc < 3 ? '<button class="btn" id="nx">Cảnh tiếp ▶</button>' : '<button class="btn y" id="xgo">🧩 Cho các con xếp tranh</button>'}</div>`;
      else if (step === 'xep') { const done = seatsIn().filter(s => answerOf(room, s, qid)).length;
        body = `<p class="bigtxt">🧩 ${done}/${seatsIn().length} bạn đã xếp xong</p><p class="tip">Mỗi bạn thấy 4 tranh xáo, có lời ${L(S.to)} (chạm 🔊 để nghe), chạm lần lượt tranh 1→4. Bạn chỉ có 1 máy: con nói thứ tự trên Zoom, cô bấm Đúng/Chưa ở cột phải.</p>
          <div class="ctl"><button class="btn ghost" id="xback">◀ Nghe lại truyện</button><button class="btn y" id="rv">👁 Hiện đáp án</button></div>`; }
      else body = `<div class="prev"><img class="scene-s" src="${S.scenes[sc].img}" alt=""><div><div class="small">Đáp án · cảnh ${sc + 1}/4 · đọc ${L(S.to)}, cả lớp nói theo</div><div class="bigtxt ${S.to}">${esc(S.scenes[sc][S.to])}</div></div></div>
        <div class="ctl"><button class="btn ghost" id="pv">◀</button><button class="btn ghost" id="rp">🔁 Đọc lại</button>
          <button class="btn" id="nx">${sc < 3 ? 'Cảnh tiếp ▶' : r === 0 ? 'Sang lượt 2 (nghe tiếng Trung) ▶' : 'Tiếp: Cô nói, con nói ▶'}</button></div>`;
      return `<h2>🧩 Nghe truyện, xếp tranh · lượt ${r + 1}/2</h2><p><b>${esc(S.title)}</b>: cô phát <b>${L(S.from)}</b>, các con xếp tranh có lời <b>${L(S.to)}</b>.</p>${body}
        <div class="ctl"><button class="btn ghost sm" id="xr0">Lượt 1</button><button class="btn ghost sm" id="xr1">Lượt 2</button></div>`;
    },
    bind(st) {
      const x = st.xep || {}, r = x.r || 0, step = x.step || 'nghe', sc = x.sc || 0;
      const set = o => setState({ xep: Object.assign({ r, step, sc }, o), rp: 0 });
      $('#pv') && ($('#pv').onclick = () => sc > 0 && set({ sc: sc - 1 }));
      $('#rp') && ($('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 }));
      $('#xgo') && ($('#xgo').onclick = () => set({ step: 'xep', sc: 0 }));
      $('#xback') && ($('#xback').onclick = () => set({ step: 'nghe', sc: 0 }));
      $('#rv') && ($('#rv').onclick = () => set({ step: 'rv', sc: 0 }));
      $('#nx') && ($('#nx').onclick = () => sc < 3 ? set({ sc: sc + 1 }) : step === 'rv' ? (r === 0 ? set({ r: 1, step: 'nghe', sc: 0 }) : goPhase('cn')) : set({ sc: sc + 1 }));
      $('#xr0').onclick = () => set({ r: 0, step: 'nghe', sc: 0 }); $('#xr1').onclick = () => set({ r: 1, step: 'nghe', sc: 0 });
    },
    kid(s, st) {
      const x = st.xep || {}, qid = `xep_${x.r || 0}_${st.run || 0}`, a = answerOf(room, s, qid);
      if ((x.step || 'nghe') === 'nghe') return '';
      const px = ((((room.marks || {})[s.id] || {}).px) || {})[qid];
      return (a ? `<span class="st ${a.ok ? 'ok' : 'no'}">${a.ok ? '✓ đúng cả 4' : `○ đúng ${a.n || 0}/4 vị trí`}${a.ho ? ' (cô bấm)' : ''}</span>` : '<span class="st none">… đang xếp</span>') +
        ` <button class="mk${px && px.ok ? ' on' : ''}" data-xpx="${s.id}|1">Đúng</button><button class="mk${px && !px.ok ? ' on o' : ''}" data-xpx="${s.id}|0">Chưa</button>`;
    },
    kbind(st) {
      const x = st.xep || {}, qid = `xep_${x.r || 0}_${st.run || 0}`;
      $$('[data-xpx]').forEach(b => b.onclick = () => { const [id, v] = b.dataset.xpx.split('|'), cur = ((((room.marks || {})[id] || {}).px) || {})[qid], ok = v === '1';
        mark(id, 'px/' + qid, cur && !!cur.ok === ok ? null : { ok, n: ok ? 4 : 0, at: DB.now() }); });
    }
  },
  story: {
    html: st => {
      const i = st.scene || 0, s = STORY[i], l = st.l || 'both';
      return `<h2>📖 Truyện: ${STORY_TITLE} · cảnh ${i + 1}/${STORY.length}</h2>
        <div class="prev"><img class="scene-s" src="${sceneImg(i)}" alt=""><div><div class="bigtxt">${esc(s.en)}</div><div class="bigtxt zh" style="color:var(--red)">${esc(s.zh)}</div></div></div>
        <div class="ctl">${[['en', 'Tiếng Anh'], ['zh', 'Tiếng Trung'], ['both', 'Cả hai']].map(([k, n]) => `<button class="btn ${l === k ? 'y' : 'ghost'} sm" data-l="${k}">${n}</button>`).join('')}</div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Cảnh trước</button><button class="btn ghost" id="rp">🔁 Đọc lại</button>
          <button class="btn" id="nx">${i + 1 < STORY.length ? 'Cảnh tiếp ▶' : 'Tiếp: Phiên dịch nhí ▶'}</button></div>`;
    },
    bind(st) {
      const i = st.scene || 0;
      $$('[data-l]').forEach(b => b.onclick = () => setState({ l: b.dataset.l, rp: (st.rp || 0) + 1 }));
      $('#pv').onclick = () => i > 0 && setState({ scene: i - 1, rp: 0 });
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#nx').onclick = () => i + 1 < STORY.length ? setState({ scene: i + 1, rp: 0 }) : goPhase('gift');
    }
  },
  gift: {
    html: st => {
      const g = st.gift || {}, k = g.k || 0, G = GIFTS[k], s = STORY[G.s], to = G.from === 'en' ? 'zh' : 'en', seats = seatsIn();
      return `<h2>🎁 Phiên dịch nhí · hộp ${k + 1}/${GIFTS.length}</h2>
        <div class="prev"><img class="scene-s" src="${sceneImg(G.s)}" alt=""><div><div class="small">Bé nghe ${G.from === 'en' ? 'tiếng Anh' : 'tiếng Trung'}:</div><div class="bigtxt ${G.from}">${esc(s[G.from])}</div>
          <div class="small">Phiên dịch sang ${to === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}:</div><div class="bigtxt ${to}" style="color:var(--red)">${esc(s[to])}</div></div></div>
        <p>Phiên dịch nhí: <select id="who"><option value="">— chưa chọn —</option>${seats.map(x => `<option value="${x.id}" ${x.id === g.seat ? 'selected' : ''}>${esc(x.kid)}</option>`).join('')}</select>
          <button class="btn ghost sm" id="rnd">🎲 Chọn ngẫu nhiên</button></p>
        <div class="ctl">${g.open ? '' : '<button class="btn y" id="op">🎁 Mở hộp quà</button>'}
          ${g.open && !g.ans ? '<button class="btn y" id="an">👂 Nghe đáp án</button>' : ''}
          <button class="btn ghost" id="rp">🔁 Phát lại</button>
          <button class="btn ghost" id="pv">◀ Hộp trước</button>
          <button class="btn" id="nx">${k + 1 < GIFTS.length ? 'Hộp tiếp ▶' : 'Tiếp: Huy hiệu ▶'}</button></div>
        <p class="tip">Chấm bé phiên dịch ở cột phải: <b>Được</b> (tự nói) · <b>Cùng cô</b> · <b>Chưa</b>.</p>`;
    },
    bind(st) {
      const g = st.gift || {}, k = g.k || 0;
      const set = o => setState({ gift: Object.assign({}, g, o) });
      $('#who').onchange = e => set({ seat: e.target.value || null });
      $('#rnd').onclick = () => set({ seat: pickRandom('pd') || null });
      $('#op') && ($('#op').onclick = () => set({ open: true }));
      $('#an') && ($('#an').onclick = () => set({ ans: true }));
      $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#pv').onclick = () => k > 0 && setState({ gift: { k: k - 1, open: false, ans: false, seat: null }, rp: 0 });
      $('#nx').onclick = () => k + 1 < GIFTS.length ? setState({ gift: { k: k + 1, open: false, ans: false, seat: pickRandom('pd') || null }, rp: 0 }) : goPhase('badge');
    },
    kid(s, st) {
      const k = (st.gift || {}).k || 0, v = ((((room.marks || {})[s.id] || {}).pd) || {})[k];
      if ((st.gift || {}).seat !== s.id && v === undefined) return '';
      return [[2, 'Được', ''], [1, 'Cùng cô', ' y'], [0, 'Chưa', ' o']].map(([n, t, c]) => `<button class="mk${v === n ? ' on' + c : ''}" data-pd="${s.id}|${n}">${t}</button>`).join('');
    },
    kbind(st) { const k = (st.gift || {}).k || 0; $$('[data-pd]').forEach(b => b.onclick = () => { const [id, n] = b.dataset.pd.split('|'); const cur = ((((room.marks || {})[id] || {}).pd) || {})[k]; mark(id, 'pd/' + k, cur === +n ? null : +n); }); }
  },
  badge: {
    html: st => {
      const seats = seatsIn(), vi = st.vinh == null ? -1 : st.vinh, k = seats[vi];
      return `<h2>🏅 Huy hiệu ${esc(LZ_CFG.huy || 'Bứt phá')} & Vinh danh</h2>
      <p>${k ? `Đang vinh danh: <b>${esc(k.kid)}</b> (${vi + 1}/${seats.length}) · ⭐ ${seatStars(room, k).sao} · ${esc(starTitle(seatStars(room, k))[0])}` : 'Màn các bé đang hiện huy hiệu cả nhóm và số sao của từng bạn.'}</p>
      <div class="ctl"><button class="btn y" id="vdn">🏆 ${vi < 0 ? 'Vinh danh từng bạn' : vi + 1 < seats.length ? 'Bạn tiếp' : 'Cả nhóm'} ▶</button>${vi >= 0 ? '<button class="btn ghost" id="vdp">◀ Bạn trước</button><button class="btn ghost" id="vdt">Cả nhóm</button>' : ''}</div>
      <p class="tip">Mỗi bạn đều được vinh danh, theo thứ tự trong lớp (không xếp hạng): ảnh, danh hiệu theo việc con làm nhiều nhất, số sao. Sao = ✋ giơ tay + ✅ trả lời đúng + 🎤 phát biểu (+ ± sao cô chỉnh ở thẻ Kết quả).<br>
        Sau buổi: mở thẻ <b>Kết quả</b>, chấm 4H rồi bấm <b>Gửi về Sheet & cộng sao</b>: sao được cộng vào ví sao của con trên web cuộc thi để đổi quà.</p>
      <div class="ctl"><button class="btn red" id="kq">Xem kết quả ▶</button><button class="btn ghost" id="bk">Về phòng chờ</button></div>`;
    },
    bind(st) {
      const n = seatsIn().length, vi = st.vinh == null ? -1 : st.vinh;
      $('#vdn').onclick = () => setState({ vinh: vi + 1 < n ? vi + 1 : -1 });
      $('#vdp') && ($('#vdp').onclick = () => setState({ vinh: vi > 0 ? vi - 1 : -1 }));
      $('#vdt') && ($('#vdt').onclick = () => setState({ vinh: -1 }));
      $('#kq').onclick = () => { TAB = 'kq'; draw(); }; $('#bk').onclick = () => setState({ ph: 'cho' });
    }
  }
};
/* l = 'en' | 'zh', có thể kèm '|dad' (Canopy: hỏi về nghề của ba thay vì của mẹ) */
/* Nói theo cô – tự chạy: màn cô ước thời gian câu mẫu (đọc độ dài tệp tiếng) theo đúng công thức màn chiếu dùng, rồi sang câu tiếp */
/* bản khung mới: thêm phần riêng (lz-co-b.js), trận Câu cá giữ cách bấm của trận Đập chuột, chỉ đổi lời */
if (typeof CTL_B !== 'undefined') Object.keys(CTL_B).forEach(k => { CTL[k] = Object.assign({}, CTL[k] || {}, CTL_B[k]); });
const durCache = {};
function audDur(src) {
  if (!src) return 0;
  if (durCache[src] !== undefined) return durCache[src];
  durCache[src] = 0; const a = new Audio(); a.preload = 'metadata';
  a.onloadedmetadata = () => { durCache[src] = isFinite(a.duration) ? a.duration * 1000 : 0; }; a.src = src;
  return 0;
}
let noiTimer = { key: '', h: 0 };
function noiAuto(st) {
  NOI.forEach(it => ['en', 'zh'].forEach(l => audDur(aud(it.k, l))));
  const i = st.i || 0, key = [st.ph, i, st.rp || 0, st.od || 'en', st.auto ? 1 : 0].join('|');
  if (noiTimer.key === key) return;
  clearTimeout(noiTimer.h); noiTimer = { key, h: 0 };
  if (st.ph !== 'noi' || !st.auto) return;
  const it = NOI[i]; if (!it) return;
  const est = 400 + ['en', 'zh'].reduce((t, l) => { const d = audDur(aud(it.k, l)) || (it.g === 'tu' ? 1300 : 2400); return t + d + noiGap(d); }, 0) + 600;
  noiTimer.h = setTimeout(() => {
    const s = room.state || {};
    if (s.ph !== 'noi' || !s.auto || (s.i || 0) !== i) return;
    if (i + 1 < NOI.length) setState({ i: i + 1, rp: 0 }); else setState({ auto: false });
  }, est);
}
function spin(seat, l) { if (!seat) return toast('Chưa có bé nào trong lớp.'); const sp = (room.state || {}).spin || {}, [lg, q] = String(l).split('|'); setState({ spin: { seat, l: lg, q: q || null, n: (sp.n || 0) + 1 } }); }
/* Nút đáp án luôn có trên màn cô: chưa hiện → "Hiện đáp án"; đã hiện → "Ẩn đáp án" (về lại câu hỏi, giữ các lượt các bé đã chọn) + "Hỏi lại" (xoá lượt chọn, cho chọn lại) */
const rvBtns = (rv, ag) => rv ? `<button class="btn y" id="rh">🙈 Ẩn đáp án</button><button class="btn ghost" id="ag">${ag}</button>` : '<button class="btn y" id="rv">👁 Hiện đáp án</button>';
const bindRh = () => { const b = $('#rh'); if (b) b.onclick = () => setState({ step: 'ask', rp: 0 }); };
function qButtons(st, i, n, rv) {
  return `<div class="ctl"><button class="btn ghost" id="pv">◀ Câu trước</button><button class="btn ghost" id="rp">🔁 Phát lại</button>
    ${rvBtns(rv, '↺ Hỏi lại câu này')}
    <button class="btn" id="nx">${i + 1 < n ? 'Câu tiếp ▶' : 'Sang phần tiếp ▶'}</button></div>`;
}
function qBind(st, n, nextPh) {
  const i = st.i || 0;
  $('#pv').onclick = () => i > 0 && setState({ i: i - 1, step: 'ask', rp: 0 });
  $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
  $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' })); bindRh();
  $('#ag') && ($('#ag').onclick = () => setState({ step: 'ask', run: (st.run || 0) + 1, rp: 0 }));
  $('#nx').onclick = () => i + 1 < n ? setState({ i: i + 1, step: 'ask', rp: 0 }) : goPhase(nextPh);
}

/* ---------- cột các bé ---------- */
function drawKids(st, c) {
  const seats = seatsAll(), qid = c.qid ? c.qid(st) : '', only = c.only ? c.only(st) : null, wait = seats.filter(s => !s.ok);
  $('#kids').innerHTML = (wait.length > 1 ? `<button class="btn red" id="okAll" style="width:100%;margin-bottom:10px">Cho cả ${wait.length} bé vào lớp</button>` : '') + seats.map(s => {
    let row = '';
    if (!s.ok) row = `<button class="mk on" data-ok="${s.id}">Cho vào lớp</button><button class="mk" data-del="${s.id}">Không</button>`;
    else {
      if (qid && (!only || only.indexOf(s.id) >= 0)) {
        const a = answerOf(room, s, qid), px = ((((room.marks || {})[s.id] || {}).px) || {})[qid];
        row += a ? `<span class="st ${a.ok ? 'ok' : 'no'}">${a.ok ? '✓ đúng' : '○ chưa đúng'}${a.ho ? ' (cô bấm)' : a.ms ? ' · ' + (a.ms / 1000).toFixed(1) + 's' : ''}</span>` : '<span class="st none">… chưa chọn</span>';
        row += ' <span class="small">bấm hộ</span>' + Array.from({ length: c.opts }, (_, k) => `<button class="px${px && px.c === k + (c.opts === 4 ? 1 : 0) ? ' on' : ''}" data-px="${s.id}|${k + (c.opts === 4 ? 1 : 0)}">${k + 1}</button>`).join('');
      }
      if (c.kid) row += ' ' + c.kid(s, st);
      const t = seatStars(room, s);
      row = `<span class="scb"><button class="sc" data-sc="${s.id}|tay" title="Giơ tay: bấm +1, bấm chuột phải −1">✋ ${t.tay}</button><span class="sc ro" title="Trả lời đúng (tự đếm)">✅ ${t.dung}</span><button class="sc" data-sc="${s.id}|noi" title="Phát biểu: bấm +1, bấm chuột phải −1">🎤 ${t.noi}</button><b class="sc-star">⭐ ${t.sao}</b></span>` + (row ? '<br>' + row : '');
    }
    return `<div class="kid${s.on ? '' : ' off'}${s.ok ? '' : ' wait'}"><img src="${faceOf(s)}" alt="">
      <div class="nm"><span class="dot"></span>${esc(s.kid)} ${srcTag(s)}
        <button class="ic-btn" title="Sửa tên" data-ed="${s.id}">✏️</button><button class="ic-btn" title="Ghép với chỗ khác" data-mg="${s.id}">🔗</button><button class="ic-btn" title="Cho ra khỏi lớp" data-rm="${s.id}">✖</button></div>
      <div class="meta">${esc(s.parent || 'chưa có tên ba mẹ')}${s.on ? '' : ' · chưa vào / rớt mạng'}</div>
      ${row ? `<div class="row">${row}</div>` : ''}</div>`;
  }).join('') || '<p class="small">Chưa có bé nào. Thêm bé ở thẻ Thêm bé, hoặc chờ ba mẹ nhập mã phòng.</p>';
  kidActions();
  $$('[data-sc]').forEach(b => {
    const f = d => { const [id, k] = b.dataset.sc.split('|'), cur = +((((room.marks || {})[id] || {}).sc || {})[k] || 0); if (cur + d < 0) return; mark(id, 'sc/' + k, cur + d || null); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
    b.onclick = () => f(1); b.oncontextmenu = e => { e.preventDefault(); f(-1); };
  });
  $$('[data-px]').forEach(b => b.onclick = () => {
    const [id, k] = b.dataset.px.split('|'), cur = ((((room.marks || {})[id] || {}).px) || {})[qid];
    const ok = proxyOk(st, +k);
    mark(id, 'px/' + qid, cur && cur.c === +k ? null : { c: +k, ok, at: DB.now() });
  });
  c.kbind && c.kbind(st);
}
function proxyOk(st, k) {
  if (typeof PROXY_OK !== 'undefined' && PROXY_OK[st.ph]) return PROXY_OK[st.ph](st, k);
  if (st.ph === 'on') return k === quizAns(QUIZ[st.i || 0]);
  if (st.ph === 'tone') return k === TONES[st.i || 0].t;
  if (st.ph === 'dtc') { const it = dtcItem(st.i || 0); return k === it.o.indexOf(it.k); }
  if (st.ph === 'pb') { const it = PB.luyen[(st.pb || {}).i || 0]; return k === (it.g === 'she' ? 1 : 0); }
  if (st.ph === 'pair') { const it = PAIR_POOL[(st.pair || {}).k || 0]; return k === it.o.indexOf(it.k); }
  if (st.ph === 'lop') { const it = PAIR_POOL[(st.lop || {}).k || 0]; return k === it.o.indexOf(it.k); }
  return false;
}
function srcTag(s) {
  if (/^t_/.test(s.id) && s.ids.length < 2) return `<span class="tag tam" title="Chỗ ngồi tạm cô tạo, chưa có máy bé nhận">tạm</span>`;
  if (s.src === 'zoom') return '<span class="tag zoom">từ Zoom</span>';
  if (s.src === 'dk') return '<span class="tag dk" title="Ba mẹ đã đăng ký lịch này">đã đăng ký</span>';
  return '';
}
function kidActions() {
  const P = room.players || {};
  $$('[data-ok]').forEach(b => b.onclick = () => DB.set(base() + '/players/' + b.dataset.ok + '/ok', true).catch(err));
  $('#okAll') && ($('#okAll').onclick = () => seatsAll().filter(s => !s.ok).forEach(s => DB.set(base() + '/players/' + s.id + '/ok', true).catch(err)));
  $$('[data-del],[data-rm]').forEach(b => b.onclick = () => {
    const id = b.dataset.del || b.dataset.rm, s = seatsAll().find(x => x.id === id);
    if (b.dataset.rm && !confirm('Cho ' + (s ? s.kid : 'bé') + ' ra khỏi lớp? Kết quả đã ghi của bé vẫn giữ trong phòng nếu bé vào lại.')) return;
    (s ? s.ids : [id]).forEach(x => DB.remove(base() + '/players/' + x).catch(err));
  });
  $$('[data-ed]').forEach(b => b.onclick = () => {
    const id = b.dataset.ed, p = P[id] || {};
    const kid = prompt('Tên con', p.kid || ''); if (kid === null) return;
    const parent = prompt('Tên ba hoặc mẹ', p.parent || ''); if (parent === null) return;
    DB.update(base() + '/players/' + id, { kid: kid.trim() || p.kid, parent: parent.trim() }).catch(err);
  });
  $$('[data-mg]').forEach(b => b.onclick = () => {
    const id = b.dataset.mg, all = seatsAll().filter(x => x.id !== id);
    if (!all.length) return toast('Chưa có chỗ nào khác để ghép.');
    const pickN = prompt('Ghép bé này vào chỗ nào? Gõ số:\n' + all.map((x, j) => `${j + 1}. ${x.kid}${x.parent ? ' (' + x.parent + ')' : ''}`).join('\n'));
    const tgt = all[(+pickN || 0) - 1]; if (!tgt) return;
    const src = seatsAll().find(x => x.id === id);
    (src ? src.ids : [id]).forEach(x => DB.update(base() + '/players/' + x, { seat: tgt.id }).catch(err));
    toast('Đã ghép vào chỗ của ' + tgt.kid);
  });
}

/* ======================= Thêm bé ======================= */
let parsed = [];
function drawAdd() {
  const st = room.state || {}, wait = seatsAll().filter(s => !s.ok);
  $('#body').innerHTML = `<div class="co-grid" style="grid-template-columns:minmax(0,1fr) 400px"><div>
    <div class="panel" style="margin-bottom:12px"><h3>Dán danh sách người tham gia Zoom</h3>
      <p class="small">Trong Zoom: Người tham gia → chọn tên → chép. Mỗi dòng một người. Web tự tách tên con và tên ba mẹ (ví dụ "Bin - Mẹ Hoa", "Mẹ Bống", "Na (bố Tuấn)"). Cô kiểm tra lại trước khi thêm.</p>
      <textarea id="paste" rows="6" style="width:100%;padding:10px;border:2px solid var(--line);border-radius:12px" placeholder="Bin - Mẹ Hoa&#10;Mẹ Bống&#10;Na (bố Tuấn)"></textarea>
      <div class="ctl"><button class="btn ghost" id="ps">Tách tên</button></div>
      <div id="pres"></div></div>
    <div class="panel"><h3>Gõ nhanh</h3><div class="two"><label class="field"><span>Tên con</span><input id="qk"></label><label class="field"><span>Tên ba hoặc mẹ</span><input id="qp"></label></div>
      <button class="btn" id="qa">Thêm bé</button>
      <p class="small">Chỗ ngồi tạm vẫn ghi đủ kết quả (cô bấm hộ). Khi bé vào bằng mã phòng với đúng tên, máy bé tự nhận chỗ này.</p></div>
  </div><div class="panel"><h3>Bé tự vào bằng mã phòng</h3>
    <label class="toggle"><input type="checkbox" id="dy" ${st.duyet ? 'checked' : ''}> Cô duyệt từng bé</label>
    <div class="kids" id="kids" style="margin-top:10px"></div></div></div>`;
  $('#dy').onchange = e => setState({ duyet: e.target.checked });
  $('#ps').onclick = () => { parsed = parseZoomList($('#paste').value); drawParsed(); };
  $('#qa').onclick = () => { const k = $('#qk').value.trim(); if (!k) return toast('Cô gõ tên con nhé.'); addSeats([{ kid: k, parent: $('#qp').value.trim(), src: 'go' }]); $('#qk').value = ''; $('#qp').value = ''; $('#qk').focus(); };
  drawKids(st, {});
  if (parsed.length) drawParsed();
}
function drawParsed() {
  $('#pres').innerHTML = parsed.length ? `<table class="res parse"><tr><th></th><th>Tên con</th><th>Tên ba mẹ</th><th>Dòng gốc</th></tr>${parsed.map((r, j) => `<tr>
    <td><input type="checkbox" data-j="${j}" ${r.use ? 'checked' : ''}></td><td><input data-k="${j}" value="${esc(r.kid)}"></td><td><input data-p="${j}" value="${esc(r.parent)}"></td>
    <td class="small">${esc(r.raw)}${r.note ? `<br><b style="color:var(--orange)">${esc(r.note)}</b>` : ''}</td></tr>`).join('')}</table>
    <div class="ctl"><button class="btn" id="addAll">Thêm ${parsed.filter(r => r.use).length} bé vào lớp</button></div>` : '<p class="small">Không tách được dòng nào.</p>';
  $$('[data-j]').forEach(x => x.onchange = () => { parsed[x.dataset.j].use = x.checked; });
  $$('[data-k]').forEach(x => x.oninput = () => { parsed[x.dataset.k].kid = x.value; });
  $$('[data-p]').forEach(x => x.oninput = () => { parsed[x.dataset.p].parent = x.value; });
  $('#addAll') && ($('#addAll').onclick = () => { const rows = parsed.filter(r => r.use && r.kid.trim()); addSeats(rows.map(r => ({ kid: r.kid.trim(), parent: r.parent.trim(), src: 'zoom' }))); parsed = []; $('#paste').value = ''; drawParsed(); });
}
function addSeats(rows) {
  const P = room.players || {}, have = seatsAll();
  let n = 0;
  rows.forEach((r, j) => {
    if (have.some(s => normName(s.kid) === normName(r.kid) && (!r.parent || !s.parent || normName(s.parent) === normName(r.parent)))) return;   // đã có
    const id = 't_' + rid();
    DB.set(base() + '/players/' + id, { kid: r.kid, parent: r.parent || '', ava: AVATARS[(Object.keys(P).length + j) % AVATARS.length].id, src: r.src, ok: true, ord: DB.now() + j, t: DB.now() }).catch(err);
    n++;
  });
  toast(n ? `Đã thêm ${n} bé.` : 'Các bé này đã có trong lớp.');
}
/* Tách tên con / tên ba mẹ từ tên hiển thị trên Zoom */
function parseZoomList(text) {
  const PAR = /^(mẹ|me|má|mama|mom|mommy|mami|ba|bố|bo|cha|papa|daddy|dad|bà|ông|ong)(?=[\s.]|$)\.?\s*/i;
  const KID = /^(bé|be|con|bạn|baby)(?=[\s.]|$)\.?\s*/i;
  const DEV = /(iphone|ipad|samsung|galaxy|oppo|xiaomi|redmi|vivo|realme|laptop|android|macbook|desktop|\bpc\b)/i;
  const out = [];
  text.split(/\r?\n/).forEach(raw => {
    let s = raw.replace(/\((host|co-host|me|tôi|khách|guest|chủ trì|đồng chủ trì)\)/ig, '').replace(/\b(unmute|mute|bật tiếng|tắt tiếng|bật video|tắt video)\b/ig, '')
      .replace(/^[\s\d.)]+/, '').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, '').trim();
    if (!s || s.length < 2) return;
    if (/^(cô|co|teacher|ces|thầy)(?=[\s.\-]|$)/i.test(s) || /\bCES\b/.test(s)) { out.push({ raw, kid: '', parent: '', use: false, note: 'Có vẻ là cô / tài khoản CES' }); return; }
    let kid = '', parent = '', note = '';
    let dev = s.match(DEV);
    if (dev) { const m = s.match(/của\s+(.+)$/i); parent = m ? m[1].trim() : ''; note = 'Tên máy: cô gõ tên con'; out.push({ raw, kid: '', parent, use: false, note }); return; }
    const parts = s.split(/\s*[-–—|/,_:;()\[\]]\s*|\s+(?:của|con)\s+/i).map(x => x.trim()).filter(Boolean);
    const other = [];
    parts.forEach(p => { if (PAR.test(p) && !parent) parent = p; else if (KID.test(p) && !kid) kid = p.replace(KID, ''); else other.push(p); });
    if (!kid && other.length) kid = other.shift().replace(KID, '');
    if (!kid && parent) { kid = parent.replace(PAR, ''); note = 'Đoán: "' + parent + '" là ba/mẹ của bé ' + kid; }
    if (!parent && other.length) parent = other.join(' ');
    const cap = x => x.replace(/\s+/g, ' ').trim();
    out.push({ raw, kid: cap(kid), parent: cap(parent), use: !!kid, note: note || (parent ? '' : 'Chưa thấy tên ba mẹ') });
  });
  return out;
}

/* ======================= Kết quả ======================= */
function allQids() {
  const s = new Set(Object.keys(room.answers || {}));
  Object.values(room.marks || {}).forEach(m => Object.keys((m && m.px) || {}).forEach(q => s.add(q)));
  return [...s];
}
function latest(seat, prefix, qids) {
  const re = new RegExp('^' + prefix + '_(\\d+)$');
  return qids.filter(q => re.test(q)).sort((a, b) => +b.match(re)[1] - +a.match(re)[1]).map(q => answerOf(room, seat, q)).find(Boolean) || null;
}
function xepRes(seat, r, qids) { const a = latest(seat, 'xep_' + r, qids); return a ? (a.ok ? 'đúng cả 4' : `${a.n || 0}/4 vị trí`) : ''; }
function results() {
  const st = room.state || {}, qids = allQids(), M = room.marks || {}, plog = st.plog || {}, llog = st.llog || {};
  return seatsIn().filter(s => !(s.src === 'dk' && s.ids.length < 2 && ((M[s.id] || {}).dd) !== 1)).map(s => {
    const m = M[s.id] || {}, r = { id: s.id, kid: s.kid, parent: s.parent, web: s.web || '', src: /^t_/.test(s.id) && s.ids.length < 2 ? 'chỗ tạm' : s.src === 'zoom' ? 'từ Zoom' : 'tự vào' };
    const c = { en: [0, 0], zh: [0, 0], doc: [0, 0] }, times = [], det = { on: [], tone: [], pair: [] };
    QUIZ.forEach((q, i) => { const a = latest(s, 'on_' + i, qids), L = quizLang(q); c[L][1]++; if (a && a.ok) c[L][0]++; if (a && a.ms && !a.ho) times.push(a.ms); det.on.push(a ? (a.ok ? 1 : 0) : null); });
    let tOk = 0, tTay = 0; const g = { 2: 0, 1: 0, 0: 0 };
    TONES.forEach((x, i) => { const a = latest(s, 'tone_' + i, qids); if (a && a.ok) tOk++; if (a && a.tay) tTay++; if (a && a.ms && !a.ho && !a.tay) times.push(a.ms); det.tone.push(a ? (a.ok ? 1 : 0) : null); const v = (m.tone || {})[i]; if (v !== undefined && v !== null) g[v]++; });
    const cnv = Object.values(m.cn || {}).filter(v => v != null), cnTxt = cnv.length ? `tự nói ${cnv.filter(v => v === 2).length} · cùng cô ${cnv.filter(v => v === 1).length} · chưa ${cnv.filter(v => v === 0).length}` : '';
    let dOk = 0, dN = 0; for (let i = 0; i < DTC_N; i++) { const a = latest(s, 'dtc_' + i, qids); if (a) { dN++; if (a.ok) dOk++; } }
    let pOk = 0, pN = 0; if (PB) PB.luyen.forEach((_, i) => { const a = latest(s, 'pb_' + i, qids); if (a) { pN++; if (a.ok) pOk++; } });
    let say = [0, 0], hear = [0, 0];
    Object.entries(plog).forEach(([key, t]) => {
      if (!t) return;
      const listener = seatsIn().find(x => x.id === t.b), a = listener ? answerOf(room, listener, 'pair_' + key) : (t.b === 'co' ? { ok: true, co: 1 } : null);
      if (!a) return;
      if (t.a === s.id && t.b !== 'co') { say[1]++; if (a.ok) say[0]++; }
      if (t.b === s.id) { hear[1]++; if (a.ok) hear[0]++; det.pair.push({ k: PAIR_POOL[t.k].k, l: t.l, ok: a.ok ? 1 : 0 }); }
    });
    let bA = 0, bOk = 0; const bpre = 'boss_' + ((st.boss || {}).run || 0) + '_';
    Object.entries(room.answers || {}).forEach(([q, o]) => { if (q.indexOf(bpre) !== 0) return; s.ids.forEach(id => { if (o && o[id]) { bA++; if (o[id].ok) bOk++; } }); });
    let lSay = [0, 0], lHear = [0, 0];
    Object.entries(llog).forEach(([key, t]) => {
      if (!t) return;
      const qid = 'lop_' + key, others = seatsIn().filter(x => x.id !== t.a);
      if (t.a === s.id) { const ans = others.map(x => answerOf(room, x, qid)).filter(Boolean); if (ans.length) { lSay[1] += ans.length; lSay[0] += ans.filter(a => a.ok).length; } }
      else { const a = answerOf(room, s, qid); if (a) { lHear[1]++; if (a.ok) lHear[0]++; } }
    });
    const pd = Object.values(m.pd || {}).filter(v => v !== null && v !== undefined), h = m.h || {}, intro = m.intro || {};
    const lv = v => v === 2 ? 'tự nói' : v === 1 ? 'nói cùng cô' : '';
    Object.assign(r, {
      onEN: `${c.en[0]}/${c.en[1]}`, onZH: `${c.zh[0]}/${c.zh[1]}`, doc: `${c.doc[0]}/${c.doc[1]}`,
      tg: times.length ? (times.reduce((x, y) => x + y, 0) / times.length / 1000).toFixed(1) : '',
      toneChon: `${tOk}/${TONES.length}` + (tTay ? ` (bay tay ${tTay})` : ''), toneCham: (g[2] + g[1] + g[0]) ? `chuẩn ${g[2]} · gần ${g[1]} · cần luyện ${g[0]}` : '',
      doiNoi: say[1] ? `${say[0]}/${say[1]}` : '', doiNghe: hear[1] ? `${hear[0]}/${hear[1]}` : '',
      boss: bA ? `${bOk}/${bA}` : '', dtc: dN ? `${dOk}/${dN}` : '', cn: cnTxt, pb: pN ? `${pOk}/${pN}` : '',
      xep0: xepRes(s, 0, qids), xep1: xepRes(s, 1, qids),
      lopNoi: lSay[1] ? `${lSay[0]}/${lSay[1]} bạn hiểu` : '', lopNghe: lHear[1] ? `${lHear[0]}/${lHear[1]}` : '',
      chaoEN: lv(intro.en), chaoZH: lv(intro.zh), pd: pd.length ? pd.map(v => ['chưa', 'cùng cô', 'được'][v]).join(', ') : '',
      h1: h.td ?? '', h2: h.cx ?? '', h3: h.tt ?? '', note: m.note || '', detail: JSON.stringify(det)
    }, typeof RES_B === 'function' ? RES_B(s, m, qids) : {}, (t => ({ tay: t.tay, dung: t.dung, noi: t.noi, adj: t.adj, sao: t.sao, tieu: starTitle(t)[0] }))(seatStars(room, s)));
    return r;
  });
}
const COLS = [['kid', 'Tên con'], ['parent', 'Ba/mẹ'], ['src', 'Vào lớp'], ['onEN', 'Ôn nhanh EN'], ['onZH', 'Ôn nhanh ZH'], ['doc', 'Nghe và nhìn chữ'], ['tg', 'TB phản hồi (giây)'],
  ['toneChon', 'Thanh điệu chọn đúng'], ['toneCham', 'Cô chấm thanh điệu'], ['doiNoi', 'Đôi bạn: bạn hiểu con nói'], ['doiNghe', 'Đôi bạn: con nghe đúng'], ['lopNoi', 'Cô giáo nhỏ: cả lớp hiểu con nói'], ['lopNghe', 'Cô giáo nhỏ: con nghe bạn đúng'], ['boss', 'Đập chuột: đúng/câu'], ['xep0', 'Xếp tranh (nghe EN, xếp ZH)'], ['xep1', 'Xếp tranh (nghe ZH, xếp EN)'],
  ['chaoEN', 'Chào bạn EN'], ['chaoZH', 'Chào bạn ZH'], ['dtc', 'Đọc theo cô: chọn tranh đúng'], ['cn', 'Cô nói, con nói tiếng kia']].concat(PB ? [['pb', PB.ten + ': chọn chữ đúng']] : []);
/* cột riêng của bản khung mới: ghi ở CUỐI dòng báo cáo để tab "Lớp Zoom" không lệch cột với các buổi trước */
const COLS_X = typeof COLS_B !== 'undefined' ? COLS_B : [];
function drawResults() {
  const rows = results();
  const sel = (id, k, v) => `<div class="h4">${[2, 1, 0].map(n => { const L = H4[k].lv[n]; return `<button class="h4b l${n}${String(v) === String(n) ? ' on' : ''}" data-h="${id}|${k}|${n}" title="${esc(L[1])}">${n} · ${esc(L[0])}</button>`; }).join('')}</div>`;
  $('#body').innerHTML = `<div style="padding:12px 14px 40px"><div class="panel">
    <h3>Kết quả phòng ${CODE} · ${esc((room.state || {}).ngay || today())}</h3>
    <p class="small">Mỗi bé một dòng, tách EN và ZH. Chưa trả lời không tính là sai. 4H điều chỉnh: thái độ, cảm xúc, tương tác với bạn (0–2).</p>
    <div class="ctl"><button class="btn" id="send">📤 Gửi về Sheet & cộng sao vào web cuộc thi</button><button class="btn ghost" id="csv">⬇ Tải CSV</button><button class="btn ghost" id="ph">🗑 Xóa ảnh các con khỏi phòng</button></div>
    <div id="sendMsg"></div>
    <details class="h4-guide" open><summary>Mốc chấm 4H (bấm một mốc, bấm lại để bỏ)</summary><div class="two" style="grid-template-columns:repeat(3,1fr)">${Object.values(H4).map(h => `<div><b>${h.n}</b>${[2, 1, 0].map(n => `<div class="small"><b>${n} · ${esc(h.lv[n][0])}</b>: ${esc(h.lv[n][1])}</div>`).join('')}</div>`).join('')}</div></details>
    <div class="scroll-x"><table class="res"><tr>${COLS.map(c => `<th>${c[1]}</th>`).join('')}<th>✋ Giơ tay</th><th>✅ Đúng</th><th>🎤 Phát biểu</th><th>± sao</th><th>⭐ Sao</th><th>Thái độ</th><th>Cảm xúc</th><th>Tương tác</th><th>Ghi chú của cô</th>${COLS_X.map(c => `<th>${c[1]}</th>`).join('')}</tr>
    ${rows.map(r => `<tr>${COLS.map(c => `<td>${esc(r[c[0]])}</td>`).join('')}<td>${r.tay}</td><td>${r.dung}</td><td>${r.noi}</td><td><input type="number" class="adj" data-adj="${r.id}" value="${r.adj}" step="1" style="width:62px"></td><td><b>⭐ ${r.sao}</b><br><small>${esc(r.tieu)}</small></td><td>${sel(r.id, 'td', r.h1)}</td><td>${sel(r.id, 'cx', r.h2)}</td><td>${sel(r.id, 'tt', r.h3)}</td>
      <td><textarea data-note="${r.id}">${esc(r.note)}</textarea></td>${COLS_X.map(c => `<td>${esc(r[c[0]])}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${COLS.length + 9}">Chưa có bé nào.</td></tr>`}</table></div></div></div>`;
  $$('[data-h]').forEach(x => x.onclick = () => { const [id, k, n] = x.dataset.h.split('|'), cur = ((((room.marks || {})[id] || {}).h) || {})[k]; mark(id, 'h/' + k, cur === +n ? null : +n); });
  $$('[data-note]').forEach(x => x.onchange = () => mark(x.dataset.note, 'note', x.value.trim() || null));
  $$('[data-adj]').forEach(x => x.onchange = () => mark(x.dataset.adj, 'adj', Math.round(+x.value || 0) || null));
  $('#csv').onclick = () => downloadCSV(results());
  $('#send').onclick = sendSheet;
  $('#ph').onclick = () => {
    if (!confirm('Xóa ảnh của các con khỏi phòng này? Lớp sẽ hiện avatar thay cho ảnh.')) return;
    Object.entries(room.players || {}).forEach(([id, p]) => { if (p && p.photo) DB.set(base() + '/players/' + id + '/photo', null).catch(err); });
    toast('Đã xóa ảnh khỏi phòng.');
  };
}
/* Mốc chấm 4H điều chỉnh cho buổi Zoom (0–2). Sửa câu chữ ở đây nếu cô muốn đổi mốc. */
const H4 = {
  td: { n: 'Thái độ', lv: { 2: ['Tự giác', 'Tập trung gần cả buổi, tự chạm và trả lời ngay khi cô hỏi'], 1: ['Khi nhắc', 'Tham gia khi cô gọi tên hoặc ba mẹ nhắc, lúc tập trung lúc xao nhãng'], 0: ['Cần hỗ trợ', 'Chưa muốn tham gia, ba mẹ phải làm cùng hoặc con rời màn hình'] } },
  cx: { n: 'Cảm xúc', lv: { 2: ['Hào hứng', 'Vui, cười, hăng hái, muốn được chọn, khoe khi đúng'], 1: ['Bình thường', 'Lúc đầu còn ngại, vui dần lên hoặc bình thản cả buổi'], 0: ['Còn ngại', 'Rụt rè, lo lắng, không muốn nói hoặc muốn dừng sớm'] } },
  tt: { n: 'Tương tác với bạn', lv: { 2: ['Chủ động', 'Tự hỏi, đáp bạn, chơi đôi bạn tốt, cổ vũ bạn'], 1: ['Khi cô gợi ý', 'Hỏi, đáp bạn khi cô mời; chơi đôi bạn được nhưng còn chờ cô'], 0: ['Chưa', 'Chưa nói với bạn, chưa tham gia trò đôi bạn'] } }
};
function h4Txt(k, v) { return v === '' || v === undefined || v === null ? '' : `${v} – ${H4[k].lv[v][0]}`; }
function csvRows(rows) {
  const head = ['Mã phòng', 'Ngày', 'Mã chỗ ngồi', 'Mã bé web'].concat(COLS.map(c => c[1]), ['Thái độ', 'Cảm xúc', 'Tương tác', 'Ghi chú', 'Chi tiết', 'Giơ tay', 'Trả lời đúng', 'Phát biểu', '± sao', 'Sao', 'Danh hiệu'], COLS_X.map(c => c[1]));
  const date = (room.state || {}).ngay || today();
  return [head].concat(rows.map(r => [CODE, date, r.id, r.web].concat(COLS.map(c => r[c[0]]), [h4Txt('td', r.h1), h4Txt('cx', r.h2), h4Txt('tt', r.h3), r.note, r.detail, r.tay, r.dung, r.noi, r.adj, r.sao, r.tieu], COLS_X.map(c => r[c[0]]))));
}
function downloadCSV(rows) {
  const csv = '﻿' + csvRows(rows).map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `lop-zoom-${LZ_CFG.khoa}-v${LZ_CFG.vong}-${CODE}-${today()}.csv`; a.click();
}
async function sendSheet() {
  const m = $('#sendMsg'); m.innerHTML = '<p class="msg">Đang gửi…</p>';
  const ngay = (room.state || {}).ngay || today(), rows = results();
  let msg = '';
  try {
    const j = await apiPost({ action: 'zoom', room: CODE, ngay, lop: LZ_CFG.ten, rows: csvRows(rows) });
    msg = j && j.ok ? `<p class="msg">Đã ghi ${j.n} dòng vào tab "Lớp Zoom" của Sheet.</p>` : '<p class="msg err">Máy chủ chưa nhận báo cáo. Cô bấm Tải CSV để giữ kết quả.</p>';
    if (DK.ok) { try { if (await saveDD(true)) msg = '<p class="msg">Đã lưu điểm danh vào tab "Đăng ký slot".</p>' + msg; } catch (e) { } }
  } catch (e) { m.innerHTML = '<p class="msg err">Chưa gửi được (mạng hoặc máy chủ chưa cập nhật). Cô bấm Tải CSV để giữ kết quả.</p>'; return; }
  /* cộng sao vào ví sao web cuộc thi (tab "Sao Zoom"; gửi lại cùng phòng + ngày thì ghi đè, không cộng trùng) */
  try {
    const pg = await (await fetch(LZ_API + '?action=ping&t=' + Date.now())).json();
    if (!pg || !(pg.v >= 16)) { m.innerHTML = msg + `<p class="msg err">Chưa cộng sao: máy chủ đang ở bản v${pg && pg.v}. Cần triển khai <b>apps-script/Code.gs</b> bản v16.</p>`; return; }
    const j2 = await apiPost({ action: 'zoommm', chiSao: true, buoi: 'phong' + CODE + '-' + ngay, ngay, lop: LZ_CFG.ten, khoa: LZ_CFG.khoa, vong: LZ_CFG.vong,
      rows: rows.map(r => ({ ma: r.id, kid: r.kid, parent: r.parent, web: r.web, tay: r.tay, dung: r.dung, rong: 0, noi: r.noi, sao: r.sao, note: r.note })) });
    if (!j2 || !j2.ok) throw new Error('không nhận');
    const need = (j2.rows || []).filter(x => !x.web).map(x => (rows.find(r => r.id === x.ma) || {}).kid).filter(Boolean);
    m.innerHTML = msg + `<p class="msg">⭐ Đã ghi sao của ${j2.n} bé vào tab "Sao Zoom". ${need.length ? `<b>Chưa ghép được với tài khoản web cuộc thi: ${need.map(esc).join(', ')}</b> (bé không vào bằng máy đã đăng nhập web cuộc thi, hoặc tên khác trên web). Sale dán mã bé vào cột "Mã bé web" của tab "Sao Zoom" là web tự cộng sao.` : 'Các bé đã ghép với tài khoản web cuộc thi: lần tới con mở web là thấy sao trong ví đổi quà.'}</p>`;
  } catch (e) { m.innerHTML = msg + '<p class="msg err">Chưa cộng sao được (mạng hoặc máy chủ). Cô bấm lại sau; gửi lại không bị cộng trùng.</p>'; }
}

/* ======================= Đăng ký lịch: mã cô, lịch, danh sách bé, điểm danh =======================
   Máy chủ: apps-script/LopZoomDangKy.gs (POST zoomco: op lich / ds / dd). Cô nhập "Mã cô lớp Zoom" một lần trên máy này (lz-co-ma).
   Danh sách bé đã đăng ký được đưa vào phòng thành chỗ ngồi (players/dk_<mã đăng ký>, chỉ có tên bé), bé vào đúng tên tự nhận chỗ.
   Tuổi, trình độ, tên ba mẹ chỉ hiện trên máy cô, không ghi vào phòng. Điểm danh lưu ở marks/<chỗ>/dd (1 có mặt, 0 vắng). */
/* Link cô có sẵn danh sách bé (?ds=…), không cần máy chủ: mã hoá của [[mã đăng ký, tên bé, mã ảnh Drive]].
   Ảnh lấy thẳng từ thư mục Drive của đội (đã mở công khai bằng link), chỉ giữ địa chỉ ảnh trong phòng. Danh sách nằm trong link gửi cô, không nằm trong kho. */
const driveImg = id => 'https://lh3.googleusercontent.com/d/' + id + '=w240';
function parseLinkDs(raw) {
  try {
    let b = String(raw || '').replace(/-/g, '+').replace(/_/g, '/'); b += '='.repeat((4 - b.length % 4) % 4);
    const j = JSON.parse(decodeURIComponent(escape(atob(b))));
    return (Array.isArray(j) ? j : []).slice(0, 40).map(a => ({ id: String(a[0] || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 12), ten: String(a[1] || '').trim().replace(/\s+/g, ' ').slice(0, 60), p: /^[\w-]{20,60}$/.test(String(a[2] || '')) ? String(a[2]) : '' })).filter(x => x.id && x.ten);
  } catch (e) { return []; }
}
const LINK_DS = parseLinkDs(QS.get('ds'));
function seedLink() {
  if (!LINK_DS.length) return;
  const P = room.players || {}, have = seatsAll(); let n = 0;
  LINK_DS.forEach(x => {
    const id = 'dk_' + x.id, url = x.p ? driveImg(x.p) : '', seat = have.find(t => t.id === id || normName(t.kid) === normName(x.ten));
    if (seat) { if (url && /^dk_/.test(seat.id) && !seat.photo) DB.update(base() + '/players/' + seat.id, { photo: url }).catch(err); return; }
    DB.set(base() + '/players/' + id, Object.assign({ kid: x.ten, parent: '', ava: AVATARS[(Object.keys(P).length + n) % AVATARS.length].id, src: 'dk', ok: true, ord: DB.now() + n, t: DB.now() }, url ? { photo: url } : {})).catch(err);
    n++;
  });
}
const MA_CO_KEY = 'lz-co-ma';
const maCo = () => String(lsGet(MA_CO_KEY, '') || '');
let DK = {};
function dkReset() { DK = { ok: false, loading: false, err: '', lich: null, ds: [], saving: false, msg: '', tried: false }; }
dkReset();
async function coApi(op, extra) { return apiPost(Object.assign({ action: 'zoomco', op, mac: maCo() }, extra || {})); }
const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
function lichTxt(l) {
  const m = String(l.ngay || '').match(/(\d{4})-(\d{2})-(\d{2})/); if (!m) return `${l.ngay || ''} · ${l.bd}–${l.kt}`;
  return `${THU[new Date(+m[1], +m[2] - 1, +m[3]).getDay()]} ${+m[3]}/${+m[2]} · ${l.bd}–${l.kt}`;
}
function maCoForm(msg, bad) {
  return `<p class="${bad ? 'msg err' : 'tip'}">${esc(msg)}</p><div class="ctl" style="margin-top:0"><input id="macIn" autocomplete="off" maxlength="12" placeholder="Mã cô" aria-label="Mã cô" style="padding:8px 12px;font-size:18px;font-weight:800;letter-spacing:2px;text-transform:uppercase;width:170px;border:2px solid var(--line);border-radius:12px"><button class="btn sm" id="macOk">Xem danh sách</button></div>
    <p class="small">Mã cô do đội gửi (nằm ở tab "Cài đặt quản trị" của Sheet, dòng "Mã cô lớp Zoom"). Cô chỉ nhập một lần trên mỗi máy. Không gửi mã này cho ba mẹ.</p>`;
}
function bindMaCo(root, again) {
  const go = () => { const v = $('#macIn', root).value.replace(/[^A-Za-z0-9]/g, '').toUpperCase(); if (!v) return toast('Cô nhập Mã cô nhé.'); lsSet(MA_CO_KEY, v); again(); };
  $('#macOk', root).onclick = go; $('#macIn', root).onkeydown = e => { if (e.key === 'Enter') go(); };
}
const coLoi = r => r && r.err === 'khoa' ? 'Nhập sai Mã cô quá nhiều lần. Đợi 15 phút rồi thử lại.' : r && r.err === 'ma_co' ? 'Mã cô chưa đúng. Cô nhập lại giúp em nhé.' : 'Máy chủ chưa cập nhật bản mới (cần Apps Script v22) hoặc đang bận. Cô thử lại sau ít phút.';
/* Màn mở lớp: các khung giờ đã có bé đăng ký */
async function lichBox() {
  const box = $('#lichBox'); if (!box) return;
  if (!maCo()) { box.innerHTML = maCoForm('Cô nhập Mã cô để xem các khung giờ đã có bé đăng ký, rồi bấm mở đúng lớp.'); bindMaCo(box, lichBox); return; }
  box.innerHTML = '<p class="small">Đang tải lịch…</p>';
  let r; try { r = await coApi('lich'); } catch (e) { r = null; }
  if (!$('#lichBox')) return;
  if (!r || !r.ok) {
    if (r && r.err === 'ma_co') lsSet(MA_CO_KEY, '');
    box.innerHTML = (r && (r.err === 'ma_co') ? maCoForm(coLoi(r), true) : `<p class="msg err">${esc(r ? coLoi(r) : 'Chưa kết nối được máy chủ. Cô kiểm tra mạng rồi thử lại.')}</p><div class="ctl"><button class="btn ghost sm" id="lichRe">Thử lại</button></div>`);
    if (r && r.err === 'ma_co') bindMaCo(box, lichBox); else $('#lichRe').onclick = lichBox;
    return;
  }
  const hn = today();
  box.innerHTML = r.lich.map(l => `<div class="lich-row${l.ngay === hn ? ' today' : ''}"><div><b>${esc(lichTxt(l))}</b>${l.ngay === hn ? ' <span class="tag dk">hôm nay</span>' : ''}<div class="small">${l.dk} bé đăng ký · mã phòng ${esc(l.phong)}${l.mo ? '' : ' · đã đóng đăng ký'}</div></div>
    <div class="ctl">${Object.entries(LZ_LOPS).map(([id, c]) => `<button class="btn sm${id === LZ_LOP ? ' red' : ' ghost'}" data-sl="${esc(l.phong)}|${id}">Mở lớp · ${esc(c.ten)}</button>`).join('')}</div></div>`).join('')
    + '<p class="small">Mở lớp xong, thẻ <b>Điểm danh</b> có danh sách bé đã đăng ký của khung giờ đó. <a href="#" id="macDoi">Đổi Mã cô</a></p>';
  $$('[data-sl]').forEach(b => b.onclick = () => { const [code, lop] = b.dataset.sl.split('|'); if (lop === LZ_LOP) openFixed(code); else location.assign(lopUrl(lop, { mo: code, phong: null, moi: null })); });
  $('#macDoi').onclick = e => { e.preventDefault(); lsSet(MA_CO_KEY, ''); lichBox(); };
}
/* Trong phòng: tải danh sách đăng ký của khung giờ, đưa vào phòng */
async function loadDK(manual) {
  if (!maCo()) { DK.err = 'ma_co'; draw(); return; }
  DK.loading = true; DK.err = ''; draw();
  let r; try { r = await coApi('ds', { phong: CODE }); } catch (e) { r = null; }
  DK.loading = false;
  if (r && r.ok) { DK.ok = true; DK.lich = r.lich; DK.ds = r.ds || []; DK.err = ''; seedSeats(manual); }
  else if (r && r.err === 'ma_co') { lsSet(MA_CO_KEY, ''); DK.ok = false; DK.err = 'ma_co'; }
  else { DK.ok = false; DK.err = r ? r.err || 'mang' : 'mang'; DK.errR = r; }
  draw();
}
function restoreDd(seatId, x) {
  const cur = ((room.marks || {})[seatId] || {}).dd;
  if (cur === undefined && (x.dd === 'Có mặt' || x.dd === 'Vắng')) mark(seatId, 'dd', x.dd === 'Có mặt' ? 1 : 0);
}
function seedSeats(manual) {
  const P = room.players || {}, have = seatsAll();
  let n = 0;
  DK.ds.forEach(x => {
    const id = 'dk_' + x.id, seat = have.find(s => s.id === id || normName(s.kid) === normName(x.ten));
    if (seat) {   // chỗ dk_ đã có từ trước (bản chưa có ảnh): bổ sung ảnh nhỏ cho bé ba mẹ đồng ý
      if (x.nho && /^dk_/.test(seat.id) && !seat.photo) DB.update(base() + '/players/' + seat.id, { photo: x.nho }).catch(err);
      return restoreDd(seat.id, x);
    }
    DB.set(base() + '/players/' + id, Object.assign({ kid: x.ten, parent: '', ava: AVATARS[(Object.keys(P).length + n) % AVATARS.length].id, src: x.bs ? 'go' : 'dk', ok: true, ord: DB.now() + n, t: DB.now() }, x.nho ? { photo: x.nho } : {})).catch(err);
    restoreDd(id, x); n++;
  });
  if (manual) toast(n ? `Đã thêm ${n} bé từ danh sách đăng ký vào phòng.` : 'Các bé đã đăng ký đều đã có trong phòng.');
}
function dkInfo(s) {
  return DK.ds.find(x => 'dk_' + x.id === s.id) || DK.ds.find(x => normName(x.ten) === normName(s.kid)) || null;
}
function drawDD() {
  const seats = seatsIn(), M = room.marks || {}, P = room.players || {};
  const vDd = s => (M[s.id] || {}).dd;
  const co = seats.filter(s => vDd(s) === 1).length, vang = seats.filter(s => vDd(s) === 0).length, chua = seats.length - co - vang;
  const dangKy = DK.ds.filter(x => !x.bs).length;
  let top = '';
  if (!maCo() || DK.err === 'ma_co') top = maCoForm(DK.err === 'ma_co' ? 'Mã cô chưa đúng. Cô nhập lại giúp em nhé.' : 'Cô nhập Mã cô để xem danh sách bé đã đăng ký của khung giờ này.', DK.err === 'ma_co');
  else if (DK.loading && !DK.ok) top = '<p class="small">Đang tải danh sách đăng ký…</p>';
  else if (DK.err === 'phong') top = '<p class="tip">Phòng này không thuộc lịch đăng ký (phòng cô tự mở). Cô vẫn điểm danh được ở dưới nhưng chưa lưu về Sheet. Muốn có danh sách đăng ký, cô mở lớp từ thẻ "Lịch đã đăng ký" ở màn mở lớp.</p>';
  else if (DK.err) top = `<p class="msg err">${esc(DK.err === 'khoa' ? coLoi({ err: 'khoa' }) : coLoi(DK.errR || {}))}</p><div class="ctl"><button class="btn ghost sm" id="ddRe">Thử lại</button></div>`;
  const rows = seats.map(s => {
    const x = dkInfo(s), v = vDd(s), tuoi = x && x.tuoi ? x.tuoi : (P[s.id] || {}).tuoi;
    const tag = x && x.bs ? '<span class="tag tam">cô thêm</span>' : s.src === 'dk' || x ? '<span class="tag dk">đã đăng ký</span>' : x && x.bs ? '<span class="tag tam">cô thêm</span>' : s.src === 'go' ? '<span class="tag tam">cô thêm</span>' : '<span class="tag zoom">chưa đăng ký</span>';
    const xn = x && !x.bs && x.xn && x.xn !== 'Đã xác nhận' ? ` <span class="tag tam" title="Ban tổ chức chưa ghi xác nhận ở cột Xác nhận tham gia của Sheet">${esc(x.xn.toLowerCase())}</span>` : '';
    const chips = [tuoi ? tuoi + ' tuổi' : '', x && x.ls ? 'Anh: ' + x.ls : '', x && x.zh ? 'Trung: ' + x.zh : ''].filter(Boolean).map(t => `<span class="chip">${esc(t)}</span>`).join('');
    const ph = (x && x.ph) || s.parent || '';
    return `<div class="dd-row${v === 1 ? ' co' : v === 0 ? ' vang' : ''}"><img src="${faceOf(s)}" alt="">
      <div><b>${esc(s.kid)}</b> ${tag}${xn}<span class="dot${s.on ? ' on' : ''}" title="${s.on ? 'Đã vào lớp trên web' : 'Chưa vào lớp trên web'}"></span>
        <div class="small">${esc(ph)}${ph && s.on ? ' · ' : ''}${s.on ? 'đã vào web' : ''}</div><div>${chips}</div>
        ${x && (x.muon || x.hoc) ? `<details class="small"><summary>Ba mẹ chia sẻ</summary>${x.hoc ? esc('Đã học: ' + x.hoc + '. ') : ''}${esc(x.muon || '')}</details>` : ''}</div>
      <div class="dd-btns"><button class="mk${v === 1 ? ' on' : ''}" data-dd="${s.id}|1">✅ Có mặt</button><button class="mk${v === 0 ? ' on o' : ''}" data-dd="${s.id}|0">❌ Vắng</button></div></div>`;
  }).join('') || '<p class="small">Chưa có bé nào trong phòng. Cô thêm bạn ở ô dưới, hoặc chờ ba mẹ nhập mã phòng.</p>';
  $('#body').innerHTML = `<div style="padding:12px 14px 40px;max-width:960px"><div class="panel">
    <h3>Điểm danh · ${DK.lich ? esc(lichTxt(DK.lich)) : 'phòng ' + CODE}</h3>
    ${top}
    <div class="dd-sum"><span style="background:#DDF6E5;color:#1E7A48">Có mặt ${co}</span><span style="background:#FFE9D2;color:#A85A00">Vắng ${vang}</span><span>Chưa điểm danh ${chua}</span>${DK.ok ? `<span style="background:var(--sky-soft);color:#1a6aa8">Đăng ký ${dangKy}</span>` : ''}</div>
    ${rows}
    <div class="ctl"><button class="btn ghost sm" id="ddWeb" title="Bé đã vào lớp trên web mà cô chưa bấm gì thì tính là có mặt">✓ Bé đã vào web = có mặt</button></div>
    <h3 style="margin-top:14px">➕ Thêm bạn chưa đăng ký</h3>
    <div class="ctl" style="margin-top:0"><input id="ddk" placeholder="Tên bé" autocomplete="off" style="padding:8px 12px;font-size:16px;border:2px solid var(--line);border-radius:12px;width:200px"><input id="ddt" placeholder="Tuổi" inputmode="numeric" maxlength="2" autocomplete="off" style="padding:8px 12px;font-size:16px;border:2px solid var(--line);border-radius:12px;width:80px"><button class="btn sm" id="ddAdd">Thêm bạn</button></div>
    <div class="ctl"><button class="btn" id="ddSave" ${DK.ok && !DK.saving ? '' : 'disabled style="opacity:.5"'}>💾 Lưu điểm danh về Sheet</button><button class="btn ghost sm" id="ddRe2" ${maCo() ? '' : 'hidden'}>↻ Tải lại danh sách đăng ký</button></div>
    <div id="ddMsg">${DK.msg ? `<p class="msg${/^Chưa/.test(DK.msg) ? ' err' : ''}">${esc(DK.msg)}</p>` : ''}</div>
    <p class="small">Điểm danh được giữ trong phòng. Bấm Lưu để ghi vào cột "Điểm danh" của tab "Đăng ký slot" (bạn cô thêm sẽ thành dòng mới, Trạng thái "Bổ sung tại lớp"). Khi cô bấm "Gửi về Sheet &amp; cộng sao" ở thẻ Kết quả, điểm danh cũng được lưu.</p>
  </div></div>`;
  if (!maCo() || DK.err === 'ma_co') bindMaCo($('#body'), () => loadDK(true));
  $$('[data-dd]').forEach(b => b.onclick = () => { const [id, v] = b.dataset.dd.split('|'), cur = ((room.marks || {})[id] || {}).dd; mark(id, 'dd', cur === +v ? null : +v); });
  $('#ddWeb').onclick = () => { const k = seatsIn().filter(s => s.on && vDd(s) === undefined); k.forEach(s => mark(s.id, 'dd', 1)); toast(k.length ? `Đã tính ${k.length} bé có mặt.` : 'Không có bé nào cần tính thêm.'); };
  const add = () => {
    const k = $('#ddk').value.trim().replace(/\s+/g, ' '); if (!k) return toast('Cô gõ tên bé nhé.');
    const have = seatsAll().find(s => normName(s.kid) === normName(k));
    if (have) { toast(have.kid + ' đã có trong danh sách rồi.'); return; }
    const t = Math.floor(+$('#ddt').value), id = 't_' + rid(), p = { kid: k, parent: '', ava: AVATARS[Object.keys(room.players || {}).length % AVATARS.length].id, src: 'go', ok: true, ord: DB.now(), t: DB.now() };
    if (t >= 2 && t <= 15) p.tuoi = t;
    DB.set(base() + '/players/' + id, p).then(() => mark(id, 'dd', 1)).catch(err);
    toast('Đã thêm ' + k + ' (có mặt).');
  };
  $('#ddAdd').onclick = add; $('#ddk').onkeydown = $('#ddt').onkeydown = e => { if (e.key === 'Enter') add(); };
  const re = () => loadDK(true);
  $('#ddRe') && ($('#ddRe').onclick = re); $('#ddRe2') && ($('#ddRe2').onclick = re);
  $('#ddSave').onclick = () => saveDD(false);
}
/* Lưu điểm danh về Sheet. Bé đăng ký: theo mã đăng ký. Bé cô thêm / bé tự vào chưa đăng ký: gửi tên (chưa bấm gì thì tính có mặt) */
async function saveDD(auto) {
  if (!DK.ok) return false;
  const M = room.marks || {}, P = room.players || {}, dd = {}, them = [];
  seatsIn().forEach(s => {
    const v = (M[s.id] || {}).dd, st = v === 1 ? 'Có mặt' : v === 0 ? 'Vắng' : '';
    if (/^dk_/.test(s.id)) dd[s.id.slice(3)] = st;
    else them.push({ id: s.id, ten: s.kid, tuoi: (P[s.id] || {}).tuoi, dd: st || 'Có mặt' });
  });
  DK.saving = true; DK.msg = ''; if (TAB === 'dd') draw();
  let r; try { r = await coApi('dd', { phong: CODE, dd, them }); } catch (e) { r = null; }
  DK.saving = false;
  if (r && r.ok) {
    DK.ds = r.ds || DK.ds;
    const c1 = Object.values(dd).filter(v => v === 'Có mặt').length + them.filter(t => t.dd === 'Có mặt').length, v1 = Object.values(dd).filter(v => v === 'Vắng').length + them.filter(t => t.dd === 'Vắng').length;
    DK.msg = `Đã lưu điểm danh về Sheet: ${c1} có mặt, ${v1} vắng${r.moi ? `, thêm ${r.moi} bạn mới` : ''}.`;
  } else DK.msg = 'Chưa lưu được điểm danh: ' + (r ? coLoi(r) : 'mạng hoặc máy chủ chưa phản hồi') + ' Cô thử lại, điểm danh vẫn được giữ trong phòng.';
  draw();
  return !!(r && r.ok);
}

/* ======================= khởi động ======================= */
(async function () {
  try { await DB.init(); } catch (e) { console.error(e); app.innerHTML = '<div class="wrap"><div class="card"><h2>Chưa kết nối được Firebase</h2><p>' + esc(e.message || e) + '</p></div></div>'; return; }
  DB.onConn(ok => $('#net').classList.toggle('off', !ok));
  /* link của cô có sẵn Mã cô (?mac=…): lưu vào máy này rồi bỏ khỏi thanh địa chỉ, cô bấm là có ngay danh sách bé */
  if (QS.get('mac')) {
    const m = QS.get('mac').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 12); if (m) lsSet(MA_CO_KEY, m);
    const q = new URLSearchParams(location.search); q.delete('mac'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
  }
  if (QS.has('moi')) return createRoom();
  const mo = QS.get('mo'); if (mo) return openFixed(mo);
  const q = QS.get('phong'); if (q) return openRoom(q);
  homeScreen();
})();

/* ===== Màn chiếu trên máy khác: lấy link (chép / gửi qua Zalo / quét QR), mở trên máy share Zoom; màn đó chạy theo bảng điều khiển của cô ===== */
function mcLink(code) { return kidLink() + 'index.html?chieu=' + code + '&lop=' + LZ_LOP + (LZ_MOCK ? '&mock=1' : ''); }
function mcCopy(t) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(() => true, () => mcCopyOld(t));
  return Promise.resolve(mcCopyOld(t));
}
function mcCopyOld(t) { try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; } }
function mcQR(box, link) {
  const draw = () => { try { const q = qrcode(0, 'M'); q.addData(link); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true }); } catch (e) { box.textContent = ''; } };
  if (window.qrcode) return draw();
  const sc = document.createElement('script'); sc.src = 'qrcode-gen.js?v=1.4.4';   /* qrcode-generator 1.4.4 (Kazuhiko Arase, MIT), chép sẵn trong kho */
  sc.onload = draw; sc.onerror = () => { box.innerHTML = '<small>Không tải được mã QR, cô dùng nút Sao chép hoặc Gửi.</small>'; }; document.head.appendChild(sc);
}
function mcOpen(code) {
  let el = $('#mcBox');
  if (!el) { el = document.createElement('div'); el.id = 'mcBox'; el.className = 'mc-wrap'; document.body.appendChild(el); }
  const link = mcLink(code), msg = `Màn chiếu Lớp Zoom (phòng ${code}): ${link}`;
  el.innerHTML = `<div class="mc-card" role="dialog" aria-label="Màn chiếu trên máy khác">
    <button class="mc-x" id="mcX" aria-label="Đóng">✖</button>
    <h2>📲 Màn chiếu trên máy khác · phòng <span class="code-big">${code}</span></h2>
    <div class="mc-row"><input id="mcIn" readonly value="${esc(link)}"><div id="mcQR" class="mc-qr" aria-label="Mã QR của link màn chiếu"></div></div>
    <div class="ctl"><button class="btn" id="mcCp">📋 Sao chép link</button>${navigator.share ? '<button class="btn y" id="mcSh">📤 Gửi qua Zalo…</button>' : ''}<a class="btn ghost" href="${esc(link)}" target="_blank" rel="noopener" style="text-decoration:none">↗ Mở thử</a></div>
    <ol class="mc-steps">
      <li>Gửi link sang máy share Zoom: bấm <b>Sao chép</b> rồi dán vào Zalo${navigator.share ? ', hoặc bấm <b>Gửi qua Zalo…</b>' : ''}; hoặc dùng máy kia quét mã QR.</li>
      <li>Trên máy kia mở link, bấm <b>🔊 Bắt đầu chiếu (bật tiếng)</b>. Nên dùng laptop hoặc máy tính bảng xoay ngang.</li>
      <li>Trên Zoom của máy kia: <b>Share Screen</b> → chọn cửa sổ màn chiếu → tích <b>Share sound</b> → Share.</li>
      <li>Cô điều khiển ở màn này như bình thường: bấm gì thì màn chiếu máy kia đổi theo. Máy này không cần bấm "Chia sẻ lên Zoom" hay "Cửa sổ riêng" (để khỏi phát hai tiếng).</li>
    </ol></div>`;
  el.classList.remove('hide');
  const close = () => el.classList.add('hide');
  $('#mcX').onclick = close; el.onclick = e => { if (e.target === el) close(); };
  $('#mcIn').onclick = e => e.target.select();
  $('#mcCp').onclick = () => mcCopy(msg).then(ok => toast(ok ? 'Đã chép link màn chiếu, cô dán vào Zalo nhé.' : 'Chưa chép được, cô bấm vào ô link rồi chép tay.'));
  if ($('#mcSh')) $('#mcSh').onclick = () => navigator.share({ title: 'Màn chiếu Lớp Zoom · phòng ' + code, text: msg, url: link }).catch(() => {});
  mcQR($('#mcQR'), link);
}
