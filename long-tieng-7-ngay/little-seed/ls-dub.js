/* Lồng tiếng quay video cho trang bài Little Seed (chị Duyên 16/12/2026: "bản lồng tiếng bị thiếu tính năng như ở các bài cũ").
   Cùng tính năng với tab Lồng tiếng của bài Seedling/Canopy, nhưng thay "video bài" bằng "truyện tranh":
   mỗi trang truyện (hoặc thẻ từ, cụm từ, câu) hiện lên khung, cô đọc nhỏ, chữ sáng dần như karaoke, con nói theo; camera + micro quay thành video.
   - Chọn phần lồng: Cả bài / Truyện / Từ · Cụm từ / Câu. Nghe nhỏ tiếng cô (âm lượng chỉnh được), nhạc nền nhẹ, tốc độ đọc, khung camera.
   - Đếm 3-2-1, chế độ tập trung (ẩn bớt nút), thanh micro, giữ màn hình sáng, nút Dừng bấm hai lần, "Tập không quay".
   - Xem lại, Tải video về máy (iPad: bảng chia sẻ → Ảnh), cứu video chưa lưu (IndexedDB), gửi nhóm Facebook +5★.
   Trang gọi: LSDUB.mount(chỗ_chứa, env) khi mở tab, LSDUB.unmount() khi rời tab. env: {L, ROOT, esc, clean, pos, done(how), toast, openHub}.
   Không sửa tay mã sinh tự động; tệp này viết tay. Khoá lưu máy: ls_guide, ls_bgm, ls_vol, ls_spd, ls_scope (không đụng lt7_* của bài cũ). */
