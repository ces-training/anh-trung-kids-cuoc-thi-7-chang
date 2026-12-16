/* Trò chơi trong trang bài lồng tiếng: ĐUA VỊT (miễn phí 3 buổi đầu, từ buổi 4 cần gói 49K) và KÉO CO (gói 49K).
   Chưa mua gói thì vẫn thấy thẻ trò chơi, bấm chơi mới mời mở khoá cho cả 100 bài học.
   Cách chơi và nét vẽ theo hai trò Đua vịt, Kéo co của Little Seed / Lingo Cub; câu hỏi lấy từ chính bài hôm nay
   (từ, cụm từ, giọng thật trong video). Trang bài gọi: LTGAMES.render({...}) khi bé bấm tab "Trò chơi".
   Đổi GAME_STARS thành true nếu muốn trò chơi cộng sao vào Nông trại như Quiz (mặc định: chỉ ghi điểm lên Sheet). */
(function () {
  "use strict";
  if (window.LTGAMES) return;
  var GAME_STARS = false;
  var FREE_DUCK_DAYS = 3;   /* Đua vịt miễn phí ở 3 buổi đầu; từ buổi 4 cần gói 49K */
  var BASE = new URL("./", document.currentScript.src).href;

  /* ---------- tiện ích ---------- */
  var C = null, S = null, gau = new Audio(), ac = null, bufs = {}, sfxEl = {}, sfxCur = null;
  var SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA=";
  function AC() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); } catch (e) { ac = null; } return ac; }
  function prime() { AC(); try { gau.muted = true; gau.src = SILENT; var p = gau.play(); if (p && p.then) p.then(function () { gau.pause(); gau.muted = false; }, function () { gau.muted = false; }); else gau.muted = false; } catch (e) { gau.muted = false; } }
  function say(src) { if (!src || !C) return; try { gau.pause(); gau.muted = false; gau.src = C.MR(C.day) + src; gau.playbackRate = 1; var p = gau.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function stopAudio() { try { gau.pause(); } catch (e) {} if (sfxCur) { try { sfxCur.pause(); } catch (e) {} sfxCur = null; } }
  function img(src) { var i = new Image(); i.src = src; return i; }
  function env(g, t, a, peak, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  function notes(list, type, vol) { var c = AC(); if (!c) return; var t = c.currentTime; list.forEach(function (f, i) { var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; env(g, t + i * 0.11, 0.01, vol, 0.18); o.connect(g).connect(c.destination); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.2); }); }
  function ding() { notes([523, 659, 784], "triangle", 0.18); }
  function buzz() { notes([196, 147], "square", 0.1); }
  function quack() { var c = AC(); if (!c) return; var t = c.currentTime; [0, 0.17].forEach(function (d) { var o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(560, t + d); o.frequency.exponentialRampToValueAtTime(340, t + d + 0.14); f.type = "bandpass"; f.frequency.value = 1250; f.Q.value = 2.4; env(g, t + d, 0.012, 0.5, 0.14); o.connect(f).connect(g).connect(c.destination); o.start(t + d); o.stop(t + d + 0.2); }); }
  function whistle() { var c = AC(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(1900, t); l.frequency.value = 38; lg.gain.value = 140; l.connect(lg).connect(o.frequency); env(g, t, 0.02, 0.16, 0.5); o.connect(g).connect(c.destination); o.start(t); l.start(t); o.stop(t + 0.55); l.stop(t + 0.55); }
  function dizzy() { var c = AC(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(720, t); o.frequency.exponentialRampToValueAtTime(240, t + 0.5); env(g, t, 0.02, 0.14, 0.55); o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.6); }
  function loadBuf(url) { if (bufs[url]) return bufs[url]; var c = AC(); if (!c) return Promise.reject(); return (bufs[url] = fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (b) { return new Promise(function (ok, no) { c.decodeAudioData(b, ok, no); }); })); }
  var lastSpl = 0, SPL_AT = [0.04, 0.56, 1.08, 1.62, 2.14, 3.2, 3.68, 4.19, 4.69, 5.17];
  function splash() { var now = performance.now(); if (now - lastSpl < 130) return; lastSpl = now; loadBuf(BASE + "duck/splash.mp3").then(function (buf) { var c = AC(), s = c.createBufferSource(), g = c.createGain(), t = c.currentTime, off = SPL_AT[Math.random() * SPL_AT.length | 0]; s.buffer = buf; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 0.015); g.gain.setValueAtTime(0.9, t + 0.25); g.gain.linearRampToValueAtTime(0, t + 0.45); s.connect(g).connect(c.destination); s.start(t, Math.min(off, Math.max(0, buf.duration - 0.5)), 0.46); }).catch(function () {}); }
  /* tiếng reo / cười của trò Kéo co: trả về lời hứa, xong khi clip hết */
  function sfx(name) {
    return new Promise(function (res) {
      try {
        if (sfxCur) { sfxCur.pause(); sfxCur = null; }
        var a = sfxEl[name] || (sfxEl[name] = new Audio(BASE + "tug/" + name + ".mp3")); a.currentTime = 0; a.volume = 0.9; sfxCur = a;
        var done = false, fin = function () { if (!done) { done = true; res(); } };
        a.onended = fin; setTimeout(fin, 4200);
        var p = a.play(); if (p && p.catch) p.catch(fin);
      } catch (e) { res(); }
    });
  }
  function report(name, right, total, note, won) {
    try {
      var L = window.LC; if (!L) return;
      if (GAME_STARS && L.score) { L.score(name, right, total, note); return; }
      if (L.log) L.log("score", { game: name, score: right, total: total, note: note });
      if (won && L.cheer) L.cheer();
    } catch (e) {}
  }

  /* ---------- câu hỏi từ bài ---------- */
  function makePool() {
    var D = C.D || {}, out = [];
    (D.words || []).forEach(function (w) { out.push(Object.assign({ kind: "w" }, w)); });
    (D.phrases || []).forEach(function (w) { out.push(Object.assign({ kind: "p" }, w)); });
    return out.filter(function (w) { return w.en && w.zh; });
  }
  var plain = function (s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, ""); };
  var norm = function (s) { return " " + String(s || "").toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim() + " "; };
  function same(a, b) { return a.en.toLowerCase() === b.en.toLowerCase() || a.zh === b.zh; }
  /* quá giống đáp án (một câu nằm trong câu kia, hoặc chỉ khác thanh điệu): không dùng làm đáp án nhiễu */
  function near(a, b) { var x = norm(a.en), y = norm(b.en); return same(a, b) || x.indexOf(y) >= 0 || y.indexOf(x) >= 0 || a.zh.indexOf(b.zh) >= 0 || b.zh.indexOf(a.zh) >= 0 || plain(a.py) === plain(b.py); }
  function options(w, pool, n) {
    var rest = pool.filter(function (x) { return x !== w; }), sk = C.shuffle(rest.filter(function (x) { return x.kind === w.kind; })), ok = C.shuffle(rest.filter(function (x) { return x.kind !== w.kind; }));
    var far = function (x) { return !near(w, x); }, safe = function (x) { return !same(w, x); };
    var cand = [].concat(sk.filter(far), ok.filter(far), sk.filter(safe), ok.filter(safe)), out = [];
    cand.forEach(function (x) { if (out.length < n - 1 && out.indexOf(x) < 0 && !out.some(function (y) { return same(x, y); })) out.push(x); });
    return C.shuffle([w].concat(out));
  }
  function mkQ(w, dir, pool, n) { return { w: w, dir: dir, opts: options(w, pool, n) }; }

  /* hiện một câu hỏi vào hộp box; cb(ok) khi bé chọn; nút tiếp theo do bên gọi đặt chữ */
  function ask(box, q, o) {
    var w = q.w, en2zh = q.dir === "en2zh", SPK = C.SPK, L = "ABC", cp = !!o.compact, au = !!o.autoMs;   /* cp: khung gọn đè lên cảnh chơi (iPad, máy tính); au: chọn xong tự đi tiếp, không có nút (Đua vịt) */
    box.hidden = false;
    box.innerHTML = '<div class="qcard gm-qc' + (cp ? " gm-cp" : "") + '"><div class="qtext"><button class="spk big' + (en2zh ? "" : " zh") + '" data-say aria-label="Nghe câu hỏi">' + SPK + '</button><div><div class="gm-dir">' + (en2zh ? "English → 中文" : "中文 → English") + '</div>' +
      (en2zh ? '<div class="t">' + C.esc(w.en) + "</div>" : '<div class="t zh">' + C.rubyZH(w.zh, w.py) + "</div>") + '</div></div>' +
      '<div class="aopts">' + q.opts.map(function (x, i) {
        return '<div class="aopt" data-i="' + i + '" role="button" tabindex="0"><span class="L">' + L[i] + '</span>' + (en2zh ? '<span class="ot zh">' + C.rubyZH(x.zh, x.py) + "</span>" : '<span class="ot">' + C.esc(x.en) + "</span>") +
          '<button class="spk' + (en2zh ? " zh" : "") + '" data-s aria-label="Nghe đáp án">' + SPK + "</button></div>";
      }).join("") + '</div><div class="qres" hidden></div><div class="row gm-nx" hidden><button class="bigbtn" data-next></button></div></div>';
    var opts = [].slice.call(box.querySelectorAll(".aopt")), done = false, t0 = performance.now();
    var sayQ = function () { say(en2zh ? w.aen : w.azh); };
    box.querySelector("[data-say]").onclick = sayQ;
    opts.forEach(function (el, i) {
      var pick = function () {
        if (done || performance.now() - t0 < 700) return; done = true;
        var ok = q.opts[i] === w;
        opts.forEach(function (e2, k) { e2.classList.add(q.opts[k] === w ? "good" : (k === i ? "bad" : "dim")); });
        var r = box.querySelector(".qres"); r.hidden = false;
        r.innerHTML = '<img src="' + C.MR(C.day) + w.img + '" alt=""><div><b class="' + (ok ? "g" : "b") + '">' + (ok ? "Đúng rồi! 太棒了！" : "Chưa đúng, con xem đáp án nhé.") + "</b><p>" + C.esc(w.en) + " · " + C.esc(w.zh) + " (" + C.esc(w.py) + ")" + (w.vi ? " · " + C.esc(w.vi) : "") + "</p></div>";
        setTimeout(function () { say(en2zh ? w.azh : w.aen); }, ok ? 450 : 800);
        if (cp) {
          box.querySelector(".qtext").hidden = true;   /* kết quả thay chỗ câu hỏi để khung không cao thêm */
          box.querySelector(".gm-qc").classList.add(ok ? "is-ok" : "is-bad");
        } else if (au) { try { r.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
        if (au) {
          o.onAnswer(ok);
          setTimeout(function () { o.onNext(ok); }, o.autoMs(ok));
          return;
        }
        var nx = box.querySelector(".gm-nx"), b = nx.querySelector("[data-next]"); nx.hidden = false; b.textContent = o.nextLabel(ok); b.onclick = function () { o.onNext(ok); };
        try { r.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
        o.onAnswer(ok);
      };
      el.onclick = function (e) { var s = e.target.closest("[data-s]"); if (s) { e.stopPropagation(); say(en2zh ? q.opts[i].azh : q.opts[i].aen); return; } pick(); };
      el.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
    });
    setTimeout(sayQ, 150);
    if (!cp) try { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }
  var HEART = function (full) { return '<svg viewBox="0 0 24 24" class="' + (full ? "" : "lost") + '"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z" fill="' + (full ? "#E4473B" : "#D5E2F3") + '"/></svg>'; };
  var hearts = function (n, total) { var h = ""; for (var i = 0; i < total; i++) h += HEART(i < n); return h; };

  /* ---------- màn chọn trò ---------- */
  function menu() {
    stopSession();
    var X = C.X, paid = C.PAID(), pool = makePool(), duckFree = paid || C.day <= FREE_DUCK_DAYS;
    if (pool.length < 3) { X.innerHTML = '<p class="note">Bài này chưa đủ từ để chơi. Con xem video và lồng tiếng trước nhé.</p>'; return; }
    X.innerHTML = '<div class="x-head"><p class="hint">Chơi mà học: trả lời đúng các từ và cụm từ của bài hôm nay. Bấm loa để nghe giọng thật trong video.</p></div>' +
      '<div class="gm-menu"><button class="gm-card" data-g="duck" type="button"><img src="' + BASE + 'duck/cape-full.webp" alt=""><span class="gm-t"><b>Đua vịt</b><small>Bơi thật nhanh, gặp đá thì trả lời để nhảy qua.</small>' + (C.day <= FREE_DUCK_DAYS ? '<span class="gm-tag free">Miễn phí · 3 buổi đầu</span>' : paid ? '<span class="gm-tag">Gói 49K</span>' : '<span class="gm-tag lock">' + C.LOCK + " Gói 49K · mở khoá 100 bài học</span>") + '</span></button>' +
      '<button class="gm-card" data-g="tug" type="button"><img src="' + BASE + 'tug/kid.webp" alt=""><span class="gm-t"><b>Kéo co</b><small>Trả lời đúng để kéo quái vật ngã.</small>' + (paid ? '<span class="gm-tag">Gói 49K</span>' : '<span class="gm-tag lock">' + C.LOCK + " Gói 49K · mở khoá 100 bài học</span>") + "</span></button></div>";
    [].forEach.call(X.querySelectorAll(".gm-card"), function (b) { b.onclick = function () { prime(); if (b.dataset.g === "duck") { if (duckFree) S = duck(); else lockedGame("duck"); } else if (!paid) lockedGame("tug"); else S = tug(); }; });
  }
  /* chưa có gói: xem được thẻ trò chơi nhưng không chơi; bấm chơi thì mời mở khoá cho cả 100 bài học */
  var LOCKED_GAME = {
    tug: { name: "Kéo co", img: "tug/kid.webp", desc: "Trả lời đúng để kéo quái vật ngã. Mỗi từ và cụm từ của bài là một lượt kéo." },
    duck: { name: "Đua vịt", img: "duck/cape-full.webp", desc: "Bơi thật nhanh, gặp đá thì trả lời để nhảy qua. 3 buổi đầu chơi miễn phí, từ buổi 4 cần mở gói." }
  };
  function lockedGame(kind) {
    var X = C.X, g = LOCKED_GAME[kind];
    X.innerHTML = backBar() +
      '<div class="gm-menu"><div class="gm-card" aria-label="Game ' + g.name + '"><img src="' + BASE + g.img + '" alt=""><span class="gm-t"><b>' + g.name + '</b><small>' + g.desc + '</small><span class="gm-tag lock">' + C.LOCK + " Chơi cần mở khoá</span></span></div></div>" +
      C.paywall("Game " + g.name, "Mở khoá game " + g.name + " cho cả 100 bài học, không chỉ buổi này");
    wireBack(X); C.wirePaywall(X);
    var p = X.querySelector(".pw"); if (p) { try { p.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
  }
  function stopSession() { if (S) { try { S.stop(); } catch (e) {} S = null; } stopAudio(); }
  function backBar(extra) { return '<div class="gm-bar"><button class="pill" type="button" data-back>‹ Chọn trò khác</button>' + (extra || "") + "</div>"; }
  function wireBack(root) { var b = root.querySelector("[data-back]"); if (b) b.onclick = function () { menu(); }; }

  /* =====================================================================
     ĐUA VỊT
     ===================================================================== */
  function duck() {
    var X = C.X, pool = makePool(), NQ = Math.min(6, pool.length);
    var VW = 800, VH = 500, LIVES = 3, GAP = 720, FIRST = 720, FINISH = FIRST + GAP * NQ, VMAX = 330, PUSH = 64;
    var LANES = [{ y: 318, s: 0.78 }, { y: 392, s: 0.9 }, { y: 474, s: 1.04 }];
    var DK = [{ k: "cape", name: "Super Duck", sw: 244, sh: 300 }, { k: "hula", name: "Hula Duck", sw: 218, sh: 300 }, { k: "heart", name: "Love Duck", sw: 279, sh: 300 }];
    DK.forEach(function (d) { d.im = img(BASE + "duck/" + d.k + "-swim.webp"); });
    var river = img(BASE + "duck/river.jpg"), rock = img(BASE + "duck/rock.webp"), ROCKW = 258, ROCKH = 260;
    X.innerHTML = backBar('<span class="gm-hearts" data-hearts hidden></span><span class="gm-chip" data-num hidden></span><span class="gm-chip" data-rank hidden></span>') +
      '<div data-pick><h3 class="x-h">Chọn vịt của em</h3><p class="hint">Con chọn một bạn vịt để cùng đua nhé.</p><div class="dk-ducks">' + DK.map(function (d, k) { return '<button class="dk-duck" type="button" data-k="' + k + '"><img src="' + BASE + "duck/" + d.k + '-full.webp" alt=""><b>' + d.name + "</b></button>"; }).join("") + "</div></div>" +
      '<div data-play hidden><div class="dk-wrap"><canvas class="dk-cv" aria-label="Đường đua trên sông"></canvas><div class="gm-qbox" data-qbox-in hidden></div><div class="gm-over" data-goov><button class="bigbtn" type="button" data-go>Sẵn sàng · Bắt đầu!</button></div></div>' +
      '<div class="row gm-swimrow"><button class="bigbtn dk-swim" type="button" data-swim hidden>🦆 Bơi! Bấm thật nhanh</button></div>' +
      '<div class="gm-qbox" data-qbox-out hidden></div><div class="qend gm-end" data-end hidden></div></div>';
    wireBack(X);
    var $ = function (s) { return X.querySelector(s); };
    var cv = $(".dk-cv"), ctx = cv.getContext("2d");
    var me = 0, racers = [], cam = 0, qs = [], qi = 0, lives = LIVES, right = 0, state = "pick", raf = 0, last = 0, q = null, spl = [], endT = 0, picking = false;
    var alive = true;
    var P = function () { return racers[2]; };

    function build() {
      var words = C.shuffle(pool.filter(function (w) { return w.kind === "w"; })), phr = C.shuffle(pool.filter(function (w) { return w.kind === "p"; }));
      var take = words.concat(phr).slice(0, NQ), flip = Math.random() < 0.5;
      return C.shuffle(take).map(function (w, k) { return mkQ(w, (k % 2 === 0) === flip ? "en2zh" : "zh2en", pool, 3); });
    }
    function status() {
      var p = P(); if (!p) return;
      $("[data-num]").textContent = "Tảng đá " + Math.min(p.passed + 1, NQ) + "/" + NQ;
      var order = racers.slice().sort(function (a, b) { return (b.fin ? 1e9 - b.fin : b.x) - (a.fin ? 1e9 - a.fin : a.x); });
      $("[data-rank]").textContent = "Hạng " + (order.indexOf(p) + 1) + "/3";
    }
    function reset() {
      qs = build(); qi = 0; lives = LIVES; right = 0; cam = 0; spl = [];
      $("[data-hearts]").innerHTML = hearts(lives, LIVES);
      var others = [0, 1, 2].filter(function (i) { return i !== me; });
      racers = [
        { d: DK[others[0]], lane: 0, x: 0, v: 0, base: 150 + Math.random() * 15, ph: Math.random() * 6, hop: 0, me: false, fin: 0 },
        { d: DK[others[1]], lane: 1, x: 0, v: 0, base: 165 + Math.random() * 15, ph: Math.random() * 6, hop: 0, me: false, fin: 0 },
        { d: DK[me], lane: 2, x: 0, v: 0, me: true, stun: 0, hop: 0, hopFrom: 0, hopTo: 0, passed: 0, fin: 0, after: "" }
      ];
      $("[data-qbox-in]").hidden = true; $("[data-qbox-out]").hidden = true; $("[data-swim]").hidden = true; $("[data-end]").hidden = true; status();
    }
    function pick(k) {
      me = k; $("[data-pick]").hidden = true; $("[data-play]").hidden = false;
      ["[data-hearts]", "[data-num]", "[data-rank]"].forEach(function (s) { $(s).hidden = false; });
      reset(); $("[data-goov]").hidden = false; state = "ready"; loop();
      try { $("[data-play]").scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {}
    }
    [].forEach.call(X.querySelectorAll(".dk-duck"), function (b) {
      b.onclick = function () { if (picking) return; picking = true; prime(); b.classList.add("chosen"); quack(); setTimeout(function () { picking = false; b.classList.remove("chosen"); if (alive) pick(+b.dataset.k); }, 650); };
    });
    $("[data-go]").onclick = function () { prime(); $("[data-goov]").hidden = true; $("[data-swim]").hidden = false; state = "race"; loop(); };

    function swim() {
      if (state !== "race") return; var p = P(); if (p.stun > 0 || p.hop > 0) return;
      p.v = Math.min(VMAX, p.v + PUSH); splash();
      for (var i = 0; i < 4; i++) spl.push({ x: p.x - 30 + Math.random() * 20, y: LANES[2].y, vx: -60 - Math.random() * 80, vy: -90 - Math.random() * 90, t: 0 });
    }
    function askQ() {
      state = "ask"; var p = P(); p.v = 0; q = qs[qi];
      $("[data-swim]").hidden = true;
      var inl = window.matchMedia("(min-width:700px)").matches, qb = $(inl ? "[data-qbox-in]" : "[data-qbox-out]");   /* iPad, máy tính: câu hỏi hiện ngay trên cảnh ao; điện thoại dọc: để bên dưới như cũ */
      ask(qb, q, {
        compact: inl,
        autoMs: function (ok) { return ok ? 1600 : 2600; },   /* chọn xong tự đi tiếp, không có nút */
        onAnswer: function (ok) {
          if (ok) { right++; ding(); p.after = "hop"; } else { lives--; $("[data-hearts]").innerHTML = hearts(lives, LIVES); buzz(); dizzy(); p.after = "stun"; }
          p.passed = qi + 1; qi++; if (lives <= 0) p.after = "out";
        },
        nextLabel: function (ok) { return lives <= 0 ? "Xem kết quả ›" : ok ? "Nhảy qua đá! ›" : "Bơi tiếp! ›"; },
        onNext: function () {
          if (!alive || state !== "ask") return;   /* bé đã thoát trò trong lúc chờ tự đi tiếp */
          qb.hidden = true; $("[data-swim]").hidden = false;   /* không dừng tiếng: giọng đáp án đọc nốt khi vịt nhảy */
          if (p.after === "out") { finish(false); return; }
          var rx = FIRST + (qi - 1) * GAP;
          if (p.after === "hop") { p.hop = 0.6; p.hopFrom = p.x; p.hopTo = rx + 70; } else { p.stun = 2.4; }
          state = "race"; loop();
        }
      });
    }
    function finish(won) {
      state = "over"; cancelAnimationFrame(raf); raf = 0; $("[data-swim]").hidden = true; $("[data-qbox-in]").hidden = true; $("[data-qbox-out]").hidden = true; draw(performance.now());
      var order = racers.slice().sort(function (a, b) { return (b.fin ? 1e9 - b.fin : b.x) - (a.fin ? 1e9 - a.fin : a.x); }), place = order.indexOf(P()) + 1;
      report("Đua vịt", right, NQ, won ? "Hạng " + place : "Vịt bị choáng", won);
      var end = $("[data-end]"); end.hidden = false;
      end.innerHTML = (won ? "<h3>" + (place === 1 ? "🥇 Về nhất! 第一名！" : place === 2 ? "🥈 Về nhì! 第二名！" : "🥉 Về ba! 第三名！") + "</h3><p class=\"hint\">Con trả lời đúng <b>" + right + "/" + NQ + "</b> câu. Con giỏi lắm!</p>" :
        '<h3 style="color:var(--bad)">Ôi, vịt bị choáng 3 lần rồi!</h3><p class="hint">Thử lại nhé! 再来一次！</p>') +
        '<div class="row" style="justify-content:center"><button class="bigbtn" type="button" data-again>Đua lại</button><button class="pill" type="button" data-other>Chọn vịt khác</button></div>';
      end.querySelector("[data-again]").onclick = function () { prime(); end.hidden = true; pick(me); };
      end.querySelector("[data-other]").onclick = function () { end.hidden = true; $("[data-play]").hidden = true; $("[data-pick]").hidden = false; state = "pick"; };
      if (won && place === 1) setTimeout(whistle, 200);
      try { end.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
    function update(dt) {
      var p = P(), t = performance.now() / 1000;
      racers.forEach(function (r) {
        if (r.fin) return;
        if (r.me) {
          if (p.hop > 0) { p.hop -= dt; var k = 1 - Math.max(0, p.hop) / 0.6; p.x = p.hopFrom + (p.hopTo - p.hopFrom) * k; if (p.hop <= 0) { p.hop = 0; p.v = 120; } }
          else if (p.stun > 0) { p.stun -= dt; p.v = 0; if (p.stun <= 0) { p.stun = 0; p.hop = 0.6; p.hopFrom = p.x; p.hopTo = FIRST + (p.passed - 1) * GAP + 70; } }
          else {
            p.v *= Math.exp(-1.7 * dt); p.x += p.v * dt;
            var rx = FIRST + p.passed * GAP;
            if (p.passed < NQ && p.x + 58 >= rx) { p.x = rx - 58; askQ(); return; }
          }
        } else { r.v = r.base * (1 + 0.12 * Math.sin(t * 1.3 + r.ph)); r.x += r.v * dt; }
        if (r.x >= FINISH && !r.fin) { r.fin = performance.now(); r.x = FINISH; }
      });
      spl.forEach(function (s) { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 420 * dt; }); spl = spl.filter(function (s) { return s.t < 0.7; });
      cam += ((p.x - 230) - cam) * Math.min(1, dt * 6);
      status();
      if (p.fin && state === "race") { state = "finishing"; endT = performance.now(); }
      if (state === "finishing" && performance.now() - endT > 1200) finish(true);
    }
    function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function star(x, y, r) { ctx.fillStyle = "#FFD84A"; ctx.strokeStyle = "#B07A00"; ctx.lineWidth = 1.5; ctx.beginPath(); for (var i = 0; i < 10; i++) { var r2 = i % 2 ? r * 0.45 : r, a = i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(x + r2 * Math.cos(a), y + r2 * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    function drawDuck(rc, L, t) {
      var sx = rc.x - cam + 40; if (sx < -120 || sx > VW + 120) return;
      var hgt = 108 * L.s, wid = hgt * rc.d.sw / rc.d.sh, lift = Math.sin(t * 4 + rc.lane) * 2.5;
      if (!rc.me) { var rel = rc.x - FIRST - Math.round((rc.x - FIRST) / GAP) * GAP; if (rc.x > FIRST - 80 && rc.x < FINISH - 100 && Math.abs(rel) < 70) lift -= Math.sin((rel + 70) / 140 * Math.PI) * 60 * L.s; }
      if (rc.me && rc.hop > 0) lift -= Math.sin((1 - rc.hop / 0.6) * Math.PI) * 70;
      var tilt = rc.me && rc.stun > 0 ? Math.sin(t * 9) * 0.12 : 0;
      ctx.save(); ctx.translate(sx, L.y + lift); ctx.rotate(tilt); if (rc.d.im.complete) ctx.drawImage(rc.d.im, -wid / 2, -hgt + 6, wid, hgt); ctx.restore();
      ctx.fillStyle = "rgba(70,170,210,.75)"; ctx.beginPath(); ctx.ellipse(sx, L.y + 4, wid * 0.58, 9 * L.s, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(sx, L.y + 2, wid * 0.55, 6 * L.s, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      if (rc.me) {
        ctx.fillStyle = "#E4473B"; rr(sx - 26, L.y - hgt - 14, 52, 22, 10); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "800 14px system-ui,sans-serif"; ctx.textAlign = "center"; ctx.fillText("EM", sx, L.y - hgt + 2);
        if (rc.stun > 0) for (var i = 0; i < 3; i++) { var a = t * 5 + i * 2.1; star(sx + Math.cos(a) * 34, L.y - hgt + 26 + Math.sin(a) * 9, 8); }
      }
    }
    function draw(now) {
      var r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.max(320, Math.round(r.width * dpr)), h = Math.round(w * VH / VW);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      ctx.setTransform(w / VW, 0, 0, h / VH, 0, 0);
      if (river.complete && river.naturalWidth) ctx.drawImage(river, 0, 0, VW, VH); else { ctx.fillStyle = "#8fd3ef"; ctx.fillRect(0, 0, VW, VH); }
      var t = now / 1000;
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
      LANES.forEach(function (L, li) { for (var k = Math.floor(cam / 140) - 1; k < Math.floor((cam + VW) / 140) + 2; k++) { var x = k * 140 - cam + (li * 47) % 140, y = L.y - 34 + (k % 3) * 12; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 18, y - 5, x + 36, y); ctx.stroke(); } });
      [355, 432].forEach(function (y, li) { ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); for (var k = Math.floor(cam / 60); k < Math.floor((cam + VW) / 60) + 1; k++) { ctx.fillStyle = k % 2 ? "#E4473B" : "#fff"; ctx.beginPath(); ctx.ellipse(k * 60 - cam, y, 7 * (li ? 1 : 0.85), 5, 0, 0, 7); ctx.fill(); } });
      [[0, "START"], [FINISH, "FINISH"]].forEach(function (a) { var sx = a[0] - cam + 40; if (sx < -60 || sx > VW + 60) return; for (var i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? "#222" : "#fff"; ctx.fillRect(sx - 6, 250 + i * 20, 12, 20); } ctx.fillStyle = a[1] === "FINISH" ? "#E4473B" : "#2F9E55"; rr(sx - 46, 222, 92, 26, 8); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "800 16px system-ui,sans-serif"; ctx.textAlign = "center"; ctx.fillText(a[1], sx, 241); });
      LANES.forEach(function (L, li) {
        for (var k = 0; k < NQ; k++) { var rx = FIRST + k * GAP - cam, rh = 74 * L.s, rw = rh * ROCKW / ROCKH; if (rx < -rw || rx > VW + rw) continue; if (rock.complete && rock.naturalWidth) ctx.drawImage(rock, rx - rw / 2, L.y - rh + 12 * L.s, rw, rh); }
        racers.filter(function (rc) { return rc.lane === li; }).forEach(function (rc) { drawDuck(rc, L, t); });
      });
      spl.forEach(function (s) { ctx.fillStyle = "rgba(255,255,255," + (1 - s.t / 0.7) + ")"; ctx.beginPath(); ctx.arc(s.x - cam, s.y - 10, 4, 0, 7); ctx.fill(); });
      ctx.fillStyle = "rgba(255,255,255,.85)"; rr(20, 12, VW - 40, 30, 15); ctx.fill();
      var px = function (x) { return 40 + (VW - 80) * Math.min(1, x / FINISH); };
      ctx.strokeStyle = "#9ec9de"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 27); ctx.lineTo(VW - 40, 27); ctx.stroke();
      for (var k = 0; k < NQ; k++) { ctx.fillStyle = k < P().passed ? "#2F9E55" : "#7a6650"; ctx.beginPath(); ctx.arc(px(FIRST + k * GAP), 27, 5, 0, 7); ctx.fill(); }
      ctx.fillStyle = "#E4473B"; ctx.fillRect(px(FINISH) - 3, 16, 6, 22);
      racers.forEach(function (rc) { if (rc.d.im.complete) { var s = rc.me ? 30 : 24; ctx.drawImage(rc.d.im, px(rc.x) - s / 2, 27 - s / 2, s, s * rc.d.sh / rc.d.sw); } });
    }
    function loop() { if (!raf && alive) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function tick(now) {
      raf = 0;
      if (!alive || !cv.isConnected || X.hidden) { alive = false; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (state === "race" || state === "finishing") update(dt);
      if (racers.length) draw(now);
      if (state === "race" || state === "finishing" || state === "ready" || state === "ask") raf = requestAnimationFrame(tick);
    }
    var sw = $("[data-swim]");
    sw.addEventListener("pointerdown", function (e) { e.preventDefault(); swim(); });
    sw.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!e.repeat) swim(); } });
    cv.addEventListener("pointerdown", function (e) { if (state === "race") { e.preventDefault(); swim(); } });
    function onKey(e) { if (!alive || e.repeat || X.hidden) return; if ((e.key === " " || e.key === "ArrowRight") && state === "race" && document.activeElement !== sw) { e.preventDefault(); swim(); } }
    document.addEventListener("keydown", onKey);
    var onSize = function () { if (alive && racers.length) draw(performance.now()); };
    window.addEventListener("resize", onSize);
    return { stop: function () { alive = false; cancelAnimationFrame(raf); raf = 0; document.removeEventListener("keydown", onKey); window.removeEventListener("resize", onSize); }, _dbg: function () { return { state: state, qi: qi, lives: lives, right: right, p: racers[2] && racers[2].x, NQ: NQ, q: q }; } };
  }

  /* =====================================================================
     KÉO CO
     ===================================================================== */
  function tug() {
    var X = C.X, pool = makePool(), WIN = 4, STEP = 50, LIVES = 3, TRIAL = C.PAID() ? 0 : 2;
    var A = BASE + "tug/";
    X.innerHTML = backBar('<span class="gm-hearts" data-hearts></span>' + (TRIAL ? '<span class="gm-chip">Xem thử ' + TRIAL + " câu</span>" : "")) +
      '<p class="hint">Trả lời đúng thì em <b>kéo dây về phía mình</b>. Sai thì quái vật kéo lại và em mất 1 trái tim. Kéo dải ruy băng đỏ qua <b>vạch xanh</b> để thắng!</p>' +
      '<div class="tug-scene" data-scene><svg viewBox="0 0 800 340" role="img" aria-label="Kéo co với quái vật"><defs><pattern id="tgRopeP" patternUnits="userSpaceOnUse" x="0" y="252.26" width="72.42" height="12.24"><image href="' + A + 'rope.webp" x="0" y="0" width="72.42" height="12.24" preserveAspectRatio="none"/></pattern></defs>' +
      '<image href="' + A + 'bg.jpg" x="0" y="0" width="800" height="340" preserveAspectRatio="none"/>' +
      '<line class="ln-you" x1="175" y1="70" x2="175" y2="336" stroke-width="5" stroke-dasharray="10 8"/><line class="ln-bot" x1="575" y1="70" x2="575" y2="336" stroke-width="5" stroke-dasharray="10 8"/><line class="ln-mid" x1="375" y1="274" x2="375" y2="336" stroke-width="3" stroke-dasharray="4 6"/>' +
      '<text class="lbl you" x="175" y="56">YOU</text><text class="lbl bot" x="575" y="56">MONSTER</text>' +
      '<g id="tgRope"><rect x="-700" y="252.26" width="2200" height="12.24" fill="url(#tgRopeP)"/><image href="' + A + 'ribbon.webp" x="346.1" y="248.2" width="54.4" height="49" preserveAspectRatio="none"/></g>' +
      '<g id="tgDustK" class="dust"><circle cx="30" cy="320" r="7" style="--dx:-18px"/><circle cx="44" cy="323" r="9" style="--dx:-32px"/><circle cx="58" cy="320" r="6" style="--dx:-10px"/></g>' +
      '<g id="tgDustM" class="dust"><circle cx="745" cy="320" r="7" style="--dx:18px"/><circle cx="762" cy="323" r="10" style="--dx:34px"/><circle cx="780" cy="320" r="6" style="--dx:10px"/></g>' +
      '<g id="tgKid" class="off"><image href="' + A + 'kid.webp" x="-2.3" y="167.9" width="150.3" height="158.4" preserveAspectRatio="none"/></g>' +
      '<g id="tgMon" class="off"><g transform="translate(63.1 101.3) scale(0.34)"><image href="' + A + 'monster.webp" x="1590" y="50" width="582" height="612" preserveAspectRatio="none"/>' +
      '<g class="m-ko"><circle cx="1840" cy="282" r="46" fill="#FBF7E4"/><path d="M1844.0 282.0 L1845.1 283.3 L1845.8 285.2 L1845.8 287.4 L1845.0 289.7 L1843.3 292.0 L1840.8 293.8 L1837.7 294.9 L1834.0 295.1 L1830.1 294.2 L1826.4 292.2 L1823.1 289.0 L1820.6 284.8 L1819.2 279.7 L1819.2 274.2 L1820.7 268.6 L1823.8 263.2 L1828.4 258.6 L1834.2 255.2 L1841.1 253.3 L1848.5 253.2 L1856.0 255.1 L1863.1 259.0 L1869.2 264.8 L1873.8 272.2 L1876.5 280.8 L1876.9 290.1 L1874.9 299.6 L1870.5 308.5 L1863.7 316.3" fill="none" stroke="#7B2C6E" stroke-width="9" stroke-linecap="round"/>' +
      '<g class="ko-stars"><path d="M1790.0 44.0 L1796.9 60.5 L1814.7 62.0 L1801.1 73.6 L1805.3 91.0 L1790.0 81.7 L1774.7 91.0 L1778.9 73.6 L1765.3 62.0 L1783.1 60.5Z"/><path d="M1905.0 30.0 L1910.8 44.0 L1925.9 45.2 L1914.4 55.1 L1917.9 69.8 L1905.0 61.9 L1892.1 69.8 L1895.6 55.1 L1884.1 45.2 L1899.2 44.0Z"/><path d="M1990.0 72.0 L1996.3 87.3 L2012.8 88.6 L2000.3 99.3 L2004.1 115.4 L1990.0 106.8 L1975.9 115.4 L1979.7 99.3 L1967.2 88.6 L1983.7 87.3Z"/></g></g></g></g>' +
      '<text id="tgPow" class="pow-t" x="250" y="160"></text></svg><div class="gm-over" data-goov><button class="bigbtn" type="button" data-go>Bắt đầu kéo co!</button></div></div>' +
      '<div class="gm-qbox" data-qbox hidden></div><div class="qend gm-end" data-end hidden></div>';
    wireBack(X);
    var $ = function (s) { return X.querySelector(s); };
    var kid = $("#tgKid"), mon = $("#tgMon"), scene = $("[data-scene]"), ropeEl = $("#tgRope");
    var pos = 0, lives = LIVES, queue = [], q = null, asked = 0, gen = 0, alive = true, started = false, timers = [];
    var later = function (ms, f) { timers.push(setTimeout(f, ms)); };
    function replay(el, cls) { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }
    function ropeMove() { ropeEl.style.transform = "translateX(" + (-pos * STEP) + "px)"; }
    function power(txt, side) { var t = $("#tgPow"); t.textContent = txt; t.setAttribute("x", side === "kid" ? 250 : 490); t.setAttribute("y", side === "kid" ? 165 : 150); t.setAttribute("class", "pow-t " + (side === "kid" ? "you" : "mon")); void t.getBoundingClientRect(); t.classList.add("show"); }
    function nextQ() {
      if (!queue.length) queue = C.shuffle(pool);
      var w = queue.pop(); q = mkQ(w, Math.random() < 0.5 ? "en2zh" : "zh2en", pool, 3); asked++;
      ask($("[data-qbox]"), q, {
        onAnswer: function (ok) { onAnswer(ok); },
        nextLabel: function () { return "Câu tiếp ›"; },
        onNext: function () {
          if (TRIAL && asked >= TRIAL) { stopAudio(); stop(); X.innerHTML = C.paywall("2 câu Kéo co") + '<div class="row" style="justify-content:center;margin-top:12px"><button class="pill" type="button" data-back>‹ Chọn trò khác</button></div>'; C.wirePaywall(X); wireBack(X); return; }
          gen++; stopAudio(); nextQ();
        }
      });
      $("[data-qbox]").querySelector(".gm-nx").hidden = true;
    }
    function onAnswer(ok) {
      var my = gen, live = function () { return my === gen && alive; };
      stopAudio();
      if (ok) { pos++; replay(kid, "pull"); replay($("#tgDustK"), "puff"); power(Math.random() < 0.5 ? "Heave!" : "嘿哟！", "kid"); }
      else { pos--; lives--; replay(mon, "pull"); replay($("#tgDustM"), "puff"); replay(scene, "shake"); power("HA HA!", "mon"); }
      later(140, ropeMove); $("[data-hearts]").innerHTML = hearts(lives, LIVES);
      var nx = $("[data-qbox]").querySelector(".gm-nx"); nx.hidden = true;
      if (pos >= WIN) { sfx("aha"); later(1300, function () { if (live()) finish(true); }); return; }
      if (lives <= 0) { sfx("laughlong"); later(900, function () { if (!live()) return; pos = -WIN; ropeMove(); replay(mon, "pull"); }); later(1700, function () { if (live()) finish(false); }); return; }
      (ok ? (ding(), sfx("aha")) : (buzz(), sfx("laugh"))).then(function () { if (!live()) return; nx.hidden = false; try { nx.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} });
    }
    function finish(win) {
      $("[data-qbox]").hidden = true; report("Kéo co", win ? lives : 0, LIVES, win ? "Thắng, còn " + lives + " tim" : "Thua", win);
      if (win) { mon.classList.add("ko", "fall"); kid.classList.add("jump"); later(200, dizzy); later(900, whistle); } else { kid.classList.add("fall"); mon.classList.add("jump"); }
      var end = $("[data-end]"); end.hidden = false;
      end.innerHTML = (win ? "<h3>You win! 你赢了！</h3><p class=\"hint\">Con đã kéo ngã quái vật, còn <b>" + lives + "/" + LIVES + "</b> trái tim.</p><div class=\"gm-hearts\" style=\"justify-content:center\">" + hearts(lives, LIVES) + "</div>" :
        '<h3 style="color:var(--bad)">Try again! 再来一次！</h3><p class="hint">Quái vật thắng lần này. Con thử lại nhé!</p>') +
        '<div class="row" style="justify-content:center"><button class="bigbtn" type="button" data-again>Chơi lại</button><button class="pill" type="button" data-other>Chọn trò khác</button></div>';
      end.querySelector("[data-again]").onclick = function () { prime(); stop(); S = tug(); startGame(); };
      end.querySelector("[data-other]").onclick = function () { menu(); };
      try { end.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }
    function startGame() { var s = S; if (!s) return; s._start(); }
    function start() {
      if (started) return; started = true; prime(); $("[data-goov]").hidden = true;
      kid.classList.remove("off"); mon.classList.remove("off"); $("[data-hearts]").innerHTML = hearts(lives, LIVES); ropeMove();
      later(500, function () { if (alive) nextQ(); });
    }
    function stop() { alive = false; gen++; timers.forEach(clearTimeout); timers = []; stopAudio(); }
    $("[data-go]").onclick = start;
    $("[data-hearts]").innerHTML = hearts(lives, LIVES); ropeMove();
    return { stop: stop, _start: function () { $("[data-go]").click(); }, _dbg: function () { return { pos: pos, lives: lives, asked: asked, q: q }; } };
  }

  /* ---------- kiểu dáng (lấy biến màu của trang bài) ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".gm-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:6px}",
    ".gm-card{position:relative;display:flex;align-items:center;gap:14px;text-align:left;padding:14px;border-radius:var(--r-lg);background:#fff;border:4px solid var(--line);box-shadow:var(--shadow);transition:transform .12s}",
    ".gm-card:hover{transform:translateY(-2px)}.gm-card:focus-visible{outline:4px solid var(--sun);outline-offset:2px}",
    ".gm-card img{width:96px;height:96px;object-fit:contain;flex:none;background:var(--sky);border-radius:18px;padding:6px}",
    ".gm-t{display:grid;gap:4px;justify-items:start}.gm-t b{font-family:var(--f-display);font-weight:800;font-size:26px;line-height:1.05}.gm-t small{color:var(--muted);font-weight:700;font-size:14px;line-height:1.3}",
    ".gm-tag{margin-top:4px;display:inline-flex;align-items:center;gap:6px;padding:3px 12px;border-radius:999px;background:var(--sun);font-weight:800;font-size:13px}",
    ".gm-tag.free{background:#DDF6E8;color:#17804C}.gm-tag .lk{width:14px;height:14px;fill:currentColor}.gm-tag.lock{background:#FFF3D6;color:#7A5300}",
    ".gm-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}.gm-hearts{display:flex;gap:4px;margin-left:auto}.gm-hearts svg{width:32px;height:32px}.gm-hearts .lost{animation:gmHeart .5s}",
    "@keyframes gmHeart{50%{transform:scale(1.35)}}",
    ".gm-chip{font-weight:800;background:#FFF6DA;border:2px solid var(--sun);border-radius:999px;padding:2px 12px;font-size:14px}",
    ".gm-hearts+.gm-chip{margin-left:0}",
    ".gm-over{position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,255,255,.35);backdrop-filter:blur(2px)}",
    ".gm-qbox{margin-top:14px}.gm-qc .gm-dir{font-weight:800;color:var(--muted);font-size:14px}",
    ".gm-qc .t.zh{font-family:var(--f-zh);color:var(--girl);display:flex;flex-wrap:wrap;align-items:flex-end;font-size:clamp(34px,5vw,48px)}",
    ".aopt:nth-child(3) .L{background:var(--good)}.gm-nx{justify-content:center}",
    ".gm-end{margin-top:14px;background:var(--sky);border-radius:var(--r-md);padding:18px 12px}.gm-end h3{font-size:28px;margin-bottom:6px}",
    ".gm-swimrow{justify-content:center;margin-top:12px}",
    /* đua vịt: khung câu hỏi gọn nằm đè lên cảnh ao (nửa trên là trời và cỏ, vịt của bé ở làn dưới vẫn thấy) */
    ".dk-wrap .gm-qbox{position:absolute;z-index:4;left:2.5%;right:2.5%;top:9%;margin:0}",
    ".dk-wrap .gm-qc{gap:6px;padding:8px 10px 10px;border-radius:var(--r-md);background:rgba(255,255,255,.96);box-shadow:0 5px 0 rgba(31,45,69,.14),0 0 0 3px var(--line);animation:gmQIn .22s ease-out}",
    "@keyframes gmQIn{from{opacity:0;transform:translateY(-8px)}}",
    ".dk-wrap .qtext{gap:8px;min-height:40px}.dk-wrap .qtext .spk.big{width:40px;height:40px}.dk-wrap .qtext .spk svg{width:20px;height:20px}",
    ".dk-wrap .qtext .t{font-size:clamp(20px,5.4vw,30px);line-height:1.1}.dk-wrap .gm-qc .t.zh{font-size:clamp(24px,6vw,36px)}.dk-wrap .gm-qc .gm-dir{font-size:12px;line-height:1.1;margin-bottom:3px}",
    ".dk-wrap .aopts{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}",
    ".dk-wrap .aopt{position:relative;flex-direction:column;justify-content:center;text-align:center;min-height:0;padding:26px 4px 6px;gap:2px;border-width:3px;box-shadow:0 3px 0 var(--line)}",
    ".dk-wrap .aopt .L{position:absolute;left:5px;top:4px;width:20px;height:20px;font-size:12px}",
    ".dk-wrap .aopt .spk{position:absolute;right:5px;top:3px;width:24px;height:24px;box-shadow:0 2px 0 #17804C}.dk-wrap .aopt .spk.zh{box-shadow:0 2px 0 #b8336a}.dk-wrap .aopt .spk svg{width:13px;height:13px}",
    ".dk-wrap .aopt .ot{flex:none;font-size:clamp(14px,3.6vw,22px);line-height:1.1;overflow-wrap:anywhere}.dk-wrap .aopt .ot.zh{font-size:clamp(20px,5vw,30px);justify-content:center}",
    ".dk-wrap .gm-cp .qres{order:-1;grid-template-columns:auto minmax(0,1fr);gap:10px;padding:4px 8px;min-height:46px}",
    ".dk-wrap .qres img{width:40px;height:40px;object-fit:cover;border-radius:10px}.dk-wrap .qres .g,.dk-wrap .qres .b{font-size:clamp(13px,3.4vw,18px);line-height:1.15}",
    ".dk-wrap .qres p{margin:1px 0 0;font-size:clamp(11px,2.8vw,13px);line-height:1.2}",
    ".dk-wrap .aopt.bad{animation:gmShake .4s}@keyframes gmShake{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}",
    /* đua vịt */
    ".dk-ducks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:10px}",
    ".dk-duck{display:grid;gap:6px;justify-items:center;padding:10px 6px 12px;border-radius:var(--r-md);background:#fff;border:4px solid var(--line);box-shadow:0 4px 0 var(--line);font-family:var(--f-display);font-size:18px}",
    ".dk-duck img{width:100%;max-width:150px;aspect-ratio:1;object-fit:contain}.dk-duck:hover,.dk-duck:focus-visible{border-color:var(--sun)}",
    ".dk-duck.chosen{border-color:var(--good);animation:gmPop .6s}@keyframes gmPop{40%{transform:scale(1.08) rotate(-3deg)}70%{transform:scale(1.04) rotate(3deg)}}",
    ".dk-wrap{position:relative;border-radius:var(--r-md);overflow:hidden;box-shadow:inset 0 0 0 3px var(--line);background:#8fd3ef}",
    ".dk-cv{display:block;width:100%;aspect-ratio:8/5;touch-action:manipulation}",
    ".dk-swim{font-size:26px;padding:16px 36px;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.dk-swim:active{transform:translateY(3px);box-shadow:0 2px 0 #A8261F}",
    "@media(max-width:520px){.dk-swim{width:100%;justify-content:center}.gm-card img{width:76px;height:76px}.gm-t b{font-size:22px}}",
    /* kéo co */
    ".tug-scene{position:relative;margin-top:10px;border-radius:26px;overflow:hidden;box-shadow:inset 0 0 0 3px var(--line);background:#1b2d63}.tug-scene svg{display:block;width:100%;height:auto}",
    ".tug-scene .ln-you{stroke:#5BE07A}.tug-scene .ln-bot{stroke:var(--bad)}.tug-scene .ln-mid{stroke:rgba(255,255,255,.75)}",
    ".tug-scene .lbl{font-family:var(--f-display);font-weight:800;font-size:22px;text-anchor:middle;paint-order:stroke;stroke:#fff;stroke-width:5px}.tug-scene .lbl.you{fill:#2E9E4F}.tug-scene .lbl.bot{fill:var(--bad)}",
    "#tgKid,#tgMon{transform-box:view-box;transition:transform .6s cubic-bezier(.3,1.5,.5,1)}#tgKid{transform-origin:38px 324px}#tgMon{transform-origin:770px 324px}",
    "#tgKid.off{transform:translateX(-320px)}#tgMon.off{transform:translateX(340px)}",
    "#tgKid.pull{animation:pullKid .8s cubic-bezier(.2,1.4,.4,1)}#tgMon.pull{animation:pullMon .8s cubic-bezier(.2,1.4,.4,1)}",
    "@keyframes pullKid{35%{transform:translateX(-24px) rotate(-24deg)}70%{transform:translateX(-10px) rotate(-10deg)}}@keyframes pullMon{35%{transform:translateX(24px) rotate(24deg)}70%{transform:translateX(10px) rotate(10deg)}}",
    "#tgKid.fall{transform:translateX(160px) rotate(72deg)}#tgMon.fall{transform:translateX(-170px) rotate(-74deg)}",
    "#tgKid.jump,#tgMon.jump{animation:gmJump .5s ease-in-out infinite}@keyframes gmJump{50%{transform:translateY(-24px)}}",
    "#tgMon .m-ko{display:none}#tgMon.ko .m-ko{display:inline}",
    "#tgRope{transition:transform .55s cubic-bezier(.2,1.8,.4,1)}",
    ".tug-scene.shake{animation:sceneShake .45s}@keyframes sceneShake{20%{transform:translate(-7px,2px)}40%{transform:translate(7px,-2px)}60%{transform:translate(-4px,1px)}80%{transform:translate(3px,0)}}",
    ".dust circle{fill:#C9A57A;opacity:0;transform-box:fill-box;transform-origin:center}.dust.puff circle{animation:puff .75s ease-out}.dust.puff circle:nth-child(2){animation-delay:.06s}.dust.puff circle:nth-child(3){animation-delay:.12s}",
    "@keyframes puff{0%{opacity:.9;transform:translate(0,0) scale(.4)}100%{opacity:0;transform:translate(var(--dx),-16px) scale(1.8)}}",
    ".pow-t{font-family:'Baloo 2','Noto Sans SC',sans-serif;font-weight:800;font-size:36px;text-anchor:middle;opacity:0;transform-box:fill-box;transform-origin:center;paint-order:stroke;stroke:#fff;stroke-width:6px}.pow-t.you{fill:var(--good)}.pow-t.mon{fill:#7E4FD0}",
    ".pow-t.show{animation:powT .95s}@keyframes powT{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.2)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translateY(-12px)}}",
    ".ko-stars path{fill:#FFD84A;stroke:#B07A00;stroke-width:3}.ko-stars{transform-box:fill-box;transform-origin:center;animation:koSpin 1.4s linear infinite}@keyframes koSpin{to{transform:rotate(360deg)}}",
    "@media(prefers-reduced-motion:reduce){.gm-hearts .lost,.dk-duck.chosen,.ko-stars,#tgKid.jump,#tgMon.jump,.tug-scene.shake,.dk-wrap .gm-qc,.dk-wrap .aopt.bad{animation:none}}"
  ].join("\n");
  document.head.appendChild(css);

  window.LTGAMES = {
    render: function (ctx) { stopSession(); C = ctx; menu(); },
    stop: stopSession,
    _s: function () { return S; },
    _t: function () { var pool = makePool(); return { pool: pool, q: function (w, dir) { return mkQ(w, dir, pool, 3); }, near: near }; }
  };
})();
