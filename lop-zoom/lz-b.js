/* Lớp Zoom – các phần riêng của BẢN KHUNG MỚI (ls-c1t2b, sd-c1t2b): màn bé và màn chiếu.
   Ghép thẻ cả lớp (Matching Tiles), Gameshow MC Leo, Hộp quà bí mật, Show and Tell (theo hai skill Little Seed / Canopy).
   Chỉ được gọi khi phòng đang ở các phần ghep / gs / hop / show (chỉ bản khung mới có các phần này), các khoá khác không đụng tới.
   Dữ liệu ghi về phòng như các phần cũ: answers/<mã câu>/<uid> {c, ok, ms, at} → sao "trả lời đúng" và báo cáo tự đếm.
   Không có tranh AI, giọng mới hay chữ Trung mới: chữ, tranh, giọng đều lấy từ W (bài ngày 1–12) do tệp nội dung nạp. */
const LEO_MC = TN + 'nhan-vat/kids_leo_a.webp';
const NV_IMG = { leo: TN + 'nhan-vat/kids_leo_a.webp', xiaomei: TN + 'nhan-vat/kids_xiaomei_a.webp', anna: TN + 'nhan-vat/kids_anna_a.webp', bong: TN + 'nhan-vat/kids_bong_a.webp' };
const otherL = l => l === 'zh' ? 'en' : 'zh';
const flagTxt = l => l === 'zh' ? '中文' : 'English';
/* chữ của một mục ở một tiếng (tiếng Trung kèm pinyin) */
function bTxt(k, l, cls) {
  const w = W[k] || {};
  return l === 'zh' ? `<span class="b-zh ${cls || ''}"><b class="zh">${esc(w.zh)}</b>${w.py ? `<small>${esc(w.py)}</small>` : ''}</span>` : `<span class="b-en ${cls || ''}"><b>${esc(w.en)}</b></span>`;
}
function uidSeed(s) { let h = 7; String(s || '').split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) % 233280; }); return h || 1; }

/* ======================= 🔗 Ghép thẻ cả lớp =======================
   Mỗi bé tự ghép 4 cặp trên máy mình: chạm thẻ chữ (nghe tiếng) rồi chạm tranh, hoặc ngược lại. Câu ghi về phòng là LẦN THỬ ĐẦU của mỗi thẻ
   (ghep_<vòng>_<thẻ>_<run>), số cặp đã ghép xong ghi ở ghepm_<vòng>_<run> để màn chiếu đếm tiến độ cả lớp. */
