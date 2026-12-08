/* Lớp Zoom – Cả lớp đập chuột (màn bé + màn chiếu).
   Hình chuột, hố, bảng gỗ, búa đều vẽ bằng SVG/CSS; nền vườn là tranh có sẵn (xem-truoc/tai-nguyen/qua/bg_vuon.webp).
   Nhạc nền và tiếng đập tự tạo bằng Web Audio (không dùng nhạc có bản quyền); nhạc chỉ phát trên màn chiếu của cô,
   máy bé chỉ phát tiếng "pop / bốp / boing" rất ngắn khi con chạm. Không có tranh AI mới, không có giọng thu mới.
   Dữ liệu giữ y như trận cũ để báo cáo và sao không đổi:
   state.boss {run, dur, t0, end} · answers/boss_<lượt>_<câu>/<uid> {c, ok, ms, at, k, l} · marks/<chỗ>/bx/<lượt>_<mã> (cô bấm ⚡ +1 cho bé 1 máy).
   Luật chơi: mỗi bạn tự trả lời câu hỏi ngẫu nhiên trên máy mình; mỗi câu đúng = đập trúng một chú chuột cầm đúng tranh = +1 cho cả lớp.
   Màn chiếu: mỗi lần có bạn đập trúng, một chú chuột cầm mặt bạn đó chui lên và bị đập "BỐP!"; thanh sao đầy dần theo sức cả lớp;
   giữa trận có "giờ cao điểm" chuột ùa ra, nhạc nhanh hơn. */

/* ---------- hình vẽ ---------- */
function moleSVG() {
  return `<svg class="m-svg" viewBox="0 0 120 100" aria-hidden="true">
    <ellipse class="md" cx="22" cy="26" rx="13" ry="13"/><ellipse class="md" cx="98" cy="26" rx="13" ry="13"/>
    <ellipse cx="22" cy="26" rx="6.5" ry="6.5" fill="#F4B7A8"/><ellipse cx="98" cy="26" rx="6.5" ry="6.5" fill="#F4B7A8"/>
    <path class="mb" d="M10 64C10 30 32 12 60 12s50 18 50 52c0 28-22 38-50 38S10 92 10 64Z"/>
    <ellipse class="mf" cx="60" cy="76" rx="33" ry="23"/>
    <g class="m-eyes"><ellipse cx="41" cy="46" rx="10" ry="11" fill="#fff"/><ellipse cx="79" cy="46" rx="10" ry="11" fill="#fff"/>
      <circle cx="43" cy="48" r="5.6" fill="#2B1B10"/><circle cx="77" cy="48" r="5.6" fill="#2B1B10"/><circle cx="45" cy="45.5" r="2" fill="#fff"/><circle cx="79" cy="45.5" r="2" fill="#fff"/></g>
    <g class="m-dz" stroke="#2B1B10" stroke-width="4" stroke-linecap="round" fill="none"><path d="M33 38l16 16M49 38L33 54"/><path d="M71 38l16 16M87 38L71 54"/></g>
    <circle cx="26" cy="66" r="6.5" fill="#F28B82" opacity=".55"/><circle cx="94" cy="66" r="6.5" fill="#F28B82" opacity=".55"/>
    <ellipse cx="60" cy="63" rx="10" ry="7.5" fill="#F0788F"/><ellipse cx="57" cy="60.5" rx="3.2" ry="2" fill="#fff" opacity=".7"/>
    <g class="m-mouth"><path d="M49 74q11 12 22 0" stroke="#5A2E1B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <rect x="54.5" y="75.5" width="5.5" height="9" rx="1.6" fill="#fff" stroke="#5A2E1B" stroke-width="1.3"/><rect x="60" y="75.5" width="5.5" height="9" rx="1.6" fill="#fff" stroke="#5A2E1B" stroke-width="1.3"/></g>
    <ellipse class="m-ouch" cx="60" cy="80" rx="8" ry="6.5" fill="#5A2E1B"/>
    <g stroke="#5A2E1B" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M16 70l-8-3M16 75l-9 3M104 70l8-3M104 75l9 3"/></g>
  </svg>`;
}
/* búa gỗ đầu đỏ: tay cầm ở trên (chỗ xoay), đầu búa ở dưới đập xuống */
const HAMMER = `<svg viewBox="0 0 140 190" aria-hidden="true"><rect x="62" y="0" width="16" height="126" rx="8" fill="#B87A3C" stroke="#7A4A1D" stroke-width="3"/><rect x="66" y="4" width="4" height="116" rx="2" fill="#E0A862" opacity=".7"/>
  <rect x="12" y="104" width="116" height="62" rx="18" fill="#E3262E" stroke="#8E0F16" stroke-width="4"/><rect x="22" y="112" width="96" height="14" rx="7" fill="#FF7A6E" opacity=".75"/>
  <rect x="12" y="138" width="116" height="10" fill="#FFC72C" opacity=".95"/><path d="M12 104v62M128 104v62" stroke="#8E0F16" stroke-width="4"/></svg>`;
