/* Lớp Zoom – CÂU CÁ CẢ LỚP (màn chiếu + màn bé). Chỉ bật ở bản khung mới (LZ_CFG.tro === 'ca': ls-c1t2b, sd-c1t2b);
   các khoá khác vẫn chơi Đập chuột khổng lồ của lz-boss.js, tệp này không đổi gì của chúng.
   Trò lấy từ "Câu cá" của skill Canopy (BRIDGE 1): mỗi câu hỏi có ba chú cá ngậm ba tranh bơi qua, bé nghe rồi câu đúng chú cá.
   Cả lớp chung MỘT chiếc thuyền: mỗi câu đúng của một bạn = một chú cá mang mặt bạn đó nhảy lên thuyền (+1 cho cả lớp).
   Mạch trận giữ y Đập chuột (bossInfo ở lz-core.js): giữa trận CÁ MẬP KHỔNG LỒ tới phá lưới, cả lớp SẮP THUA (nhạc dồn dập, màn đỏ),
   rồi LƯỚI VÀNG giúp cả lớp bứt phá; hết giờ cả lớp thắng, thuyền đầy cá, mở tiệc sinh nhật.
   Dữ liệu giữ nguyên như trận cũ (state.boss, answers/boss_<lượt>_<câu>/<uid>, marks/<chỗ>/bx) nên sao, báo cáo, màn cô không phải đổi.
   Hình thuyền, cá, cá mập vẽ bằng SVG/CSS; nhạc và tiếng nước tự tạo bằng Web Audio (BA ở lz-boss.js). Không có tranh AI, không có giọng mới. */