const ghepLocal = {};
function ghepDone(seat, r, run) { const a = answerOf(room, seat, `ghepm_${r}_${run}`); return a ? (a.n || 0) : 0; }
function vGhep(st, seats) {
  const g = st.ghep || {}, R = MATCH.length, r = Math.min(R - 1, g.r || 0), M = MATCH[r], run = st.run || 0, rv = st.step === 'rv', l = M.l;
  const tag = r + '_' + run, me = ghepLocal[tag] || (ghepLocal[tag] = { ok: {}, sel: null });
  const order = CHIEU ? M.k.map((_, j) => j) : shuffleSeeded(M.k.map((_, j) => j), uidSeed(DB.uid) + r * 17 + 3);
  /* cột tranh xếp khác cột chữ: không thẻ nào nằm cùng hàng với tranh của nó */
  let orderP = order, sd = (CHIEU ? 11 : uidSeed(DB.uid) * 7) + r + 29;
  for (let t = 0; t < 40 && orderP.some((j, h) => j === order[h]); t++) orderP = shuffleSeeded(M.k.map((_, j) => j), sd + t * 101);
  const done = j => rv || me.ok[j];
  const words = order.map(j => `<button class="gh-t gh-w ${l}${done(j) ? ' ok' : ''}" data-w="${j}">${done(j) ? `<span class="gh-n">${j + 1}</span>` : ''}<span class="gh-sp">🔊</span>${bTxt(M.k[j], l)}</button>`).join('');
  const pics = orderP.map(j => `<button class="gh-t gh-p${done(j) ? ' ok' : ''}" data-p="${j}">${done(j) ? `<span class="gh-n">${j + 1}</span>` : ''}<img src="${pic(M.k[j], 2)}" alt=""></button>`).join('');
  const total = seats.length;
  if (CHIEU) {
    const prog = seats.map(s => { const n = ghepDone(s, r, run); return `<div class="face${n >= 4 ? ' me' : ''}"><img src="${faceOf(s)}" alt=""><span>${esc(s.kid)}</span><b class="vd-mini">${n >= 4 ? '✅' : '🔗 ' + n + '/4'}</b></div>`; }).join('');
    return {
      key: ['ghep', r, run, rv ? 1 : 0].join('|'), akey: ['ghep', r, run, rv ? 1 : 0, st.rp || 0].join('|'),
      audio: rv || st.rp ? M.k.reduce((a, k) => a.concat([aud(k, l), 500]), []) : null,
      html: `<div class="qno">🔗 Ghép thẻ cả lớp · vòng ${r + 1}/${R} <span class="flag ${l}">${flagTxt(l)}</span></div>
        <p class="ask-line">${rv ? '🎉 Cả lớp cùng đọc lại các cặp thẻ nhé!' : '👆 Mỗi bạn ghép thẻ chữ với tranh trên máy của mình!'}</p>
        ${rv ? `<div class="gh-ans">${M.k.map((k, j) => `<div class="gh-pair"><img src="${pic(k, 2)}" alt="">${bTxt(k, l)}</div>`).join('')}</div>`
          : `<div class="gh gh-big"><div class="gh-col">${words}</div><div class="gh-col gh-pc">${pics}</div></div>`}
        <div class="team gh-team" id="ghTeam">${prog}</div>`,
      update() { const el = $('#ghTeam'); if (el) el.innerHTML = seats.map(s => { const n = ghepDone(s, r, run); return `<div class="face${n >= 4 ? ' me' : ''}"><img src="${faceOf(s)}" alt=""><span>${esc(s.kid)}</span><b class="vd-mini">${n >= 4 ? '✅' : '🔗 ' + n + '/4'}</b></div>`; }).join(''); }
    };
  }
  const nOk = Object.keys(me.ok).length;
  return {
    key: ['ghep', r, run, rv ? 1 : 0].join('|'), akey: ['ghep', r, run, rv ? 1 : 0].join('|'),
    audio: rv ? M.k.reduce((a, k) => a.concat([aud(k, l), 500]), []) : (r === 0 && !nOk ? [hd('Con nghe và chạm vào tranh đúng nhé!')] : null),
    html: `<div class="qno">🔗 Ghép thẻ · vòng ${r + 1}/${R} <span class="flag ${l}">${flagTxt(l)}</span></div>
      <p class="ask-line">${rv ? '🎉 Đây là các cặp đúng, con đọc theo nhé!' : '👂 Con chạm thẻ chữ để nghe, rồi chạm tranh đúng nhé!'}</p>
      <div class="gh${rv ? ' locked' : ''}" id="gh"><div class="gh-col">${words}</div><div class="gh-col gh-pc">${pics}</div></div>
      <p class="count" id="cnt">${rv ? '' : nOk >= M.k.length ? '🎉 Con ghép xong rồi! Chờ các bạn nhé.' : `Con đã ghép ${nOk}/${M.k.length} cặp`}</p>`,
    bind() {
      if (rv) { if (nOk >= M.k.length) giveStar('ghepx_' + tag, 'on_' + l); return; }
      const box = $('#gh'), t0 = performance.now();
      const clearSel = () => { $$('.gh-t.sel', box).forEach(x => x.classList.remove('sel')); me.sel = null; };
      const tryPair = (wj, pj, elW, elP) => {
        const qid = `ghep_${r}_${wj}_${run}`, ok = wj === pj;
        if (!me.ok[wj] && !me['t' + wj]) {   // lần thử đầu của thẻ này
          me['t' + wj] = 1;
          DB.set(roomPath(CODE) + '/answers/' + qid + '/' + DB.uid, { c: pj, ok, ms: Math.round(performance.now() - t0), at: DB.now() }).catch(er => console.error(er));
        }
        if (ok) {
          me.ok[wj] = 1; SND.beep('ok');
          [elW, elP].forEach(x => { x.classList.remove('sel'); x.classList.add('ok', 'pop'); x.insertAdjacentHTML('afterbegin', `<span class="gh-n">${wj + 1}</span>`); });
          const n = Object.keys(me.ok).length;
          DB.set(roomPath(CODE) + '/answers/ghepm_' + tag + '/' + DB.uid, { n, at: DB.now() }).catch(er => console.error(er));
          $('#cnt').textContent = n >= M.k.length ? '🎉 Con ghép xong rồi! Chờ các bạn nhé.' : `Con đã ghép ${n}/${M.k.length} cặp`;
          if (n >= M.k.length) { giveStar('ghepx_' + tag, 'on_' + l); confetti(); }
        } else {
          SND.beep('no');
          [elW, elP].forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 500); });
        }
        me.sel = null;
      };
      $$('.gh-w', box).forEach(b => b.onclick = () => {
        const j = +b.dataset.w; if (me.ok[j]) { play([aud(M.k[j], l)], amCo() ? PRIV_VOL : 1); return; }
        play([aud(M.k[j], l)], amCo() ? PRIV_VOL : 1);
        if (me.sel && me.sel.t === 'p') { const p = $(`.gh-p[data-p="${me.sel.j}"]`, box); return tryPair(j, me.sel.j, b, p); }
        clearSel(); b.classList.add('sel'); me.sel = { t: 'w', j };
      });
      $$('.gh-p', box).forEach(b => b.onclick = () => {
        const j = +b.dataset.p; if (me.ok[j]) return;
        if (me.sel && me.sel.t === 'w') { const w = $(`.gh-w[data-w="${me.sel.j}"]`, box); return tryPair(me.sel.j, j, w, b); }
        clearSel(); b.classList.add('sel'); me.sel = { t: 'p', j };
      });
    }
  };
}