function holeInner(sign) {
  return `<span class="m-back"></span><span class="m-clip"><span class="m-up">${moleSVG()}${sign}<span class="m-fx"></span></span></span><span class="m-lip"></span><span class="hammer">${HAMMER}</span><span class="bop" data-t="BỐP!"></span>`;
}

/* ---------- âm thanh ---------- */
const BA = (() => {
  let ctx = null, master = null, timer = null, step = 0, nextT = 0, mode = 'calm', on = false, vol = 1;
  function C() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (!master) { master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  function tone(f, t, d, type, v, slideTo) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(master); o.start(t); o.stop(t + d + .05);
  }
  function noise(t, d, v, f1, f2, type) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * d)), buf = ctx.createBuffer(1, len, ctx.sampleRate), x = buf.getChannelData(0);
    for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const fl = ctx.createBiquadFilter(); fl.type = type || 'bandpass'; fl.frequency.setValueAtTime(f1, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d);
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    src.connect(fl).connect(g).connect(master); src.start(t); src.stop(t + d);
  }
  /* nhạc nền 16 nhịp: vui nhộn kiểu "oom-pah" khi bình thường, nhanh và dồn dập ở giờ cao điểm, rộn ràng khi thắng */
  const P = {
    calm: { bpm: 128, bass: [48, 0, 0, 0, 55, 0, 0, 0, 53, 0, 0, 0, 55, 0, 0, 0], lead: [76, 0, 79, 0, 81, 79, 0, 76, 74, 0, 76, 0, 72, 0, 74, 0] },
    rush: { bpm: 168, bass: [48, 0, 55, 0, 48, 0, 55, 0, 53, 0, 60, 0, 55, 0, 62, 0], lead: [79, 83, 86, 83, 79, 83, 88, 86, 84, 88, 91, 88, 84, 81, 79, 76] },
    win: { bpm: 140, bass: [48, 0, 52, 0, 55, 0, 52, 0, 53, 0, 57, 0, 55, 0, 59, 0], lead: [72, 76, 79, 84, 79, 84, 88, 84, 77, 81, 84, 89, 84, 88, 91, 96] }
  };
  function schedule() {
    const p = P[mode] || P.calm, spb = 60 / p.bpm / 2;
    while (nextT < ctx.currentTime + .25) {
      const i = step % 16;
      if (p.bass[i]) tone(N(p.bass[i]), nextT, spb * 1.6, 'triangle', .13);
      if (p.lead[i]) { tone(N(p.lead[i]), nextT, spb * .8, 'sine', .07); tone(N(p.lead[i] + 12), nextT, spb * .35, 'triangle', .02); }
      if (i % 4 === 2) { tone(N(60), nextT, .09, 'triangle', .035); noise(nextT, .04, .035, 5200, null, 'highpass'); }   // "pah"
      if (mode === 'rush' && i % 2 === 1) noise(nextT, .03, .03, 8500, null, 'highpass');
      nextT += spb; step++;
    }
  }
  return {
    start() { C(); if (on) return; on = true; step = 0; nextT = ctx.currentTime + .05; timer = setInterval(schedule, 60); },
    stop() { on = false; clearInterval(timer); timer = null; },
    mood(m) { mode = m; },
    vol(v) { vol = v; if (master) master.gain.value = v; },
    /* chuột chui lên: "bloop" nhỏ */
    pop() { C(); const t = ctx.currentTime; tone(280, t, .13, 'sine', .11, 720); },
    /* búa vung xuống: tiếng gió */
    whoosh() { C(); const t = ctx.currentTime; noise(t, .16, .08, 700, 2600); },
    /* búa đập trúng: tiếng "bốp" trầm + tiếng gỗ + chút bụi; combo càng cao tiếng "ting" càng cao */
    bonk(combo) {
      C(); const t = ctx.currentTime; tone(190, t, .2, 'sine', .34, 55); tone(560, t, .09, 'triangle', .14, 240); noise(t, .1, .15, 2200, 500, 'lowpass');
      const c = Math.min(6, combo || 0); tone(N(84 + c * 2), t + .07, .22, 'triangle', .07);
    },
    /* chuột kêu chít chít khi bị đập */
    squeak() { C(); const t = ctx.currentTime; tone(1100, t + .06, .09, 'square', .035, 1750); tone(1750, t + .15, .11, 'square', .03, 900); },
    /* đập hụt: lò xo boing nhẹ nhàng */
    boing() { C(); const t = ctx.currentTime; tone(170, t, .32, 'triangle', .18, 460); tone(430, t + .11, .3, 'triangle', .1, 150); },
    ding() { C(); const t = ctx.currentTime; [88, 95, 100].forEach((n, j) => tone(N(n), t + j * .07, .22, 'triangle', .06)); },
    horn() { C(); const t = ctx.currentTime; [72, 72, 79].forEach((n, j) => tone(N(n), t + j * .13, .12, 'sawtooth', .035)); },
    fanfare() { C(); const t = ctx.currentTime; [[72, 0], [76, .14], [79, .28], [84, .42], [79, .62], [84, .76], [88, .9]].forEach(([n, d]) => tone(N(n), t + d, .26, 'square', .05)); }
  };
})();