(function () {
  "use strict";
  if (window.LSDUB) return;
  var E = null, HOST = null, S = null, KEEP = null;
  var CW = 540, CH = 960, ZHF = '"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif', ENF = '"Baloo 2","Nunito",system-ui,sans-serif';
  var BGM_GAIN = 0.45, FB_URL = "https://www.facebook.com/groups/gioitamnguanhviettrung";
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var ANDROID = /Android/i.test(navigator.userAgent);
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var $ = function (s) { return HOST ? HOST.querySelector(s) : null; };
  var LSG = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var SSV = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var esc = function (s) { return E ? E.esc(s) : String(s == null ? "" : s); };

  /* ---------- các trang để lồng: mỗi trang có 1–2 dòng (tiếng Anh, tiếng Trung) ---------- */
  function mkLines(en, ae, zh, py, az) {
    var ls = [];
    if (en || ae) ls.push({ l: "en", txt: en || "", spec: ae || "" });
    if (zh || az) ls.push({ l: "zh", txt: zh || "", py: py || "", spec: az || "" });
    return ls;
  }
  function buildSlides(L, scope) {
    var out = [], fb = (L.pages[0] && L.pages[0].img) || "", C = E.clean;
    if (scope === "all" || scope === "story") L.pages.forEach(function (p) { var ls = mkLines(C(p.en), p.ae, C(p.zh), C(p.py), p.az); if (ls.length) out.push({ g: "story", img: p.img || fb, lines: ls }); });
    if (scope === "all" || scope === "cards") L.cards.forEach(function (c) { var ls = mkLines(C(c[0]), c[4], c[1], c[2], c[5]); if (ls.length) out.push({ g: "card", img: c[3] || fb, lines: ls }); });
    if (scope === "all" || scope === "sents") {
      var R = L.sents;
      for (var k = 0; k < R.length; k++) {
        var r = R[k], nx = R[k + 1];
        if (r[1] && !r[3] && nx && !nx[1] && nx[3] && nx[0] === r[0]) { out.push({ g: "sent", img: r[0] || fb, lines: mkLines(C(r[1]), r[2], nx[3], "", nx[4]) }); k++; }
        else { var ls2 = mkLines(C(r[1]), r[2], r[3], "", r[4]); if (ls2.length) out.push({ g: "sent", img: r[0] || fb, lines: ls2 }); }
      }
    }
    return out;
  }
  function scopesOf(L) {
    var s = [];
    if (L.pages.some(function (p) { return p.en || p.zh || p.ae || p.az; })) s.push(["story", "Truyện"]);
    if (L.cards.length) s.push(["cards", "Từ · Cụm từ"]);
    if (L.sents.length) s.push(["sents", "Câu"]);
    if (s.length > 1) s.unshift(["all", "Cả bài"]);
    return s;
  }
  /* thời gian dự tính cho một dòng khi chưa biết độ dài tệp tiếng (giây) */
  function est(ln) {
    var t = ln.txt || "";
    if (ln.l === "en") { var n = t.split(/\s+/).filter(Boolean).length || 1; return Math.max(2.4, n * 0.7 + 1.1); }
    var c = Array.from(t).filter(function (x) { return !/[。，！？、.,!?\s]/.test(x); }).length || 1;
    return Math.max(2.4, c * 0.55 + 1.1);
  }
  function lineCount() { var n = 0; S.slides.forEach(function (s) { n += s.lines.length; }); return n; }

  /* ---------- khung hình vẽ lên canvas (dọc 540×960, giống bài cũ) ---------- */
  var IMGS = {};
  function getImg(src) {
    if (!src) return null;
    var k = E.ROOT + src, m = IMGS[k];
    if (!m) { m = IMGS[k] = new Image(); m.decoding = "async"; m.src = k; }
    return m;
  }
  function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  /* pinyin ghép theo từng chữ Hán nhờ ls-py.js (dữ liệu ghi pinyin theo TỪ: "zǎoshang hǎo"). Tên riêng Latin tách từng ký tự để vẽ vào ô chữ. */
  function ruby(txt, py) {
    var a = window.LSPY ? LSPY.align(txt || "", py) : null, u = [];
    if (a && a.ok) a.u.forEach(function (x) { if (x[1] || Array.from(x[0]).length < 2) u.push(x); else Array.from(x[0]).forEach(function (ch) { u.push([ch, ""]); }); });
    else u = Array.from(txt || "").map(function (ch) { return [ch, ""]; });
    return { hasPy: u.some(function (x) { return !!x[1]; }), u: u };
  }
  function layoutEn(c, txt) {
    var n = txt.length, fs = n <= 12 ? 64 : n <= 28 ? 48 : n <= 50 ? 38 : 32, maxW = 480;
    c.font = "800 " + fs + "px " + ENF;
    var words = txt.split(/\s+/).filter(Boolean), lines = [], cur = "";
    words.forEach(function (w) { var t = cur ? cur + " " + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur);
    return { fs: fs, lines: lines, h: Math.max(1, lines.length) * fs * 1.18 + 20 };
  }
  function layoutZh(c, txt, py) {
    var r = ruby(txt, py), n = r.u.length, cs = n <= 4 ? 84 : n <= 8 ? 66 : n <= 12 ? 52 : 42, maxW = 480, rows = [[]], x = 0;
    r.u.forEach(function (p) {
      var w = /[。，！？、.,!?]/.test(p[0]) ? cs * 0.55 : cs * 1.02;
      if (x + w > maxW && rows[rows.length - 1].length) { rows.push([]); x = 0; }
      rows[rows.length - 1].push({ c: p[0], p: p[1], w: w }); x += w;
    });
    var ph = r.hasPy ? Math.max(18, cs * 0.3) : 0;
    return { cs: cs, ph: ph, rows: rows, h: rows.length * (cs * 1.1 + ph) + 20 };
  }
  function layoutOf(i) {
    var c = S.cx;
    if (S.lay[i]) return S.lay[i];
    var sl = S.slides[i], o = {};
    sl.lines.forEach(function (ln) { o[ln.l] = ln.l === "en" ? layoutEn(c, ln.txt || "English") : layoutZh(c, ln.txt || "中文", ln.py); });
    return (S.lay[i] = o);
  }
  function drawEnBlock(c, ln, L, y, active) {
    c.save(); c.globalAlpha = active || S.cur.j < 0 || S.mode === "idle" ? 1 : 0.45;
    if (active) { c.fillStyle = "#DCE8FF"; rr(c, 24, y, CW - 48, L.h, 22); c.fill(); }
    c.fillStyle = "#2A78F0"; c.font = "800 " + L.fs + "px " + ENF; c.textAlign = "center"; c.textBaseline = "alphabetic";
    L.lines.forEach(function (t, k) { c.fillText(t, CW / 2, y + 10 + L.fs * 0.92 + k * L.fs * 1.18); });
    c.restore();
  }
  function drawZhBlock(c, ln, L, y, active) {
    c.save(); c.globalAlpha = active || S.cur.j < 0 || S.mode === "idle" ? 1 : 0.45;
    if (active) { c.fillStyle = "#FFDDEB"; rr(c, 24, y, CW - 48, L.h, 22); c.fill(); }
    c.textAlign = "center";
    L.rows.forEach(function (row, k) {
      var tw = row.reduce(function (a, p) { return a + p.w; }, 0), x = (CW - tw) / 2, base = y + 10 + k * (L.cs * 1.1 + L.ph);
      row.forEach(function (p) {
        if (L.ph && p.p) { c.fillStyle = "#5A6882"; c.font = "800 " + L.ph * 0.78 + 'px "Nunito",system-ui,sans-serif'; c.textBaseline = "alphabetic"; c.fillText(p.p, x + p.w / 2, base + L.ph * 0.8); }
        c.fillStyle = "#EE4E8A"; c.font = "700 " + L.cs + "px " + ZHF; c.textBaseline = "alphabetic"; c.fillText(p.c, x + p.w / 2, base + L.ph + L.cs * 0.88);
        x += p.w;
      });
    });
    c.restore();
  }
  function drawStage() {
    var c = S.cx, i = Math.min(S.cur.i, S.slides.length - 1), sl = S.slides[i], idle = S.mode === "idle";
    c.fillStyle = "#FFF4DB"; c.fillRect(0, 0, CW, CH);
    if (!sl) return;
    /* tiêu đề */
    c.save(); c.textAlign = "left"; c.textBaseline = "alphabetic";
    var chip = E.chipText || "", pw = 0;
    if (chip) { c.font = "800 20px " + ENF; pw = c.measureText(chip).width + 26; c.fillStyle = E.color || "#E9771A"; rr(c, 20, 20, pw, 32, 16); c.fill(); c.fillStyle = "#fff"; c.fillText(chip, 33, 43); }
    var ttl = E.title || "", fs = 32; c.font = "800 " + fs + "px " + ENF; while (c.measureText(ttl).width > 340 && fs > 18) { fs -= 2; c.font = "800 " + fs + "px " + ENF; }
    c.fillStyle = "#1F2D45"; c.fillText(ttl, 20, 92); c.restore();
    /* tranh */
    var m = getImg(sl.img), ix = 20, iy = 112, iw = 500, ih = 375;
    c.save(); rr(c, ix, iy, iw, ih, 26); c.fillStyle = "#fff"; c.fill(); c.clip();
    if (m && m.complete && m.naturalWidth) { var s = Math.min(iw / m.naturalWidth, ih / m.naturalHeight), w = m.naturalWidth * s, h = m.naturalHeight * s; c.drawImage(m, ix + (iw - w) / 2, iy + (ih - h) / 2, w, h); }
    c.restore(); c.lineWidth = 6; c.strokeStyle = "#D5E2F3"; rr(c, ix, iy, iw, ih, 26); c.stroke();
    /* chữ */
    var Lt = layoutOf(i), blocks = sl.lines.map(function (ln, j) { return { ln: ln, j: j, L: Lt[ln.l] }; }), tot = 0;
    blocks.forEach(function (b) { tot += b.L.h; }); tot += (blocks.length - 1) * 16;
    var y = 500 + Math.max(0, (CH - 500 - 30 - tot) / 2);
    blocks.forEach(function (b) {
      var active = !idle && S.cur.i === i && S.cur.j === b.j;
      if (b.ln.l === "en") drawEnBlock(c, b.ln, b.L, y, active); else drawZhBlock(c, b.ln, b.L, y, active);
      y += b.L.h + 16;
    });
    /* tiến độ + micro */
    if (!idle) {
      var tl = lineCount() || 1, done = 0; for (var q = 0; q < S.cur.i; q++) done += S.slides[q].lines.length; done += Math.max(0, S.cur.j);
      c.fillStyle = "#D5E2F3"; rr(c, 20, CH - 16, CW - 40, 8, 4); c.fill(); c.fillStyle = "#22A565"; rr(c, 20, CH - 16, Math.max(8, (CW - 40) * done / tl), 8, 4); c.fill();
      if (S.cur.j >= 0) {
        var mx = CW - 58, my = CH - 80, pu = 1 + 0.12 * Math.sin(performance.now() / 110);
        c.save(); c.fillStyle = "#FFC83D"; c.beginPath(); c.arc(mx, my, 36 * pu, 0, 7); c.fill(); c.lineWidth = 5; c.strokeStyle = "#fff"; c.stroke();
        c.fillStyle = "#1F2D45"; rr(c, mx - 9, my - 22, 18, 28, 9); c.fill(); c.fillRect(mx - 2.5, my + 10, 5, 10);
        c.lineWidth = 4; c.strokeStyle = "#1F2D45"; c.beginPath(); c.arc(mx, my - 4, 15, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); c.restore();
      }
    }
    /* điện thoại: camera tròn ở góc trên bên phải; máy tính: camera nằm bên cạnh trong compose() */
    if (!S.sideCam && S.camV && S.camV.videoWidth) {
      var r = 70, ccx = CW - r - 16, ccy = r + 20, v = S.camV;
      c.save(); c.beginPath(); c.arc(ccx, ccy, r, 0, 7); c.closePath(); c.fillStyle = "#fff"; c.fill(); c.clip();
      var sc = Math.max(2 * r / v.videoWidth, 2 * r / v.videoHeight); c.translate(ccx, ccy); c.scale(-1, 1); c.drawImage(v, -v.videoWidth * sc / 2, -v.videoHeight * sc / 2, v.videoWidth * sc, v.videoHeight * sc); c.restore();
      c.lineWidth = 8; c.strokeStyle = (window.LTKHUNG && LTKHUNG.ring()) || "#FFC83D"; c.beginPath(); c.arc(ccx, ccy, r, 0, 7); c.stroke();
      try { window.LTKHUNG && LTKHUNG.topper(c, ccx, ccy, r); } catch (e) {}
    }
  }
  /* máy tính: video lưu gồm 2 khung song song (truyện | camera của con) */
  function compose() {
    var rx = S.rx, rc = S.rc, v = S.camV, CWd = rc.width - CW;
    rx.fillStyle = "#FFF4DB"; rx.fillRect(0, 0, rc.width, rc.height); rx.drawImage(S.cv, 0, 0);
    var x = CW + 12, y = 12, w = CWd - 24, h = CH - 24, vw = v.videoWidth, vh = v.videoHeight, s = Math.max(w / vw, h / vh);
    rx.save(); rr(rx, x, y, w, h, 28); rx.fillStyle = "#fff"; rx.fill(); rx.clip();
    rx.translate(x + w / 2, y + h / 2); rx.scale(-1, 1); rx.drawImage(v, -vw * s / 2, -vh * s / 2, vw * s, vh * s); rx.restore();
    var themed = false; try { themed = !!(window.LTKHUNG && LTKHUNG.draw(rx, x, y, w, h)); } catch (e) {}
    if (!themed) { rx.lineWidth = 10; rx.strokeStyle = "#FFC83D"; rr(rx, x, y, w, h, 28); rx.stroke(); }
  }
  function loop() {
    if (!S || S.dead) return;
    try { drawStage(); } catch (e) {}
    try { micTick(); } catch (e) {}
    try { trKara(performance.now()); } catch (e) {}
    if (S.rx && S.camV && S.camV.videoWidth) compose();
    if (S.mode !== "idle") { var tm = $("#ldTm"); if (tm) tm.textContent = Math.max(0, Math.floor((performance.now() - S.t0) / 1000)) + "s"; }
    S.raf = requestAnimationFrame(loop);
  }

  /* ---------- bản chép lời bên cạnh: dòng đang đọc sáng dần như karaoke (DOM, không lọt vào video) ---------- */
  function rubyHTML(txt, py) {
    var r = ruby(txt, py), g = [];
    /* dấu câu đi liền chữ đứng trước (nhóm .rw không xuống dòng), để "！" không rớt xuống một dòng riêng */
    r.u.forEach(function (p) {
      var pu = /[。，！？、.,!?\s]/.test(p[0]), h = '<span class="rb k"><i>' + (pu ? "" : esc(p[1])) + '</i><b>' + esc(p[0]) + '</b></span>';
      if (pu && g.length) g[g.length - 1] += h; else g.push(h);
    });
    return g.map(function (h) { return '<span class="rw">' + h + "</span>"; }).join("");
  }
  function trBuild() {
    var ol = $("#ldTrl"), h = "", lg = "", names = { story: "Truyện", card: "Từ · Cụm từ", sent: "Câu" };
    S.slides.forEach(function (sl, i) {
      if (S.scope === "all" && sl.g !== lg) { h += '<li class="sec">' + names[sl.g] + "</li>"; lg = sl.g; }
      var en = sl.lines.filter(function (x) { return x.l === "en"; })[0], zh = sl.lines.filter(function (x) { return x.l === "zh"; })[0];
      h += '<li data-i="' + i + '"><span class="tg" hidden></span><div class="t-line">' +
        (en ? '<span class="t-en">' + (en.txt ? esc(en.txt).split(/\s+/).filter(Boolean).map(function (w) { return '<span class="k">' + w + "</span>"; }).join(" ") : '<span class="k">🔊 English</span>') + "</span>" : "") +
        (zh ? '<span class="t-zh">' + (zh.txt ? rubyHTML(zh.txt, zh.py) : '<span class="k">🔊 中文</span>') + "</span>" : "") + "</div></li>";
    });
    ol.innerHTML = h; S.lis = Array.prototype.slice.call(ol.querySelectorAll("li[data-i]")); S.kara = null; S.trKey = "";
  }
  function trSet() {
    if (!S.lis) return;
    var i = S.mode === "idle" ? -1 : S.cur.i, j = S.cur.j, key = i + ":" + j;
    if (key === S.trKey) return; S.trKey = key;
    var ln = i >= 0 && j >= 0 ? S.slides[i].lines[j] : null;
    S.lis.forEach(function (li, k) {
      var idx = +li.dataset.i, on = idx === i;
      li.className = on ? "now" : (i >= 0 && idx < i ? "past" : "");
      var e = li.querySelector(".t-en"), z = li.querySelector(".t-zh"), tg = li.querySelector(".tg");
      if (e) e.classList.toggle("on", on && !!ln && ln.l === "en"); if (z) z.classList.toggle("on", on && !!ln && ln.l === "zh");
      if (on && ln) { tg.hidden = false; tg.className = "tg t-" + ln.l + "2"; tg.textContent = ln.l === "en" ? "ĐỌC TIẾNG ANH" : "ĐỌC TIẾNG TRUNG"; } else tg.hidden = true;
    });
    S.kara = null;
    if (ln) {
      var li = S.lis.filter(function (x) { return +x.dataset.i === i; })[0], el = li && li.querySelector(ln.l === "en" ? ".t-en" : ".t-zh");
      if (el) {
        var us = Array.prototype.slice.call(el.querySelectorAll(".k"));
        if (us.length) {
          var w = us.map(function (u) { var t = (u.querySelector("b") || u).textContent.trim(); return /^[。，！？、.,!?…]+$/.test(t) ? 0.15 : Math.max(1, t.length); }), T = w.reduce(function (a, b) { return a + b; }, 0), a = 0, st = [], en = [];
          w.forEach(function (v) { st.push(a / T); a += v; en.push(a / T); });
          us.forEach(function (u) { u.style.removeProperty("--p"); });
          S.kara = { us: us, st: st, en: en, pv: us.map(function () { return -1; }) };
        }
      }
      if (li) { var ol = $("#ldTrl"), off = matchMedia("(max-width:819px)").matches ? 16 : Math.min(76, ol.clientHeight * 0.3); try { ol.scrollTo({ top: Math.max(0, li.offsetTop - off) }); } catch (e) {} }
    } else if (i < 0) { try { $("#ldTrl").scrollTo({ top: 0 }); } catch (e) {} }
  }
  function trKara(now) {
    var k = S.kara; if (!k || S.mode === "idle") return;
    var f = (now - S.lineT0) / Math.max(250, S.lineDur * 0.88);
    for (var q = 0; q < k.us.length; q++) { var p = Math.round(Math.min(1, Math.max(0, (f - k.st[q]) / (k.en[q] - k.st[q]))) * 50) / 50; if (p !== k.pv[q]) { k.pv[q] = p; k.us[q].style.setProperty("--p", p); } }
  }

  /* ---------- tiếng cô đọc nhỏ (hướng dẫn) ---------- */
  function ga() { if (!S.ga) { S.ga = new Audio(); try { S.ga.setAttribute("playsinline", ""); } catch (e) {} } return S.ga; }
  function ensureAC() { try { S.actx = S.actx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} return S.actx; }
  /* iPhone/iPad không cho đổi audio.volume (luôn 100%): dẫn tiếng qua Web Audio và chỉnh bằng GainNode; AudioContext không chạy thì tắt tiếng cô và báo ba mẹ */
  function applyVol(a, g) {
    S.noVol = false; try { a.volume = g; } catch (e) {}
    if (S.gnode || Math.abs(a.volume - g) > 0.02) {
      try {
        if (!S.gnode) { var ac = ensureAC(); if (!ac || ac.state !== "running") { S.noVol = true; a.muted = true; return; } var src = ac.createMediaElementSource(a); S.gnode = ac.createGain(); src.connect(S.gnode); S.gnode.connect(ac.destination); }
        S.gnode.gain.value = g; a.volume = 1;
      } catch (e) {}
    }
    a.muted = !!S.noVol;
  }
  function stopGuide() { try { if (S.ga) S.ga.pause(); } catch (e) {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} var r = S.gres; S.gres = null; if (r) r(); }
  function tts(ln, done) {
    try {
      if (!window.speechSynthesis || !ln.txt) { done(); return; }
      var u = new SpeechSynthesisUtterance(ln.txt); u.lang = ln.l === "zh" ? "zh-CN" : "en-US"; u.rate = 0.85 * S.speed; u.volume = Math.pow(S.vol / 100, 2) || 0.05;
      u.onend = u.onerror = done; speechSynthesis.speak(u); setTimeout(done, 9000);
    } catch (e) { done(); }
  }
  function guide(ln) {
    return new Promise(function (res) {
      var parts = ln.spec ? String(ln.spec).split("|").filter(function (p) { return p && p !== "@ten"; }) : [];
      S.gres = res;
      var done = function () { if (S.gres === res) S.gres = null; res(); };
      if (!parts.length) { tts(ln, done); return; }
      var a = ga(), k = 0, g = Math.pow(S.vol / 100, 2), PAD = ln.l === "en" ? 1100 : 1300;
      var next = function () {
        if (S.mode === "idle" || S.gres !== res || k >= parts.length) { done(); return; }
        a.onended = a.onerror = next;
        a.onloadedmetadata = function () { if (isFinite(a.duration)) S.lineDur = Math.max(S.lineDur, a.duration * 1000 / S.speed + PAD / S.speed); };
        a.src = E.ROOT + parts[k++]; a.playbackRate = S.speed; try { a.preservesPitch = true; } catch (e) {}
        applyVol(a, g);
        var p = a.play(); if (p && p.catch) p.catch(next);
      };
      next();
    });
  }
  async function doLine(i, j) {
    var ln = S.slides[i].lines[j], my = S.gen;
    S.cur = { i: i, j: j }; S.lineT0 = performance.now(); S.lineDur = est(ln) * 1000 / S.speed; trSet();
    var t0 = performance.now();
    if (S.guide) await guide(ln);
    if (my !== S.gen || S.mode === "idle") return;
    var left = S.lineDur - (performance.now() - t0); if (left > 0) await wait(left);
  }
  async function runSeq() {
    var my = S.gen;
    for (var i = 0; i < S.slides.length; i++) for (var j = 0; j < S.slides[i].lines.length; j++) { if (my !== S.gen || S.mode === "idle") return false; await doLine(i, j); }
    return my === S.gen && S.mode !== "idle";
  }

  /* ---------- đếm 3-2-1, nhạc nền, micro ---------- */
  function beep(f) { try { var ac = ensureAC(), o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.value = 0.08; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.12); } catch (e) {} }
  async function countdown() {
    var c = document.createElement("div"); c.className = "cd"; $("#ldStage").appendChild(c);
    for (var n of ["3", "2", "1"]) { c.textContent = n; beep(n === "1" ? 660 : 440); await wait(800); if (S.mode === "idle") break; }
    c.remove();
  }
  var BGM_SRC = "../nong-trai/music/nhac-nen.mp3";
  async function bgmLoad() { if (S.bgmBuf || !S.actx) return S.bgmBuf; try { var r = await fetch(BGM_SRC); if (!r.ok) return null; var ab = await r.arrayBuffer(); S.bgmBuf = await new Promise(function (ok, no) { S.actx.decodeAudioData(ab, ok, no); }); } catch (e) { S.bgmBuf = null; } return S.bgmBuf; }
  function bgmStart(dest, secs) {
    bgmStop(true); if (!S.bgmBuf || !dest || !S.bgm) return;
    try {
      var ac = S.actx, t = ac.currentTime, src = ac.createBufferSource(), env = ac.createGain(), g = ac.createGain();
      src.buffer = S.bgmBuf; src.loop = true; g.gain.value = BGM_GAIN; env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(1, t + 1.2);
      if (secs > 5) { env.gain.setValueAtTime(1, t + secs - 2.5); env.gain.linearRampToValueAtTime(0, t + secs - 0.15); }
      src.connect(env); env.connect(g); g.connect(dest); src.start(t); S.BG = { src: src, g: g };
    } catch (e) { S.BG = null; }
  }
  function bgmStop(now) { if (!S.BG) return; var b = S.BG; S.BG = null; try { if (now) b.src.stop(); else { var t = S.actx.currentTime; b.g.gain.setValueAtTime(b.g.gain.value, t); b.g.gain.linearRampToValueAtTime(0, t + 0.25); b.src.stop(t + 0.3); } } catch (e) {} }
  function pickMime() { if (!window.MediaRecorder) return ""; return ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1,mp4a.40.2", "video/mp4", "video/webm;codecs=vp8,opus", "video/webm"].find(function (t) { try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; } }) || ""; }
  async function wlOn() { try { if (navigator.wakeLock && !S.wl) { S.wl = await navigator.wakeLock.request("screen"); S.wl.addEventListener("release", function () { S.wl = null; }); } } catch (e) { S.wl = null; } }
  function wlOff() { try { if (S.wl) S.wl.release(); } catch (e) {} S.wl = null; }
  function micUI(n) { var m = $("#ldMic"); if (!m || n === S.micN) return; S.micN = n; Array.prototype.forEach.call(m.querySelectorAll("i"), function (el, k) { el.className = k < n ? (k >= 6 ? "hot" : "on") : ""; }); }
  function micTick() {
    if (!S.an || S.mode === "idle") return;
    S.an.getByteTimeDomainData(S.abuf); var q = 0; for (var i = 0; i < S.abuf.length; i++) { var v = (S.abuf[i] - 128) / 128; q += v * v; }
    var lv = Math.sqrt(q / S.abuf.length); if (lv > 0.012) S.micVoice++;
    micUI(Math.max(0, Math.min(8, Math.round((20 * Math.log10(lv + 1e-5) + 50) / 38 * 8))));
    if (S.micOK && S.mode === "rec" && S.micT0 && !S.micHinted && S.micVoice === 0 && performance.now() - S.micT0 > 12000) { S.micHinted = true; msg("Chưa nghe thấy tiếng con. Con nói to hơn một chút, hoặc đưa máy lại gần hơn nhé.", true); }
  }
  function msg(t, warn) { var m = $("#ldMsg"); if (!m) return; m.hidden = !t; m.textContent = t || ""; m.className = "note" + (warn ? " warn" : ""); }
  function camErr(e) {
    var n = e && e.name;
    if (n === "NoMedia") return "Trang này chưa dùng được camera. Ba mẹ mở trang bằng Safari hoặc Chrome (địa chỉ bắt đầu bằng https) giúp con nhé.";
    if (n === "NotAllowedError" || n === "SecurityError") return IOS ? "iPad chưa cho trang dùng camera và micro. Ba mẹ bấm nút aA ở thanh địa chỉ Safari › Cài đặt trang web › Camera và Micrô chọn Cho phép, rồi tải lại trang. (Hoặc vào Cài đặt › Safari › Camera, Micrô.)" : "Trang chưa được cho phép dùng camera và micro. Ba mẹ bấm biểu tượng ổ khoá hoặc camera cạnh thanh địa chỉ, chọn Cho phép, rồi tải lại trang.";
    if (n === "NotFoundError" || n === "OverconstrainedError") return "Máy không tìm thấy camera hoặc micro.";
    if (n === "NotReadableError" || n === "AbortError") return "Camera hoặc micro đang được ứng dụng khác dùng (FaceTime, Zoom, Zalo…). Ba mẹ tắt ứng dụng đó rồi thử lại.";
    return "Chưa mở được camera và micro.";
  }
  function recNote(t) { S.recWarn = (S.recWarn ? S.recWarn + " " : "") + t; }

  /* ---------- bắt đầu / dừng ---------- */
  function setBusy(b) {
    $("#ldBp").hidden = b; $("#ldGo").hidden = b; $("#ldPractice").hidden = b; $("#ldStop").hidden = !b;
    ["#ldGuide", "#ldBgm", "#ldSpd"].forEach(function (s) { var e = $(s); if (e) e.disabled = b; });
    if (!b) { $("#ldTm").textContent = ""; $("#ldMic").hidden = true; stopArmReset(); }
    document.body.classList.toggle("focus", b); if (b) { try { window.scrollTo(0, 0); } catch (e) {} }
    $("#ldPerm").hidden = b || !!LSG("lt7_camok", false);
  }
  function stopArmReset() { S.stopArm = 0; var b = $("#ldStop"); if (!b) return; b.classList.remove("arm"); $("#ldStopTxt").textContent = "Dừng"; }
  function preload() {
    return Promise.all(S.slides.map(function (sl) {
      var m = getImg(sl.img); if (!m || m.complete) return null;
      return new Promise(function (ok) { m.onload = m.onerror = ok; setTimeout(ok, 4000); });
    }));
  }
  async function begin(recording) {
    if (S.mode !== "idle") return;
    $("#ldReview").hidden = true; $("#recover").hidden = true; msg(""); S.camFail = ""; S.recWarn = "";
    if (!S.slides.length) { msg("Phần này chưa có gì để lồng tiếng.", true); return; }
    /* "mở khoá" tiếng cô ngay trong lúc con bấm nút: iPad chỉ cho audio phát khi lệnh play() đến từ một lần chạm */
    try { var a = ga(); a.muted = true; a.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA="; var pp = a.play(); if (pp && pp.then) pp.then(function () { if (S.mode === "idle") a.pause(); a.muted = false; }).catch(function () { a.muted = false; }); } catch (e) {}
    try { var ac = ensureAC(); if (ac) await ac.resume(); } catch (e) {}
    var bgP = S.bgm ? bgmLoad() : null;
    S.lay = {}; await preload();
    if (!recording) { S.camFail = ""; return run(false); }
    var cam;
    try { if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw { name: "NoMedia" }; cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { S.camFail = camErr(e) + " Con vẫn tập lồng tiếng được, chỉ là không quay video."; msg(S.camFail, true); return run(false); }
    S.cam = cam; SSV("lt7_camok", true);
    var v = document.createElement("video"); v.muted = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.srcObject = cam; S.camV = v;
    S.sideCam = window.matchMedia("(min-width:820px)").matches;
    if (S.sideCam) { S.rc = document.createElement("canvas"); S.rc.width = CW + 720; S.rc.height = CH; S.rx = S.rc.getContext("2d"); var f = $("#camframe"); f.appendChild(v); f.hidden = false; $("#ldUnder").classList.add("cam"); }
    await v.play().catch(function () {});
    var src = S.rc || S.cv, mime = pickMime(), vs = src.captureStream ? src.captureStream(30) : null;
    if (!vs || !window.MediaRecorder) { S.camFail = (IOS ? "iPad này chưa quay được video trong trang web (cần iPadOS 14.5 trở lên: Cài đặt › Cài đặt chung › Cập nhật phần mềm)." : "Trình duyệt này chưa ghi được video. Hãy dùng Chrome, Edge hoặc Safari bản mới.") + " Con vẫn tập lồng tiếng được."; msg(S.camFail, true); stopCam(); return run(false); }
    /* iPad hay làm AudioContext tạm dừng sau khi bật micro: nếu không chạy thì ghi thẳng tiếng micro (không nhạc nền) để video không bị câm */
    try { await Promise.race([S.actx.resume(), wait(1200)]); } catch (e) {}
    var atr;
    if (S.actx.state === "running") {
      var dest = S.actx.createMediaStreamDestination(), g = S.actx.createGain(); g.gain.value = 1.4;
      var ms = S.actx.createMediaStreamSource(cam); ms.connect(g).connect(dest);
      S.an = S.actx.createAnalyser(); S.an.fftSize = 512; S.abuf = new Uint8Array(S.an.fftSize); ms.connect(S.an);
      S.BGD = dest; S.micOK = true; atr = dest.stream.getAudioTracks(); if (bgP) await bgP;
    } else { S.BGD = null; S.an = null; S.micOK = false; atr = cam.getAudioTracks(); }
    var chunks = [];
    S.rec = new MediaRecorder(new MediaStream(vs.getVideoTracks().concat(atr)), mime ? { mimeType: mime, videoBitsPerSecond: S.sideCam ? 3000000 : 2000000 } : undefined);
    var rec = S.rec;
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onerror = function () { interrupt("Việc quay video bị lỗi giữa chừng. Con quay lại giúp ba mẹ nhé."); };
    rec.onstop = function () { var type = rec.mimeType || mime || "video/webm"; if (S.rec === rec) S.rec = null; stopCam(); var b = new Blob(chunks, { type: type }), w = S.recWarn; S.recWarn = ""; if (b.size) showReview(b, type, { warn: w }); else if (w) msg(w, true); };
    cam.getTracks().forEach(function (t) { t.addEventListener("ended", function () { interrupt("Camera hoặc micro đã bị ngắt (có thể ứng dụng khác đang dùng). Con quay lại giúp ba mẹ nhé."); }); });
    S.micVoice = 0; S.micHinted = false; S.micN = -1; S.micT0 = 0; $("#ldMic").hidden = !S.an; micUI(0);
    wlOn(); run(true);
  }
  async function run(recording) {
    S.mode = recording ? "rec" : "practice"; S.gen++; var my = S.gen; setBusy(true); S.cur = { i: 0, j: -1 }; S.trKey = ""; trSet();
    if (S.actx && S.actx.state !== "running") { try { await Promise.race([S.actx.resume(), wait(800)]); } catch (e) {} if (S.mode === "idle" || my !== S.gen) return; }
    if (!recording) wlOn();
    await countdown(); if (S.mode === "idle" || my !== S.gen) return;
    S.t0 = performance.now();
    if (recording) {
      var d = document.createElement("div"); d.className = "rec-dot"; d.id = "ldRecDot"; d.textContent = "Đang ghi"; $("#ldStage").appendChild(d);
      S.rec.start(500); S.micT0 = performance.now();
      var tot = 0; S.slides.forEach(function (sl) { sl.lines.forEach(function (ln) { tot += est(ln) / S.speed; }); }); bgmStart(S.BGD, tot);
    }
    var ok = await runSeq(); if (ok && my === S.gen) finish();
  }
  function finish() {
    if (S.mode === "idle") return; var m = S.mode; S.mode = "idle"; S.gen++; stopGuide(); bgmStop(); var d = document.getElementById("ldRecDot"); if (d) d.remove(); setBusy(false); wlOff(); S.cur = { i: 0, j: -1 }; S.trKey = ""; trSet();
    if (m === "rec" && S.micOK && S.micVoice < 6) recNote("Video này gần như chưa thu được tiếng của con. Con thử lồng tiếng lại: nói to hơn một chút, đưa máy lại gần hơn, và xem micro chưa bị tắt.");
    if (S.noVol) recNote("Lần này iPad không hạ nhỏ được tiếng cô nên mình tắt tiếng cô. Con vẫn đọc theo chữ sáng nhé.");
    if (m === "rec" && S.rec && S.rec.state !== "inactive") { var r = S.rec; setTimeout(function () { try { r.stop(); } catch (e) {} }, 300); }
    try { E.done(m === "rec" ? "Quay video" : "Tập không quay"); } catch (e) {}
    if (m === "practice") msg((S.camFail ? S.camFail + " " : "") + "Con giỏi quá! Con đã lồng tiếng xong.");
  }
  /* bị ngắt giữa chừng (chuyển ứng dụng, cuộc gọi, camera bị ứng dụng khác lấy): dừng, giữ phần đã quay, không cộng sao */
  function interrupt(why) {
    if (!S || S.mode === "idle") return; var m = S.mode; S.mode = "idle"; S.gen++; stopGuide(); bgmStop(true); var d = document.getElementById("ldRecDot"); if (d) d.remove(); setBusy(false); wlOff();
    /* về trang đầu: khung truyện không kẹt ở trang đang dở, bản chép lời hết dòng mờ */
    S.cur = { i: 0, j: -1 }; S.trKey = ""; trSet();
    if (m === "rec" && S.rec && S.rec.state !== "inactive") { S.recWarn = why; try { S.rec.stop(); } catch (e) { S.rec = null; stopCam(); msg(why, true); } } else { halt(); msg(why, true); }
  }
  function stopCam() {
    if (S.cam) { S.cam.getTracks().forEach(function (t) { t.stop(); }); S.cam = null; }
    var f = $("#camframe"); if (f) { if (S.camV && S.camV.parentNode === f) f.removeChild(S.camV); f.hidden = true; }
    var u = $("#ldUnder"); if (u) u.classList.remove("cam");
    S.camV = null; S.sideCam = false; S.rc = null; S.rx = null; S.an = null; S.abuf = null; var m = $("#ldMic"); if (m) m.hidden = true;
  }
  function halt() {
    if (!S) return; S.gen++; stopGuide(); bgmStop(true);
    if (S.rec && S.rec.state !== "inactive") { S.rec.onstop = null; try { S.rec.stop(); } catch (e) {} } S.rec = null;
    stopCam(); S.mode = "idle"; var d = document.getElementById("ldRecDot"); if (d) d.remove(); if (HOST) setBusy(false); wlOff(); S.recWarn = ""; S.cur = { i: 0, j: -1 }; S.trKey = ""; if (HOST) trSet();
  }
  function onHide() { if (document.hidden && S && S.mode !== "idle") interrupt("Con vừa chuyển sang ứng dụng khác nên mình dừng quay. Con quay lại từ đầu nhé."); }

  /* ---------- giữ bản sao video chưa lưu trong IndexedDB (iPad hay tải lại trang khi ba mẹ chuyển sang Zalo) ---------- */
  var IDB = {
    open: function () { return new Promise(function (ok, no) { try { var q = indexedDB.open("lt7-clips", 1); q.onupgradeneeded = function () { q.result.createObjectStore("c"); }; q.onsuccess = function () { ok(q.result); }; q.onerror = function () { no(q.error); }; } catch (e) { no(e); } }); },
    run: async function (m, fn) { try { var d = await this.open(); var v = await new Promise(function (ok, no) { var t = d.transaction("c", m), rq = fn(t.objectStore("c")); t.oncomplete = function () { ok(rq && rq.result); }; t.onerror = function () { no(t.error); }; t.onabort = function () { no(t.error); }; }); d.close(); return v; } catch (e) { return null; } }
  };
  var IDBK = "ls-last", idbPut = function (v) { return IDB.run("readwrite", function (s) { return s.put(v, IDBK); }); }, idbGet = function () { return IDB.run("readonly", function (s) { return s.get(IDBK); }); }, idbDel = function () { return IDB.run("readwrite", function (s) { return s.delete(IDBK); }); };
  function me() { try { var u = window.LC && LC.user && LC.user(); return u ? String(u.id) : ""; } catch (e) { return ""; } }
  var fmtMB = function (n) { return (n / 1048576).toFixed(1).replace(".", ","); };
  async function recoverCheck() {
    var box = $("#recover"); if (!box || S.mode !== "idle") return; var r = await idbGet(); if (!box.isConnected) return;
    if (!r || !r.blob || (r.uid && r.uid !== me()) || Date.now() - r.ts > 72 * 3600 * 1e3) { if (r && r.ts && Date.now() - r.ts > 72 * 3600 * 1e3) idbDel(); box.hidden = true; return; }
    if (S.mode !== "idle" || (S.clip && !$("#ldReview").hidden)) return;
    var t = new Date(r.ts), hh = String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0");
    box.hidden = false; box.innerHTML = "<b>Con có 1 video quay xong nhưng chưa lưu</b> (" + esc(r.label) + ", lúc " + hh + ", " + fmtMB(r.blob.size) + ' MB). <span class="row" style="margin-top:8px"><button class="pill" id="recOpen" type="button">Xem và lưu</button><button class="pill" id="recDrop" type="button">Bỏ video này</button></span>';
    $("#recOpen").onclick = function () { box.hidden = true; showReview(r.blob, r.type, { name: r.name, recovered: true, title: "Video con quay lúc " + hh + " (" + esc(r.label) + ")" }); };
    $("#recDrop").onclick = function () { if (confirm("Bỏ video này? Video sẽ bị xoá khỏi máy.")) { idbDel(); box.hidden = true; } };
  }
  function clipSlug(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40); }
  function clipName(type) {
    var d = new Date(), p = function (n) { return String(n).padStart(2, "0"); }, u = null; try { u = window.LC && LC.user && LC.user(); } catch (e) {}
    return [d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()), clipSlug(u && u.name), "littleseed-bai" + E.pos].filter(Boolean).join("_") + "." + (String(type || "").indexOf("mp4") >= 0 ? "mp4" : "webm");
  }
  function saveGuide() {
    if (IOS) return "<b>Cách lưu vào Ảnh (3 bước):</b><br>1. Bấm nút xanh <b>Tải video về máy</b>.<br>2. Trong bảng hiện ra, chọn <b>Lưu video</b> (vuốt lên nếu chưa thấy).<br>3. Mở ứng dụng <b>Ảnh</b> để xem video của con.";
    if (ANDROID) return "<b>Cách lưu:</b> bấm nút xanh <b>Tải video về máy</b>. Máy hiện thông báo tải xong, ba mẹ bấm <b>Mở</b> để xem ngay. Sau này video nằm trong <b>Tệp › Tải xuống</b> hoặc album <b>Download</b> trong ứng dụng Thư viện / Ảnh.";
    return "<b>Cách lưu:</b> bấm nút xanh <b>Tải video về máy</b>. Video được lưu vào thư mục <b>Tải xuống</b> của máy.";
  }
  function showReview(blob, type, o) {
    o = o || {}; if (S.clip) { try { URL.revokeObjectURL(S.clip.url); } catch (e) {} }
    var ext = type.indexOf("mp4") >= 0 ? "mp4" : "webm";
    S.clip = { blob: blob, url: URL.createObjectURL(blob), name: o.name || clipName(type), type: type, saved: false, recovered: !!o.recovered };
    if (!o.recovered && blob.size <= 2e8) idbPut({ blob: blob, type: type, name: S.clip.name, uid: me(), ts: Date.now(), label: "Little Seed Bài " + E.pos });
    var r = $("#ldReview"); r.hidden = false;
    r.innerHTML = '<h3 style="font-size:22px">' + esc(o.title || "Xem lại phần lồng tiếng của con") + '</h3><div class="rv-grid"><video id="rv" controls playsinline src="' + S.clip.url + '"></video><div class="rv-act">' +
      (o.warn ? '<p class="note warn">' + esc(o.warn) + "</p>" : "") +
      '<button class="bigbtn savebtn" id="rSave" type="button">⬇ Tải video về máy</button>' +
      '<div class="row"><button class="pill" id="rPlay" type="button">Xem lại</button>' + (o.recovered ? '<button class="pill" id="rDrop" type="button">Bỏ video này</button>' : '<button class="pill" id="rAgain" type="button">Lồng tiếng lại</button>') + "</div>" +
      '<p class="note" id="rMsg">' + saveGuide() + '</p><p class="hint" id="rInfo">' + fmtMB(blob.size) + " MB · ." + ext + "</p>" + (o.recovered ? "" : fbHTML()) + "</div></div>";
    if (!o.recovered) wireFb();
    $("#rPlay").onclick = function () { var v = $("#rv"); v.currentTime = 0; v.play().catch(function () {}); };
    if (o.recovered) $("#rDrop").onclick = function () { if (confirm("Bỏ video này? Video sẽ bị xoá khỏi máy.")) { idbDel(); r.hidden = true; } };
    else $("#rAgain").onclick = function () { r.hidden = true; begin(true); };
    $("#rSave").onclick = function () { saveClip(); };
    setTimeout(function () { try { r.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 60);
  }
  async function saveClip() {
    var say = function (t, w) { var m = $("#rMsg"); if (!m) return; m.hidden = false; m.className = "note" + (w ? " warn" : ""); m.innerHTML = t; }, clip = S.clip;
    if (!clip.recovered) clip.name = clipName(clip.type);
    var file = new File([clip.blob], clip.name, { type: clip.type.split(";")[0] });
    var saved = function () { clip.saved = true; idbDel(); };
    if (IOS) {
      var p = (navigator.canShare && navigator.canShare({ files: [file] })) ? navigator.share({ files: [file], title: "Video lồng tiếng của con" }) : null;
      if (p) {
        say("Trong bảng vừa hiện ra, ba mẹ chọn <b>Lưu video</b> (vuốt lên nếu chưa thấy) để video vào ứng dụng <b>Ảnh</b>.");
        try { await p; saved(); say("Nếu ba mẹ đã chọn <b>Lưu video</b>: mở ứng dụng <b>Ảnh › Gần đây</b>, video của con nằm ở cuối cùng. Chưa thấy thì bấm lại nút xanh rồi chọn <b>Lưu video</b>."); return; }
        catch (e) { if (e && e.name === "AbortError") { say(saveGuide()); return; } }
      }
    }
    try { var dl = window.claude && window.claude.use ? await window.claude.use("downloads") : null; if (dl) { await dl.save({ filename: clip.name, data: clip.blob }); saved(); say("Đã lưu video vào máy."); return; } } catch (e) { if (e && e.code === "declined") return; }
    var a = document.createElement("a"); a.href = clip.url; a.download = clip.name; document.body.appendChild(a); a.click(); a.remove(); saved();
    var web = clip.name.slice(-5) === ".webm" ? " Video có đuôi .webm: nếu máy chưa mở được thì ba mẹ xem bằng Chrome." : "";
    say(IOS ? "Video đã tải về. Ba mẹ mở <b>Tệp › Tải xuống</b> (hoặc biểu tượng mũi tên ở thanh địa chỉ Safari) để xem. Muốn lưu vào <b>Ảnh</b> thì mở video, bấm nút chia sẻ rồi chọn <b>Lưu video</b>."
      : (ANDROID ? "Video đã tải về. Ba mẹ bấm <b>Mở</b> ở thông báo vừa hiện, hoặc vào <b>Tệp › Tải xuống</b> (hay album <b>Download</b> trong Thư viện / Ảnh)." + web : "Video đã tải về thư mục <b>Tải xuống</b> của máy." + web));
  }

  /* ---------- gửi bài lên nhóm Facebook: ba mẹ sao chép lời đăng, xác nhận đã đăng thì con +5★ (một lần cho mỗi bài) ---------- */
  function fbWho() { try { var u = window.LC && LC.user && LC.user(); if (!u) return { ten: "", tuoi: "", id: "" }; return { ten: u.name || "", tuoi: window.FBMAU ? FBMAU.tuoiTuChuoi(u.age || (u.reg && u.reg.age) || "") : "", id: String(u.id || "") }; } catch (e) { return { ten: "", tuoi: "", id: "" }; } }
  function fbTuViet() { return !!(window.FBMAU && FBMAU.laNgayTuViet(E.pos)); }
  function fbKey() { return LC.doneKey("ls" + E.L.id); }
  function fbCaption() {
    if (window.FBMAU) { var w = fbWho(); return FBMAU.taoLoiDangBai({ ten: w.ten, tuoi: w.tuoi, bai: E.L.title || "", ngay: E.pos, taiKhoan: w.id, lanDoi: S.fbShift, buoiOn: false }); }
    return "Bé nhà mình vừa lồng tiếng Anh – Trung bài “" + E.L.title + "” (Little Seed, Bài " + E.pos + ") trên web Lồng tiếng Anh – Trung Kids của CES. Mỗi ngày 15 phút, học 1 được 2 ngôn ngữ! Cả nhà xem và cổ vũ bé nhé 🎬\n#LongTiengAnhTrung #AnhTrungKids #CES";
  }
  function fbGot() { try { return !!(window.LC && (LC.get(fbKey(), {}) || {}).fb); } catch (e) { return false; } }
  function fbHTML() {
    var got = fbGot(), tv = fbTuViet(), gy = tv ? FBMAU.taoGoiYTuViet({ ten: fbWho().ten, ngay: E.pos }) : null;
    return '<div class="fb" id="fb"><h3>Gửi bài lên nhóm Facebook <span class="star">+5★ thưởng thêm</span></h3>' +
      "<ol><li>Ba mẹ bấm <b>Tải video về máy</b> ở trên để lưu video của con vào máy.</li><li>" + (tv ? esc(gy.buoc2).replace("Sao chép nội dung", "<b>Sao chép nội dung</b>") : "Bấm <b>Sao chép nội dung</b> để lấy sẵn lời đăng bài (ba mẹ sửa lại nếu muốn).") + "</li><li>Bấm <b>Mở nhóm Facebook</b>, đăng video và dán nội dung vào.</li><li>Đăng xong, bấm <b>Ba mẹ đã đăng bài</b> để con nhận thêm 5 sao.</li></ol>" +
      (tv ? '<div class="fbhint"><b>' + esc(gy.tieuDe) + "</b><ul>" + gy.goiY.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<textarea id="fbText" aria-label="Nội dung đăng bài, ba mẹ có thể sửa">' + esc(fbCaption()) + "</textarea>" +
      '<div class="row"><button class="pill save" id="fbCopy" type="button">Sao chép nội dung</button>' + (tv || !window.FBMAU ? "" : '<button class="pill" id="fbNext" type="button">🔄 Chọn mẫu khác</button>') + '<a class="pill" id="fbOpen" href="' + FB_URL + '" target="_blank" rel="noopener">Mở nhóm Facebook</a></div>' +
      '<button class="bigbtn ' + (got ? "got" : "ok") + '" id="fbDone" type="button"' + (got ? " disabled" : "") + ">" + (got ? "Con đã nhận +5★ cho bài này" : "Ba mẹ đã đăng bài · con nhận +5★") + "</button>" +
      '<p class="note" id="fbMsg" hidden></p><button class="pill" id="fbHub" type="button" style="align-self:flex-start">Làm thêm hoạt động bổ trợ ›</button></div>';
  }
  function wireFb() {
    var say = function (t) { var m = $("#fbMsg"); m.hidden = !t; m.textContent = t || ""; };
    var ta0 = $("#fbText"), nx = $("#fbNext");
    if (fbTuViet()) { ta0.placeholder = FBMAU.taoGoiYTuViet({ ten: fbWho().ten, ngay: E.pos }).placeholder; ta0.style.minHeight = "150px"; }
    var made = ta0.value;
    if (nx) nx.onclick = function () { if (ta0.value.trim() && ta0.value !== made && !confirm("Đổi mẫu sẽ thay phần ba mẹ vừa sửa. Ba mẹ muốn đổi không?")) return; S.fbShift++; made = fbCaption(); ta0.value = made; say(""); };
    $("#fbCopy").onclick = async function () {
      var ta = $("#fbText"), ok = "Đã sao chép. Ba mẹ dán vào bài đăng trong nhóm nhé.";
      if (fbTuViet()) { if (!FBMAU.capMeVietDuDai(ta.value)) { say("Ba mẹ viết vài dòng chia sẻ của riêng mình vào khung nhé, rồi hãy sao chép."); ta.focus(); return; } ta.value = FBMAU.ghepHashtag(ta.value, { taiKhoan: fbWho().id, ngay: E.pos }); }
      try { await navigator.clipboard.writeText(ta.value); say(ok); return; } catch (e) {}
      try { ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); if (document.execCommand("copy")) { say(ok); return; } } catch (e) {}
      say("Chưa tự sao chép được. Ba mẹ bấm giữ vào khung chữ rồi chọn Sao chép.");
    };
    $("#fbDone").onclick = function () {
      try {
        if (!(window.LC && LC.user && LC.user())) { say("Con đăng nhập trước thì mới nhận được sao nhé."); return; }
        var k = fbKey(), d = LC.get(k, {}) || {}; if (d.fb) return;
        d.fb = true; LC.set(k, d); if (!E.preview) LC.score("Gửi nhóm Facebook", 5, 5, "Gửi nhóm Facebook · Little Seed Bài " + E.pos);
        var b = $("#fbDone"); b.disabled = true; b.className = "bigbtn got"; b.textContent = "Con đã nhận +5★ cho bài này"; say("Cảm ơn ba mẹ! Con được thưởng thêm 5 sao. 太棒了！");
      } catch (e) { say("Chưa ghi được sao, ba mẹ thử lại giúp con nhé."); }
    };
    var hub = $("#fbHub"); if (hub) hub.onclick = function () { if (E.openHub) E.openHub(); };
  }

  /* ---------- hướng dẫn ---------- */
  var HELP = [
    "Chọn phần muốn lồng (Cả bài, Truyện, Từ · Cụm từ hay Câu). Bấm <b>Bật camera &amp; bắt đầu</b>. Lần đầu máy sẽ hỏi quyền dùng camera và micro: ba mẹ bấm <b>Cho phép</b>. Lỡ bấm Không cho phép thì mở lại ở nút <b>aA</b> trên thanh địa chỉ Safari › Cài đặt trang web.",
    "Đếm 3-2-1 xong, từng trang truyện hiện ra. Mặt con hiện trong khung camera bên cạnh (trên điện thoại là vòng tròn ở góc trên bên phải của hình).",
    "Nhìn <b>Bản chép lời</b>: dòng viền đỏ có nhãn ĐỌC là câu con cần nói lúc này, chữ <b>sáng dần như karaoke</b>. Thấy <b>micro vàng nhấp nháy</b> là đến lượt con nói, tiếng Anh trước, tiếng Trung sau.",
    "Con nhỏ: bật <b>Nghe nhỏ tiếng cô</b> để vừa nghe cô đọc vừa nói theo. Muốn tự nói một mình thì tắt đi. Kéo <b>Tốc độ đọc</b> chậm lại nếu con theo chưa kịp.",
    "Muốn tập trước khi quay: bấm <b>Tập không quay</b>. Xong thì Bản đồ vẫn mở bài kế như quay video.",
    "Quay xong bấm <b>Tải video về máy</b>, rồi đăng lên nhóm Facebook để con nhận thêm 5 sao."
  ];

  /* ---------- vẽ tab ---------- */
  function html() {
    return '<div class="ld-top"><div><h3 style="font-size:24px">Lồng tiếng cùng truyện</h3><p class="hint" id="ldHint">Truyện chạy từng trang, cô đọc nhỏ, chữ sáng dần như karaoke. Mặt con hiện ở khung camera (điện thoại: vòng tròn ở góc hình). Con nói theo, máy quay thành video để xem lại và tải về.</p></div>' +
      '<button class="pill" id="ldHelp" type="button">❓ Hướng dẫn</button></div>' +
      '<p class="note helpbox" id="ldHelpBox" hidden></p>' +
      '<div class="langs" id="ldScope" role="group" aria-label="Chọn phần lồng tiếng"></div>' +
      '<div class="note recover" id="recover" hidden></div>' +
      '<div class="dub"><div class="stage" id="ldStage"><canvas id="ldCv" width="' + CW + '" height="' + CH + '" aria-label="Khung lồng tiếng"></canvas>' +
        '<button class="big-play" id="ldBp" type="button" aria-label="Bật camera và bắt đầu"><span><svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11z"/></svg></span></button></div>' +
      '<div class="side"><div class="gset">' +
        '<label class="switch"><input type="checkbox" id="ldGuide"> Nghe nhỏ tiếng cô để con nói theo</label>' +
        '<label class="switch"><input type="checkbox" id="ldBgm"><span>Thêm nhạc nền nhẹ vào video<small>Con nghe nhạc khi xem lại video đã quay</small></span></label>' +
        '<label class="gs-row" id="ldVolRow"><span>Âm lượng tiếng cô</span><input type="range" id="ldVol" min="0" max="100" step="5"><output id="ldVolV"></output></label>' +
        '<label class="gs-row"><span>Tốc độ đọc</span><input type="range" id="ldSpd" min="0.5" max="1" step="0.05"><output id="ldSpdV"></output></label></div>' +
      '<div id="fpickSlot"></div>' +
      '<p class="note" id="ldPerm" hidden>Lần đầu, máy sẽ hỏi quyền dùng <b>camera</b> và <b>micro</b>. Ba mẹ bấm <b>Cho phép</b> giúp con nhé.</p>' +
      '<div class="ctrl"><button class="bigbtn" id="ldGo" type="button"><svg viewBox="0 0 24 24"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11z"/></svg><span>Bật camera &amp; bắt đầu</span></button>' +
        '<button class="pill" id="ldPractice" type="button">Tập không quay</button>' +
        '<button class="bigbtn stopbtn" id="ldStop" hidden type="button" aria-label="Dừng quay"><svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg><span id="ldStopTxt">Dừng</span></button><span class="time" id="ldTm"></span>' +
        '<span class="mic" id="ldMic" hidden role="img" aria-label="Thanh micro: nhảy lên là máy đang nghe thấy giọng con"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></div>' +
      '<div class="under" id="ldUnder"><div class="tr" id="ldTr" aria-label="Bản chép lời"><div class="tr-h"><b>Bản chép lời</b><span>Chữ sáng dần theo giọng đọc</span></div><ol class="tr-l" id="ldTrl"></ol></div>' +
        '<div class="camframe" id="camframe" hidden aria-label="Camera của con"><img class="kf" id="kf" alt="" hidden></div></div>' +
      '<p class="note" id="ldMsg" hidden></p></div></div><div class="review" id="ldReview" hidden></div>';
  }
  function paintVol() { $("#ldVol").value = S.vol; $("#ldVolV").textContent = S.vol + "%"; $("#ldVolRow").classList.toggle("off", !S.guide); $("#ldVol").disabled = !S.guide; $("#ldSpd").value = S.speed; $("#ldSpdV").textContent = String(S.speed).replace(".", ",") + "×"; }
  function setScope(sc) {
    S.scope = sc; SSV("ls_scope", sc); S.slides = buildSlides(E.L, sc); S.lay = {}; S.cur = { i: 0, j: -1 }; S.trKey = "";
    Array.prototype.forEach.call($("#ldScope").querySelectorAll(".lang"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.s === sc)); });
    trBuild(); trSet();
  }
  function mount(host, env) {
    unmount(); E = env; HOST = host;
    S = { L: env.L, mode: "idle", gen: 0, dead: false, cur: { i: 0, j: -1 }, lay: {}, slides: [], guide: LSG("ls_guide", true), bgm: LSG("ls_bgm", true), vol: LSG("ls_vol", 45), speed: LSG("ls_spd", 0.8), fbShift: 0, micN: -1, lineT0: 0, lineDur: 2000, t0: 0 };
    host.innerHTML = html();
    try { document.fonts.ready.then(function () { if (S) S.lay = {}; }); } catch (e) {}
    S.cv = $("#ldCv"); S.cx = S.cv.getContext("2d");
    var fp = document.getElementById("fpick"); if (fp) { KEEP = fp.parentNode; $("#fpickSlot").appendChild(fp); fp.hidden = false; try { if (window.LTKHUNG) LTKHUNG.set(LTKHUNG.get().id); } catch (e) {} }
    var sc = scopesOf(env.L), want = LSG("ls_scope", "all"); if (!sc.some(function (x) { return x[0] === want; })) want = sc.length ? sc[0][0] : "story";
    $("#ldScope").innerHTML = sc.length > 1 ? sc.map(function (x) { return '<button class="lang" type="button" data-s="' + x[0] + '" aria-pressed="false">' + x[1] + "</button>"; }).join("") : "";
    Array.prototype.forEach.call($("#ldScope").querySelectorAll(".lang"), function (b) { b.onclick = function () { if (S.mode === "idle") setScope(b.dataset.s); }; });
    $("#ldGuide").checked = !!S.guide; $("#ldBgm").checked = !!S.bgm; paintVol();
    $("#ldGuide").onchange = function (e) { S.guide = e.target.checked; SSV("ls_guide", S.guide); paintVol(); };
    $("#ldBgm").onchange = function (e) { S.bgm = e.target.checked; SSV("ls_bgm", S.bgm); };
    $("#ldVol").oninput = function (e) { S.vol = +e.target.value; SSV("ls_vol", S.vol); paintVol(); };
    $("#ldSpd").oninput = function (e) { S.speed = +e.target.value; SSV("ls_spd", S.speed); paintVol(); };
    $("#ldHelp").onclick = function () { var h = $("#ldHelpBox"); if (!h.hidden) { h.hidden = true; return; } h.innerHTML = "<b>Hướng dẫn</b><ol>" + HELP.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ol><button class="x" aria-label="Đóng" type="button">✕</button>'; h.hidden = false; h.querySelector(".x").onclick = function () { h.hidden = true; }; };
    $("#ldGo").onclick = function () { begin(true); }; $("#ldBp").onclick = function () { begin(true); }; $("#ldPractice").onclick = function () { begin(false); };
    $("#ldStop").onclick = function () {
      if (S.mode === "rec" && S.rec && S.rec.state !== "inactive") { if (!S.stopArm) { S.stopArm = 1; var b = $("#ldStop"); b.classList.add("arm"); $("#ldStopTxt").textContent = "Bấm lần nữa để dừng"; setTimeout(function () { if (S && S.mode !== "idle") stopArmReset(); }, 3000); return; } finish(); }
      else halt();
    };
    $("#ldPerm").hidden = !!LSG("lt7_camok", false);
    document.addEventListener("visibilitychange", onHide);
    setScope(want); loop(); recoverCheck();
  }
  function unmount() {
    document.removeEventListener("visibilitychange", onHide);
    if (S) { S.dead = true; cancelAnimationFrame(S.raf); try { halt(); } catch (e) {} if (S.clip && !S.clip.saved) { /* giữ URL để IndexedDB cứu video; không thu hồi */ } }
    var fp = document.getElementById("fpick"); if (fp) { var hold = document.getElementById("fpHold"); if (hold) { hold.appendChild(fp); } }
    document.body.classList.remove("focus"); HOST = null; S = null;
  }
  window.LSDUB = { mount: mount, unmount: unmount, _state: function () { return S; } };
})();