/* ======================= 🎤 Gameshow MC Leo =======================
   Cô dẫn từng câu. t 'pic': nghe câu truyện, chọn tranh cảnh; t 'xl': nghe câu một tiếng, chọn câu đúng ở tiếng kia (mỗi lựa chọn có loa riêng).
   Đồng hồ đếm ngược (st.gs.t0, st.gs.dur), trợ giúp 50:50 (st.gs.h50) bỏ một lựa chọn sai, câu cuối là CÂU HỎI VÀNG. */
let gsTick = null;
const GS_DUR = 25000;
function gsLeft(st) { const g = st.gs || {}; if (!g.t0) return null; return Math.max(0, (g.dur || GS_DUR) - (DB.now() - g.t0)); }
function gsGone(q) { const w = q.o.map((k, c) => c).filter(c => q.o[c] !== q.k); return w[0]; }   // 50:50 luôn bỏ lựa chọn sai đầu tiên (mọi máy giống nhau)
function vGs(st, seats) {
  clearInterval(gsTick); gsTick = null;
  const N = GS.length, i = Math.min(N - 1, st.i || 0), q = GS[i], run = st.run || 0, qid = `gs_${i}_${run}`, rv = st.step === 'rv', g = st.gs || {};
  const gold = i === N - 1, ans = q.o.indexOf(q.k), my = myAnswer(qid), to = otherL(q.l), gone = g.h50 ? gsGone(q) : -1;
  const left = gsLeft(st), timeUp = left !== null && left <= 0;
  const a = aud(q.k, q.l);
  const opt = (k, c) => {
    const cls = `pick gs-o${q.t === 'xl' ? ' xl' : ''}${my && my.c === c ? ' chosen' : ''}${rv && c === ans ? ' right' : ''}${rv && c !== ans ? ' dim' : ''}${c === gone && !rv ? ' gone' : ''}`;
    if (q.t === 'pic') return `<button class="${cls}" data-c="${c}" aria-label="Tranh ${c + 1}"><span class="gs-l">${'ABC'[c]}</span><img src="${pic(k, 2)}" alt=""></button>`;
    return `<div class="${cls}" data-c="${c}" role="button" aria-label="Lựa chọn ${'ABC'[c]}"><span class="gs-l">${'ABC'[c]}</span><button class="gs-sp ${to}" data-sp="${c}" aria-label="Nghe">🔊</button>${bTxt(k, to)}</div>`;
  };
  const head = `<div class="gs-head${gold ? ' gold' : ''}"><span>🎤 Gameshow MC Leo · Câu ${i + 1}/${N}</span>${gold ? '<b class="gs-gold">⭐ CÂU HỎI VÀNG ⭐</b>' : ''}</div>`;
  const ask = q.t === 'pic' ? `👂 Nghe câu ${q.l === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}, chọn tranh đúng!` : `👂 Nghe câu ${q.l === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}, chọn câu ${to === 'zh' ? 'tiếng Trung' : 'tiếng Anh'} giống nghĩa!`;
  const timer = `<div class="gs-tm${timeUp ? ' up' : ''}" id="gsTm"><i id="gsBar" style="width:${left === null ? 100 : Math.round(left / (g.dur || GS_DUR) * 100)}%"></i><b id="gsS">${left === null ? '' : timeUp ? 'Hết giờ!' : Math.ceil(left / 1000) + 's'}</b></div>`;
  const reveal = rv ? `<div class="gs-rv"><img src="${pic(q.k, 2)}" alt=""><div>${bTxt(q.k, 'en')}${bTxt(q.k, 'zh')}</div></div>` : '';
  const pct = () => { const sel = seats.map(s => answerOf(room, s, qid)).filter(Boolean); return sel.length ? Math.round(sel.filter(x => x.ok).length / sel.length * 100) : 0; };
  const startTick = () => {
    gsTick = setInterval(() => {
      const L = gsLeft(room.state || {}), s = $('#gsS'), b = $('#gsBar'); if (!s || L === null) return;
      b.style.width = Math.round(L / ((room.state.gs || {}).dur || GS_DUR) * 100) + '%';
      const txt = L <= 0 ? 'Hết giờ!' : Math.ceil(L / 1000) + 's'; if (s.textContent !== txt) { s.textContent = txt; if (L > 0 && L <= 5000 && CHIEU && !muted) SND.beep('tap'); }
      if (L <= 0) { $('#gsTm').classList.add('up'); const p = $('#pics'); if (p) p.classList.add('locked'); clearInterval(gsTick); gsTick = null; }
    }, 250);
  };
  const audio = rv ? [aud(q.k, q.l), 700, aud(q.k, to)] : [a, 900, a];
  if (CHIEU) {
    return {
      key: ['gs', i, run, rv ? 1 : 0, g.h50 ? 1 : 0, g.t0 || 0, g.dur || 0].join('|'), akey: ['gs', i, run, rv ? 1 : 0, st.rp || 0].join('|'), audio,
      html: `${head}<div class="gs-stage${gold ? ' gold' : ''}"><div class="gs-mc"><img src="${LEO_MC}" alt=""><span class="gs-pod">MC LEO</span></div>
        <div class="gs-q"><p class="ask-line">${ask}</p><button class="say ${q.l}" data-play><span class="ic">🔊</span><span>${rv ? esc(txt(q.k, q.l)) : 'Nghe'}</span></button>${rv ? '' : timer}</div></div>
        <div class="pics gs-opts${q.t === 'xl' ? ' xl' : ''} locked" id="pics">${q.o.map(opt).join('')}</div>${reveal}
        <p class="count" id="cnt"></p>`,
      bind() { bindPlay(() => [a]); this.update(); if (!rv && left !== null && left > 0) startTick(); if (rv) { SND.beep('win'); if (gold) confetti(); } },
      update() { const n = countAnswered(qid, seats), el = $('#cnt'); if (el) el.textContent = rv ? `🎉 ${pct()}% cả lớp chọn đúng` : `${n}/${seats.length} bạn đã chọn`; }
    };
  }
  return {
    key: ['gs', i, run, rv ? 1 : 0, g.h50 ? 1 : 0, timeUp ? 1 : 0, my ? my.c : '-'].join('|'), akey: ['gs', i, run, rv ? 1 : 0, st.rp || 0].join('|'), audio,
    html: `${head}<p class="ask-line">${ask}</p><button class="say ${q.l}" data-play><span class="ic">🔊</span><span>Nghe</span></button>${rv ? '' : timer}
      <div class="pics gs-opts${q.t === 'xl' ? ' xl' : ''}${my || rv || timeUp ? ' locked' : ''}" id="pics">${q.o.map(opt).join('')}</div>${reveal}
      <p class="count" id="cnt">${rv ? (my ? (my.ok ? '🎉 Con chọn đúng rồi!' : 'Con nghe lại câu đúng nhé!') : '') : timeUp && !my ? '⏰ Hết giờ! Con nghe đáp án cùng cả lớp nhé.' : my ? 'Con đã chọn. Chờ MC Leo công bố nhé!' : ''}</p>`,
    bind() {
      bindPlay(() => [a]);
      $$('[data-sp]').forEach(b => b.onclick = e => { e.stopPropagation(); play([aud(q.o[+b.dataset.sp], to)], amCo() ? PRIV_VOL : 1); });
      $$('.gs-o:not(.gone)', $('#stage')).forEach(el => el.addEventListener('click', () => {
        if (localPick[qid] || myAnswer(qid) || (room.state || {}).step === 'rv' || gsLeft(room.state || {}) === 0) return;
        const c = +el.dataset.c, rec = { c, ok: c === ans, ms: Math.round(performance.now() - shownAt), at: DB.now() };
        localPick[qid] = rec; SND.beep('ok');
        $$('.gs-o', $('#stage')).forEach(x => x.classList.toggle('chosen', x === el)); $('#pics').classList.add('locked');
        const ct = $('#cnt'); if (ct) ct.textContent = 'Con đã chọn. Chờ MC Leo công bố nhé!';
        DB.set(roomPath(CODE) + '/answers/' + qid + '/' + DB.uid, rec).catch(er => console.error(er));
      }));
      if (rv && my && my.ok) giveStar(qid, gold ? 'boss' : 'dtc');
      if (rv && gold && my && my.ok) confetti();
      if (!rv && left !== null && left > 0) startTick();
    }
  };
}