/* ---------- vườn chuột (màn chiếu, và bản xem trước / kết thúc trên máy bé) ---------- */
let BQ = null, bossMissed = [], bossLastHits = 0, bossRush = false, bossMile = 0, bossHitQ = [], bossTimers = [], bossIdleAt = 0, bossDrain = false;
const later = (f, ms) => { const id = setTimeout(f, ms); bossTimers.push(id); return id; };
function bossStopFx() { bossTimers.forEach(clearTimeout); bossTimers = []; bossHitQ = []; bossDrain = false; }
/* [x% giữa hố, bottom% tính từ đáy vườn, bề ngang % vườn]: hàng sau nhỏ, hàng trước to cho có chiều sâu */
const MG_POS = [[26, 33, 12.5], [50, 33, 12.5], [74, 33, 12.5], [14, 18, 14.5], [50, 18, 14.5], [86, 18, 14.5], [30, 2, 16.5], [50, 2, 16.5], [70, 2, 16.5]];
const CARROTS = ['🥕', '🌽', '🍄', '🌻'];
function milestones(prog) { return prog >= 1 ? 3 : prog >= 2 / 3 ? 2 : prog >= 1 / 3 ? 1 : 0; }
const tTxt = info => info.pre ? '' : info.done ? '🏁' : Math.ceil(info.left / 1000) + 's';
function hudHTML(info, cls) {
  const m = milestones(info.prog || 0), pct = Math.round(Math.min(1, info.prog || 0) * 100);
  return `<div class="${cls}-hud"><div class="${cls}-sc">🔨 <b id="bH">${info.H || 0}</b><small>chú chuột bị đập</small></div>
    <div class="${cls}-bar"><i id="mpFill" style="width:${pct}%"></i>${[1, 2, 3].map(j => `<em class="s${j}${m >= j ? ' on' : ''}">⭐</em>`).join('')}</div>
    <div class="${cls}-t" id="bT">${tTxt(info)}</div></div>`;
}
function bossScene(info) {
  const cls = 'mg' + (info.surge ? ' rush' : '') + (info.done ? ' won' : '') + (info.pre ? ' auto' : '');
  const holes = MG_POS.map((p, i) => `<div class="mg-hole c${i % 3}${info.done ? ' show dizzy' : ''}" data-i="${i}" style="--x:${p[0]}%;--y:${p[1]}%;--w:${p[2]}%;--d:${(i % 3) * .08}s;--pd:${(i * 0.9).toFixed(1)}s;z-index:${p[1] > 30 ? 1 : p[1] > 10 ? 2 : 3}">${holeInner('<span class="m-sign carrot">' + CARROTS[i % 4] + '</span>')}</div>`).join('');
  return `<div class="${cls}" id="bScene">${hudHTML(info, 'mg')}<div class="b-msg mg-msg" id="bMsg">${bossMsg(info)}</div><div class="mg-feed" id="bFeed"></div><div class="mg-field" id="mgField">${holes}</div></div>`;
}
function bossMsg(info) {
  if (info.pre) return BOSS.story;
  if (info.done) return `🎉 Cả lớp thắng rồi! Đã đập ${info.H || 0} chú chuột!`;
  if (info.surge) return '⚠️ Giờ cao điểm! Chuột ùa ra khắp vườn, nhanh tay lên!';
  const p = info.prog || 0;
  if (p >= 2 / 3) return '💪 Sắp sạch chuột rồi! Cả lớp cố lên!';
  if (p >= 1 / 3) return '🌻 Giỏi lắm! Đã đập được nhiều chuột rồi!';
  return '🔨 Chuột nghịch ngợm chui ra khắp vườn! Cả lớp đập chuột nào!';
}
function flash(el, cls, ms) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms || 600); }
function bursts(h, n) {
  const fx = h.querySelector('.m-fx'); if (!fx) return;
  fx.innerHTML = Array.from({ length: n || 6 }, (_, j) => { const a = (j / (n || 6)) * Math.PI * 2 + Math.random() * .5, r = 55 + Math.random() * 35; return `<i style="--dx:${Math.round(Math.cos(a) * r)}%;--dy:${Math.round(Math.sin(a) * r * .8 - 25)}%;--dl:${(j * .02).toFixed(2)}s">${['⭐', '✨', '💫'][j % 3]}</i>`; }).join('');
  setTimeout(() => { fx.innerHTML = ''; }, 900);
}
function bopText(h) { const b = h.querySelector('.bop'); if (b) b.dataset.t = ['BỐP!', 'CỐP!', 'BÙM!'][Math.floor(Math.random() * 3)]; }

