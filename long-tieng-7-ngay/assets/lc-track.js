/* Lồng tiếng Anh – Trung (CES), khung từ Lingo Cub · Little Seed — đăng nhập của bé + ghi tiến độ, điểm về Google Sheet.
   Trang nào cũng nạp tệp này. Chỉ cần sửa một dòng API bên dưới. */
(function () {
  "use strict";

  // ▼▼▼ Dán link Ứng dụng web của Apps Script (kết thúc bằng /exec) vào giữa hai dấu ngoặc kép ▼▼▼
  var API = "https://script.google.com/macros/s/AKfycbygRjzqol_-Xtq-SOZm2wPvdLmVYQjA6SWLN-Pe9A6T-shmzjgNgJNuz6e-_cHcgcv0/exec";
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

  /* ---------- gửi video con quay lên Drive của dự án ----------
     Máy chủ mở một phiên tải lên (vidStart), rồi web gửi từng mảnh ~3 MB (vidPut). Lỗi mạng giữa chừng: hỏi lại máy chủ đã nhận tới đâu rồi gửi tiếp.
     LC.sendVideo(blob, {fileName, onProgress(0..1)}) → Promise; lỗi có dạng {show: "login" | "noapi" | "<thông báo>"}. */
  function readB64(part) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result).split(",")[1] || ""); };
      r.onerror = function () { rej(new Error("read")); };
      r.readAsDataURL(part);
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function sendVideo(blob, opt) {
    opt = opt || {};
    var u = user(), total = blob && blob.size, prog = opt.onProgress || function () {};
    if (!u) return Promise.reject({ show: "login" });
    if (!API) return Promise.reject({ show: "noapi" });
    if (!total) return Promise.reject({ show: "Video rỗng." });
    var mime = String(blob.type || "video/webm").split(";")[0];
    return post({ action: "vidStart", id: u.id, filename: opt.fileName || "", mime: mime, size: total }, 45000).then(function (j) {
      if (!j || !j.ok || !j.up) throw { show: (j && j.error) || "Máy chủ chưa nhận video." };
      var up = j.up, chunk = j.chunk || 3145728, off = 0;
      function sendChunk() {
        var end = Math.min(off + chunk, total);
        return readB64(blob.slice(off, end)).then(function (data) {
          return post({ action: "vidPut", up: up, start: off, total: total, mime: mime, data: data }, 90000);
        }).then(function (r) {
          if (!r || !r.ok) throw new Error((r && r.error) || "put");
          r.end = end;
          return r;
        });
      }
      function put(tries) {
        return sendChunk().then(function (r) {
          if (r.done) { prog(1); return r; }
          off = Number(r.next) > 0 ? Math.min(Number(r.next), total) : r.end;
          prog(off / total);
          return put(0);
        }, function (err) {
          if (tries >= 3) throw { show: (err && err.message) || "Mạng chưa ổn định." };
          return wait(1500 * (tries + 1)).then(function () {
            return post({ action: "vidPut", up: up, total: total, probe: 1 }, 30000).then(function (r) {
              if (r && r.ok) { if (r.done) { prog(1); return r; } off = Number(r.next) || 0; }
              return put(tries + 1);
            }, function () { return put(tries + 1); });
          });
        });
      }
      return put(0);
    });
  }

  var last = {};
  var LC = window.LC = {
    api: API, root: ROOT, unit: UNIT, section: SEC, page: PAGE,
    user: user, doneKey: doneKey, gameName: gameName, post: post, slug: slug, phone: phone, sendVideo: sendVideo,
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
        return Promise.reject({ show: "Mã chưa đúng, bố mẹ kiểm tra lại nhé." });
      }
      return post({ action: "unlock", id: u.id, code: code }, 12000).then(function (j) {
        if (j && j.ok) { set(pkgKey(), true); return true; }
        throw { show: (j && j.error) || "Mã chưa đúng, bố mẹ kiểm tra lại nhé." };
      }, function () { throw { show: "Chưa kết nối được mạng, bố mẹ thử lại nhé." }; });
    },
    /* gói 49K mở bằng ô tick "Kích hoạt học liệu" trong file Mùa 3: hỏi lại máy chủ xem CES đã tick chưa */
    checkPkg: function () {
      var u = user();
      if (!u) return Promise.reject({ show: "Bố mẹ đăng nhập cho bé trước nhé." });
      if (!API) return Promise.reject({ show: "Web chưa nối máy chủ, bố mẹ nhắn CES qua Zalo nhé." });
      return fetch(API + "?action=pkg&id=" + encodeURIComponent(u.id)).then(function (r) { return r.json(); }, function () { throw { show: "Chưa kết nối được mạng, bố mẹ thử lại nhé." }; })
        .then(function (j) { if (j && j.ok && j.pkg) { set(pkgKey(), true); return true; } throw { show: "CES chưa xác nhận chuyển khoản. Khi CES báo qua Zalo, bố mẹ bấm lại nút này nhé." }; });
    },
    login: function () { showLogin(true); },
    signup: function () { showLogin(true, "reg"); },
    /* đăng ký tham gia ngay trên web: { kid, age, parent, phone, pkg } → tạo tài khoản và đăng nhập luôn */
    register: function (f) {
      var n = String(f.kid || "").replace(/\s+/g, " ").trim(), p = phone(f.phone);
      if (!n) return Promise.reject({ show: "Bố mẹ điền tên của con nhé.", field: "kid" });
      if (!f.age) return Promise.reject({ show: "Bố mẹ chọn độ tuổi của con nhé.", field: "age" });
      if (!f.en) return Promise.reject({ show: "Bố mẹ chọn trình độ tiếng Anh của con nhé.", field: "en" });
      if (!f.zh) return Promise.reject({ show: "Bố mẹ chọn trình độ tiếng Trung của con nhé.", field: "zh" });
      if (!f.days) return Promise.reject({ show: "Bố mẹ chọn số ngày muốn con tham gia nhé.", field: "days" });
      if (!String(f.parent || "").trim()) return Promise.reject({ show: "Bố mẹ điền tên phụ huynh nhé.", field: "parent" });
      if (p.length !== 10 || p.charAt(0) !== "0") return Promise.reject({ show: "Số điện thoại gồm 10 số, bắt đầu bằng số 0. Bố mẹ kiểm tra lại nhé.", field: "phone" });
      var body = { action: "register", name: n, age: String(f.age), en: String(f.en), zh: String(f.zh), days: String(f.days), parent: String(f.parent).replace(/\s+/g, " ").trim(), phone: p, pkg: !!f.pkg };
      if (!API) { var u0 = { id: "thu-" + p + "-" + slug(n), name: n, phone: p, age: body.age, thu: true, reg: { age: body.age, en: body.en, zh: body.zh, days: body.days, parent: body.parent, pkg: body.pkg } }; saveKid(u0); return Promise.resolve(u0); }  /* chưa nối Sheet: lưu trên máy */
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
    ".lc-card.wide{width:min(560px,100%);text-align:left}.lc-card.wide h2,.lc-card.wide>p,.lc-card.wide>img{text-align:center;justify-self:center}" +
    ".lc-card select{font:inherit;font-size:17px;font-weight:700;padding:12px 40px 12px 14px;border:3px solid #EAD7B8;border-radius:16px;background:#FFFDF8;color:#3D2F24;width:100%;box-sizing:border-box;-webkit-appearance:none;appearance:none;" +
    "background-image:linear-gradient(45deg,transparent 50%,#3D2F24 50%),linear-gradient(135deg,#3D2F24 50%,transparent 50%);background-position:calc(100% - 22px) 52%,calc(100% - 15px) 52%;background-size:7px 7px;background-repeat:no-repeat}" +
    ".lc-card select:focus{outline:none;border-color:#4F9A55}.lc-card .bad input,.lc-card .bad select{border-color:#C2412D}.lc-card .bad>span:first-child{color:#C2412D}" +
    ".lc-card input[type=radio]{width:22px;height:22px;padding:0;border:0;box-shadow:none;flex:none}" +
    ".lc-hint{display:block;font-weight:700;font-size:13px;line-height:1.4;color:#7a6652}" +
    ".lc-way{display:grid;grid-template-columns:48px 1fr;align-items:center;gap:12px;text-align:left;font:inherit;border:0;border-radius:22px;padding:14px 16px;cursor:pointer;color:#fff;min-height:76px}" +
    ".lc-way>span:first-child{font-size:28px;width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center}" +
    ".lc-way b{display:block;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-size:22px;line-height:1.1}.lc-way small{font-weight:700;font-size:14px;opacity:.95}" +
    ".lc-way.reg{background:#F08A24;box-shadow:0 5px 0 #B9600F}.lc-way.in{background:#4F9A55;box-shadow:0 5px 0 #356b3a}.lc-way:active{transform:translateY(3px)}" +
    ".lc-back{justify-self:start;font:inherit;font-weight:800;font-size:15px;border:0;background:none;color:#7A6553;cursor:pointer;padding:4px 0;margin:-6px 0 -10px}" +
    ".lc-intro{display:grid;gap:10px;text-align:center;justify-items:center;background:#FFF6E6;border-radius:22px;padding:16px 12px;min-width:0}" +
    ".lc-stage{background:#1F8A8A;color:#fff;font-weight:900;font-size:14px;border-radius:999px;padding:4px 14px}" +
    ".lc-kick{margin:4px 0 -8px!important;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:800;font-size:20px!important;color:#3D2F24!important}" +
    ".lc-big{font-size:38px!important;line-height:.95!important;color:#C8102E;letter-spacing:.01em}.lc-big span{font-size:28px}" +
    ".lc-badges{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}" +
    ".lc-h12{background:#1F8A8A;color:#fff;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:900;font-size:20px;border-radius:14px;padding:2px 14px}.lc-h12 em{font-style:normal;color:#FFD43B}" +
    ".lc-freeb{background:#C8102E;color:#FFD43B;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:900;font-size:18px;border-radius:999px;padding:2px 14px;display:grid;place-items:center}" +
    ".lc-lead{margin:0!important;font-size:15px!important;color:#3D2F24!important;font-weight:700}.lc-lead b{color:#C8102E}" +
    ".lc-pil{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}@media(max-width:480px){.lc-pil{grid-template-columns:1fr}}" +
    ".lc-pil div{background:#fff;border:3px solid;border-radius:16px;padding:10px;display:grid;gap:2px;text-align:left}.lc-pil i{font-style:normal;font-size:20px}" +
    ".lc-pil b{font-size:15px}.lc-pil span{font-size:13px;font-weight:700;color:#5c4a3e}" +
    ".lc-pil .r{border-color:#C8102E}.lc-pil .r b{color:#C8102E}.lc-pil .t{border-color:#1F8A8A}.lc-pil .t b{color:#1F8A8A}.lc-pil .o{border-color:#E8740C}.lc-pil .o b{color:#E8740C}" +
    ".lc-card>*{min-width:0}.lc-intro>*{max-width:100%}" +
    ".lc-road{display:flex;align-items:center;gap:4px;width:100%;justify-content:center;flex-wrap:wrap;row-gap:6px}" +
    ".lc-road span{white-space:nowrap;border:2px solid #E7C9B8;border-radius:999px;padding:2px 8px;font-weight:800;font-size:13px;background:#fff}" +
    ".lc-road span.on{background:#C8102E;border-color:#C8102E;color:#fff}.lc-road span.on small{color:#FFD43B;font-size:11px}" +
    ".lc-road i{flex:0 1 14px;min-width:6px;border-top:3px dotted #C8102E}" +
    ".lc-prize{font-size:13px;font-weight:700;color:#3D2F24;background:#fff;border-radius:14px;padding:8px 12px}" +
    ".lc-sec{margin:6px 0 -4px;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-size:20px;text-align:left}" +
    ".lc-buy{font:inherit;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:800;font-size:22px;min-height:58px;border:0;border-radius:999px;background:#E0482B;color:#fff;box-shadow:0 5px 0 #A3301B;cursor:pointer;animation:lcb 1.6s ease-in-out infinite}" +
    "@keyframes lcb{50%{transform:scale(1.03)}}@media(prefers-reduced-motion:reduce){.lc-buy{animation:none}}" +
    ".lc-note{font-size:13px!important;text-align:center}" +
    ".lc-offer{display:grid;gap:10px}.lc-of{position:relative;border-radius:20px;padding:14px 14px 12px;display:grid;gap:4px}" +
    ".lc-of b{font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-size:20px;line-height:1.15}.lc-of p{margin:0;font-size:14px;font-weight:700;color:#3D2F24}" +
    ".lc-of.free{background:#EAF7E6;border:3px solid #4F9A55}.lc-of.pack{background:#FFF1DE;border:3px solid #F08A24}" +
    ".lc-tag{justify-self:start;font-weight:900;font-size:13px;letter-spacing:.04em;padding:2px 10px;border-radius:999px;color:#fff;background:#4F9A55}.lc-of.pack .lc-tag{background:#E0482B}" +
    ".lc-deal{font-size:15px!important}.lc-deal b{font-family:inherit;font-size:inherit;color:#C2410C}" +
    ".lc-of ul{margin:4px 0 0;padding-left:20px;font-size:14px;font-weight:700}" +
    ".lc-q{display:grid;gap:8px;font-weight:800;font-size:15px}" +
    ".lc-chips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}@media(max-width:420px){.lc-chips{grid-template-columns:repeat(2,1fr)}}" +
    ".lc-chips label{display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border:3px solid #EAD7B8;border-radius:16px;background:#FFFDF8;cursor:pointer;font-size:17px;min-height:50px}" +
    ".lc-chips input{position:absolute;opacity:0;pointer-events:none}.lc-chips label:has(input:checked){border-color:#4F9A55;background:#EAF7E6}.lc-chips label:has(input:focus-visible){outline:3px solid #4F9A55}" +
    ".lc-choice{display:grid!important;grid-template-columns:26px 1fr;gap:10px;align-items:start;padding:12px;border:3px solid #EAD7B8;border-radius:16px;background:#FFFDF8;cursor:pointer}" +
    ".lc-choice input{width:22px;height:22px;margin:2px 0 0;accent-color:#4F9A55}.lc-choice b{display:block;font-size:16px}.lc-choice small{display:block;font-size:13px;color:#7A6553;font-weight:700}" +
    ".lc-choice:has(input:checked){border-color:#4F9A55;background:#EAF7E6}.lc-choice.hot b{color:#C2410C}" +
    ".lc-demo{font-size:13px!important;background:#FFF6DA;border-radius:12px;padding:8px 12px;text-align:left!important}" +
    ".lc-acct{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0;background:#FFFDF8;border:3px solid #EAD7B8;border-radius:16px;padding:12px 14px}.lc-acct dt{color:#7A6553;font-weight:700}.lc-acct dd{margin:0;font-weight:800}" +
    ".lc-pay{display:grid;gap:8px;justify-items:center;border:3px solid #F08A24;border-radius:20px;padding:14px;background:#FFFCF6}" +
    ".lc-pay-t{font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-size:19px;text-align:center}.lc-pay img{width:180px;height:180px;image-rendering:pixelated}.lc-pay small{color:#7A6553;font-weight:700;margin-top:-6px}" +
    ".lc-pay dl{margin:0;width:100%;display:grid;grid-template-columns:auto 1fr;gap:4px 12px}.lc-pay dt{color:#7A6553;font-weight:700}.lc-pay dd{margin:0;font-weight:800;overflow-wrap:anywhere}" +
    ".lc-pay ol{margin:0;padding-left:20px;width:100%;font-weight:700;font-size:14px}" +
    ".lc-cp{font:inherit;font-size:12px;font-weight:800;border:2px solid #EAD7B8;background:#fff;border-radius:999px;padding:2px 10px;margin-left:4px;cursor:pointer;min-height:30px}" +
    ".lc-zalo{display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;color:#fff;background:#0068FF;box-shadow:0 5px 0 #0047B3;border-radius:999px;padding:14px;font-family:'Baloo 2','Nunito',system-ui,sans-serif;font-weight:800;font-size:19px}" +
    /* hộp chào mừng nổi trên nền bản đồ hành trình (sau khi đăng ký) */
    ".lc-ov.lc-pop{background:rgba(46,34,56,.58);overscroll-behavior:contain;padding:64px 16px 24px}" +   /* không dùng backdrop-filter: nó làm nút ✕ (position:fixed) trôi theo khi cuộn */
    "@media (prefers-color-scheme:dark){.lc-ov.lc-pop{background:rgba(20,15,28,.66)}}" +
    ".lc-pop-x{position:fixed;top:max(12px,env(safe-area-inset-top));right:12px;z-index:2;font:inherit;font-weight:800;font-size:16px;min-height:44px;padding:0 16px;border:3px solid #EAD7B8;border-radius:999px;background:#fff;color:#3D2F24;box-shadow:0 4px 0 #EAD7B8;cursor:pointer}" +
    ".lc-pop-x:active{transform:translateY(2px);box-shadow:0 2px 0 #EAD7B8}" +
    ".lc-opt{margin:0!important;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;background:#FFF6DA;border:3px solid #FFC94A;border-radius:16px;padding:10px 12px;font-weight:800!important;font-size:14px!important;color:#3A2A00!important;text-align:left!important;justify-self:stretch!important}" +
    ".lc-opt b{background:#4F9A55;color:#fff;border-radius:999px;padding:2px 10px;font-size:13px;letter-spacing:.03em;white-space:nowrap}" +
    "[hidden]{display:none!important}";

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var styled = false;
  function style() { if (styled) return; styled = true; var s = el("style"); s.textContent = CSS; document.head.appendChild(s); }

  function saveKid(u) {
    /* bé từng học bản thử (mã "thu-…") rồi đăng ký / đăng nhập thật cùng tên + SĐT: mang sao, ngày đã xong theo */
    try {
      if (u && u.id && !/^thu-/.test(u.id)) {
        var suf = ":thu-" + u.id, ks = [];
        for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.slice(-suf.length) === suf) ks.push(k); }
        ks.forEach(function (k) { var nk = k.slice(0, -suf.length) + ":" + u.id; if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k)); localStorage.removeItem(k); });
      }
    } catch (e) {}
    var kids = get("lt7-kids", []).filter(function (k) { return k.id !== u.id; });
    kids.unshift(u); set("lt7-kids", kids.slice(0, 8)); set("lt7-user", u);
  }
  /* Bé vào học lúc web chưa nối Sheet (mã "thu-…"): khi đã có máy chủ, tự tạo/tìm tài khoản thật
     và chuyển sao, ngày đã xong, nông trại, câu trả lời sang mã mới. Học trước đó không mất. */
  function migrate() {
    var u = user(); if (!API || !u || !/^thu-/.test(u.id)) return;
    try { if (sessionStorage.getItem("lt7-mig") === u.id) return; sessionStorage.setItem("lt7-mig", u.id); } catch (e) {}
    var full = null; get("lt7-kids", []).forEach(function (k) { if (!full && k.id === u.id) full = k; });
    var r = (full && full.reg) || u.reg, req;
    if (r && r.parent) req = { action: "register", name: u.name, phone: u.phone, age: r.age, en: r.en || "", zh: r.zh || "", days: r.days || "", parent: r.parent, pkg: !!r.pkg };
    else req = { action: "login", name: u.name, phone: u.phone };
    post(req, 15000).then(function (j) {
      /* bé chỉ "đăng nhập thử", chưa từng đăng ký: mời bố mẹ đăng ký (sao, ngày đã xong vẫn giữ trên máy, đăng ký đúng tên + SĐT là về lại) */
      if (j && j.ok === false && req.action === "login") { try { localStorage.removeItem("lt7-user"); } catch (x) {} location.reload(); return; }
      if (!j || !j.ok || !j.student) return;
      var old = u.id, nu = j.student, suf = ":" + old, keys = [];
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.slice(-suf.length) === suf) keys.push(k); }
      keys.forEach(function (k) {
        var nk = k.slice(0, -suf.length) + ":" + nu.id;
        if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
        localStorage.removeItem(k);
      });
      set("lt7-queue", get("lt7-queue", []).map(function (e) { if (e && e.id === old) { e.id = nu.id; e.name = nu.name; } return e; }));
      set("lt7-kids", get("lt7-kids", []).filter(function (k) { return k.id !== old; }));
      if (!nu.age && u.age) nu.age = u.age;
      if (nu.pkg && nu.phone) set("lt-pkg:" + nu.phone, true);
      var cur = user(); saveKid(nu); if (cur && cur.id !== old) saveKid(cur);
      flush(); location.reload();
    }).catch(function () {});
  }
  function afterLogin(prev) {
    var u = user();
    if (PAGE === "home" || PAGE === "hub" || PAGE === "farm" || (prev && prev.id !== u.id)) { location.reload(); return; }
    ev("open", { game: document.title.slice(0, 80) });
    flush();
  }

  /* Màn vào web: 2 hướng — Đăng ký (lần đầu) · Đăng nhập cho con học (chị Duyên chốt 14/12/2026) */
  var EN_LV = ["Chưa biết gì (Bắt đầu từ số 0)", "Mới làm quen cơ bản (Chưa theo khung trình độ)", "Pre-Starters (Làm quen từ vựng & câu đơn giản)", "Starters (Pre A1 Starters)", "Movers (A1 Movers)", "Flyers (A2 Flyers trở lên)"];
  var ZH_LV = ["Chưa biết gì (Bắt đầu từ số 0)", "Mới làm quen cơ bản (Nghe/nhại vài từ chào hỏi đơn giản)", "YCT Cấp 1 (Khoảng 80 từ vựng cơ bản)", "YCT Cấp 2 (Khoảng 150 từ vựng)", "YCT Cấp 3 (Khoảng 300 từ vựng)", "YCT Cấp 4 trở lên (Từ 600 từ vựng trở lên)"];
  var AGES = ["3 tuổi (2023)", "4 tuổi (2022)", "5 tuổi (2021)", "6 tuổi (2020)", "7 tuổi (2019)", "8 tuổi (2018)", "9 tuổi (2017)", "10 tuổi (2016)", "11 tuổi (2015)", "12 tuổi (2014)", "Trên 12 tuổi"];
  var DAYS = ["7 ngày", "21 ngày", "50 ngày", "100 ngày"];
  function opts(list, ph) { return '<option value="">' + ph + '</option>' + list.map(function (o) { return "<option>" + esc(o) + "</option>"; }).join(""); }
  var INTRO =
    '<div class="lc-intro">' +
      '<span class="lc-stage">Chặng 1 · 14/12 – 20/12/2026</span>' +
      '<p class="lc-kick">Chuỗi thử thách</p><h2 class="lc-big">LỒNG TIẾNG<br><span>ANH – TRUNG KIDS</span></h2>' +
      '<div class="lc-badges"><span class="lc-h12">HỌC 1 <em>ĐƯỢC 2</em></span><span class="lc-freeb">MIỄN PHÍ THAM GIA</span></div>' +
      '<p class="lc-lead"><b>Miễn phí 7 – 21 – 50 – 100 ngày</b>: video hoạt hình Anh – Trung, con lồng tiếng trực tiếp trên website, từ vựng, đọc tiếng Anh, đọc tiếng Trung và game Đua vịt (3 buổi đầu).</p>' +
      '<div class="lc-pil"><div class="r"><i>💬</i><b>1 bối cảnh – 2 ngôn ngữ</b><span>Anh – Trung trong cùng một video hoạt hình</span></div>' +
        '<div class="t"><i>🪜</i><b>Thẩm thấu tự nhiên</b><span>Từ đơn → Cụm từ → Câu hoàn chỉnh</span></div>' +
        '<div class="o"><i>⏱️</i><b>15 phút/ngày</b><span>Tăng vốn từ, tự tin nói, rèn đọc song ngữ</span></div></div>' +
      '<div class="lc-road"><span class="on">7 NGÀY <small>Chặng 1</small></span><i></i><span>21 ngày</span><i></i><span>50 ngày</span><i></i><span>100 ngày</span></div>' +
      '<div class="lc-prize"><b>Về đích 7/7 ngày, con nhận:</b> 🏅 Chứng nhận điện tử · 🎞️ Video recap 20–30 giây khoảnh khắc lồng tiếng của con</div>' +
    '</div>';
  var OFFER =
    '<div class="lc-offer">' +
      '<div class="lc-of pack"><span class="lc-tag">CHỈ 49K</span><b>GÓI HỌC LIỆU CẢ CHẶNG 100 NGÀY</b>' +
        '<p class="lc-deal">Trả <b>một lần 49.000đ</b>, dùng trọn 100 ngày · <b>chưa tới 500đ mỗi ngày</b></p>' +
        '<ul><li>Game Đua vịt từ buổi 4 trở đi (3 buổi đầu chơi miễn phí)</li><li>Game Kéo co: kéo quái vật ngã bằng từ con vừa học</li><li>Game quiz vui, tích sao đổi quà</li><li>Audio nghe ngấm: bật loa cho con nghe lúc chơi, lúc ăn</li><li>Worksheet bài tập để con ôn tập, ghi nhớ tốt hơn</li><li>Buổi Zoom ôn tập, luyện phát âm, tăng phản xạ cùng cô giáo Anh – Trung</li></ul>' +
        '<a class="lc-actlink" href="' + ROOT + 'hoat-dong/" style="justify-self:start;font-weight:800;color:#1a5fb4;text-decoration:underline">Xem từng hoạt động trong chương trình ›</a></div>' +
    '</div>';
  function payBox(ck) {
    return '<div class="lc-pay"><b class="lc-pay-t">Chuyển khoản gói học liệu 100 ngày · 49.000đ</b>' +
      '<img src="' + ROOT + 'assets/qr-chuyen-khoan.png" alt="Mã QR chuyển khoản Techcombank 19032599708014, PHAM DUC ANH" width="180" height="180"><small>Quét bằng app ngân hàng</small>' +
      '<dl><dt>Ngân hàng</dt><dd>Techcombank</dd>' +
      '<dt>Số tài khoản</dt><dd>19032599708014 <button type="button" class="lc-cp" data-copy="19032599708014">Chép</button></dd>' +
      '<dt>Chủ tài khoản</dt><dd>PHAM DUC ANH</dd>' +
      '<dt>Số tiền</dt><dd>49.000đ <button type="button" class="lc-cp" data-copy="49000">Chép</button></dd>' +
      '<dt>Nội dung</dt><dd>' + esc(ck) + ' <button type="button" class="lc-cp" data-copy="' + esc(ck) + '">Chép</button></dd></dl>' +
      '<ol><li>Quét mã QR, chuyển 49.000đ với nội dung như trên.</li><li>Chụp màn hình chuyển khoản thành công (bill).</li><li>Gửi bill qua Zalo CES, CES xác nhận và mở gói cho con theo số điện thoại đăng ký.</li></ol>' +
      '<a class="lc-zalo" href="https://zalo.me/0974840845" target="_blank" rel="noopener">Gửi bill qua Zalo CES · 0974.840.845</a></div>';
  }
  function copyBtn(b) {
    var t = b.getAttribute("data-copy"), o = b.textContent, done = function () { b.textContent = "Đã chép"; setTimeout(function () { b.textContent = o; }, 1500); };
    try { navigator.clipboard.writeText(t).then(done, function () { b.textContent = "Bấm giữ để chép"; }); } catch (e) { b.textContent = "Bấm giữ để chép"; }
  }

  function showLogin(canClose, step) {
    style();
    var old = document.querySelector(".lc-ov"); if (old) old.remove();
    var prev = user(), kids = get("lt7-kids", []);
    var ov = el("div", "lc-ov");
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Đăng ký hoặc đăng nhập");
    document.body.appendChild(ov);
    function close() { ov.remove(); }
    var X = canClose ? '<button type="button" class="lc-x" data-x>Đóng ✕</button>' : "";
    var BACK = '<button type="button" class="lc-back" data-go="start">‹ Quay lại</button>';
    function card(cls, html) {
      ov.innerHTML = ""; var c = el("form", "lc-card" + (cls ? " " + cls : "")); c.setAttribute("novalidate", ""); c.innerHTML = html; ov.appendChild(c); ov.scrollTop = 0;
      c.addEventListener("click", function (e) {
        var g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); go(g.getAttribute("data-go")); return; }
        if (e.target.closest("[data-x]")) { close(); return; }
        var cp = e.target.closest("[data-copy]"); if (cp) { copyBtn(cp); return; }
        var k = e.target.closest("[data-i]"); if (k) { saveKid(kids[+k.getAttribute("data-i")]); close(); afterLogin(prev); return; }
        if (e.target.closest("[data-out]")) { try { localStorage.removeItem("lt7-user"); } catch (x) {} location.reload(); }
      });
      return c;
    }

    function start() {
      card("", X +
        '<img src="' + ROOT + 'assets/nv/huou_huou1_a.webp" alt="" style="width:80px">' +
        "<h2>Chào con! 你好！Hello!</h2>" +
        (kids.length ? '<span class="lc-sep">Bé nào đang học?</span><div class="lc-kids">' +
          kids.map(function (k, i) { return '<button type="button" class="lc-kid' + (prev && prev.id === k.id ? " on" : "") + '" data-i="' + i + '">' + esc(k.name) + "</button>"; }).join("") + "</div>" : "") +
        '<button type="button" class="lc-way reg" data-go="reg"><span>📝</span><span><b>Đăng ký tham gia</b><small>Lần đầu vào web · lồng tiếng miễn phí</small></span></button>' +
        '<button type="button" class="lc-way in" data-go="login"><span>▶</span><span><b>Đăng nhập cho con học</b><small>Đã đăng ký rồi</small></span></button>' +
        (prev ? '<button type="button" class="lc-out" data-out>Đăng xuất bé ' + esc(prev.name) + "</button>" : ""));
    }

    function login() {
      var c = card("", BACK + X +
        "<h2>Đăng nhập cho con học</h2>" +
        '<label>Tên của con<input name="n" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Minh An"><span class="lc-hint">Đúng tên của con lúc đăng ký. Có dấu hay không dấu, viết liền hay cách đều được.</span></label>' +
        '<label>Mật khẩu (số điện thoại bố hoặc mẹ)<span class="lc-pw"><input name="p" type="password" inputmode="numeric" autocomplete="current-password" maxlength="15" placeholder="09xx xxx xxx"><button type="button" class="lc-eye" data-eye>Hiện</button></span></label>' +
        '<div class="lc-err" aria-live="polite"></div>' +
        '<button class="lc-go" type="submit">Vào học ▶</button>' +
        '<p class="lc-reg">Chưa đăng ký? <a href="#" data-go="reg">Đăng ký tham gia</a></p>');
      var err = c.querySelector(".lc-err"), btn = c.querySelector(".lc-go");
      c.querySelector("[data-eye]").onclick = function (e) { var show = c.p.type === "password"; c.p.type = show ? "text" : "password"; e.target.textContent = show ? "Ẩn" : "Hiện"; };
      c.addEventListener("submit", function (e) {
        e.preventDefault();
        var n = c.n.value.replace(/\s+/g, " ").trim(), p = phone(c.p.value);
        if (!n) { err.textContent = "Bố mẹ nhập tên của con nhé."; c.n.focus(); return; }
        if (p.length < 9 || p.length > 11) { err.textContent = "Mật khẩu là số điện thoại, bố mẹ kiểm tra lại nhé."; c.p.focus(); return; }
        if (!API) { saveKid({ id: "thu-" + p + "-" + slug(n), name: n, phone: p, thu: true }); close(); afterLogin(prev); return; }  /* chưa nối Sheet: dùng thử, chỉ lưu trên máy này */
        err.textContent = ""; btn.disabled = true; btn.textContent = "Đang vào…";
        post({ action: "login", name: n, phone: p }, 12000)
          .then(function (j) { if (j && j.ok && j.student) return j.student; throw { show: (j && j.error) || "Chưa đăng nhập được, bố mẹ thử lại nhé." }; })
          .catch(function (x) { if (x && x.show) throw x; throw { show: "Chưa kết nối được mạng, bố mẹ kiểm tra rồi thử lại nhé." }; })
          .then(function (u) { saveKid(u); if (u.pkg && u.phone) set("lt-pkg:" + u.phone, true); close(); afterLogin(prev); })
          .catch(function (x) { err.textContent = x.show; btn.disabled = false; btn.textContent = "Vào học ▶"; });
      });
      setTimeout(function () { c.n.focus(); }, 50);
    }

    function reg() {
      var c = card("wide", BACK + X +
        INTRO + '<h3 class="lc-sec">Thông tin của con</h3>' +
        
        '<label data-f="kid">Tên của con<input name="kid" maxlength="40" autocomplete="off" placeholder="Ví dụ: Minh An"><span class="lc-hint">Dùng để in chứng nhận và để con đăng nhập vào học.</span></label>' +
        '<label data-f="age">Độ tuổi<select name="age">' + opts(AGES, "Chọn tuổi của con") + "</select></label>" +
        '<label data-f="en">Trình độ tiếng Anh của con<select name="en">' + opts(EN_LV, "Chọn trình độ (khung Cambridge)") + "</select></label>" +
        '<label data-f="zh">Trình độ tiếng Trung của con<select name="zh">' + opts(ZH_LV, "Chọn trình độ (khung YCT)") + "</select></label>" +
        '<div class="lc-q" data-f="days"><span>Ba mẹ muốn con tham gia thử thách bao nhiêu ngày?</span><div class="lc-chips">' +
          DAYS.map(function (d) { return '<label><input type="radio" name="days" value="' + d + '"><span>' + d + "</span></label>"; }).join("") + "</div></div>" +
        '<label data-f="parent">Tên phụ huynh<input name="parent" maxlength="60" autocomplete="name" placeholder="Ví dụ: Nguyễn Thu Hà"></label>' +
        '<label data-f="phone">Số điện thoại<input name="phone" type="tel" inputmode="numeric" maxlength="14" autocomplete="tel" placeholder="09xx xxx xxx"><span class="lc-hint">Cũng là mật khẩu để con vào học.</span></label>' +
        '<div class="lc-err" aria-live="polite"></div>' +
        '<button class="lc-go" type="submit">Đăng ký cho con ▶</button>' +
        '<p class="lc-reg">Đã đăng ký rồi? <a href="#" data-go="login">Đăng nhập cho con học</a></p>');
      var err = c.querySelector(".lc-err"), btn = c.querySelector(".lc-go");
      c.addEventListener("input", function (e) { var f = e.target.closest("[data-f]"); if (f) f.classList.remove("bad"); });
      c.addEventListener("change", function (e) { var f = e.target.closest("[data-f]"); if (f) f.classList.remove("bad"); });
      c.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = { kid: c.kid.value, age: c.age.value, en: c.en.value, zh: c.zh.value, days: (c.querySelector("input[name=days]:checked") || {}).value || "",
          parent: c.parent.value, phone: c.phone.value };
        [].forEach.call(c.querySelectorAll("[data-f]"), function (x) { x.classList.remove("bad"); });
        err.textContent = ""; btn.disabled = true; btn.textContent = "Đang gửi…";
        LC.register(d).then(function (u) { done(u, d); }).catch(function (x) {
          err.textContent = (x && x.show) || "Chưa đăng ký được, bố mẹ thử lại nhé.";
          var f = x && x.field && c.querySelector('[data-f="' + x.field + '"]');
          if (f) { f.classList.add("bad"); var inp = f.querySelector("input,select"); if (inp) inp.focus(); f.scrollIntoView({ block: "center" }); }
          btn.disabled = false; btn.textContent = "Đăng ký cho con ▶";
        });
      });
    }

    function done(u, d) {
      var name = d.kid.replace(/\s+/g, " ").trim(), ck = name + " - " + String(d.age).split(" (")[0];
      card("wide", '<img src="' + ROOT + 'assets/nv/huou_huou2_a.webp" alt="" style="width:84px">' +
        "<h2>Chào mừng " + esc(name) + "!</h2><p>Con đã sẵn sàng lồng tiếng. Máy này đã nhớ con, lần sau bấm Vào học là được.</p>" +
        '<dl class="lc-acct"><dt>Tên của con</dt><dd>' + esc(name) + "</dd><dt>Mật khẩu</dt><dd>số điện thoại " + esc(phone(d.phone)) + "</dd></dl>" +
        '<h3 class="lc-sec">Ưu đãi cho bố mẹ muốn con học sâu hơn</h3>' + OFFER +
        '<button class="lc-buy" type="button" data-buy>MUA TRỌN BỘ 49K ▶</button>' +
        '<div data-pay hidden>' + payBox(ck) + '</div>' +
        '<button class="lc-go" type="button" data-start>Vào học ngay ▶</button>' +
        '<p class="lc-note">Chưa cần mua cũng được: con vẫn lồng tiếng miễn phí cả hành trình.</p>' +
        '<p class="lc-reg"><a href="#" data-go="reg">Đăng ký thêm cho anh chị em của con</a></p>');
      try { LC.cheer(); } catch (x) {}
      ov.querySelector("[data-start]").onclick = function () { close(); location.href = ROOT + "hoc/"; };
      ov.querySelector("[data-buy]").onclick = function () {
        this.hidden = true; var pb = ov.querySelector("[data-pay]"); pb.hidden = false; pb.scrollIntoView({ behavior: "smooth", block: "start" });
        /* ghi nhận mẹ quan tâm gói 49K (cột "Đăng ký gói học liệu" trong file Mùa 3) */
        if (API && u && !/^thu-/.test(u.id)) post({ action: "ks", id: u.id, ans: { pkg: "Có, mình đăng ký gói học liệu bổ trợ" } }, 12000).catch(function () {});
      };
    }

    function go(s) { if (s === "reg") { location.href = ROOT + "dang-ky/"; return; } if (s === "login") login(); else start(); }
    go(step || "start");
  }

  /* Hộp chào mừng sau khi đăng ký (chị Duyên chốt 14/12/2026 tối): nền là bản đồ Hành trình, ưu đãi 49K chỉ là phần thêm,
     bố mẹ bấm "Bỏ qua" (hoặc ✕, Esc, chạm ra ngoài) là vào học luôn. Trang Đăng ký chuyển sang hoc/?chao. */
  function welcome() {
    var u = user(); if (!u || LC.hasPkg()) return;   /* bé đã có gói thì không mời mua nữa */
    if (document.querySelector(".lc-ov")) return;
    style();
    var name = String(u.name || "").trim(), ph = phone(u.phone || String(u.id || "").replace(/^thu-/, "").split("-")[0]);
    var age = String(u.age || (u.reg && u.reg.age) || ""), ck = name + (age ? " - " + age.split(" (")[0] : "");
    var ov = el("div", "lc-ov lc-pop");
    ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Chào mừng bé đến với Lồng tiếng Anh – Trung");
    ov.innerHTML =
      '<button type="button" class="lc-pop-x" data-skip aria-label="Bỏ qua, vào học luôn">Bỏ qua ✕</button>' +
      '<div class="lc-card wide">' +
        '<img src="' + ROOT + 'assets/nv/huou_huou2_a.webp" alt="" style="width:84px">' +
        "<h2>Chào mừng " + esc(name) + "!</h2>" +
        "<p>Con đã sẵn sàng lồng tiếng. Máy này đã nhớ con, lần sau bấm <b>Vào học</b> là được.</p>" +
        '<p style="margin:0;font-weight:800;color:#3D2F24;text-align:left;justify-self:start">Vào học trên máy khác thì nhập:</p>' +
        '<dl class="lc-acct"><dt>Tên của con</dt><dd>' + esc(name) + "</dd>" + (ph ? "<dt>Mật khẩu</dt><dd>số điện thoại " + esc(ph) + "</dd>" : "") + "</dl>" +
        '<h3 class="lc-sec">Ưu đãi cho bố mẹ muốn con học sâu hơn</h3>' +
        '<p class="lc-opt"><b>PHẦN THÊM</b> Không bắt buộc, bố mẹ bỏ qua được.</p>' +
        OFFER +
        '<button class="lc-buy" type="button" data-buy>MUA TRỌN BỘ 49K ▶</button>' +
        '<div data-pay hidden>' + payBox(ck) + "</div>" +
        '<button class="lc-go" type="button" data-skip>Bỏ qua, vào học ngay ▶</button>' +
        '<p class="lc-note">Chưa cần mua cũng được: con vẫn lồng tiếng miễn phí cả hành trình.</p>' +
        '<p class="lc-reg"><a href="#" data-sib>Đăng ký thêm cho anh chị em của con</a></p>' +
      "</div>";
    document.body.appendChild(ov);
    var pay = ov.querySelector("[data-pay]");
    function onKey(e) { if (e.key === "Escape") close(); }
    function close() { document.removeEventListener("keydown", onKey); ov.remove(); }
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", function (e) {
      if (e.target === ov) { if (pay.hidden) close(); return; }   /* chạm ra ngoài = bỏ qua; đang xem mã QR thì không tự đóng */
      var cp = e.target.closest("[data-copy]"); if (cp) { copyBtn(cp); return; }
      if (e.target.closest("[data-skip]")) { close(); return; }
      if (e.target.closest("[data-sib]")) { e.preventDefault(); location.href = ROOT + "dang-ky/?them"; return; }
      var b = e.target.closest("[data-buy]");
      if (b) {
        b.hidden = true; pay.hidden = false; pay.scrollIntoView({ behavior: "smooth", block: "start" });
        /* ghi nhận mẹ quan tâm gói 49K (cột "Đăng ký gói học liệu" trong file Mùa 3); bản thử chưa nối Sheet thì nhớ để ghi khi nối */
        if (/^thu-/.test(u.id)) { var kk = get("lt7-kids", []); kk.forEach(function (k) { if (k.id === u.id && k.reg) k.reg.pkg = true; }); set("lt7-kids", kk); }
        else if (API) post({ action: "ks", id: u.id, ans: { pkg: "Có, mình đăng ký gói học liệu bổ trợ" } }, 12000).catch(function () {});
      }
    });
    try { cheer(); } catch (x) {}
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
    if (/[?&]dk\b/.test(location.search) && !NOLOGIN) { location.replace(ROOT + "dang-ky/"); return; }
    if (!user()) { if (!NOLOGIN) showLogin(false); return; }
    migrate();
    if (PAGE === "home" || PAGE === "hub") { if (!NOCHIP) chip(); syncProgress(); syncPkg(); }
    /* vừa đăng ký xong (dang-ky/ chuyển sang hoc/?chao): hiện hộp chào mừng trên nền bản đồ, một lần */
    if (PAGE === "home" && /[?&]chao\b/.test(location.search)) {
      try { var q = new URLSearchParams(location.search); q.delete("chao"); history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q.toString() : "") + location.hash); } catch (e) {}
      welcome();
    }
    if (PAGE === "lesson") ev("open", { game: document.title.slice(0, 80) });
    flush();
  }
  if (document.body) boot(); else document.addEventListener("DOMContentLoaded", boot);
})();