/* ======================= 🎁 Hộp quà bí mật =======================
   Một bạn trong truyện nói một từ bằng một tiếng; ba hộp quà, mỗi hộp có loa nói một từ bằng tiếng kia. Bé nghe rồi chọn hộp; cô hiện đáp án thì hộp đúng mở ra. */
function giftSVG(c) {
  const C = [['#FF6B6B', '#C93245'], ['#4AA3E8', '#2B78B8'], ['#3BB273', '#23854F']][c % 3];
  return `<svg class="hq-svg" viewBox="0 0 120 110" aria-hidden="true"><g class="hq-lid"><rect x="4" y="22" width="112" height="24" rx="5" fill="${C[0]}" stroke="${C[1]}" stroke-width="3"/><rect x="52" y="22" width="16" height="24" fill="#FFC72C"/>
    <path d="M60 22C46 2 26 6 34 18C40 26 56 22 60 22ZM60 22C74 2 94 6 86 18C80 26 64 22 60 22Z" fill="#FFC72C" stroke="#D9960A" stroke-width="2.5"/></g>
    <rect x="12" y="46" width="96" height="60" rx="5" fill="${C[0]}" stroke="${C[1]}" stroke-width="3"/><rect x="52" y="46" width="16" height="60" fill="#FFC72C"/></svg>`;
}
function vHop(st, seats) {
  const N = HOP.length, i = Math.min(N - 1, st.i || 0), q = HOP[i], run = st.run || 0, qid = `hop_${i}_${run}`, rv = st.step === 'rv';
  const ans = q.o.indexOf(q.k), my = myAnswer(qid), to = otherL(q.l), a = aud(q.k, q.l);
  const box = (k, c) => `<div class="pick hq${my && my.c === c ? ' chosen' : ''}${rv && c === ans ? ' open right' : ''}${rv && c !== ans ? ' dim' : ''}" data-c="${c}" role="button" aria-label="Hộp ${c + 1}">
    <span class="hq-in"><img class="hq-pic" src="${pic(k, 2)}" alt="">${giftSVG(c)}</span><span class="hq-lb"><button class="gs-sp ${to}" data-sp="${c}" aria-label="Nghe">🔊</button>${bTxt(k, to)}</span></div>`;
  const nv = NV_IMG[q.nv] || NV_IMG.leo;
  const html = `<div class="qno">🎁 Hộp quà bí mật · ${i + 1}/${N} <span class="flag ${q.l}">${flagTxt(q.l)} → ${flagTxt(to)}</span>${headAllowed(st) ? HEAD_TAG : ''}</div>
    <div class="hq-who"><img src="${nv}" alt=""><button class="hq-bub ${q.l}" data-play><span class="ic">🔊</span>${bTxt(q.k, q.l)}</button></div>
    <p class="ask-line">${rv ? '🎉 Mở hộp quà nào!' : `👂 Bạn nói ${q.l === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Con bấm 🔊 nghe từng hộp ${to === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}, rồi chọn hộp đúng!`}</p>
    <div class="pics hq-row${my || rv || CHIEU ? ' locked' : ''}" id="pics">${q.o.map(box).join('')}</div><p class="count" id="cnt"></p>`;
  return {
    key: ['hop', i, run, rv ? 1 : 0, CHIEU ? '' : (my ? my.c : '-')].join('|'), akey: ['hop', i, run, rv ? 1 : 0, st.rp || 0].join('|'),
    audio: rv ? [aud(q.k, to), 600, a] : [a, 800, a],
    html,
    bind() {
      bindPlay(() => [a]);
      $$('[data-sp]').forEach(b => b.onclick = e => { e.stopPropagation(); play([aud(q.o[+b.dataset.sp], to)], CHIEU || !amCo() ? 1 : PRIV_VOL); });
      bindPicks(qid, c => ({ c, ok: c === ans }), '.hq');
      if (rv) { SND.beep('ok'); if (my && my.ok) giveStar(qid, 'dtc'); }
      this.update();
    },
    update() { const n = countAnswered(qid, seats), el = $('#cnt'); if (el) el.textContent = rv ? (CHIEU ? '' : my ? (my.ok ? '🎉 Con mở đúng hộp quà rồi!' : 'Con nghe lại nhé!') : '') : `${n}/${seats.length} bạn đã chọn`; }
  };
}

/* ======================= 🌟 Show and Tell =======================
   Cô quay chọn bạn (st.show {seat, n, b}); bạn được chọn giơ đồ vật / chỉ bộ phận cơ thể trước camera Zoom và nói 5 bước có câu mẫu trong bài.
   Các bạn khác bấm 👏 trên máy mình (answers/clap_<lượt>/<uid> {k: số lần, at}); màn chiếu bay tràng vỗ tay có mặt bạn vỗ. */
let showSeen = -1, clapSeen = {};
function showStep(x, big) {
  if (x.vat) return `<div class="sh-vat"><p>${esc(SHOW.vat)}</p><div class="sh-tu">${(x.tu || []).map(k => `<button class="sh-chip" data-tu="${k}"><img src="${pic(k, 2)}" alt="">${bTxt(k, 'en')}${bTxt(k, 'zh')}</button>`).join('')}</div></div>`;
  return `<div class="sh-line"><button class="say en sm" data-sx="${x.k}|en"><span class="ic">🔊</span><span>${esc(x.en)}</span></button><button class="say zh sm" data-sx="${x.k}|zh"><span class="ic">🔊</span><span class="zh">${esc(x.zh)}</span></button></div>${x.mau ? '<p class="small sh-mau">Câu mẫu trong bài · chỗ … là của con</p>' : ''}`;
}
function vShow(st, seats) {
  const sh = st.show || {}, kid = seats.find(s => s.id === sh.seat), B = SHOW.buoc, b = Math.min(B.length - 1, sh.b || 0), x = B[b], me = kid && kid.id === mySeat;
  const clapQ = 'clap_' + (sh.n || 0);
  const claps = () => { let t = 0; Object.values(((room.answers || {})[clapQ]) || {}).forEach(v => { t += (v && v.k) || 0; }); return t; };
  const steps = `<ol class="sh-steps">${B.map((y, j) => `<li class="${j === b ? 'on' : j < b ? 'done' : ''}"><b>${j + 1}. ${esc(y.n)}</b>${j === b ? showStep(y) : ''}</li>`).join('')}</ol>`;
  const grid = `<div class="team sh-grid" id="shGrid">${seats.map(s => `<div class="face" data-s="${s.id}"><img src="${faceOf(s)}" alt=""><span>${esc(s.id === mySeat ? 'Con' : s.kid)}</span></div>`).join('')}</div>`;
  const fresh = sh.n && sh.n !== showSeen;
  let html;
  if (!kid) html = `<div class="qno">🌟 Show and Tell</div><h1>Ai sẽ khoe đồ vật đầu tiên?</h1><p class="sub">${esc(SHOW.vat)}</p>${grid}`;
  else if (fresh) html = `<div class="qno">🌟 Show and Tell</div><h1>Cô đang quay chọn bạn…</h1>${grid}`;
  else html = `<div class="qno">🌟 Show and Tell · bước ${b + 1}/${B.length}</div>
    ${me ? '<div class="my-turn">Đến lượt con! Con giơ đồ lên camera Zoom nhé!</div>' : `<div class="chosen-card"><img src="${faceOf(kid)}" alt=""><b>${esc(kid.kid)}</b></div>`}
    <div class="sh-box">${steps}</div>
    ${CHIEU ? `<div class="sh-clap" id="shClap">👏 <b id="shN">${claps()}</b></div><div class="sh-fly" id="shFly"></div>` : me ? '' : `<button class="btn red sh-clapbtn" id="clapB">👏 Vỗ tay cho bạn</button>`}`;
  return {
    key: ['show', sh.seat || '', sh.n || 0, fresh ? 'spin' : b, kid ? 1 : 0].join('|'), akey: ['show', sh.n || 0, b, st.rp || 0].join('|'),
    audio: kid && !fresh && x.k && (CHIEU || me) ? [aud(x.k, 'en'), 700, aud(x.k, 'zh')] : null, priv: !CHIEU,
    html,
    bind() {
      $$('[data-sx]').forEach(e => e.onclick = () => { const [k, l] = e.dataset.sx.split('|'); play([aud(k, l)], CHIEU || !amCo() ? 1 : PRIV_VOL); });
      $$('[data-tu]').forEach(e => e.onclick = () => play([aud(e.dataset.tu, 'en'), 500, aud(e.dataset.tu, 'zh')], CHIEU || !amCo() ? 1 : PRIV_VOL));
      if (fresh) {   // vòng quay đèn chạy qua mặt các bạn rồi dừng ở bạn được chọn
        showSeen = sh.n;
        const faces = $$('#shGrid .face'), end = Math.max(0, faces.findIndex(f => f.dataset.s === sh.seat));
        if (!faces.length) { lastStageKey = ''; return; }
        const steps = faces.length * 3 + end; let k = 0;
        const tick = () => {
          faces.forEach((f, j) => f.classList.toggle('hl', j === k % faces.length));
          if (CHIEU && !muted) SND.beep('tap');
          if (k >= steps) { setTimeout(() => { if ((room.state || {}).ph === 'show') { lastStageKey = ''; render(); } if (me || CHIEU) SND.beep('win'); }, 700); return; }
          k++; setTimeout(tick, 60 + 260 * Math.pow(k / steps, 2.2));
        };
        tick(); return;
      }
      const cb = $('#clapB');
      if (cb) cb.onclick = () => {
        const cur = (((room.answers || {})[clapQ] || {})[DB.uid] || {}).k || 0;
        DB.set(roomPath(CODE) + '/answers/' + clapQ + '/' + DB.uid, { k: cur + 1, at: DB.now() }).catch(er => console.error(er));
        cb.classList.remove('pop'); void cb.offsetWidth; cb.classList.add('pop'); SND.beep('ok');
      };
      if (CHIEU) { clapSeen = Object.assign({}, ((room.answers || {})[clapQ]) || {}); this.update(); }
    },
    update() {
      if (!CHIEU) return;
      const cur = ((room.answers || {})[clapQ]) || {}, fly = $('#shFly'), n = $('#shN'); if (n) n.textContent = claps();
      Object.entries(cur).forEach(([u, v]) => {
        const was = (clapSeen[u] && clapSeen[u].k) || 0, now = (v && v.k) || 0;
        if (now > was && fly) {
          const s = buildSeats(room.players).find(z => z.ids.indexOf(u) >= 0);
          for (let j = 0; j < Math.min(3, now - was); j++) {
            const e = document.createElement('div'); e.className = 'sh-c'; e.style.left = (8 + Math.random() * 84) + '%'; e.style.animationDelay = (j * .15) + 's';
            e.innerHTML = (s ? `<img src="${faceOf(s)}" alt="">` : '') + '<b>👏</b>'; fly.appendChild(e); setTimeout(() => e.remove(), 2200);
          }
          if (!muted) SND.beep('ok');
        }
      });
      clapSeen = Object.assign({}, cur);
    }
  };
}