if (LZ_CFG.tro === 'ca') (function () {
  /* ---------- hình vẽ ---------- */
  const FC = [['#FF8A3D', '#D9601A'], ['#4AA3E8', '#2B78B8'], ['#FFC72C', '#D9960A'], ['#3BB273', '#23854F'], ['#FF6FA8', '#D4568E'], ['#B07CFF', '#8248D6']];
  const col = i => FC[((i % FC.length) + FC.length) % FC.length];
  /* cá nhỏ (đầu bên trái): trang trí, chất trên thuyền, cá nhảy lên thuyền */
  const fishS = () => `<svg class="cf" viewBox="0 0 120 80" aria-hidden="true"><path class="cf-t" d="M94 40L118 16Q112 40 118 64Z"/><path class="cf-f" d="M46 12Q62 -2 80 14Z"/>
    <ellipse class="cf-b" cx="52" cy="40" rx="46" ry="30"/><path d="M62 14Q72 40 62 66" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none"/>
    <circle cx="22" cy="32" r="7.5" fill="#fff"/><circle cx="20" cy="32" r="4" fill="#222"/><path d="M8 46q6 4 11 0" stroke="#5a2e1b" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`;
  /* cá lớn của máy bé: thân tròn có ô tranh ở giữa (tranh nằm ở thẻ .f-pic) */
  const fishK = flip => `<svg class="fk${flip ? ' r' : ''}" viewBox="0 0 160 120" aria-hidden="true"><path class="cf-t" d="M128 60L158 26Q150 60 158 94Z"/>
    <path class="cf-f" d="M56 16Q84 -6 112 18Z"/><path class="cf-f" d="M68 102Q86 122 104 100Z"/><ellipse class="cf-b" cx="76" cy="60" rx="66" ry="50"/>
    <circle cx="24" cy="46" r="9.5" fill="#fff"/><circle cx="22" cy="47" r="5" fill="#222"/><circle cx="24" cy="44.5" r="1.8" fill="#fff"/>
    <path d="M10 70q7 5 13 0" stroke="#5a2e1b" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="30" cy="62" r="5" fill="#F28B82" opacity=".55"/></svg>`;
  /* cá mập khổng lồ (đầu bên phải, bơi về phía thuyền) */
  const sharkSVG = () => `<svg class="sk-svg" viewBox="0 0 260 140" aria-hidden="true">
    <path class="sk-b2" d="M30 78L2 34Q16 78 2 122Z"/><path class="sk-b2" d="M112 46L134 2L156 44Z"/><path class="sk-b2" d="M150 100L170 132L182 102Z"/>
    <path class="sk-b" d="M20 78C46 40 126 30 192 44C218 50 240 62 256 78C240 94 216 104 192 108C126 120 46 116 20 78Z"/>
    <path d="M70 96C116 114 188 112 246 88C222 104 196 110 168 112C126 116 92 110 70 96Z" fill="#F4F7FA"/>
    <g stroke="#3D5A70" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M170 66q-4 12 0 24M180 64q-4 13 0 26M190 66q-4 12 0 24"/></g>
    <g class="sk-eye"><circle cx="214" cy="62" r="9" fill="#fff"/><circle cx="217" cy="63" r="5" fill="#111"/><path class="sk-br" d="M200 50L228 56" stroke="#24384A" stroke-width="5" stroke-linecap="round"/></g>
    <g class="sk-x" stroke="#111" stroke-width="4" stroke-linecap="round"><path d="M206 55l14 14M220 55l-14 14"/></g>
    <path d="M200 86L248 82" stroke="#24384A" stroke-width="3.5" stroke-linecap="round"/>
    <path class="sk-t" d="M204 86l5 8 5-7 5 8 5-8 5 8 5-8 5 6z" fill="#fff" stroke="#24384A" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  /* thuyền: phần sau (cột buồm, buồm, cờ) – cá chất giữa – phần trước (mạn thuyền) */
  const boatBack = () => `<svg class="cb" viewBox="0 0 300 220" aria-hidden="true"><rect x="147" y="8" width="7" height="122" rx="3" fill="#8A4B1F"/>
    <path d="M150 6L184 14L150 22Z" fill="#E3262E"/><path d="M158 18L158 112L244 108Z" fill="#fff" stroke="#D9D2C3" stroke-width="3" stroke-linejoin="round"/>
    <path d="M158 54L200 56L214 76L158 78Z" fill="#FFC72C" opacity=".9"/></svg>`;
  const boatFront = () => `<svg class="cb" viewBox="0 0 300 220" aria-hidden="true"><path d="M6 122L294 122L262 206Q150 224 38 206Z" fill="#E3262E" stroke="#8E0F16" stroke-width="4" stroke-linejoin="round"/>
    <path d="M22 148L278 148L268 172L32 172Z" fill="#FFC72C"/><rect x="2" y="114" width="296" height="14" rx="7" fill="#8A4B1F"/>
    <text x="150" y="167" text-anchor="middle" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="20" fill="#7A3A00">CẢ LỚP</text>
    <circle cx="66" cy="192" r="7" fill="#FFE7A8" stroke="#8E0F16" stroke-width="3"/><circle cx="234" cy="192" r="7" fill="#FFE7A8" stroke="#8E0F16" stroke-width="3"/></svg>`;
  const PILE_MAX = 24;
  const pileFish = i => { const r = Math.floor(i / 6), c = i % 6, cl = col(i * 5 + r); return `<span style="--px:${(2 + c * 15 + (r % 2) * 6).toFixed(1)}%;--py:${(r * 21).toFixed(1)}%;--rot:${((i * 37) % 50) - 25}deg;--fc:${cl[0]};--fd:${cl[1]}">${fishS()}</span>`; };
  const DECO = [[64, 13, 0, 0], [76, 17, 4, 1], [58, 11, 7, 1], [86, 19, 2, 0], [70, 15, 9, 0]];
  function figHTML(info) {
    const n = info.done ? PILE_MAX : Math.min(PILE_MAX, info.H || 0);
    return `<div class="gm-fig ca-fig"><div class="ca-sky"><i class="ca-sun"></i><i class="ca-cl c1"></i><i class="ca-cl c2"></i></div>
      <div class="ca-sea"><i class="ca-wv"></i></div>
      <div class="ca-deco">${DECO.map((d, j) => { const cl = col(j * 2 + 1); return `<span class="${d[3] ? 'r' : ''}" style="--y:${d[0]}%;--t:${d[1]}s;--dl:-${d[2]}s;--fc:${cl[0]};--fd:${cl[1]}">${fishS()}</span>`; }).join('')}</div>
      <div class="ca-shark"><div class="ca-shk">${sharkSVG()}<span class="ca-dz">💫</span><span class="ca-bite">ĐỚP!</span></div></div>
      <div class="ca-boat"><div class="ca-bob">${boatBack()}<div class="ca-pile" id="caPile">${Array.from({ length: n }, (_, i) => pileFish(i)).join('')}</div>${boatFront()}
        <div class="ca-net"></div><div class="ca-party">🎂<i>🎈</i><i>🎈</i></div></div></div>
      <div class="ca-hits"></div></div>`;
  }
  function setPile(n) {
    const p = $('#caPile'); if (!p) return;
    n = Math.min(PILE_MAX, n);
    for (let i = p.children.length; i < n; i++) { p.insertAdjacentHTML('beforeend', pileFish(i)); p.lastElementChild.classList.add('new'); }
  }

  /* ---------- lời và thanh trên cùng ---------- */
  function caMsg(info) {
    const m = moodOf(info);
    if (m === 'pre') return BOSS.story;
    if (m === 'won') return `🎉 Cả lớp thắng rồi! Thuyền đầy cá, mở tiệc sinh nhật thôi! (${info.H || 0} con cá)`;
    if (m === 'crit') return '😱 Cá mập sắp làm rách lưới! Cả lớp ơi, câu thật nhanh!';
    if (m === 'anger') return '⚠️ Cá mập khổng lồ tới phá lưới! Cả lớp giữ vững nhé!';
    if (m === 'twist') return '✨ LƯỚI VÀNG xuất hiện! Cả lớp bứt phá nào!';
    if (info.t > 0.9) return '🎂 Thuyền sắp đầy cá rồi! Thêm vài con nữa!';
    if (info.t > 0.85) return '💪 Sắp thắng rồi! Cả lớp cố lên!';
    return '🎣 Cá bơi tới rồi! Cả lớp cùng câu nào!';
  }
  function hud(info, cls) {
    const pos = info.pre ? 50 : info.done ? 100 : Math.round(info.pos);
    return `<div class="${cls}-hud"><div class="${cls}-sc">🐟 <b id="bH">${info.H || 0}</b><small>con cá của cả lớp</small></div>
      <div class="${cls}-tug" id="gTug"><span class="gt-l">Cả lớp</span><span class="gt-r">Cá mập</span><i id="gtFill" style="width:${pos}%"></i><em id="gtMark" style="left:${pos}%">🎣</em></div>
      <div class="${cls}-t" id="bT">${tTxt(info)}</div></div>`;
  }
  /* cá mập gần thuyền bao nhiêu (0 xa – 1 sát thuyền): theo thanh kéo co lúc cá mập tới */
  function shOf(info) {
    const m = moodOf(info);
    if (m === 'anger' || m === 'crit') { let s = Math.min(1, Math.max(.25, (64 - info.pos) / 36)); if (m === 'crit') s = Math.max(s, .85); return s; }
    if (m === 'twist') return .55;
    return 0;
  }
  const rootStyle = info => `--bs:1;--sh:${shOf(info).toFixed(3)}`;
  function scene(info) {
    const m = moodOf(info);
    return `<div class="gm ca ${MOOD_CLS[m]}" id="bScene" data-m="${m}" style="${rootStyle(info)}">${hud(info, 'gm')}<div class="b-msg gm-msg" id="bMsg">${caMsg(info)}</div><div class="gm-feed" id="bFeed"></div>${figHTML(info)}<div class="gm-banner" id="gmBanner"></div>${CHIEU && !info.pre ? '<button class="gm-music" id="gmMusic" type="button"></button>' : ''}</div>`;
  }

  /* ---------- một chú cá (có mặt bạn trả lời đúng) nhảy từ biển lên thuyền ---------- */
  function caJump(seat, sound, layer) {
    layer = layer || $('#bScene .ca-hits'); if (!layer) return false;
    const pile = layer.parentNode.querySelector('.ca-pile'), L = layer.getBoundingClientRect(), P = pile ? pile.getBoundingClientRect() : null;
    if (!L.width || !P) return false;
    const x0 = 12 + Math.random() * 76, y0 = 96, x1 = (P.left + P.width * (.25 + Math.random() * .5) - L.left) / L.width * 100, y1 = (P.top + P.height * .35 - L.top) / L.height * 100;
    const cl = col(Math.floor(Math.random() * 6)), f = document.createElement('div');
    f.className = 'ca-jf'; f.style.cssText = `left:${x0}%;top:${y0}%;--fc:${cl[0]};--fd:${cl[1]}`;
    f.innerHTML = fishS() + (seat ? `<span class="gm-hf"><img src="${faceOf(seat)}" alt=""><b>${esc(seat.kid)}</b></span>` : '');
    layer.appendChild(f);
    const sp = document.createElement('div'); sp.className = 'ca-splash'; sp.style.cssText = `left:${x0}%;top:${(y0 - 6).toFixed(1)}%`; sp.textContent = ['TÕM!', 'BẮT ĐƯỢC!', 'XOẠC!'][Math.floor(Math.random() * 3)]; layer.appendChild(sp);
    setTimeout(() => sp.remove(), 900);
    if (sound) BA.splash();
    const K = 12, arc = 34, frames = Array.from({ length: K + 1 }, (_, i) => { const p = i / K; return { left: (x0 + (x1 - x0) * p).toFixed(2) + '%', top: (y0 + (y1 - y0) * p - arc * 4 * p * (1 - p)).toFixed(2) + '%', transform: `translate(-50%,-50%) rotate(${(-30 + 60 * p).toFixed(0)}deg) scale(${(1 - .35 * p).toFixed(2)})` }; });
    let done = false; const end = () => { if (done) return; done = true; f.remove(); };
    try { const a = f.animate(frames, { duration: 820, easing: 'linear', fill: 'forwards' }); a.onfinish = end; } catch (e) { }
    setTimeout(end, 900);
    later(() => {
      const fig = layer.closest('.ca-fig'); flash(fig && fig.querySelector('.ca-bob'), 'thud', 360);
      const pl = document.createElement('div'); pl.className = 'gm-bop ca-plus'; pl.style.cssText = `--x:${x1.toFixed(1)}%;--y:${(y1 - 6).toFixed(1)}%`; pl.textContent = '+1 🐟'; layer.appendChild(pl);
      if (sound) BA.bubble();
      setTimeout(() => pl.remove(), 800);
    }, 800);
    return true;
  }
  function feedChip(seat) {
    const feed = $('#bFeed'); if (!feed) return;
    const r = document.createElement('div'); r.className = 'gm-chip'; r.innerHTML = `<img src="${faceOf(seat)}" alt=""><b>${esc(seat.kid)}</b><span>+1 🐟</span>`;
    feed.prepend(r); while (feed.children.length > 4) feed.lastChild.remove(); setTimeout(() => r.remove(), 6000);
  }
  function drain(sound) {
    if (bossDrain) return; bossDrain = true;
    (function next() {
      const seat = bossHitQ.shift(); if (!seat) { bossDrain = false; return; }
      caJump(seat, sound); feedChip(seat); later(next, 260);
    })();
  }

  /* ---------- trận ---------- */
  vBoss = function (st, seats) {
    const info = bossInfo(room), run = info.run, state = info.pre ? 'pre' : info.done ? 'done' : 'run';
    const key = 'boss|ca|' + run + '|' + state;
    let html;
    if (!CHIEU) {
      const m = moodOf(info);
      html = `<div class="mp ca ${MOOD_CLS[m]}" id="bScene" data-m="${m}" style="${rootStyle(info)}">${hud(info, 'mp')}${figHTML(info)}<div class="gm-banner" id="gmBanner"></div><div class="b-msg mp-msg" id="bMsg">${caMsg(info)}</div>${state === 'run' ? `${headAllowed(st) ? `<div class="mp-hd">${HEAD_TAG}</div>` : ''}<div id="bq" class="bq"></div>` : ''}</div>`
        + (state === 'pre' ? `<p class="sub">Cô bấm bắt đầu là con tự trả lời liên tục nhé. Con nghe rồi câu đúng chú cá ngậm tranh, cả lớp cùng câu cá lên thuyền!</p>` : '');
    } else html = scene(info);
    return {
      key, akey: key, audio: null, html,
      bind() {
        bossStopFx(); bossDone = state; bossLastHits = info.H || 0; bossMood = moodOf(info); bossMusic = musicOf(info) || ''; bossRiser = false;
        document.body.classList.toggle('boss-play', !CHIEU && state === 'run');
        const sound = bossSound();
        BA.vol(CHIEU ? .9 : .55);
        if (sound && state === 'run') { BA.mood(musicOf(info)); BA.start(); if (info.t < .05) { BA.horn(); later(() => BA.splash(), 250); } }
        else if (sound && state === 'done') { BA.mood('win'); BA.start(); later(() => BA.stop(), 9000); }
        else BA.stop();
        const mc = $('#gmMusic');
        if (mc) {
          mc.onclick = () => {
            if (muted) { muted = false; lsSet('lz-chieu-mute', false); const mu = $('#mu'); if (mu) mu.textContent = '🔊 Tắt tiếng'; }
            const cur = bossInfo(room); BA.vol(.9); BA.start(); BA.mood(musicOf(cur) || 'calm'); musicChip();
          };
          musicChip();
        }
        if (!CHIEU && state === 'run') { if (!BQ || BQ.run !== run) BQ = { run, n: +lsGet('lz-boss-' + CODE + '-' + run + '-' + DB.uid, 0) || 0, it: null, combo: 0 }; ask(); }
        if (state === 'done') {
          if (sound) { BA.fanfare(); later(() => play([hd('Giỏi quá!')]), 1400); } else if (!CHIEU) BA.fanfare();
          confetti(); if (!CHIEU) giveStar('boss_win_' + run, 'boss');
        }
      }
    };
  };

  /* ---------- màn bé: một câu hỏi, ba chú cá ngậm ba tranh ---------- */
  function fishCell(k, c, off) {
    const cl = col(c + off), flip = c % 2 === 1;
    return `<button class="pick fish${flip ? ' r' : ''}" data-c="${c}" style="--d:${(c * .12).toFixed(2)}s;--bt:${(2.2 + c * .35).toFixed(2)}s;--fc:${cl[0]};--fd:${cl[1]}" aria-label="cá ${c + 1}">
      <span class="f-line"><i>🪝</i></span><span class="f-sw"><span class="f-in">${fishK(flip)}<span class="f-pic"><img src="${pic(k, 2)}" alt=""></span></span></span>
      <span class="f-fx"></span><span class="f-bop">BẮT ĐƯỢC!</span></button>`;
  }
  function bubbles(b) {
    const fx = b.querySelector('.f-fx'); if (!fx) return;
    fx.innerHTML = Array.from({ length: 9 }, (_, j) => `<i style="--dx:${Math.round(Math.random() * 80 - 40)}px;--dy:${Math.round(-40 - Math.random() * 70)}px;--s:${(.5 + Math.random() * .8).toFixed(2)};--dl:${(j * .03).toFixed(2)}s"></i>`).join('');
    setTimeout(() => { fx.innerHTML = ''; }, 1000);
  }
  function ask() {
    const box = $('#bq'); if (!box) return;
    const it = BQ.it = bossPick(BQ.it, bossMissed), lang = it.l, off = Math.floor(Math.random() * FC.length);
    box.innerHTML = `<div class="b-ask">${it.l === 'doc' ? `<div class="chu zh b-chu">${it.chu}</div>${it.nghe ? '<button class="say zh b-say" id="bPlay"><span class="ic">🔊</span><span>中文</span></button>' : ''}`
        : `<button class="say ${lang} b-say" id="bPlay"><span class="ic">🔊</span><span>${lang === 'zh' ? '中文' : 'English'}</span></button>`}${BQ.combo >= 2 ? `<div class="b-combo">🔥 Liên tiếp ×${BQ.combo}</div>` : ''}</div>
      <div class="pics sea" id="pics">${it.o.map((k, c) => fishCell(k, c, off)).join('')}<i class="sea-b b1"></i><i class="sea-b b2"></i><i class="sea-b b3"></i></div>`;
    const a = it.l === 'doc' ? (it.nghe ? aud(it.k, 'zh') : '') : aud(it.k, lang);
    const fish = $$('.pick', box);
    requestAnimationFrame(() => requestAnimationFrame(() => { if ($('#bq') !== box) return; fish.forEach(h => h.classList.add('show')); BA.bubble(); }));
    if (a) { setTimeout(() => { if ($('#bq') === box) play([a]); }, 260); $('#bPlay').onclick = () => play([a]); }
    const t0 = performance.now();
    fish.forEach(b => b.onclick = () => {
      if (box.dataset.lock) return; box.dataset.lock = '1';
      const c = +b.dataset.c, ok = c === it.ans, qid = 'boss_' + BQ.run + '_' + BQ.n;
      BQ.n++; lsSet('lz-boss-' + CODE + '-' + BQ.run + '-' + DB.uid, BQ.n);
      DB.set(roomPath(CODE) + '/answers/' + qid + '/' + DB.uid, { c, ok, ms: Math.round(performance.now() - t0), at: DB.now(), k: it.k, l: it.l }).catch(er => console.error(er));
      b.classList.add('cast'); BA.cast();
      if (ok) {
        BQ.combo++;
        setTimeout(() => { b.classList.add('hit'); bubbles(b); BA.splash(); caJump(null, false); try { navigator.vibrate && navigator.vibrate(35); } catch (e) { } }, 300);
        const f = document.createElement('div'); f.className = 'mp-plus'; f.innerHTML = '🐟<b>+1</b>'; b.appendChild(f); setTimeout(() => f.remove(), 800);
        fish.forEach(h => { if (h !== b) setTimeout(() => h.classList.add('bye'), 320); });
      } else {
        BQ.combo = 0; bossMissed.push({ k: it.k, l: it.l });
        setTimeout(() => { b.classList.add('dodge'); BA.bubble(); BA.boing(); try { navigator.vibrate && navigator.vibrate([12, 40, 12]); } catch (e) { } }, 300);
        const right = fish[it.ans]; right && setTimeout(() => right.classList.add('hint'), 520);
        fish.forEach((h, j) => { if (j !== it.ans && j !== c) setTimeout(() => h.classList.add('bye'), 700); });
      }
      setTimeout(() => { delete box.dataset.lock; if ($('#bq') === box) ask(); }, ok ? 1000 : 1400);
    });
  }

  /* ---------- cập nhật mỗi 250 ms ---------- */
  function onMood(prev, m, root, sound) {
    const angry = x => x === 'anger' || x === 'crit';
    if (angry(m) && !angry(prev)) { banner('🦈 CÁ MẬP TỚI!', 'red'); if (sound) { BA.siren(); later(() => BA.chomp(), 300); } }
    if (m === 'crit' && prev !== 'crit') { later(() => banner('😱 SẮP RÁCH LƯỚI!', 'red'), prev === 'anger' ? 0 : 2800); if (sound) { BA.thud(); later(() => BA.chomp(), 200); } }
    if (m === 'twist') { banner('✨ LƯỚI VÀNG!', 'gold'); flash(root, 'gold', 1000); if (sound) BA.powerup(); }
  }
  bossUpdate = function () {
    if ((room.state || {}).ph !== 'boss') { BA.stop(); bossStopFx(); document.body.classList.remove('boss-play'); return; }
    const info = bossInfo(room), state = info.pre ? 'pre' : info.done ? 'done' : 'run';
    if (state !== bossDone) { lastStageKey = ''; render(); return; }
    const set = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
    set('#bH', String(info.H || 0)); set('#bT', tTxt(info)); set('#bMsg', caMsg(info));
    const mood = moodOf(info), root = $('#bScene');
    if (root) {
      if (root.dataset.m !== mood) { root.dataset.m = mood; MOODS.forEach(c => root.classList.remove(c)); root.classList.remove('dazed'); MOOD_CLS[mood].split(' ').forEach(c => root.classList.add(c)); }
      root.style.setProperty('--sh', shOf(info).toFixed(3));
    }
    const pos = info.pre ? 50 : info.done ? 100 : info.pos, fl = $('#gtFill'), mk = $('#gtMark');
    if (fl) fl.style.width = pos.toFixed(1) + '%';
    if (mk) { mk.style.left = pos.toFixed(1) + '%'; const em = { anger: '🦈', crit: '😱', twist: '✨', won: '🎉' }[mood] || '🎣'; if (mk.textContent !== em) mk.textContent = em; }
    const sound = bossSound();
    if (mood !== bossMood) { const prev = bossMood; bossMood = mood; onMood(prev, mood, root, sound); }
    if (sound && state === 'run') {
      const want = musicOf(info); if (want && want !== bossMusic) { bossMusic = want; BA.mood(want); }
      const T = ((room.state || {}).boss || {}).dur || 120000, toTwist = (0.733 - info.t) * T;
      if (!bossRiser && info.surge && toTwist > 0 && toTwist < 1300) { bossRiser = true; BA.riser(); }
    }
    if (CHIEU) musicChip();
    if (state !== 'run') return;
    if (info.H > bossLastHits) {
      later(() => setPile(info.H), CHIEU ? 900 : 700);
      if (CHIEU) {
        const seats = buildSeats(room.players);
        info.hits.slice(bossLastHits).slice(-6).forEach(([, u]) => { const seat = seats.find(x => x.ids.indexOf(u) >= 0); if (seat) bossHitQ.push(seat); });
        drain(sound);
      }
    }
    bossLastHits = info.H || 0;
  };
})();
