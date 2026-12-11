/* Lớp Zoom – Cả lớp đập CHUỘT KHỔNG LỒ (màn chiếu + màn bé).
   Cả lớp cùng đánh một chú chuột khổng lồ (theo mạch Đấu Rồng cũ): thanh kéo co giữa "Cả lớp" và "Chuột khổng lồ";
   giữa trận chuột nổi giận, cả lớp SẮP THUA (nhạc dồn dập, màn đỏ); rồi cú twist BÚA VÀNG, cả lớp bứt phá;
   hết giờ cả lớp thắng và chuột khổng lồ biến thành một quả trứng.
   Hình chuột, trứng, búa, hố đều vẽ bằng SVG/CSS; nền vườn là tranh có sẵn (xem-truoc/tai-nguyen/qua/bg_vuon.webp).
   Nhạc nền và tiếng đập tự tạo bằng Web Audio (không dùng nhạc có bản quyền): nhạc chạy ở màn chiếu của cô
   (máy bé chỉ có tiếng "bốp" ngắn, trừ khi cô bỏ chọn "Tiếng chỉ phát ở máy cô"). Không có tranh AI mới, không có giọng thu mới.
   Dữ liệu giữ y như trận cũ để báo cáo và sao không đổi:
   state.boss {run, dur, t0, end} · answers/boss_<lượt>_<câu>/<uid> {c, ok, ms, at, k, l} · marks/<chỗ>/bx/<lượt>_<mã> (cô bấm ⚡ +1 cho bé 1 máy).
   Luật chơi: mỗi bạn tự trả lời câu hỏi ngẫu nhiên trên máy mình; mỗi câu đúng = một búa đập trúng chuột khổng lồ = +1 cho cả lớp.
   Thế trận (bossInfo): pos = thanh kéo co (kịch bản + nhịp trả lời của cả lớp), surge = chuột nổi giận (≈ 51–73% thời gian),
   sau đó là Búa Vàng (73–85%), cuối trận cả lớp thắng. */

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
  <rect class="hh" x="12" y="104" width="116" height="62" rx="18" fill="#E3262E" stroke="#8E0F16" stroke-width="4"/><rect class="hh2" x="22" y="112" width="96" height="14" rx="7" fill="#FF7A6E" opacity=".75"/>
  <rect class="hs" x="12" y="138" width="116" height="10" fill="#FFC72C" opacity=".95"/><path class="hl" d="M12 104v62M128 104v62" stroke="#8E0F16" stroke-width="4"/></svg>`;
function holeInner(sign) {
  return `<span class="m-back"></span><span class="m-clip"><span class="m-up">${moleSVG()}${sign}<span class="m-fx"></span></span></span><span class="m-lip"></span><span class="hammer">${HAMMER}</span><span class="bop" data-t="BỐP!"></span>`;
}
/* CHUỘT KHỔNG LỒ: vua chuột đội vương miện; mặt đổi theo thế trận (ngủ / vui / giận gầm / choáng) bằng CSS */
function bossSVG() {
  return `<svg class="gb-svg" viewBox="0 0 240 230" aria-hidden="true">
    <circle class="gb-ear" cx="48" cy="70" r="21"/><circle cx="48" cy="70" r="11" fill="#F4B7A8"/>
    <circle class="gb-ear" cx="192" cy="70" r="21"/><circle cx="192" cy="70" r="11" fill="#F4B7A8"/>
    <path class="gb-body" d="M22 228C8 128 48 42 120 42s112 86 98 186Z"/>
    <path d="M50 96C62 66 90 54 118 54" stroke="#fff" stroke-opacity=".2" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse class="gb-belly" cx="120" cy="188" rx="66" ry="46"/>
    <g class="gb-arm gb-al"><ellipse cx="32" cy="190" rx="22" ry="30" class="gb-fist"/><path class="gb-claw" d="M14 168l-2-15 11 8zM29 161l1-17 10 11zM44 165l5-15 5 13z"/></g>
    <g class="gb-arm gb-ar"><ellipse cx="208" cy="190" rx="22" ry="30" class="gb-fist"/><path class="gb-claw" d="M226 168l2-15-11 8zM211 161l-1-17-10 11zM196 165l-5-15-5 13z"/></g>
    <g class="gb-crown"><path d="M90 52L94 24l15 15 11-25 11 25 15-15 4 28Z" fill="#FFC72C" stroke="#B8860B" stroke-width="3.5" stroke-linejoin="round"/><circle cx="120" cy="32" r="4.5" fill="#E3262E"/><circle cx="101" cy="42" r="3.4" fill="#4AA3E8"/><circle cx="139" cy="42" r="3.4" fill="#3BB273"/></g>
    <g class="gb-eyes"><ellipse cx="86" cy="100" rx="20" ry="22" fill="#fff"/><ellipse cx="154" cy="100" rx="20" ry="22" fill="#fff"/>
      <circle cx="90" cy="104" r="10.5" fill="#2B1B10"/><circle cx="150" cy="104" r="10.5" fill="#2B1B10"/><circle cx="94" cy="99" r="3.8" fill="#fff"/><circle cx="154" cy="99" r="3.8" fill="#fff"/></g>
    <path class="gb-sleep" d="M66 100q20 14 40 0M134 100q20 14 40 0" stroke="#2B1B10" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path class="gb-bn" d="M66 76Q86 64 106 76M134 76Q154 64 174 76" stroke="#2B1B10" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path class="gb-ba" d="M58 70L110 94M182 70L130 94" stroke="#2B1B10" stroke-width="11" fill="none" stroke-linecap="round"/>
    <g class="gb-dz" stroke="#2B1B10" stroke-width="7" stroke-linecap="round" fill="none"><path d="M70 84l30 30M100 84L70 114M140 84l30 30M170 84l-30 30"/></g>
    <circle cx="62" cy="134" r="11" fill="#F28B82" opacity=".55"/><circle cx="178" cy="134" r="11" fill="#F28B82" opacity=".55"/>
    <ellipse cx="120" cy="134" rx="23" ry="16" fill="#F0788F"/><ellipse cx="112" cy="128" rx="7" ry="4" fill="#fff" opacity=".7"/>
    <g class="gb-smile"><path d="M92 154Q120 180 148 154" stroke="#4A2411" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="108.5" y="159" width="11" height="17" rx="3" fill="#fff" stroke="#4A2411" stroke-width="2.2"/><rect x="120.5" y="159" width="11" height="17" rx="3" fill="#fff" stroke="#4A2411" stroke-width="2.2"/></g>
    <g class="gb-roar"><path d="M82 152Q120 220 158 152Q120 162 82 152Z" fill="#4A1414" stroke="#2B0A0A" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="120" cy="196" rx="20" ry="11" fill="#E8607A"/><path d="M96 154l8 17 8-16zM128 155l8 16 8-17z" fill="#fff"/></g>
    <ellipse class="gb-oo" cx="120" cy="170" rx="13" ry="10" fill="#4A1414"/>
    <g stroke="#4A2411" stroke-width="2.6" stroke-linecap="round" opacity=".55"><path d="M72 140l-24-6M72 148l-26 5M168 140l24-6M168 148l26 5"/></g>
  </svg>`;
}
/* quả trứng chuột (chuột khổng lồ biến thành khi cả lớp thắng): có hai tai nhỏ ló ra */
function eggSVG() {
  return `<svg class="ge-svg" viewBox="0 0 120 150" aria-hidden="true"><circle cx="30" cy="30" r="13" fill="#7B4F2D"/><circle cx="30" cy="30" r="6.5" fill="#F4B7A8"/><circle cx="90" cy="30" r="13" fill="#7B4F2D"/><circle cx="90" cy="30" r="6.5" fill="#F4B7A8"/>
    <path d="M60 8C92 8 114 58 114 96c0 33-24 50-54 50S6 129 6 96C6 58 28 8 60 8Z" fill="#FFF3D6" stroke="#C9A25E" stroke-width="5"/>
    <g fill="#C98F4E" opacity=".85"><ellipse cx="38" cy="72" rx="9" ry="7"/><ellipse cx="82" cy="54" rx="7" ry="9"/><ellipse cx="74" cy="106" rx="10" ry="8"/><ellipse cx="34" cy="114" rx="6" ry="5"/><ellipse cx="92" cy="88" rx="5" ry="4"/></g>
    <path d="M30 44C36 30 46 22 56 18" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".85"/></svg>`;
}
const POOF = [[-70, -30], [-40, -70], [0, -90], [40, -70], [70, -30], [0, -40]];
function figHTML() {
  return `<div class="gm-fig"><div class="gm-clip"><div class="gm-rise"><div class="gm-bsc"><div class="gm-sq"><div class="gm-bob">${bossSVG()}<span class="gm-steam"><i></i><i></i><i></i></span><span class="gm-zzz">💤</span><span class="gm-dzs">💫</span></div></div></div></div></div>
    <div class="gm-mound"><span class="gm-plate">CHUỘT KHỔNG LỒ</span></div>
    <div class="gm-egg">${eggSVG()}<span class="gm-eggfx">✨</span></div><div class="gm-poof">${POOF.map(p => `<i style="--dx:${p[0]}%;--dy:${p[1]}%"></i>`).join('')}</div><div class="gm-hits"></div></div>`;
}

/* ---------- âm thanh ---------- */
const BA = (() => {
  let ctx = null, master = null, an = null, nbuf = null, timer = null, wk = null, step = 0, nextT = 0, mode = 'calm', on = false, vol = 1;
  const AC = window.AudioContext || window.webkitAudioContext;
  function C() {
    if (!ctx) {
      ctx = new AC();
      ctx.onstatechange = () => { if (typeof musicChip === 'function') musicChip(); };
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .2;
      master = ctx.createGain(); master.gain.value = vol; an = ctx.createAnalyser(); an.fftSize = 1024;
      master.connect(comp); comp.connect(an); an.connect(ctx.destination);
      nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') { try { const r = ctx.resume(); r && r.catch && r.catch(() => { }); } catch (e) { } }
    return ctx;
  }
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
  function tone(f, t, d, type, v, slideTo) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + d);
    env(g, t, .008, v, d); o.connect(g).connect(master); o.start(t); o.stop(t + d + .04);
  }
  function noise(t, d, v, f1, f2, type, q) {
    const src = ctx.createBufferSource(); src.buffer = nbuf;
    const fl = ctx.createBiquadFilter(); fl.type = type || 'bandpass'; fl.frequency.setValueAtTime(f1, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + d); if (q) fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    src.connect(fl).connect(g).connect(master); src.start(t, Math.random() * .4, d + .02);
  }
  const lp = f => { const x = ctx.createBiquadFilter(); x.type = 'lowpass'; x.frequency.value = f; return x; };
  /* bè trầm: sóng cưa qua lọc + sóng sin ở dưới cho nghe được cả trên loa laptop */
  function bassN(f, t, d, v) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f; env(g, t, .01, v, d);
    o.connect(lp(620)).connect(g).connect(master); o.start(t); o.stop(t + d + .04); tone(f, t, d, 'sine', v * .9);
  }
  /* bè giai điệu: sóng vuông/cưa có rung nhẹ */
  function leadN(f, t, d, v, type) {
    const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = type || 'square'; o.frequency.value = f; lfo.frequency.value = 6; lg.gain.value = f * .012; lfo.connect(lg).connect(o.frequency);
    env(g, t, .012, v, d); o.connect(lp(3800)).connect(g).connect(master); o.start(t); o.stop(t + d + .04); lfo.start(t); lfo.stop(t + d + .04);
  }
  const kick = (t, v) => { tone(155, t, .2, 'sine', v, 42); noise(t, .02, v * .3, 3000, null, 'highpass'); };
  const snare = (t, v) => { noise(t, .16, v, 1700, 900, 'bandpass', .8); tone(190, t, .09, 'triangle', v * .55, 120); };
  const hat = (t, v, open) => noise(t, open ? .11 : .035, v, 7500, null, 'highpass');
  const clap = (t, v) => [0, .012, .026].forEach(o => noise(t + o, .08, v, 1300, null, 'bandpass', 1.2));
  /* nhạc nền: 4 ô nhịp × 8 nốt móc đơn. r = nốt trầm, c = hợp âm đệm, l = giai điệu (0 là nghỉ) */
  const MUS = {
    calm: { bpm: 132, bars: [{ r: 48, c: [60, 64, 67], l: [76, 0, 79, 0, 84, 0, 79, 76] }, { r: 45, c: [60, 64, 69], l: [81, 0, 76, 0, 72, 0, 76, 81] }, { r: 41, c: [60, 65, 69], l: [77, 0, 81, 0, 84, 0, 81, 77] }, { r: 43, c: [59, 62, 67], l: [79, 0, 83, 0, 86, 83, 79, 0] }] },
    tense: { bpm: 152, bars: [{ r: 45, c: [57, 60, 64], l: [81, 81, 0, 84, 81, 0, 80, 0] }, { r: 41, c: [53, 57, 60], l: [77, 77, 0, 81, 77, 0, 76, 0] }, { r: 43, c: [55, 59, 62], l: [79, 79, 0, 83, 79, 0, 78, 0] }, { r: 40, c: [52, 56, 59], l: [80, 0, 83, 0, 86, 85, 84, 83] }] },
    twist: { bpm: 168, bars: [{ r: 48, c: [60, 64, 67], l: [72, 76, 79, 84, 79, 84, 88, 84] }, { r: 43, c: [59, 62, 67], l: [71, 74, 79, 83, 79, 83, 86, 83] }, { r: 45, c: [60, 64, 69], l: [72, 76, 81, 84, 81, 84, 88, 91] }, { r: 41, c: [60, 65, 69], l: [77, 81, 84, 89, 84, 89, 93, 89] }] },
    win: { bpm: 144, bars: [{ r: 43, c: [59, 62, 67], l: [79, 83, 86, 91, 86, 83, 86, 91] }, { r: 48, c: [60, 64, 67], l: [84, 88, 91, 96, 91, 88, 91, 96] }, { r: 50, c: [62, 66, 69], l: [86, 90, 93, 98, 93, 90, 93, 98] }, { r: 43, c: [59, 62, 67], l: [91, 0, 86, 0, 91, 0, 98, 0] }] }
  };
  function schedule() {
    const m = MUS[mode] || MUS.calm, spb = 60 / m.bpm / 2;
    const la = (wk || !document.hidden) ? .3 : 1.1;   // không có Worker mà tab ở nền (Chrome hạ nhịp 1 lần/giây) thì nhìn trước lâu hơn để nhạc không đứt
    while (nextT < ctx.currentTime + la) {
      const i = step % 8, bar = m.bars[Math.floor(step / 8) % 4], t = nextT, tense = mode === 'tense', drive = tense || mode === 'twist';
      /* trầm */
      const b = drive ? (i === 7 || (mode === 'twist' && i % 2) ? bar.r + 12 : bar.r) : [bar.r, 0, bar.r + 12, 0, bar.r, 0, bar.r + 7, bar.r + 12][i];
      if (b) bassN(N(b), t, spb * (drive ? .9 : 1.5), .3);
      /* hợp âm đệm "pah" ở nốt lẻ */
      if (i % 2 === 1 && !(tense && i === 7)) bar.c.forEach(n => tone(N(n), t, spb * .6, tense ? 'sawtooth' : 'square', .035));
      /* giai điệu */
      const L = bar.l[i]; if (L) leadN(N(L), t, spb * (tense ? .8 : .9), tense ? .1 : .11, tense ? 'sawtooth' : 'square');
      if (mode === 'win' && i % 2 === 1) tone(N(bar.c[(i >> 1) % 3] + 24), t, spb * .5, 'triangle', .05);
      /* trống */
      if (drive) { if (i % 2 === 0) kick(t, tense ? .55 : .6); if (i === 2 || i === 6) snare(t, .22); if (mode === 'twist' && i === 6) clap(t, .14); }
      else { if (i === 0 || i === 4) kick(t, .55); if (i === 2 || i === 6) (mode === 'win' ? clap(t, .2) : snare(t, .2)); }
      hat(t, i % 2 ? .05 : .08, mode === 'twist' && i % 2);
      if (drive) hat(t + spb / 2, .035);
      if (mode === 'twist' && step % 32 === 0) noise(t, .9, .1, 6000, null, 'highpass');
      nextT += spb; step++;
    }
  }
  /* nhịp chạy trong Worker để nhạc không đứt khi tab chiếu nằm sau tab khác hoặc máy bận (setInterval của tab nền bị Chrome hạ còn 1 lần/giây) */
  function tickOn() {
    tickOff();
    try {
      const u = URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},50)'], { type: 'text/javascript' }));
      wk = new Worker(u); wk.__u = u; wk.onmessage = () => { if (on && ctx) schedule(); };
    } catch (e) { wk = null; }
    if (!wk) timer = setInterval(() => { if (on && ctx) schedule(); }, 60);
  }
  function tickOff() { if (wk) { try { wk.terminate(); URL.revokeObjectURL(wk.__u); } catch (e) { } wk = null; } clearInterval(timer); timer = null; }
  /* trình duyệt khoá âm thanh đến khi có thao tác: bấm/chạm/phím ở bất cứ đâu trên trang, hoặc quay lại tab, là mở lại ngay */
  const wake = () => { if (on && ctx && ctx.state !== 'running') { try { const r = ctx.resume(); r && r.catch && r.catch(() => { }); } catch (e) { } } };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, wake, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  return {
    start() { C(); if (on) return; on = true; step = 0; nextT = ctx.currentTime + .06; tickOn(); },
    stop() { on = false; tickOff(); },
    /* chuẩn bị âm thanh trước trận (không phát gì): tab đã được bấm một lần thì ctx chạy ngay */
    prep() { try { C(); } catch (e) { } },
    /* nghe thử: vài nốt + tiếng bốp, để cô biết máy chiếu có tiếng trước khi bắt đầu */
    test() { C(); const t = ctx.currentTime; [72, 76, 79, 84].forEach((n, j) => tone(N(n), t + j * .1, .16, 'square', .1)); tone(180, t + .55, .24, 'sine', .55, 50); tone(520, t + .55, .1, 'triangle', .26, 220); },
    mood(m) { if (m === mode) return; mode = m; if (on && ctx) { step = 0; nextT = ctx.currentTime + .05; } },
    vol(v) { vol = v; if (master) master.gain.value = v; },
    state() { return ctx ? ctx.state : 'none'; },
    /* mức âm thanh đang phát ra (0..1): để kiểm tra có nhạc thật */
    level() { if (!an) return 0; const d = new Uint8Array(an.fftSize); an.getByteTimeDomainData(d); let s = 0; for (let i = 0; i < d.length; i++) { const x = (d[i] - 128) / 128; s += x * x; } return Math.sqrt(s / d.length); },
    /* tiếng bé bấm: ngắn, vui */
    pop() { C(); const t = ctx.currentTime; tone(300, t, .14, 'sine', .22, 820); },
    whoosh() { C(); const t = ctx.currentTime; noise(t, .18, .14, 600, 3000); },
    bonk(combo) {
      C(); const t = ctx.currentTime; tone(180, t, .24, 'sine', .55, 50); tone(520, t, .1, 'triangle', .26, 220); noise(t, .12, .28, 2400, 500, 'lowpass');
      const c = Math.min(6, combo || 0); tone(N(84 + c * 2), t + .07, .24, 'triangle', .1);
    },
    squeak() { C(); const t = ctx.currentTime; tone(1100, t + .06, .09, 'square', .05, 1750); tone(1750, t + .15, .11, 'square', .045, 900); },
    /* chuột khổng lồ "ựa" một tiếng khi trúng búa */
    grunt() { C(); const t = ctx.currentTime; tone(150, t, .22, 'sawtooth', .14, 80); },
    boing() { C(); const t = ctx.currentTime; tone(170, t, .32, 'triangle', .2, 460); tone(430, t + .11, .3, 'triangle', .12, 150); },
    ding() { C(); const t = ctx.currentTime; [88, 95, 100].forEach((n, j) => tone(N(n), t + j * .07, .22, 'triangle', .08)); },
    horn() { C(); const t = ctx.currentTime; [72, 72, 79].forEach((n, j) => tone(N(n), t + j * .13, .14, 'sawtooth', .07)); },
    /* chuột khổng lồ gầm */
    roar() { C(); const t = ctx.currentTime; noise(t, 1, .3, 500, 120, 'lowpass'); tone(95, t, .9, 'sawtooth', .2, 48); tone(70, t, .9, 'square', .1, 40); },
    /* còi báo động: chuột nổi giận */
    siren() { C(); const t = ctx.currentTime; for (let j = 0; j < 4; j++) tone(520, t + j * .38, .36, 'square', .08, 900); },
    /* cú dậm chân nặng nề: sắp thua */
    thud() { C(); const t = ctx.currentTime; tone(120, t, .5, 'sine', .7, 35); noise(t, .22, .25, 300, 80, 'lowpass'); },
    /* tiếng dâng lên trước cú twist */
    riser() {
      C(); const t = ctx.currentTime, d = 1.3, src = ctx.createBufferSource(); src.buffer = nbuf;
      const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = 1.4; fl.frequency.setValueAtTime(400, t); fl.frequency.exponentialRampToValueAtTime(7000, t + d);
      const g = ctx.createGain(); g.gain.setValueAtTime(.02, t); g.gain.exponentialRampToValueAtTime(.3, t + d); g.gain.linearRampToValueAtTime(0, t + d + .05);
      src.connect(fl).connect(g).connect(master); src.start(t, 0, d + .1); tone(220, t, d, 'sawtooth', .1, 1760);
    },
    /* Búa Vàng xuất hiện: dãy nốt đi lên + lấp lánh */
    powerup() {
      C(); const t = ctx.currentTime; [60, 64, 67, 72, 76, 79, 84, 88, 91, 96].forEach((n, j) => tone(N(n), t + j * .05, .16, 'square', .08));
      [96, 100, 103, 108].forEach((n, j) => tone(N(n), t + .55 + j * .06, .3, 'triangle', .07)); noise(t + .5, .6, .12, 6000, null, 'highpass');
    },
    poof() { C(); const t = ctx.currentTime; noise(t, .5, .32, 1500, 200, 'bandpass'); tone(700, t, .35, 'sine', .2, 150); },
    /* Câu cá cả lớp (bản khung mới, lz-ca.js): tiếng nước "tõm", bọt nước, cá mập đớp, quăng cần */
    splash() { C(); const t = ctx.currentTime; noise(t, .32, .5, 1800, 300, 'bandpass', .9); tone(260, t, .18, 'sine', .3, 90); noise(t + .05, .22, .18, 5000, null, 'highpass'); },
    bubble() { C(); const t = ctx.currentTime; [0, .07, .15].forEach((d, j) => tone(300 + j * 110, t + d, .09, 'sine', .14, 900 + j * 200)); },
    chomp() { C(); const t = ctx.currentTime; noise(t, .16, .45, 700, 120, 'lowpass'); tone(110, t, .2, 'square', .16, 55); noise(t + .18, .12, .3, 600, 100, 'lowpass'); },
    cast() { C(); const t = ctx.currentTime; noise(t, .25, .16, 900, 4200, 'bandpass', 1.1); tone(1500, t + .2, .06, 'triangle', .08, 900); },
    fanfare() {
      C(); const t = ctx.currentTime; [[72, 0], [76, .14], [79, .28], [84, .42], [79, .64], [84, .78], [88, .92]].forEach(([n, d]) => tone(N(n), t + d, .3, 'sawtooth', .08));
      [72, 76, 79, 84].forEach(n => tone(N(n), t + 1.1, .9, 'square', .05));
    }
  };
})();

/* ---------- thế trận ---------- */
let BQ = null, bossMissed = [], bossLastHits = 0, bossMood = '', bossMusic = '', bossRiser = false, bossHitQ = [], bossTimers = [], bossDrain = false;
const later = (f, ms) => { const id = setTimeout(f, ms); bossTimers.push(id); return id; };
function bossStopFx() { bossTimers.forEach(clearTimeout); bossTimers = []; bossHitQ = []; bossDrain = false; }
const MOODS = ['pre', 'run', 'anger', 'crit', 'twist', 'won'];
const MOOD_CLS = { pre: 'pre', run: 'run', anger: 'anger', crit: 'anger crit', twist: 'twist dazed', won: 'won' };
/* pre: chờ cô bấm · run: đang đánh · anger: chuột nổi giận · crit: SẮP THUA · twist: Búa Vàng, chuột choáng · won: thắng, chuột thành trứng */
function moodOf(info) {
  if (info.pre) return 'pre';
  if (info.done) return 'won';
  if (info.surge) return info.t >= 0.55 ? 'crit' : 'anger';
  if (info.t > 0.733 && info.t < 0.85) return 'twist';
  return 'run';
}
/* nhạc theo thế trận: đầu trận vui, lúc chuột giận thì dồn dập, từ Búa Vàng trở đi rộn ràng */
function musicOf(info) { return info.pre ? null : info.done ? 'win' : info.surge ? 'tense' : info.t >= 0.733 ? 'twist' : 'calm'; }
/* cỡ chuột theo thanh kéo co: cả lớp yếu thì chuột to, cả lớp mạnh thì chuột nhỏ lại */
function bsOf(info) {
  if (info.pre || info.done) return 1;
  let s = 1.2 - (info.pos - 8) / 84 * .58;
  if (moodOf(info) === 'crit') s = Math.max(s, 1.12);
  return Math.max(.62, Math.min(1.2, s));
}
const tTxt = info => info.pre ? '' : info.done ? '🏁' : Math.ceil(info.left / 1000) + 's';
const bossSound = () => CHIEU ? !muted : !amCo();
function bossMsg(info) {
  const m = moodOf(info);
  if (m === 'pre') return BOSS.story;
  if (m === 'won') return `🎉 Cả lớp thắng rồi! Chuột khổng lồ biến thành quả trứng! (${info.H || 0} búa)`;
  if (m === 'crit') return '😱 SẮP THUA RỒI! Cả lớp ơi, trả lời thật nhanh!';
  if (m === 'anger') return '⚠️ Chuột khổng lồ nổi giận! Cả lớp giữ vững nhé!';
  if (m === 'twist') return '✨ BÚA VÀNG xuất hiện! Cả lớp bứt phá nào!';
  if (info.t > 0.9) return '🥚 Chuột khổng lồ sắp biến thành trứng rồi! Thêm vài búa nữa!';
  if (info.t > 0.85) return '💪 Sắp thắng rồi! Cả lớp cố lên!';
  return '🔨 Chuột khổng lồ chui lên rồi! Cả lớp cùng đập nào!';
}
function hudHTML(info, cls) {
  const pos = info.pre ? 50 : info.done ? 100 : Math.round(info.pos);
  return `<div class="${cls}-hud"><div class="${cls}-sc">🔨 <b id="bH">${info.H || 0}</b><small>búa của cả lớp</small></div>
    <div class="${cls}-tug" id="gTug"><span class="gt-l">Cả lớp</span><span class="gt-r">Chuột khổng lồ</span><i id="gtFill" style="width:${pos}%"></i><em id="gtMark" style="left:${pos}%">🔨</em></div>
    <div class="${cls}-t" id="bT">${tTxt(info)}</div></div>`;
}
/* màn lớn (chiếu, xem trước, kết thúc) */
function bossScene(info) {
  const m = moodOf(info);
  return `<div class="gm ${MOOD_CLS[m]}" id="bScene" data-m="${m}" style="--bs:${bsOf(info).toFixed(3)}">${hudHTML(info, 'gm')}<div class="b-msg gm-msg" id="bMsg">${bossMsg(info)}</div><div class="gm-feed" id="bFeed"></div>${figHTML()}<div class="gm-banner" id="gmBanner"></div>${CHIEU ? '<button class="gm-music" id="gmMusic" type="button"></button>' : ''}</div>`;
}
function flash(el, cls, ms) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms || 600); }
function bursts(h, n) {
  const fx = h.querySelector('.m-fx'); if (!fx) return;
  fx.innerHTML = Array.from({ length: n || 6 }, (_, j) => { const a = (j / (n || 6)) * Math.PI * 2 + Math.random() * .5, r = 55 + Math.random() * 35; return `<i style="--dx:${Math.round(Math.cos(a) * r)}%;--dy:${Math.round(Math.sin(a) * r * .8 - 25)}%;--dl:${(j * .02).toFixed(2)}s">${['⭐', '✨', '💫'][j % 3]}</i>`; }).join('');
  setTimeout(() => { fx.innerHTML = ''; }, 900);
}
function bopText(h) { const b = h.querySelector('.bop'); if (b) b.dataset.t = ['BỐP!', 'CỐP!', 'BÙM!'][Math.floor(Math.random() * 3)]; }
function banner(txt, cls) {
  const b = $('#gmBanner'); if (!b) return;
  b.className = 'gm-banner'; b.textContent = txt; void b.offsetWidth; b.className = 'gm-banner show ' + (cls || '');
  later(() => { b.className = 'gm-banner'; }, 2600);
}

/* một búa đập trúng chuột khổng lồ: búa (có mặt bạn đó nếu có) vung xuống đầu chuột, BỐP! */
function gmHit(seat, sound, layer) {
  layer = layer || $('#bScene .gm-hits'); if (!layer) return false;
  const fig = layer.closest('.gm-fig');
  const bs = parseFloat(getComputedStyle(layer.closest('#bScene') || layer).getPropertyValue('--bs')) || 1;
  /* trán chuột: đáy vùng chuột ở 86% chiều cao khung, chuột cao 62% vùng đó (nhân cỡ), trán ≈ 30% từ đỉnh chuột */
  const small = !!layer.closest('.mp'), base = small ? 89 : 86, hh = small ? 66 : 53.3;
  const top = base - hh * bs, x = 41 + Math.random() * 18, y = top + hh * bs * (.26 + Math.random() * .16), f = Math.random() < .5 ? 1 : -1;
  const h = document.createElement('div'); h.className = 'gm-hm'; h.style.cssText = `--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--f:${f}`;
  h.innerHTML = `${seat ? `<span class="gm-hf"><img src="${faceOf(seat)}" alt=""><b>${esc(seat.kid)}</b></span>` : ''}${HAMMER}`;
  layer.appendChild(h); if (sound) BA.whoosh();
  later(() => {
    flash(fig, 'hit', 340);
    const bop = document.createElement('div'); bop.className = 'gm-bop'; bop.style.cssText = `--x:${x.toFixed(1)}%;--y:${(y - 4).toFixed(1)}%`; bop.textContent = ['BỐP!', 'CỐP!', 'BÙM!'][Math.floor(Math.random() * 3)]; layer.appendChild(bop);
    const fx = document.createElement('div'); fx.className = 'gm-fx'; fx.style.cssText = `--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%`;
    fx.innerHTML = Array.from({ length: 6 }, (_, j) => { const a = (j / 6) * Math.PI * 2 + Math.random() * .5, r = 70 + Math.random() * 40; return `<i style="--dx:${Math.round(Math.cos(a) * r)}%;--dy:${Math.round(Math.sin(a) * r * .8 - 30)}%;--dl:${(j * .02).toFixed(2)}s">${['⭐', '✨', '💫'][j % 3]}</i>`; }).join(''); layer.appendChild(fx);
    if (sound) { BA.bonk(Math.floor(Math.random() * 4)); BA.grunt(); }
    setTimeout(() => { bop.remove(); fx.remove(); }, 900);
  }, 250);
  setTimeout(() => h.remove(), 780);
  return true;
}
function feedChip(seat) {
  const feed = $('#bFeed'); if (!feed) return;
  const r = document.createElement('div'); r.className = 'gm-chip'; r.innerHTML = `<img src="${faceOf(seat)}" alt=""><b>${esc(seat.kid)}</b><span>+1 🔨</span>`;
  feed.prepend(r); while (feed.children.length > 4) feed.lastChild.remove(); setTimeout(() => r.remove(), 6000);
}
function hitDrain(sound) {
  if (bossDrain) return; bossDrain = true;
  (function next() {
    const seat = bossHitQ.shift(); if (!seat) { bossDrain = false; return; }
    gmHit(seat, sound); feedChip(seat); later(next, 240);
  })();
}
const EQ = '<span class="eq"><i></i><i></i><i></i><i></i></span>';
function musicChip() {
  const mc = $('#gmMusic'); if (!mc) return;
  const pre = !!(typeof room !== 'undefined' && room && bossInfo(room).pre);
  const s = muted ? 'off' : BA.state() === 'running' ? (pre ? 'ready' : 'on') : 'need';
  if (mc.dataset.s === s) return; mc.dataset.s = s;
  mc.innerHTML = s === 'on' ? '🎵 ' + EQ : s === 'ready' ? '🔊 Nghe thử âm thanh' : s === 'need' ? (pre ? '🔊 Bấm để bật âm thanh' : '🔊 Bấm để bật nhạc') : '🔇 Nhạc đang tắt · bấm để bật';
}

function vBoss(st, seats) {
  const info = bossInfo(room), run = info.run;
  const state = info.pre ? 'pre' : info.done ? 'done' : 'run';
  const key = 'boss|' + run + '|' + state + (!CHIEU && state !== 'done' ? (amCo() ? '|q' : '|s') : '');   // cô đổi "tiếng chỉ phát ở máy cô" giữa trận thì máy bé vẽ lại để có/không có nhạc ngay
  let html;
  if (!CHIEU) {
    /* máy bé: dải chuột khổng lồ + thanh kéo co; đang chơi thì thêm câu hỏi và ba chú chuột cầm tranh */
    const m = moodOf(info);
    html = `<div class="mp ${MOOD_CLS[m]}" id="bScene" data-m="${m}" style="--bs:${bsOf(info).toFixed(3)}">${hudHTML(info, 'mp')}${figHTML()}<div class="gm-banner" id="gmBanner"></div><div class="b-msg mp-msg" id="bMsg">${bossMsg(info)}</div>${state === 'run' ? `${headAllowed(st) ? `<div class="mp-hd">${HEAD_TAG}</div>` : ''}<div id="bq" class="bq"></div>` : ''}</div>`
      + (state === 'pre' ? `<p class="sub">Cô bấm bắt đầu là con tự trả lời liên tục nhé. Con đập đúng chú chuột cầm tranh, cả lớp cùng đánh chuột khổng lồ!</p>` : '');
  } else html = bossScene(info);
  return {
    key, akey: key, audio: null, html,
    bind() {
      bossStopFx(); bossDone = state; bossLastHits = info.H || 0; bossMood = moodOf(info); bossMusic = musicOf(info) || ''; bossRiser = false;
      document.body.classList.toggle('boss-play', !CHIEU && state === 'run');
      const sound = bossSound();
      BA.vol(CHIEU ? .9 : .55);
      if (sound && state === 'run') { BA.mood(musicOf(info)); BA.start(); if (info.t < .05) { BA.horn(); later(() => BA.roar(), 250); } }
      else if (sound && state === 'done') { BA.mood('win'); BA.start(); later(() => BA.stop(), 9000); }
      else BA.stop();
      const mc = $('#gmMusic');
      if (mc) {
        mc.onclick = () => {
          if (muted) { muted = false; lsSet('lz-chieu-mute', false); const mu = $('#mu'); if (mu) mu.textContent = '🔊 Tắt tiếng'; }
          const cur = bossInfo(room); BA.vol(.9);
          if (cur.pre) { BA.test(); musicChip(); return; }   // chưa bắt đầu trận: chỉ nghe thử
          BA.start(); BA.mood(musicOf(cur) || 'calm'); musicChip();
        };
        if (CHIEU && state === 'pre' && !muted) BA.prep();
        musicChip();
      }
      if (!CHIEU && state === 'run') { if (!BQ || BQ.run !== run) BQ = { run, n: +lsGet('lz-boss-' + CODE + '-' + run + '-' + DB.uid, 0) || 0, it: null, combo: 0 }; bossAsk(); }
      if (state === 'done') {
        if (sound) { BA.fanfare(); later(() => BA.poof(), 1150); later(() => play([hd('Giỏi quá!')]), 1400); } else if (!CHIEU) BA.fanfare();
        confetti(); if (!CHIEU) giveStar('boss_win_' + run, 'boss');
      }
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
      setTimeout(() => { bopText(b); b.classList.add('hit'); bursts(b, 7); BA.bonk(BQ.combo); BA.squeak(); gmHit(null, false); try { navigator.vibrate && navigator.vibrate(35); } catch (e) { } }, 185);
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
function onMood(prev, m, root, sound) {
  const angry = x => x === 'anger' || x === 'crit';
  if (angry(m) && !angry(prev)) { banner('⚠️ CHUỘT NỔI GIẬN!', 'red'); if (sound) { BA.siren(); later(() => BA.roar(), 200); } }
  if (m === 'crit' && prev !== 'crit') { later(() => banner('😱 SẮP THUA RỒI!', 'red'), prev === 'anger' ? 0 : 2800); if (sound) BA.thud(); }
  if (m === 'twist') { banner('✨ BÚA VÀNG!', 'gold'); flash(root, 'gold', 1000); if (sound) BA.powerup(); }
}
function bossUpdate() {
  if ((room.state || {}).ph !== 'boss') { BA.stop(); bossStopFx(); document.body.classList.remove('boss-play'); return; }
  const info = bossInfo(room), state = info.pre ? 'pre' : info.done ? 'done' : 'run';
  if (state !== bossDone) { lastStageKey = ''; render(); return; }
  const set = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
  set('#bH', String(info.H || 0)); set('#bT', tTxt(info)); set('#bMsg', bossMsg(info));
  const mood = moodOf(info), root = $('#bScene');
  if (root) {
    if (root.dataset.m !== mood) { root.dataset.m = mood; MOODS.forEach(c => root.classList.remove(c)); root.classList.remove('dazed'); MOOD_CLS[mood].split(' ').forEach(c => root.classList.add(c)); }
    root.style.setProperty('--bs', bsOf(info).toFixed(3));
  }
  const pos = info.pre ? 50 : info.done ? 100 : info.pos, fl = $('#gtFill'), mk = $('#gtMark');
  if (fl) fl.style.width = pos.toFixed(1) + '%';
  if (mk) { mk.style.left = pos.toFixed(1) + '%'; const em = { anger: '😠', crit: '😱', twist: '✨', won: '🎉' }[mood] || '🔨'; if (mk.textContent !== em) mk.textContent = em; }
  const sound = bossSound();
  if (mood !== bossMood) { const prev = bossMood; bossMood = mood; onMood(prev, mood, root, sound); }
  if (sound && state === 'run') {
    const want = musicOf(info); if (want && want !== bossMusic) { bossMusic = want; BA.mood(want); }
    /* tiếng dâng lên báo hiệu cú twist sắp tới */
    const T = ((room.state || {}).boss || {}).dur || 120000, toTwist = (0.733 - info.t) * T;
    if (!bossRiser && info.surge && toTwist > 0 && toTwist < 1300) { bossRiser = true; BA.riser(); }
  }
  if (CHIEU) musicChip();
  if (state !== 'run') return;
  if (info.H > bossLastHits) {
    if (!CHIEU) flash($('#bScene .gm-fig'), 'hit', 340);
    else {
      const seats = buildSeats(room.players);
      info.hits.slice(bossLastHits).slice(-6).forEach(([, u]) => { const seat = seats.find(x => x.ids.indexOf(u) >= 0); if (seat) bossHitQ.push(seat); });
      hitDrain(sound);
    }
  }
  bossLastHits = info.H || 0;
}
