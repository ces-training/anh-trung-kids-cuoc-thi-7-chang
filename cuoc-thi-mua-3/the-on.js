/* =====================================================================
   THẺ ÔN (03/12/2026, phụ huynh hỏi "trong link không có kiểu flashcard để con ôn lại")
   - Thẻ lật của các buổi con đã học: mặt trước tranh + tiếng Anh (nghe giọng Anh), chạm lật: chữ Hán + pinyin (nghe giọng Trung).
   - Từ lấy ở qua-tu.js (thẻ từ theo ngày web, sinh từ bài lớp offline, giống Phòng đổi quà), không thêm chữ Trung mới.
   - Buổi con đã học xong trong chặng này + các ngày của chặng trước + buổi con đang học.
   - Chỉ để ôn, không cộng sao, không gửi gì lên máy chủ. Mở: nút 🃏 Thẻ ôn trên bản đồ (#/the-on).
   ===================================================================== */
const TO = { f: 'all', list: [], k: 0, back: false };

function toDays(g) {   // [{d: ngày web 1–99, lb: nhãn, i: ô trong chặng}]
  const out = [];
  if (CHANG_A > 0) out.push({ d: 0, lb: 'Chặng trước', old: true });
  let cur = false;
  for (let i = 0; i < TOTAL; i++) {
    if (isZoomIdx(i)) continue;
    const done = TEACHER || isDone(g, i);
    if (done) out.push({ d: ngay99(i), lb: 'Buổi ' + learnNo(i), i });
    else if (!cur && isUnlocked(g, i)) { cur = true; out.push({ d: ngay99(i), lb: 'Buổi ' + learnNo(i) + ' · đang học', i, now: true }); }
  }
  return out;
}
function toCardsOf(g, f, days) {
  const T = (window.M3_TU || {})[g] || {}, out = [], seen = {};
  const add = d => (T[d] || []).forEach(c => { if (seen[c[0]]) return; seen[c[0]] = 1; out.push({ en: c[0], zh: c[1], py: c[2], img: c[3], ae: c[4], az: c[5], d }); });
  const pick = f === 'all' ? days : days.filter(x => String(x.old ? 'old' : x.d) === String(f));
  pick.forEach(x => { if (x.old) for (let d = 1; d <= CHANG_A; d++) add(d); else add(x.d); });
  return out;
}

function viewTheOn() {
  document.body.classList.add('hub');
  if (!window.M3_TU) { app.innerHTML = '<div class="screen qscr toscr"><p class="to-note">Đang tải thẻ…</p></div>'; return qcTu(() => { if (/^#\/the-on/.test(location.hash)) viewTheOn(); }); }
  const g = qGroup(), days = toDays(g);
  if (TO.f !== 'all' && !days.some(x => String(x.old ? 'old' : x.d) === String(TO.f))) TO.f = 'all';
  TO.list = toCardsOf(g, TO.f, days); TO.k = Math.min(TO.k, Math.max(0, TO.list.length - 1)); TO.back = false;
  const chip = (f, lb, n) => `<button type="button" class="to-chip ${String(TO.f) === String(f) ? 'on' : ''}" data-f="${esc(f)}">${esc(lb)}${n != null ? ` <small>${n}</small>` : ''}</button>`;
  const allN = toCardsOf(g, 'all', days).length;
  app.innerHTML = `<div class="screen qscr toscr">
    <div class="q-top"><span class="q-back">🃏</span><h2>Thẻ ôn của con</h2></div>
    <p class="to-note">Con chạm vào thẻ để lật: mặt trước là tranh và tiếng Anh, mặt sau là chữ Hán và tiếng Trung. Thẻ của các buổi con đã học.</p>
    <div class="to-chips">${chip('all', 'Tất cả', allN)}${days.slice().reverse().map(x => chip(x.old ? 'old' : x.d, x.lb)).join('')}</div>
    ${TO.list.length ? `<div class="to-stage">
      <button type="button" class="to-card" id="toCard" aria-label="Lật thẻ"></button>
      <div class="to-ctl"><button type="button" class="btn y sm" id="toPrev" aria-label="Thẻ trước">←</button><b id="toNo"></b>
        <button type="button" class="btn sm" id="toNext" aria-label="Thẻ sau">→</button><button type="button" class="btn y sm" id="toMix">🔀 Trộn thẻ</button></div>
    </div>
    <div class="to-grid">${TO.list.map((c, k) => `<button type="button" class="to-mini" data-k="${k}">${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy">` : ''}<b>${esc(c.en)}</b><span lang="zh">${esc(c.zh)}</span></button>`).join('')}</div>`
    : `<div class="to-empty">Con học xong buổi đầu tiên thì thẻ sẽ vào đây nhé! <a class="btn sm" href="#/g/${esc(g)}">🗺️ Về bản đồ</a></div>`}
  </div>`;
  app.querySelectorAll('.to-chip').forEach(b => b.onclick = () => { sfx.pop(); TO.f = b.dataset.f; TO.k = 0; viewTheOn(); });
  if (!TO.list.length) return;
  app.querySelector('#toCard').onclick = () => { sfx.pop(); TO.back = !TO.back; toDraw(true); };
  app.querySelector('#toPrev').onclick = () => { TO.k = (TO.k - 1 + TO.list.length) % TO.list.length; TO.back = false; toDraw(true); };
  app.querySelector('#toNext').onclick = () => { TO.k = (TO.k + 1) % TO.list.length; TO.back = false; toDraw(true); };
  app.querySelector('#toMix').onclick = () => { sfx.pop(); const a = TO.list; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } TO.k = 0; TO.back = false; viewTheOnGrid(); toDraw(true); };
  app.querySelectorAll('.to-mini').forEach(b => b.onclick = () => { TO.k = +b.dataset.k; TO.back = false; toDraw(true); app.querySelector('.to-stage').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  toDraw(false);
}
function viewTheOnGrid() {   // sau khi trộn: vẽ lại lưới theo thứ tự mới
  const gr = app.querySelector('.to-grid'); if (!gr) return;
  gr.innerHTML = TO.list.map((c, k) => `<button type="button" class="to-mini" data-k="${k}">${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy">` : ''}<b>${esc(c.en)}</b><span lang="zh">${esc(c.zh)}</span></button>`).join('');
  gr.querySelectorAll('.to-mini').forEach(b => b.onclick = () => { TO.k = +b.dataset.k; TO.back = false; toDraw(true); app.querySelector('.to-stage').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
}
function toDraw(play) {
  const c = TO.list[TO.k], el = app.querySelector('#toCard'); if (!c || !el) return;
  el.classList.toggle('to-back', TO.back);
  el.innerHTML = TO.back
    ? `<span class="to-face"><span class="to-hz" lang="zh">${esc(c.zh)}</span><span class="to-py">${esc(c.py)}</span><span class="to-en2">${esc(c.en)}</span></span><span class="to-turn">🔊 Chạm để lật lại</span>`
    : `<span class="to-face">${c.img ? `<img src="${esc(c.img)}" alt="">` : ''}<span class="to-en">${esc(c.en)}</span></span><span class="to-turn">${c.zh ? '↻ Chạm để lật: tiếng Trung' : ''}</span>`;
  app.querySelector('#toNo').textContent = (TO.k + 1) + '/' + TO.list.length;
  app.querySelectorAll('.to-mini').forEach((b, k) => b.classList.toggle('on', k === TO.k));
  if (play) { const src = TO.back ? c.az : c.ae; if (src) { try { voicePlay(src); } catch (e) {} } }
}
