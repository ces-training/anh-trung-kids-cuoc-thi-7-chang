/* Lồng tiếng Anh – Trung (CES), khung từ Lingo Cub · Little Seed — đăng nhập của bé + ghi tiến độ, điểm về Google Sheet.
   Trang nào cũng nạp tệp này. Chỉ cần sửa một dòng API bên dưới. */
(function () {
  "use strict";

  // ▼▼▼ Dán link Ứng dụng web của Apps Script (kết thúc bằng /exec) vào giữa hai dấu ngoặc kép ▼▼▼
  var API = "";
  // ▲▲▲

  if (window.LC) return;
  var me = document.currentScript;
  var ROOT = me && me.src ? new URL("../", me.src).href : location.origin + "/";
  var MODE = (me && me.getAttribute("data-mode")) || "kid";
  var NOCHIP = !!(me && me.getAttribute("data-chip") === "off");
  var NOLOGIN = !!(me && me.getAttribute("data-login") === "off");   /* trang Đăng ký: không bật bảng đăng nhập */

  try { var sx = document.createElement("script"); sx.src = ROOT + "assets/lc-sfx.js"; (document.head || document.documentElement).appendChild(sx); } catch (e) {}

  var href = location.href.split(/[?#]/)[0];
  var rel = href.indexOf(ROOT) === 0 ? href.slice(ROOT.length) : location.pathname.replace(/^\//, "");
  var m = rel.match(/^unit-(\d+)\/(?:([a-z0-9-]+)\/)?/);
  var UNIT = m ? +m[1] : 0, SEC = m && m[2] ? m[2] : "";
  var PAGE = m ? (SEC ? "lesson" : "hub") : (/^((hoc\/)?(index\.html?)?)$/.test(rel) ? "home" : /^nong-trai\//.test(rel) ? "farm" : "other");
  var TOP = true;
  /* chỉ coi là "trang con" khi nằm trong khung của chính web này (bản đồ mở bài); khung lạ (xem thử trên Claude) vẫn là trang chính */
  try { TOP = window.top === window || !(window.parent && window.parent.LC); } catch (e) { TOP = true; }
  var SESSION = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  var HUBKEY = { "warm-up": "warm-up", "vocab-bai-1": "vocab-1", "vocab-bai-2": "vocab-2", "story": "story", "practice": "practice", "show-and-tell": "sat", "long-tieng": "long-tieng" };

  /* ---------- lưu trên máy ---------- */
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  /* Hệ đăng nhập mới (đăng ký qua Google Form): xóa đăng nhập cũ còn lưu trên máy, một lần */
  (function () {
    try {
      if (localStorage.getItem("lt7-auth") === "2") return;
      ["lt7-user", "lt7-kids", "lt7-queue"].forEach(function (k) { localStorage.removeItem(k); });
      localStorage.setItem("lt7-auth", "2");
    } catch (e) {}
  })();
  function user() { return get("lt7-user", null); }
  function doneKey(n) { var u = user(); return "lt7-unit" + n + "-done" + (u ? ":" + u.id : ""); }

  var VF = "àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ";
  var VT = "aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd";
  function slug(s) {
    s = String(s || "").toLowerCase(); var o = "";
    for (var i = 0; i < s.length; i++) { var k = VF.indexOf(s[i]); o += k >= 0 ? VT[k] : s[i]; }
    return o.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function phone(p) {
    var d = String(p || "").replace(/\D/g, "");
    if (d.indexOf("84") === 0 && d.length === 11) d = "0" + d.slice(2);
    return d;
  }

  /* ---------- gửi về máy chủ ---------- */
  function post(body, ms) {
    if (!API) return Promise.reject(new Error("no-api"));
    var s = JSON.stringify(body), ctl = window.AbortController ? new AbortController() : null;
    var to = ctl && ms ? setTimeout(function () { ctl.abort(); }, ms) : 0;
    return fetch(API, { method: "POST", body: s, keepalive: s.length < 60000, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .finally(function () { clearTimeout(to); });
  }
  var pending = [], flushT = 0;
  function takeAll() { var b = get("lt7-queue", []).concat(pending); pending = []; set("lt7-queue", []); return b; }
  function requeue(b) { set("lt7-queue", get("lt7-queue", []).concat(b).slice(-600)); }
  function flush() {
    clearTimeout(flushT);
    var b = takeAll(); if (!b.length) return;
    if (!API) { requeue(b); return; }
    post({ action: "log", events: b }, 20000)
      .then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || "fail"); })
      .catch(function () { requeue(b); });
  }
  function beaconFlush() {
    var b = takeAll(); if (!b.length) return;
    var ok = false;
    if (API && navigator.sendBeacon) {
      try { ok = navigator.sendBeacon(API, new Blob([JSON.stringify({ action: "log", events: b })], { type: "text/plain;charset=UTF-8" })); } catch (e) {}
    }
    if (!ok) requeue(b);
  }
  function ev(type, extra) {
    if (MODE !== "kid") return;
    var u = user(); if (!u) return;
    var e = { t: Date.now(), id: u.id, name: u.name, unit: UNIT, sec: SEC, type: type, session: SESSION };
    for (var k in extra) if (extra[k] !== undefined && extra[k] !== null) e[k] = extra[k];
    pending.push(e);
    clearTimeout(flushT); flushT = setTimeout(flush, 900);
  }

  /* ---------- tên trò đang chơi (trang Practice) ---------- */
  function gameName() {
    try {
      /* global CUR, GAMES */
      if (typeof CUR !== "undefined" && CUR && CUR !== "home" && typeof GAMES !== "undefined") {
        for (var i = 0; i < GAMES.length; i++) if (GAMES[i].id === CUR) return GAMES[i].name;
        return String(CUR);
      }
    } catch (e) {}
    return "";
  }

  /* ---------- sổ sao của bé (cho Nông trại) ----------
     Mỗi trò chỉ tính lượt cao nhất trong ngày: d[ngày][unit|mục|trò] = điểm.
     Video Show and Tell: sat[unit] = ngày đầu tiên nộp (5 sao, 1 lần / Unit). */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function day(t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function starKey(u) { return "lt7-stars:" + (u ? u.id : ""); }
  function ledger() { var u = user(); var L = u ? get(starKey(u), null) : null; return L && L.d ? L : { d: {}, sat: {} }; }
  function addScore(game, score) {
    var u = user(); if (!u || MODE !== "kid") return;
    var L = ledger(), k = UNIT + "|" + SEC + "|" + String(game).slice(0, 80), dd = day();
    var t = L.d[dd] || (L.d[dd] = {});
    if (!(t[k] >= score)) t[k] = score;
    set(starKey(u), L);
  }
  /* ---------- sao cô giáo tặng: hiện thông báo một lần cho mỗi lượt tặng ----------
     L.g[mã] = [ngày, số sao, lời khen] (từ máy chủ, trong sổ sao của Nông trại) */
  function giftNotice(L) {
    var u = user(); if (!u || !L || !L.g || !document.body) return;
    var key = "lt7-giftseen:" + u.id, seen = get(key, null), fresh = [], first = !seen;
    seen = seen || {};
    Object.keys(L.g).forEach(function (k) { if (!seen[k]) { fresh.push(L.g[k]); seen[k] = 1; } });
    set(key, seen);
    if (!fresh.length || document.getElementById("lc-gift")) return;
    var n = 0, whys = [];
    fresh.forEach(function (g) { n += Number(g[1]) || 0; if (g[2] && whys.indexOf(g[2]) < 0) whys.push(g[2]); });
    if (n <= 0) return;
    var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
    var ov = document.createElement("div"); ov.id = "lc-gift";
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Cô giáo tặng sao");
    ov.style.cssText = "position:fixed;inset:0;z-index:2147482990;display:grid;place-items:center;padding:16px;background:rgba(47,36,27,.45);font-family:'Nunito',system-ui,sans-serif;-webkit-tap-highlight-color:transparent";
    ov.innerHTML =
      '<div style="width:min(420px,100%);background:#FFFDF6;border:3px solid #FFC94A;border-radius:28px;box-shadow:0 8px 0 #E9B23A;padding:22px 20px 20px;display:grid;gap:12px;text-align:center;color:#3D2F24">' +
      '<div aria-hidden="true" style="font-size:64px;line-height:1;animation:lcgift 1.2s ease-in-out infinite alternate">⭐</div>' +
      '<h2 style="margin:0;font-family:\'Baloo 2\',\'Nunito\',system-ui,sans-serif;font-weight:800;font-size:28px;line-height:1.1">Cô giáo tặng con ' + n + ' sao!</h2>' +
      (whys.length ? '<div style="display:grid;gap:6px">' + whys.slice(0, 3).map(function (w) {
        return '<p style="margin:0;background:#FFF1C4;border-radius:16px;padding:10px 12px;font-weight:800;font-size:17px">“' + esc(w) + '”</p>'; }).join("") + "</div>" : "") +
      '<p style="margin:0;color:#7A6553;font-weight:700;font-size:14px">Sao đã vào ví ở Nông trại. Con dùng để mua hạt giống, thú cưng nhé!</p>' +
      '<button type="button" style="font:inherit;font-family:\'Baloo 2\',\'Nunito\',system-ui,sans-serif;font-weight:800;font-size:22px;min-height:56px;border:0;border-radius:999px;background:#4F9A55;color:#fff;box-shadow:0 5px 0 #356b3a;cursor:pointer">Con cảm ơn cô!</button></div>' +
      "<style>@keyframes lcgift{from{transform:scale(1) rotate(-8deg)}to{transform:scale(1.15) rotate(8deg)}}@media (prefers-reduced-motion:reduce){#lc-gift *{animation:none!important}}</style>";
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.querySelector("button").onclick = close;
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    try { ov.querySelector("button").focus(); } catch (e) {}
    cheer();
  }
  function addSat() {
    var u = user(); if (!u || MODE !== "kid" || !UNIT) return;
    if (SEC !== "show-and-tell" && SEC !== "practice") return;
    var L = ledger(); if (!L.sat[UNIT]) { L.sat[UNIT] = day(); set(starKey(u), L); }
  }


  /* ---------- vỗ tay + pháo hoa 2 giây khi bé chơi xong một trò ---------- */
  var cheering = false, actx = null;
  function applause(ms) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      actx = actx || new AC(); if (actx.state === "suspended") actx.resume();
      var sr = actx.sampleRate, len = Math.floor(sr * 0.09), buf = actx.createBuffer(1, len, sr), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      var t0 = actx.currentTime + 0.02, n = Math.floor(ms / 1000 * 38);
      for (var c = 0; c < n; c++) {
        var at = t0 + Math.random() * (ms / 1000 - 0.15), src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
        src.buffer = buf; src.playbackRate.value = 0.8 + Math.random() * 0.7;
        f.type = "bandpass"; f.frequency.value = 1200 + Math.random() * 2400; f.Q.value = 0.7;
        var fade = Math.min(1, Math.min(at - t0 + 0.25, t0 + ms / 1000 - at) / 0.4);
        g.gain.value = (0.35 + Math.random() * 0.5) * Math.max(0.15, fade);
        src.connect(f); f.connect(g); g.connect(actx.destination); src.start(at);
      }
    } catch (e) {}
  }
  function fireworks(ms) {
    var cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000";
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
    var x = cv.getContext("2d"); x.scale(dpr, dpr);
    var COL = ["#FFD84D", "#FF6B6B", "#4DD6A5", "#5AB8FF", "#FF9F43", "#C58BFF", "#FFFFFF"], parts = [], bursts = 0, start = performance.now();
    function burst() {
      var cx = W * (0.15 + Math.random() * 0.7), cy = H * (0.15 + Math.random() * 0.4), col = COL[Math.floor(Math.random() * COL.length)], n = 44;
      for (var i = 0; i < n; i++) {
        var a = Math.PI * 2 * i / n + Math.random() * 0.2, v = 90 + Math.random() * 150;
        parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: Math.random() < 0.25 ? "#fff" : col, life: 0.9 + Math.random() * 0.4, age: 0 });
      }
    }
    var times = [0, 250, 550, 850, 1150], prev = start;
    (function frame(now) {
      var dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      var el = now - start;
      while (bursts < times.length && el >= times[bursts]) { burst(); bursts++; }
      x.clearRect(0, 0, W, H);
      for (var i = parts.length - 1; i >= 0; i--) {
        var p = parts[i]; p.age += dt;
        if (p.age >= p.life) { parts.splice(i, 1); continue; }
        p.vy += 160 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt;
        x.globalAlpha = Math.max(0, 1 - p.age / p.life); x.fillStyle = p.c;
        x.fillRect(Math.round(p.x) - 3, Math.round(p.y) - 3, 6, 6);
      }
      x.globalAlpha = 1;
      if (el < ms) requestAnimationFrame(frame); else cv.remove();
    })(start);
  }
  function cheer() {
    if (cheering || !document.body) return;
    cheering = true; setTimeout(function () { cheering = false; }, 2100);
    applause(2000); fireworks(2000);
  }

  var last = {};
  var LC = window.LC = {
    api: API, root: ROOT, unit: UNIT, section: SEC, page: PAGE,
    user: user, doneKey: doneKey, gameName: gameName, post: post, slug: slug, phone: phone,
    /* gọi khi bé chơi xong một trò */
    score: function (game, score, total, note) {
      game = String(game || gameName() || "Trò chơi");
      var k = game + "|" + score + "|" + total, now = Date.now();
      if (last[k] && now - last[k] < 3000) return;
      last[k] = now;
      ev("score", { game: game, score: Number(score) || 0, total: Number(total) || 0, note: note || undefined });
      addScore(game, Number(score) || 0);
      cheer();
    },
    record: function (kind, secs, game) {
      ev(kind === "audio" ? "audio" : "video", { secs: secs, game: game });
      if (kind !== "audio") addSat();
      /* Lồng tiếng (truyện): quay xong từ 5 giây trở lên thì tính là xong trò, gửi như điểm 0 sao để máy chủ cũng nhớ */
      if (kind !== "audio" && SEC === "story" && secs >= 5) LC.score("Lồng tiếng", 0, 0, "Quay " + secs + " giây");
    },
    cheer: cheer, log: ev, flush: flush, day: day, ledger: ledger, starKey: starKey, get: get, set: set, giftNotice: giftNotice,
    /* gói học liệu 49k: mở theo số điện thoại phụ huynh (anh chị em dùng chung) */
    hasPkg: function () { var k = pkgKey(); return !!k && get(k, false) === true; },
    unlock: function (code) {
      code = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      var u = user();
      if (!u) return Promise.reject({ show: "Bố mẹ đăng nhập cho bé trước nhé." });
      if (!code) return Promise.reject({ show: "Bố mẹ nhập mã mở khoá nhé." });
      if (!API) {   /* bản thử chưa nối Sheet */
        if (code === "CES49K") { set(pkgKey(), true); return Promise.resolve(true); }
        return Promise.reject({ show: "Mã chưa đúng. Bản thử dùng mã CES49K." });
      }
      return post({ action: "unlock", id: u.id, code: code }, 12000).then(function (j) {
        if (j && j.ok) { set(pkgKey(), true); return true; }
        throw { show: (j && j.error) || "Mã chưa đúng, bố mẹ kiểm tra lại nhé." };
      }, function () { throw { show: "Chưa kết nối được mạng, bố mẹ thử lại nhé." }; });
    },
    login: function () { showLogin(true); },
    /* đăng ký tham gia ngay trên web: { kid, age, parent, phone, pkg } → tạo tài khoản và đăng nhập luôn */
    register: function (f) {
      var n = String(f.kid || "").replace(/\s+/g, " ").trim(), p = phone(f.phone);
      if (!n) return Promise.reject({ show: "Bố mẹ điền tên của con nhé.", field: "kid" });
      if (!f.age) return Promise.reject({ show: "Bố mẹ chọn độ tuổi của con nhé.", field: "age" });
      if (!String(f.parent || "").trim()) return Promise.reject({ show: "Bố mẹ điền tên phụ huynh nhé.", field: "parent" });
      if (p.length !== 10 || p.charAt(0) !== "0") return Promise.reject({ show: "Số điện thoại gồm 10 số, bắt đầu bằng số 0. Bố mẹ kiểm tra lại nhé.", field: "phone" });
      var body = { action: "register", name: n, age: String(f.age), parent: String(f.parent).replace(/\s+/g, " ").trim(), phone: p, pkg: !!f.pkg };
      if (!API) { var u0 = { id: "thu-" + p + "-" + slug(n), name: n, phone: p, age: body.age, thu: true }; saveKid(u0); return Promise.resolve(u0); }  /* chưa nối Sheet: lưu trên máy */
      return post(body, 15000).then(function (j) {
        if (j && j.ok && j.student) { if (!j.student.age) j.student.age = body.age; saveKid(j.student); if (j.student.pkg) set("lt-pkg:" + j.student.phone, true); return j.student; }
        throw { show: (j && j.error) || "Chưa đăng ký được, bố mẹ thử lại nhé." };
      }, function () { throw { show: "Chưa kết nối được mạng, bố mẹ kiểm tra rồi thử lại nhé." }; });
    }
  };
  if (MODE !== "kid") return;

  /* ---------- thời gian học ---------- */
  var shown = document.visibilityState === "visible" ? Date.now() : 0, acc = 0;
  function hide() {
    if (shown) { acc += Date.now() - shown; shown = 0; }
    var s = Math.round(acc / 1000);
    if (s >= 3 && PAGE === "lesson") { acc = 0; ev("time", { secs: Math.min(s, 7200) }); }
    beaconFlush();
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") { if (!shown) shown = Date.now(); flush(); }
    else hide();
  });
  window.addEventListener("pagehide", function () { hide(); shown = Date.now(); });
  window.addEventListener("online", flush);

  /* ---------- quay video / ghi âm ---------- */
  if (window.MediaRecorder && window.Reflect && PAGE === "lesson") {
    try {
      var Base = window.MediaRecorder;
      var Wrap = function (stream, opts) {
        var r = Reflect.construct(Base, arguments, new.target || Wrap), t0 = 0;
        r.addEventListener("start", function () { t0 = Date.now(); });
        r.addEventListener("stop", function () {
          if (!t0) return;
          var s = Math.round((Date.now() - t0) / 1000); t0 = 0;
          if (s < 2) return;
          var vid = false; try { vid = stream.getVideoTracks().length > 0; } catch (e) {}
          var g = gameName() || (SEC === "story" ? (vid ? "Lồng tiếng" : "Ghi âm đọc truyện") : SEC === "show-and-tell" ? "Show and Tell" : (vid ? "Quay video" : "Ghi âm"));
          LC.record(vid ? "video" : "audio", s, g);
        });
        return r;
      };
      Wrap.prototype = Base.prototype;
      Object.setPrototypeOf(Wrap, Base);
      window.MediaRecorder = Wrap;
    } catch (e) {}
  }

  /* Show and Tell nằm trong Practice (Unit 2, 9–12): ghi lại khi bé vào mục này */
  document.addEventListener("DOMContentLoaded", function () {
    if (PAGE !== "lesson" || typeof window.newGame !== "function") return;
    var orig = window.newGame;
    window.newGame = function (name) {
      var r = orig.apply(this, arguments);
      if (name === "p1" || name === "names") setTimeout(function () { ev("game", { game: gameName() || name }); }, 0);
      return r;
    };
  });

  /* ---------- đồng bộ dấu "đã học" của bé từ máy chủ ---------- */
  function pkgKey() { var u = user(); if (!u) return ""; var p = u.phone || String(u.id).replace(/^thu-/, "").split("-")[0]; return p ? "lt-pkg:" + p : ""; }
  function syncPkg() {
    var u = user(); if (!API || !u) return;
    fetch(API + "?action=pkg&id=" + encodeURIComponent(u.id)).then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok && j.pkg) set(pkgKey(), true); }).catch(function () {});
  }
  function syncProgress() {
    var u = user(); if (!API || !u) return;
    fetch(API + "?action=progress&id=" + encodeURIComponent(u.id))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok || !j.progress) return;
        Object.keys(j.progress).forEach(function (n) {
          var key = doneKey(n), d = get(key, {}) || {};
          j.progress[n].forEach(function (s) { if (HUBKEY[s]) d[HUBKEY[s]] = true; });
          set(key, d);
        });
        window.dispatchEvent(new CustomEvent("lc-progress"));
      }).catch(function () {});
  }

  /* ---------- màn đăng nhập ---------- */
  var CSS = "" +
    ".lc-ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:16px;overflow:auto;" +
    "background:rgba(255,247,232,.97);font-family:'Nunito',system-ui,-apple-system,'Segoe UI',sans-serif;color:#3D2F24;-webkit-tap-highlight-color:transparent}" +
    "@media (prefers-color-scheme:dark){.lc-ov{background:rgba(35,29,24,.97)}}" +
    ".lc-card{width:min(440px,100%);background:#fff;border:3px solid #EAD7B8;border-radius:28px;box-shadow:0 8px 0 #EAD7B8;padding:22px 20px 20px;display:grid;gap:14px;text-align:center}" +
    ".lc-card img{width:92px;height:auto;justify-self:center;margin-top:-4px}" +
    ".lc-card h2{margin:0;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:800;font-size:28px;line-height:1.05}" +
    ".lc-card p{margin:0;color:#7A6553;font-weight:700;font-size:14px}" +
    ".lc-card label{display:grid;gap:6px;text-align:left;font-weight:800;font-size:15px}" +
    ".lc-card input{font:inherit;font-size:20px;font-weight:700;padding:12px 14px;border:3px solid #EAD7B8;border-radius:16px;background:#FFFDF8;color:#3D2F24;width:100%;box-sizing:border-box}" +
    ".lc-card input:focus{outline:none;border-color:#4F9A55}" +
    ".lc-go{font:inherit;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:800;font-size:22px;min-height:56px;border:0;border-radius:999px;background:#4F9A55;color:#fff;box-shadow:0 5px 0 #356b3a;cursor:pointer}" +
    ".lc-go:active{transform:translateY(3px);box-shadow:0 2px 0 #356b3a}.lc-go[disabled]{opacity:.6}" +
    ".lc-err{color:#C2412D;font-weight:800;font-size:14px;min-height:1em}" +
    ".lc-kids{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}" +
    ".lc-kid{font:inherit;font-weight:800;font-size:17px;padding:8px 16px;border-radius:999px;border:3px solid #FFC94A;background:#FFF6DA;color:#3A2A00;cursor:pointer}" +
    ".lc-kid.on{background:#FFC94A}" +
    ".lc-sep{font-size:13px;font-weight:800;color:#7A6553;text-transform:uppercase;letter-spacing:.06em}" +
    ".lc-x{justify-self:end;margin:-8px -6px -18px 0;font:inherit;font-weight:800;font-size:15px;border:2px solid #EAD7B8;background:#fff;border-radius:999px;padding:4px 12px;cursor:pointer;color:#7A6553}" +
    ".lc-out{font:inherit;font-weight:800;font-size:13px;border:0;background:none;color:#7A6553;text-decoration:underline;cursor:pointer}" +
    ".lc-reg{margin:0;font-weight:800;font-size:15px;color:#3D2F24}.lc-reg a{color:#2a78d6;text-decoration:underline;text-underline-offset:3px}" +
    ".lc-pw{position:relative}.lc-pw input{padding-right:84px}" +
    ".lc-eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);font:inherit;font-weight:800;font-size:13px;border:2px solid #EAD7B8;background:#fff;color:#7A6553;border-radius:999px;padding:6px 10px;cursor:pointer;min-height:36px}" +
    ".lc-chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px 0 8px;border-radius:999px;background:#FFF6DA;border:2px solid #FFC94A;" +
    "font:inherit;font-weight:800;font-size:15px;color:#3A2A00;cursor:pointer;max-width:60vw}" +
    ".lc-chip b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lc-chip small{font-size:12px;opacity:.75;white-space:nowrap}" +
    ".lc-chip i{width:30px;height:30px;border-radius:50%;background:#4F9A55;color:#fff;display:grid;place-items:center;font-style:normal;font-size:15px}" +
    ".lc-chip{box-shadow:0 3px 0 #EAD7B8}" +
    ".lc-new{display:grid;gap:2px;padding:12px 14px;border-radius:20px;background:#FFF6DA;border:3px solid #FFC94A;box-shadow:0 4px 0 #E8B53A;color:#3A2A00;text-decoration:none;font-weight:800;font-size:15px}" +
    ".lc-new b{font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-size:22px;color:#C2410C}" +
    "[hidden]{display:none!important}";

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var styled = false;
  function style() { if (styled) return; styled = true; var s = el("style"); s.textContent = CSS; document.head.appendChild(s); }

  function saveKid(u) {
    var kids = get("lt7-kids", []).filter(function (k) { return k.id !== u.id; });
    kids.unshift(u); set("lt7-kids", kids.slice(0, 8)); set("lt7-user", u);
  }
  function afterLogin(prev) {
    var u = user();
    if (PAGE === "home" || PAGE === "hub" || PAGE === "farm" || (prev && prev.id !== u.id)) { location.reload(); return; }
    ev("open", { game: document.title.slice(0, 80) });
    flush();
  }

  function showLogin(canClose) {
    style();
    var prev = user(), kids = get("lt7-kids", []), formUrl = ROOT + "dang-ky/";
    var ov = el("div", "lc-ov");
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Đăng nhập");
    var c = el("form", "lc-card");
    c.innerHTML =
      (canClose ? '<button type="button" class="lc-x" data-x>Đóng ✕</button>' : "") +
      '<img src="' + ROOT + 'assets/nv/huou_huou1_a.webp" alt="" style="width:80px">' +
      "<h2>Chào con! 你好！Hello!</h2>" +
      (kids.length ? '<span class="lc-sep">Bé nào đang học?</span><div class="lt7-kids">' +
        kids.map(function (k, i) { return '<button type="button" class="lc-kid' + (prev && prev.id === k.id ? " on" : "") + '" data-i="' + i + '">' + esc(k.name) + "</button>"; }).join("") +
        '</div><span class="lc-sep">Hoặc đăng nhập bé khác</span>' : '<a class="lc-new" href="' + esc(formUrl) + '">Lần đầu tham gia? <b>Đăng ký cho con ▶</b></a><span class="lc-sep">Đã đăng ký thì đăng nhập</span>') +
      '<label>Tên của con<input name="n" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Minh An"><span class="lc-hint" style="display:block;font-weight:700;font-size:13px;line-height:1.4;color:#7a6652;margin-top:4px">Đúng tên của con lúc đăng ký. Có dấu hay không dấu, viết liền hay cách đều được.</span></label>' +
      '<label>Mật khẩu (số điện thoại bố hoặc mẹ)<span class="lc-pw"><input name="p" type="password" inputmode="numeric" autocomplete="current-password" maxlength="15" placeholder="09xx xxx xxx"><button type="button" class="lc-eye" data-eye>Hiện</button></span></label>' +
      '<div class="lc-err" aria-live="polite"></div>' +
      '<button class="lc-go" type="submit">Vào học ▶</button>' +
      '<p class="lc-reg" data-reg>Chưa đăng ký thử thách? <a href="' + esc(formUrl) + '">Đăng ký tham gia tại đây</a></p>' +
      (prev ? '<button type="button" class="lc-out" data-out>Đăng xuất bé ' + esc(prev.name) + "</button>" : "");
    ov.appendChild(c);
    document.body.appendChild(ov);
    var err = c.querySelector(".lc-err"), btn = c.querySelector(".lc-go"), reg = c.querySelector("[data-reg]");
    function showReg() { reg.hidden = false; }
    function close() { ov.remove(); }
    c.addEventListener("click", function (e) {
      var k = e.target.closest("[data-i]");
      if (k) { saveKid(kids[+k.dataset.i]); close(); afterLogin(prev); return; }
      if (e.target.closest("[data-x]")) { close(); return; }
      if (e.target.closest("[data-eye]")) {
        var b = e.target.closest("[data-eye]"), show = c.p.type === "password";
        c.p.type = show ? "text" : "password"; b.textContent = show ? "Ẩn" : "Hiện"; return;
      }
      if (e.target.closest("[data-out]")) { try { localStorage.removeItem("lt7-user"); } catch (x) {} location.reload(); }
    });
    c.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = c.n.value.replace(/\s+/g, " ").trim(), p = phone(c.p.value);
      if (!n) { err.textContent = "Bố mẹ nhập tên đăng nhập của bé nhé."; c.n.focus(); return; }
      if (p.length < 9 || p.length > 11) { err.textContent = "Mật khẩu là số điện thoại, bố mẹ kiểm tra lại nhé."; c.p.focus(); return; }
      if (!API) { saveKid({ id: "thu-" + p + "-" + slug(n), name: n, phone: p, thu: true }); close(); afterLogin(prev); return; }  /* chưa nối Sheet: dùng thử, chỉ lưu trên máy này */
      err.textContent = ""; btn.disabled = true; btn.textContent = "Đang vào…";
      post({ action: "login", name: n, phone: p }, 12000)
        .then(function (j) {
          if (j && j.ok && j.student) return j.student;
          if (j && j.form) showReg(j.form);
          throw { show: (j && j.error) || "Chưa đăng nhập được, bố mẹ thử lại nhé." };
        })
        .catch(function (x) { if (x && x.show) throw x; throw { show: "Chưa kết nối được mạng, bố mẹ kiểm tra rồi thử lại nhé." }; })
        .then(function (u) { saveKid(u); if (u.pkg && u.phone) set("lt-pkg:" + u.phone, true); close(); afterLogin(prev); })
        .catch(function (x) { err.textContent = x.show; btn.disabled = false; btn.textContent = "Vào học ▶"; });
    });
    setTimeout(function () { if (!kids.length) c.n.focus(); }, 50);
  }

  function chip() {
    var u = user(); if (!u) return;
    style();
    var b = el("button", "lc-chip", "<i>🌱</i><b>" + esc(u.name) + "</b><small>Đổi bé</small>");
    b.type = "button"; b.title = "Đổi bé đang học";
    b.addEventListener("click", function () { showLogin(true); });
    var a = el("a", "lc-chip", "<i>⭐</i><b>Tiến độ của bé</b>");
    a.href = ROOT + "tien-do/"; a.style.textDecoration = "none";
    var nav = document.querySelector(".topnav");
    if (nav && PAGE === "hub") { var pn = nav.querySelector(".pn"); var w = el("div"); w.style.cssText = "display:flex;gap:8px;flex-wrap:wrap"; w.appendChild(b); w.appendChild(a); nav.insertBefore(w, pn || null); }
    else { var w2 = el("div"); w2.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;max-width:1040px;margin:0 auto;padding:12px 16px 0"; w2.appendChild(a); w2.appendChild(b); var mw = document.querySelector("main"); if (mw) mw.parentNode.insertBefore(w2, mw); else document.body.insertBefore(w2, document.body.firstChild); }
  }

  function boot() {
    if (!TOP) { if (PAGE === "lesson" && user()) ev("open", { game: document.title.slice(0, 80) }); return; }
    if (!user()) { if (!NOLOGIN) showLogin(false); return; }
    if (PAGE === "home" || PAGE === "hub") { if (!NOCHIP) chip(); syncProgress(); syncPkg(); }
    if (PAGE === "lesson") ev("open", { game: document.title.slice(0, 80) });
    flush();
  }
  if (document.body) boot(); else document.addEventListener("DOMContentLoaded", boot);
})();