/* màn chiếu: chọn hố trống */
function mgFree() { const hs = $$('#mgField .mg-hole').filter(h => !h.dataset.busy); return hs.length ? hs[Math.floor(Math.random() * hs.length)] : null; }
function mgSign(h, seat) {
  const s = h.querySelector('.m-sign'); if (!s) return;
  if (seat) { s.className = 'm-sign face'; s.innerHTML = `<img src="${faceOf(seat)}" alt=""><b class="m-name">${esc(seat.kid)}</b>`; }
  else { s.className = 'm-sign carrot'; s.textContent = CARROTS[Math.floor(Math.random() * CARROTS.length)]; }
}
/* chuột tinh nghịch ló lên rồi chui xuống (không phải bạn nào đập, chỉ để vườn sống động) */
function mgPeek(sound) {
  const h = mgFree(); if (!h) return;
  h.dataset.busy = '1'; mgSign(h, null); h.classList.add('show', 'peek'); if (sound) BA.pop();
  later(() => { h.classList.remove('show'); }, 900 + Math.random() * 700);
  later(() => { h.classList.remove('peek'); delete h.dataset.busy; }, 1700 + Math.random() * 700);
}
/* một bạn vừa đập trúng: chuột cầm mặt bạn chui lên, búa đập xuống BỐP! */
function mgHit(seat, sound) {
  const h = mgFree(); if (!h) return false;
  h.dataset.busy = '1'; h.classList.remove('hit', 'down', 'whack', 'peek'); mgSign(h, seat); h.classList.add('show');
  if (sound) BA.pop();
  later(() => { h.classList.add('whack'); if (sound) BA.whoosh(); }, 330);
  later(() => { bopText(h); h.classList.add('hit'); bursts(h, 7); if (sound) { BA.bonk(Math.floor(Math.random() * 4)); BA.squeak(); } }, 330 + 185);
  later(() => { h.classList.add('down'); }, 1350);
  later(() => { h.classList.remove('show', 'hit', 'down', 'whack'); delete h.dataset.busy; }, 1350 + 300);
  const feed = $('#bFeed');
  if (feed) { const r = document.createElement('div'); r.className = 'mg-chip'; r.innerHTML = `<img src="${faceOf(seat)}" alt=""><b>${esc(seat.kid)}</b><span>+1 🔨</span>`; feed.prepend(r); while (feed.children.length > 4) feed.lastChild.remove(); setTimeout(() => r.remove(), 6000); }
  return true;
}
function mgDrain(sound) {
  if (bossDrain) return; bossDrain = true;
  (function next() {
    const seat = bossHitQ.shift(); if (!seat) { bossDrain = false; return; }
    mgHit(seat, sound); later(next, 210);
  })();
}

