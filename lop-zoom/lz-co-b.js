/* Lớp Zoom – màn cô của BẢN KHUNG MỚI (ls-c1t2b, sd-c1t2b). Nạp TRƯỚC lz-co.js; lz-co.js trộn CTL_B vào CTL, BAR_B vào BAR,
   gọi PH_INIT khi vào phần, PROXY_OK khi cô bấm hộ, COLS_B / RES_B cho báo cáo. Ở các khoá khác các biến này rỗng nên không đổi gì.
   Phần: Ghép thẻ cả lớp (ghep), Câu cá cả lớp (boss, đổi lời), Gameshow MC Leo (gs), Hộp quà bí mật (hop), Show and Tell (show). */
const B_ON = LZ_CFG.ban === 'b';
const BAR_B = B_ON ? [['#t15', '⏱ +15 giây', 'ghost'], ['#h50', '✂️ 50:50', 'y'], ['#ghx', '🔁 Đọc các thẻ', 'ghost'], ['#shsp', '🎡 Quay chọn bạn', 'red'], ['#shp', '◀ Bước trước', 'ghost'], ['#shn', 'Bước tiếp ▶', 'y']] : [];
const PH_INIT = !B_ON ? {} : {
  ghep: st => ({ ghep: { r: 0 }, step: 'ask' }),
  gs: st => ({ i: 0, step: 'ask', gs: { t0: DB.now(), dur: GS_DUR_CO, h50: false } }),
  hop: st => ({ i: 0, step: 'ask' }),
  show: st => ({ show: { seat: null, n: (((st.show || {}).n) || 0), b: 0 } }),
};
const GS_DUR_CO = 25000;
function ghepN(seat, r, run) { const a = answerOf(room, seat, `ghepm_${r}_${run}`); return a ? (a.n || 0) : 0; }
const PROXY_OK = !B_ON ? {} : {
  gs: (st, k) => { const q = GS[st.i || 0]; return k === q.o.indexOf(q.k); },
  hop: (st, k) => { const q = HOP[st.i || 0]; return k === q.o.indexOf(q.k); },
};
const bLine = (k, l) => { const w = W[k] || {}; return l === 'zh' ? `<b class="zh" style="color:var(--red)">${esc(w.zh)}</b> <small>${esc(w.py || '')}</small>` : `<b>${esc(w.en)}</b>`; };
/* nút hiện/ẩn đáp án, hỏi lại, câu trước/tiếp dùng chung cho Gameshow, Hộp quà */
function bQBind(st, n, extra) {
  const i = st.i || 0;
  $('#pv').onclick = () => i > 0 && setState(Object.assign({ i: i - 1, step: 'ask', rp: 0 }, extra ? extra(i - 1) : {}));
  $('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 });
  $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' }));
  $('#rh') && ($('#rh').onclick = () => setState({ step: 'ask', rp: 0 }));
  $('#ag') && ($('#ag').onclick = () => setState(Object.assign({ step: 'ask', run: (st.run || 0) + 1, rp: 0 }, extra ? extra(i) : {})));
  $('#nx').onclick = () => i + 1 < n ? setState(Object.assign({ i: i + 1, step: 'ask', rp: 0 }, extra ? extra(i + 1) : {})) : goPhase('');
}
const CTL_B = !B_ON ? {} : {
  ghep: {
    html: st => {
      const g = st.ghep || {}, R = MATCH.length, r = Math.min(R - 1, g.r || 0), M = MATCH[r], rv = st.step === 'rv', run = st.run || 0, ss = seatsIn();
      const xong = ss.filter(s => ghepN(s, r, run) >= M.k.length).length;
      return `<h2>🔗 Ghép thẻ cả lớp · vòng ${r + 1}/${R}</h2>
        <p>Thẻ chữ vòng này: <span class="flag ${M.l}">${M.l === 'zh' ? '中文' : 'English'}</span>. Mỗi bạn tự ghép 4 cặp <b>thẻ chữ ↔ tranh</b> trên máy mình: chạm thẻ chữ để nghe, rồi chạm tranh đúng. Màn chiếu đếm số cặp từng bạn đã ghép.</p>
        <div class="prev">${M.k.map(k => `<div style="text-align:center"><img src="${pic(k, 2)}" class="ans" alt=""><div>${bLine(k, M.l)}</div></div>`).join('')}</div>
        <p class="bigtxt">✅ ${xong}/${ss.length} bạn ghép xong</p>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Vòng trước</button><button class="btn ghost" id="ghx">🔁 Đọc các thẻ</button>
          ${rv ? '<button class="btn y" id="rh">🙈 Ẩn đáp án</button><button class="btn ghost" id="ag">↺ Chơi lại vòng này</button>' : '<button class="btn y" id="rv">👁 Hiện đáp án</button>'}
          <button class="btn" id="nx">${r + 1 < R ? 'Vòng tiếp ▶' : 'Sang phần tiếp ▶'}</button></div>
        <p class="tip">Bé xong sớm chờ các bạn; khi đa số đã xong cô bấm <b>Hiện đáp án</b>: màn chiếu hiện 4 cặp và đọc lại, cả lớp nói theo. Mỗi thẻ ghép đúng ngay lần đầu = 1 câu đúng (tự cộng sao). Bé 1 máy: cô mời con nói tên tranh trên Zoom và bấm 🎤.</p>`;
    },
    bind(st) {
      const g = st.ghep || {}, R = MATCH.length, r = g.r || 0;
      $('#pv').onclick = () => r > 0 && setState({ ghep: { r: r - 1 }, step: 'ask', rp: 0 });
      $('#ghx').onclick = () => setState({ rp: (st.rp || 0) + 1 });
      $('#rv') && ($('#rv').onclick = () => setState({ step: 'rv' }));
      $('#rh') && ($('#rh').onclick = () => setState({ step: 'ask' }));
      $('#ag') && ($('#ag').onclick = () => setState({ step: 'ask', run: (st.run || 0) + 1, rp: 0 }));
      $('#nx').onclick = () => r + 1 < R ? setState({ ghep: { r: r + 1 }, step: 'ask', rp: 0 }) : goPhase('');
      clearTimeout(this._t); this._t = setTimeout(() => { if (TAB === 'lop' && (room.state || {}).ph === 'ghep') draw(); }, 2500);
    },
    kid(s, st) {
      const g = st.ghep || {}, r = g.r || 0, run = st.run || 0, M = MATCH[r] || { k: [] }, n = ghepN(s, r, run);
      const first = M.k.filter((_, j) => { const a = answerOf(room, s, `ghep_${r}_${j}_${run}`); return a && a.ok; }).length;
      return `<span class="st ${n ? 'ok' : 'none'}">🔗 ${n}/${M.k.length} cặp${n ? ` · đúng ngay ${first}` : ''}</span>`;
    }
  },
  gs: {
    html: st => {
      const N = GS.length, i = Math.min(N - 1, st.i || 0), q = GS[i], rv = st.step === 'rv', g = st.gs || {}, to = q.l === 'zh' ? 'en' : 'zh', gold = i === N - 1;
      const left = g.t0 ? Math.max(0, (g.dur || GS_DUR_CO) - (DB.now() - g.t0)) : null;
      return `<h2>🎤 Gameshow MC Leo · câu ${i + 1}/${N}${gold ? ' · ⭐ CÂU HỎI VÀNG' : ''}</h2>
        <p><span class="flag doc">${q.t === 'pic' ? 'Nghe câu → chọn tranh' : 'Nghe câu → chọn câu tiếng kia'}</span> <span class="flag ${q.l}">${q.l === 'zh' ? '中文' : 'English'}</span></p>
        <p>${bLine(q.k, q.l)} · ${bLine(q.k, to)}</p>
        <div class="prev">${q.o.map((k, c) => q.t === 'pic' ? pv(pic(k, 2), k === q.k) : `<div style="padding:6px 10px;border-radius:12px;border:3px solid ${k === q.k ? 'var(--green)' : 'var(--line)'}">${'ABC'[c]}. ${bLine(k, to)}</div>`).join('')}<button class="btn ghost sm" id="lp">🔊 Nghe trên máy cô</button></div>
        <p class="bigtxt">⏱ ${left === null ? '–' : left > 0 ? Math.ceil(left / 1000) + ' giây' : 'Hết giờ'}${g.h50 ? ' · ✂️ đã dùng 50:50' : ''}</p>
        <div class="ctl"><button class="btn ghost" id="t15">⏱ +15 giây</button>${g.h50 ? '' : '<button class="btn y" id="h50">✂️ 50:50</button>'}</div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Câu trước</button><button class="btn ghost" id="rp">🔁 Phát lại</button>
          ${rv ? '<button class="btn y" id="rh">🙈 Ẩn đáp án</button><button class="btn ghost" id="ag">↺ Hỏi lại câu này</button>' : '<button class="btn y" id="rv">👁 Hiện đáp án</button>'}
          <button class="btn" id="nx">${i + 1 < N ? 'Câu tiếp ▶' : 'Sang phần tiếp ▶'}</button></div>
        <p class="tip">Cô làm MC cùng Leo: đọc số câu, đếm ngược cùng các con. Mỗi câu ${GS_DUR_CO / 1000} giây (bấm <b>+15 giây</b> nếu các con cần thêm). <b>50:50</b> bỏ một lựa chọn sai trên mọi máy. Hết giờ hoặc đa số đã chọn thì bấm <b>Hiện đáp án</b>: màn chiếu đọc câu ở cả hai tiếng, cả lớp nói theo. Câu cuối là <b>Câu hỏi vàng</b>.</p>`;
    },
    bind(st) {
      const g = st.gs || {}, i = st.i || 0, q = GS[i];
      const fresh = () => ({ gs: { t0: DB.now(), dur: GS_DUR_CO, h50: false } });
      bQBind(st, GS.length, fresh);
      $('#t15').onclick = () => setState({ gs: Object.assign({}, g, { dur: (g.dur || GS_DUR_CO) + 15000, t0: g.t0 || DB.now() }) });
      $('#h50') && ($('#h50').onclick = () => setState({ gs: Object.assign({}, g, { h50: true }) }));
      $('#lp').onclick = () => SND.play([aud(q.k, q.l)]);
      clearTimeout(this._t); if (g.t0 && DB.now() - g.t0 < (g.dur || GS_DUR_CO) + 1500) this._t = setTimeout(() => { if (TAB === 'lop' && (room.state || {}).ph === 'gs') draw(); }, 1000);
    },
    qid: st => `gs_${st.i || 0}_${st.run || 0}`, opts: 3
  },
  hop: {
    html: st => {
      const N = HOP.length, i = Math.min(N - 1, st.i || 0), q = HOP[i], rv = st.step === 'rv', to = q.l === 'zh' ? 'en' : 'zh';
      return `<h2>🎁 Hộp quà bí mật · ${i + 1}/${N}</h2>
        <p>Bạn ${esc({ leo: 'Leo', xiaomei: 'Xiaomei', anna: 'Anna', bong: 'Bông' }[q.nv] || '')} nói <span class="flag ${q.l}">${q.l === 'zh' ? '中文' : 'English'}</span> ${bLine(q.k, q.l)} → các con tìm hộp <span class="flag ${to}">${to === 'zh' ? '中文' : 'English'}</span> ${bLine(q.k, to)}</p>
        <div class="prev">${q.o.map((k, c) => `<div style="text-align:center;padding:4px 8px;border-radius:12px;border:3px solid ${k === q.k ? 'var(--green)' : 'var(--line)'}">🎁 ${c + 1}<br>${bLine(k, to)}</div>`).join('')}<button class="btn ghost sm" id="lp">🔊 Nghe trên máy cô</button></div>
        <div class="ctl"><button class="btn ghost" id="pv">◀ Lượt trước</button><button class="btn ghost" id="rp">🔁 Phát lại</button>
          ${rv ? '<button class="btn y" id="rh">🙈 Ẩn đáp án</button><button class="btn ghost" id="ag">↺ Hỏi lại</button>' : '<button class="btn y" id="rv">🎁 Mở hộp (hiện đáp án)</button>'}
          <button class="btn" id="nx">${i + 1 < N ? 'Lượt tiếp ▶' : 'Sang phần tiếp ▶'}</button></div>
        <p class="tip">BRIDGE 1: các con nghe từ ở một tiếng, rồi bấm 🔊 dưới từng hộp để nghe từ ở tiếng kia và chọn hộp cùng nghĩa. Cô mở hộp: hộp đúng hiện tranh, màn chiếu đọc từ ở cả hai tiếng, cả lớp nói theo. Bé 1 máy: con nói số hộp (1–3) trên Zoom, cô bấm hộ.</p>`;
    },
    bind(st) { bQBind(st, HOP.length); const q = HOP[st.i || 0]; $('#lp').onclick = () => SND.play([aud(q.k, q.l)]); },
    qid: st => `hop_${st.i || 0}_${st.run || 0}`, opts: 3
  },
  show: {
    html: st => {
      const sh = st.show || {}, ss = seatsIn(), kid = ss.find(x => x.id === sh.seat), Bs = SHOW.buoc, b = Math.min(Bs.length - 1, sh.b || 0), x = Bs[b];
      const done = ss.filter(s => Object.keys(((room.marks || {})[s.id] || {}).show || {}).length).length;
      return `<h2>🌟 Show and Tell${kid ? ` · ${esc(kid.kid)}` : ''}</h2>
        <p>${esc(SHOW.vat)} Các bạn khác bấm <b>👏 Vỗ tay cho bạn</b> trên máy mình, màn chiếu bay tràng vỗ tay. Đã khoe: <b>${done}/${ss.length}</b> bạn.</p>
        <div class="ctl"><button class="btn red" id="shsp">🎡 Quay chọn bạn${kid ? ' tiếp' : ''}</button></div>
        ${kid ? `<ol class="small" style="margin:6px 0 6px 18px;padding:0">${Bs.map((y, j) => `<li style="${j === b ? 'font-weight:800;color:var(--red)' : ''}">${esc(y.n)}${y.vat ? '' : `: ${esc(y.en)} · <span class="zh">${esc(y.zh)}</span>`}</li>`).join('')}</ol>
          <div class="ctl"><button class="btn ghost" id="shp">◀ Bước trước</button><button class="btn ghost" id="rp">🔊 Câu mẫu (màn chiếu)</button><button class="btn y" id="shn">${b + 1 < Bs.length ? 'Bước tiếp ▶' : 'Xong bạn này ✓'}</button></div>
          <p>Chấm ${esc(kid.kid)}: ${['en', 'zh'].map(l => { const v = ((((room.marks || {})[kid.id] || {}).show) || {})[l]; return `<span style="margin-right:12px">${l === 'zh' ? '中文' : 'English'} ${[[2, 'Tự nói'], [1, 'Cùng cô']].map(([n, t]) => `<button class="mk${v === n ? ' on' + (n === 1 ? ' y' : '') : ''}" data-shm="${l}|${n}">${t}</button>`).join(' ')}</span>`; }).join('')} <span class="small">(mỗi tiếng +1 🎤)</span></p>` : ''}
        <div class="ctl"><button class="btn" id="nx">Sang phần tiếp ▶</button></div>
        <p class="tip">Bạn được chọn bật mic, giơ đồ lên camera Zoom và nói theo 5 bước (câu mẫu hiện trên màn chiếu, bấm 🔊 để nghe mẫu). Bạn nói tiếng nào cũng khen, nói được cả hai tiếng thì chấm cả hai. Không sửa lỗi riêng; chưa nói được thì cô nói cùng con. Bấm 🎯 cạnh tên bé để chọn đúng bạn đó.</p>`;
    },
    bind(st) {
      const sh = st.show || {}, Bs = SHOW.buoc, b = sh.b || 0;
      const pickNew = () => { const marks = room.marks || {}, s = onlineSeats(), fresh = s.filter(x => !Object.keys(((marks[x.id] || {}).show) || {}).length && x.id !== sh.seat), pool = fresh.length ? fresh : s; return pool.length ? pool[Math.floor(Math.random() * pool.length)].id : ''; };
      $('#shsp').onclick = () => { const id = pickNew(); if (!id) return toast('Chưa có bé nào trong lớp.'); setState({ show: { seat: id, n: (sh.n || 0) + 1, b: 0 } }); };
      $('#shp') && ($('#shp').onclick = () => b > 0 && setState({ show: Object.assign({}, sh, { b: b - 1 }), rp: 0 }));
      $('#shn') && ($('#shn').onclick = () => b + 1 < Bs.length ? setState({ show: Object.assign({}, sh, { b: b + 1 }), rp: 0 }) : $('#shsp').click());
      $('#rp') && ($('#rp').onclick = () => setState({ rp: (st.rp || 0) + 1 }));
      $$('[data-shm]').forEach(e => e.onclick = () => { const [l, n] = e.dataset.shm.split('|'), cur = ((((room.marks || {})[sh.seat] || {}).show) || {})[l]; mark(sh.seat, 'show/' + l, cur === +n ? null : +n); });
      $('#nx').onclick = () => goPhase('');
    },
    kid(s, st) { const m = ((room.marks || {})[s.id] || {}).show || {}; return `<button class="ic-btn" title="Chọn bạn này" data-shk="${s.id}">🎯</button>${['en', 'zh'].filter(l => m[l]).map(l => `<span class="st ok">🌟 ${l === 'zh' ? 'ZH' : 'EN'}${m[l] === 1 ? ' (cùng cô)' : ''}</span>`).join(' ')}`; },
    kbind(st) { const sh = st.show || {}; $$('[data-shk]').forEach(e => e.onclick = () => setState({ show: { seat: e.dataset.shk, n: (sh.n || 0) + 1, b: 0 } })); }
  },
};
/* Câu cá cả lớp: đổi lời trên màn cô (nút, dữ liệu, chấm giữ của trận Đập chuột) */
if (LZ_CFG.tro === 'ca') CTL_B.boss = {
  html: st => {
    const b = st.boss || {}, info = bossInfo(room), dur = (b.dur || 120000) / 1000, state = info.pre ? 'pre' : info.done ? 'done' : 'run';
    return `<h2>🎣 Câu cá cả lớp (tự chơi)</h2>
      <p>Mỗi bạn tự trả lời câu hỏi ngẫu nhiên trên máy mình, câu nọ nối câu kia: ba chú cá ngậm ba tranh bơi qua, con nghe rồi <b>câu đúng chú cá</b>. Mỗi câu đúng là một chú cá mang mặt bé nhảy lên <b>thuyền của cả lớp</b> (+1 🐟). Giữa trận <b>cá mập khổng lồ</b> tới phá lưới, cả lớp <b>sắp thua</b> (nhạc dồn dập, màn đỏ), rồi <b>Lưới Vàng</b> giúp cả lớp bứt phá; hết giờ cả lớp thắng, <b>thuyền đầy cá, mở tiệc sinh nhật</b>. Câu hỏi, sao và báo cáo tính như trận đập chuột.</p>
      <p class="tip">Trước khi bắt đầu: bấm <b>Tắt tiếng tất cả</b> trên Zoom. Các con nghe câu hỏi trên máy mình, cô không cần nói. Nhạc nền và tiếng nước chạy ở <b>màn chiếu</b> (chia sẻ kèm âm thanh; thấy nút vàng "🔊 Bấm để bật nhạc" thì bấm một lần).</p>
      ${state === 'pre' ? `<p>Thời gian: ${[90, 120, 150, 180].map(x => `<button class="btn ${x === dur ? 'y' : 'ghost'} sm" data-dur="${x}">${x < 120 ? x + ' giây' : (x / 60) + ' phút'}</button>`).join(' ')}</p>
        <div class="ctl"><button class="btn red" id="bst">🎣 Bắt đầu câu cá</button></div>`
      : state === 'run' ? `<p class="bigtxt">🐟 ${info.H} · còn ${Math.ceil(info.left / 1000)} giây${info.surge ? (info.t >= 0.55 ? ' · 😱 sắp rách lưới' : ' · 🦈 cá mập tới') : info.t > 0.733 && info.t < 0.85 ? ' · ✨ Lưới Vàng' : ''}</p>
        <div class="ctl"><button class="btn ghost" id="ben">🏁 Kết thúc ngay (cả lớp thắng)</button></div>`
      : `<p class="bigtxt">🎉 Cả lớp thắng với 🐟 ${info.H} con cá, mở tiệc sinh nhật!</p>`}
      <div class="ctl">${state !== 'pre' ? '<button class="btn ghost" id="bre">↺ Chơi lại</button>' : ''}<button class="btn" id="nx">Sang phần tiếp ▶</button></div>`;
  },
  kid(s, st) {
    const b = st.boss || {}, pre = 'boss_' + (b.run || 0) + '_'; let a = 0, ok = 0;
    Object.entries(room.answers || {}).forEach(([q, o]) => { if (q.indexOf(pre) !== 0) return; s.ids.forEach(id => { if (o && o[id]) { a++; if (o[id].ok) ok++; } }); });
    const bx = Object.keys(((room.marks || {})[s.id] || {}).bx || {}).filter(k => k.indexOf((b.run || 0) + '_') === 0).length;
    return b.t0 ? `<span class="st ${a || bx ? 'ok' : 'none'}">🐟 ${ok} đúng / ${a} câu${bx ? ` · cô +${bx}` : ''}</span> <button class="mk" data-bx="${s.id}" title="Bé chỉ có 1 máy: con trả lời đúng trên Zoom thì cô bấm">🐟 +1</button>` : '';
  }
};
/* Báo cáo: thêm cột ở CUỐI dòng (sau các cột cũ) để tab "Lớp Zoom" của Sheet không lệch cột với các buổi trước */
const COLS_B = !B_ON ? [] : [['ghep', 'Ghép thẻ: đúng ngay lần đầu'], ['gs', 'Gameshow MC Leo: đúng/câu'], ['hop', 'Hộp quà bí mật: đúng/câu'], ['show', 'Show and Tell'], ['ban', 'Bản buổi học']];
function RES_B(s, m, qids) {
  if (!B_ON) return {};
  let gOk = 0, gN = 0; MATCH.forEach((M, r) => M.k.forEach((_, j) => { const a = latest(s, `ghep_${r}_${j}`, qids); if (a) { gN++; if (a.ok) gOk++; } }));
  const cnt = (L, p) => { let ok = 0, n = 0; L.forEach((_, i) => { const a = latest(s, p + '_' + i, qids); if (a) { n++; if (a.ok) ok++; } }); return n ? `${ok}/${n}` : ''; };
  const sh = m.show || {}, lv = v => v === 2 ? 'tự nói' : v === 1 ? 'cùng cô' : '';
  return { ghep: gN ? `${gOk}/${gN}` : '', gs: cnt(GS, 'gs'), hop: cnt(HOP, 'hop'), show: ['en', 'zh'].filter(l => sh[l]).map(l => (l === 'zh' ? 'ZH ' : 'EN ') + lv(sh[l])).join(' · '), ban: 'Khung mới (Câu cá, Gameshow, Show and Tell)' };
}