function vBoss(st, seats) {
  const info = bossInfo(room), run = info.run;
  const state = info.pre ? 'pre' : info.done ? 'done' : 'run';
  const key = 'boss|' + run + '|' + state;
  let html;
  if (!CHIEU && state === 'run') html = `<div class="mp">${hudHTML(info, 'mp')}<div class="b-msg mp-msg" id="bMsg">${bossMsg(info)}</div>${headAllowed(st) ? `<div class="mp-hd">${HEAD_TAG}</div>` : ''}<div id="bq" class="bq"></div></div>`;
  else html = bossScene(info) + (!CHIEU && state === 'pre' ? `<p class="sub">Cô bấm bắt đầu là con tự trả lời liên tục nhé. Con đập đúng chú chuột cầm tranh, cả lớp được +1!</p>` : '');
  return {
    key, akey: key, audio: null, html,
    bind() {
      bossStopFx(); bossDone = state; bossLastHits = info.H || 0; bossRush = false; bossMile = milestones(info.prog || 0); bossIdleAt = 0;
      document.body.classList.toggle('boss-play', !CHIEU && state === 'run');
      if (CHIEU && !muted) { if (state === 'run') { BA.mood('calm'); BA.start(); } else if (state === 'done') { BA.mood('win'); BA.start(); later(() => BA.stop(), 6000); } else BA.stop(); }
      BA.vol(CHIEU ? 1 : .6);
      if (!CHIEU && state === 'run') { if (!BQ || BQ.run !== run) BQ = { run, n: +lsGet('lz-boss-' + CODE + '-' + run + '-' + DB.uid, 0) || 0, it: null, combo: 0 }; bossAsk(); }
      if (state === 'done') { if (CHIEU && !muted) { BA.fanfare(); later(() => play([hd('Giỏi quá!')]), 1200); } else if (!CHIEU) BA.fanfare(); confetti(); if (!CHIEU) giveStar('boss_win_' + run, 'boss'); }
    }
  };
}

/* ---------- màn bé: một câu hỏi, ba chú chuột cầm ba tranh ---------- */
function bossAsk() {
  const box = $('#bq'); if (!box) return;
  const it = BQ.it = bossPick(BQ.it, bossMissed), lang = it.l;
  box.innerHTML = `<div class="b-ask">${it.l === 'doc' ? `<div class="chu zh b-chu">${it.chu}</div>${it.nghe ? '<button class="say zh b-say" id="bPlay"><span class="ic">🔊</span><span>中文</span></button>' : ''}`
      : `<button class="say ${lang} b-say" id="bPlay"><span class="ic">🔊</span><span>${lang === 'zh' ? '中文' : 'English'}</span></button>`}${BQ.combo >= 2 ? `<div class="b-combo">🔥 Liên tiếp ×${BQ.combo}</div>` : ''}</div>
    <div class="pics moles" id="pics">${it.o.map((k, c) => `<button class="pick mole c${c % 3}" data-c="${c}" style="--d:${(c * .09).toFixed(2)}s" aria-label="chuột ${c + 1}">${holeInner(`<span class="m-sign"><img src="${pic(k, 2)}" alt=""></span>`)}</button>`).join('')}</div>`;
  const a = it.l === 'doc' ? (it.nghe ? aud(it.k, 'zh') : '') : aud(it.k, lang);
  const holes = $$('.pick', box);
  requestAnimationFrame(() => requestAnimationFrame(() => { if ($('#bq') !== box) return; holes.forEach(h => h.classList.add('show')); BA.pop(); }));
  if (a) { setTimeout(() => { if ($('#bq') === box) play([a]); }, 260); $('#bPlay').onclick = () => play([a]); }
  const t0 = performance.now();
  holes.forEach(b => b.onclick = () => {
    if (box.dataset.lock) return; box.dataset.lock = '1';
    const c = +b.dataset.c, ok = c === it.ans, qid = 'boss_' + BQ.run + '_' + BQ.n;
    BQ.n++; lsSet('lz-boss-' + CODE + '-' + BQ.run + '-' + DB.uid, BQ.n);
    DB.set(roomPath(CODE) + '/answers/' + qid + '/' + DB.uid, { c, ok, ms: Math.round(performance.now() - t0), at: DB.now(), k: it.k, l: it.l }).catch(er => console.error(er));
    b.classList.add('whack'); BA.whoosh();
    if (ok) {
      BQ.combo++;
      setTimeout(() => { bopText(b); b.classList.add('hit'); bursts(b, 7); BA.bonk(BQ.combo); BA.squeak(); try { navigator.vibrate && navigator.vibrate(35); } catch (e) { } }, 185);
      const f = document.createElement('div'); f.className = 'mp-plus'; f.innerHTML = '🔨<b>+1</b>'; b.appendChild(f); setTimeout(() => f.remove(), 800);
      holes.forEach(h => { if (h !== b) setTimeout(() => h.classList.add('bye'), 260); });
      setTimeout(() => b.classList.add('down'), 560);
    } else {
      BQ.combo = 0; bossMissed.push({ k: it.k, l: it.l });
      setTimeout(() => { b.classList.add('dodge'); BA.boing(); try { navigator.vibrate && navigator.vibrate([12, 40, 12]); } catch (e) { } }, 185);
      const right = holes[it.ans]; right && setTimeout(() => right.classList.add('hint'), 420);
      holes.forEach((h, j) => { if (j !== it.ans) setTimeout(() => h.classList.add('bye'), 700); });
    }
    setTimeout(() => { delete box.dataset.lock; if ($('#bq') === box) bossAsk(); }, ok ? 880 : 1250);
  });
}

/* ---------- cập nhật mỗi 250 ms ---------- */
function bossUpdate() {
  if ((room.state || {}).ph !== 'boss') { BA.stop(); bossStopFx(); document.body.classList.remove('boss-play'); return; }
  const info = bossInfo(room), state = info.pre ? 'pre' : info.done ? 'done' : 'run';
  if (state !== bossDone) { lastStageKey = ''; render(); return; }
  const set = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
  set('#bH', String(info.H || 0)); set('#bT', tTxt(info)); set('#bMsg', bossMsg(info));
  const fill = $('#mpFill'); if (fill) fill.style.width = Math.round(Math.min(1, info.prog || 0) * 100) + '%';
  const sc = $('#bScene'); sc && sc.classList.toggle('rush', !!info.surge);
  const mp = $('.mp'); mp && mp.classList.toggle('rush', !!info.surge);
  const m = milestones(info.prog || 0);
  [1, 2, 3].forEach(j => { const e = $('.s' + j); e && e.classList.toggle('on', m >= j); });
  const sound = CHIEU && !muted;
  if (m > bossMile) { bossMile = m; if (sound) BA.ding(); }
  if (state !== 'run') return;
  if (!CHIEU) { bossLastHits = info.H || 0; return; }
  /* màn chiếu: giờ cao điểm đổi nhạc, thêm chuột ló ra; bạn nào đập trúng thì chuột cầm mặt bạn đó chui lên */
  if (info.surge && !bossRush) { bossRush = true; if (sound) { BA.mood('rush'); BA.horn(); } }
  if (!info.surge && bossRush) { bossRush = false; if (sound) BA.mood('calm'); }
  const now = Date.now();
  if (now - bossIdleAt > (info.surge ? 380 : 1100)) { bossIdleAt = now; if ($$('#mgField .mg-hole.peek').length < (info.surge ? 4 : 2)) mgPeek(sound && Math.random() < .5); }
  if (info.H > bossLastHits) {
    const seats = buildSeats(room.players);
    info.hits.slice(bossLastHits).slice(-6).forEach(([, u]) => { const seat = seats.find(x => x.ids.indexOf(u) >= 0); if (seat) bossHitQ.push(seat); });
    mgDrain(sound);
  }
  bossLastHits = info.H || 0;
}
