/* Phần "Hoạt động" của trang bài Little Seed: trang tổng các bước, Trò chơi (Đua vịt, Kéo co), Quiz, Audio nghe ngấm và hộp mở gói 49K.
   Cùng luật, cùng giao diện với trang bài Seedling / Canopy (unit-N/long-tieng) và trò chơi ở assets/games/games.js.
   Khác ở một điểm: Little Seed không có video và bộ câu hỏi soạn tay, nên từ, cụm từ, câu hỏi và audio đều lấy từ chính bài (thẻ từ + lời truyện, đúng giọng đang dùng).
   Trang bài gọi: LSPLAY.mount(tab, host, env), LSPLAY.unmount(), LSPLAY.info(L), LSPLAY.paintLocks(), LSPLAY.arm(rerender).
   env = {L, ROOT, esc, clean, pos, chip, preview, toast, done(khoá), flags(), open(tab), rerender()}  */
(function () {
  "use strict";
  if (window.LSPLAY) return;
  const SPK = '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const LOCK = '<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>';
  const PLAYI = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', PAUSEI = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
  const LOCKED = ["quiz", "audio"];      /* tab cần gói 49K (Trò chơi: Đua vịt miễn phí 3 bài đầu, Kéo co cần gói, nên không khoá cả tab) */
  const RT_QR = "../assets/qr-chuyen-khoan.png";
  let E = null, cur = "", stopFn = null, logWrap = null, ac = null, QA = null, armed = false, reAll = null;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const PAID = () => { try { return !!(window.LC && LC.hasPkg && LC.hasPkg()); } catch (e) { return false; } };
  const mmss = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "--:--";

  /* ---------- chữ Hán có pinyin trên từng chữ (khớp số chữ với số âm tiết; không khớp thì để cả dòng pinyin phía trên) ---------- */
  function rubyZH(zh, py) {
    const a = window.LSPY ? LSPY.align(zh, py) : { ok: false };
    if (a.ok) return a.u.map(u => '<span class="rb"><i>' + esc(u[1]) + '</i><b>' + esc(u[0]) + '</b></span>').join("");
    return '<span class="rb"><i>' + esc(py || "") + '</i><b>' + esc(zh) + '</b></span>';
  }

  /* ---------- từ, cụm từ, lời truyện của bài → kho câu hỏi và danh sách audio ---------- */
  const single = spec => { const s = String(spec || ""); return s && s.indexOf("|") < 0 && s.indexOf("@") < 0 ? s : ""; };   /* chỉ nhận một tệp giọng; câu có tên bé (@ten) bỏ qua */
  const CACHE = {};
  function itemsOf(L) {
    if (CACHE[L.id]) return CACHE[L.id];
    const words = [], phrases = [], seen = {}, fb = (L.pages.find(p => p.img) || {}).img || "";
    const add = (arr, en, zh, py, img, aen, azh) => {
      en = String(en || "").trim(); zh = String(zh || "").trim();
      if (!en || !zh || /___/.test(en + zh) || /[A-Za-z]/.test(zh)) return;   /* câu có tên bé hoặc tên nhân vật Latin: bỏ */
      const ae = single(aen), az = single(azh); if (!ae || !az) return;
      const k = en.toLowerCase(); if (seen[k]) return; seen[k] = 1;
      arr.push({ en, zh, py: py || zh, vi: "", img: img || fb, aen: ae, azh: az });
    };
    L.cards.forEach(c => add(/\s/.test(String(c[0]).trim()) ? phrases : words, c[0], c[1], c[2], c[3], c[4], c[5]));
    L.pages.forEach(p => add(phrases, p.en, p.zh, p.py, p.img, p.ae, p.az));
    return CACHE[L.id] = { words, phrases, pool: words.concat(phrases) };
  }
  function clipsOf(L) {
    const out = [], seen = {}, fb = (L.pages.find(p => p.img) || {}).img || "";
    const push = (spec, text, py, lang, img) => { const s = single(spec); if (!s || !text || /___/.test(text) || seen[s]) return; seen[s] = 1; out.push({ src: s, text: String(text), py: py || "", lang, img: img || fb }); };
    L.pages.forEach(p => { push(p.ae, p.en, "", "en", p.img); push(p.az, p.zh, p.py, "zh", p.img); });
    L.cards.forEach(c => { push(c[4], c[0], "", "en", c[3]); push(c[5], c[1], c[2], "zh", c[3]); });
    return out;
  }

  /* ---------- gói học liệu 49K: chưa mua thì xem thử một phần (giống trang bài Seedling / Canopy) ---------- */
  function copyTxt(t, btn) { const ok = () => { const o = btn.textContent; btn.textContent = "Đã chép"; setTimeout(() => btn.textContent = o, 1500); }; try { navigator.clipboard.writeText(t).then(ok, () => { btn.textContent = "Bấm giữ số để chép"; }); } catch (e) { btn.textContent = "Bấm giữ số để chép"; } }
  function paywall(what, head) {
    const demo = !(window.LC && LC.api), u = window.LC && LC.user && LC.user();
    const ck = u && u.name && u.age ? u.name + " - " + String(u.age).split(" (")[0] : "";
    return '<div class="pw"><div class="pw-h">' + LOCK + '<div><b>' + (head ? esc(head) : "Con vừa học thử " + esc(what)) + '</b><span>Trả một lần 49.000đ, dùng cho tất cả 100 bài học. Chưa tới 500đ mỗi bài.</span></div><span class="pw-price">49K · 100 bài</span></div>' +
      '<ul class="pw-list"><li><b>Game Đua vịt</b> chơi từ bài 4 (3 bài đầu miễn phí)</li><li><b>Game Kéo co</b> kéo quái vật ngã bằng từ con vừa học</li><li><b>Game quiz</b> vui, tích sao đổi quà</li><li><b>Audio nghe ngấm</b> bật loa cho con nghe lúc chơi, lúc ăn</li><li><b>Buổi Zoom</b> ôn tập, luyện phát âm, tăng phản xạ cùng cô giáo Anh – Trung</li></ul>' +
      '<button class="bigbtn pw-buy" type="button">MUA TRỌN BỘ 49K ▶</button>' +
      '<div class="pw-pay" hidden><div class="pw-grid"><div class="pw-qr"><img src="' + RT_QR + '" alt="Mã QR chuyển khoản Techcombank 19032599708014, PHAM DUC ANH" width="180" height="180"><small>Quét bằng app ngân hàng</small></div>' +
      '<dl><dt>Ngân hàng</dt><dd>Techcombank</dd><dt>Số tài khoản</dt><dd><b class="num">19032599708014</b> <button class="pill sm" data-copy="19032599708014">Chép số</button></dd>' +
      '<dt>Chủ tài khoản</dt><dd>PHAM DUC ANH</dd><dt>Số tiền</dt><dd><b>49.000đ</b> <button class="pill sm" data-copy="49000">Chép</button></dd>' +
      '<dt>Nội dung</dt><dd>' + (ck ? '<b>' + esc(ck) + '</b> <button class="pill sm" data-copy="' + esc(ck) + '">Chép</button>' : "Tên con - Tuổi <small>(ví dụ: Bé Bơ - 6 tuổi)</small>") + '</dd></dl></div>' +
      '<ol class="pw-steps"><li>Quét mã QR, chuyển <b>49.000đ</b> với nội dung như trên.</li><li>Chụp màn hình chuyển khoản thành công (bill).</li><li>Gửi bill qua <b>Zalo CES</b>. ' + (demo ? "CES gửi lại <b>mã mở khoá</b>, mẹ nhập vào ô bên dưới." : "CES xác nhận và <b>mở gói cho con</b> theo số điện thoại đăng ký. Mẹ bấm <b>Kiểm tra mở gói</b> bên dưới là con học được ngay.") + '</li></ol>' +
      '<p class="pw-free">Truyện, từ vựng, lồng tiếng và phiếu bài tập vẫn <b>miễn phí</b>, game Đua vịt miễn phí 3 bài đầu. Gói 49K thêm game, quiz, audio và Zoom để con ôn và nhớ lâu hơn.</p>' +
      '<a class="bigbtn pw-zalo" href="https://zalo.me/0974840845" target="_blank" rel="noopener">Gửi bill qua Zalo CES · 0974.840.845</a></div>' +
      (demo ? "" : '<div class="pw-code pw-chk"><label>Đã gửi bill cho CES?</label><div class="row"><button class="bigbtn" type="button" data-chk>Kiểm tra mở gói</button></div><p class="pw-err" aria-live="polite"></p></div>') +
      (!demo ? "" : '<form class="pw-code" novalidate><label for="pwCode">Đã có mã? Nhập mã mở khoá</label><div class="row"><input id="pwCode" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="CES-XXXX"><button class="bigbtn" type="submit">Mở khoá</button></div><p class="pw-err" aria-live="polite"></p></form>') + '</div>';
  }
  function flashPw(X) { const p = X.querySelector(".pw"); if (!p) return; p.scrollIntoView({ behavior: "smooth", block: "start" }); p.classList.remove("flash"); void p.offsetWidth; p.classList.add("flash"); }
  const afterUnlock = () => { paintLocks(); try { LC.cheer(); } catch (x) {} if (reAll) reAll(); };
  function wirePaywall(X) {
    X.querySelectorAll("[data-copy]").forEach(b => b.onclick = () => copyTxt(b.dataset.copy, b));
    const buy = X.querySelector(".pw-buy"); if (buy) buy.onclick = () => { const p = X.querySelector(".pw-pay"); p.hidden = false; buy.hidden = true; p.scrollIntoView({ behavior: "smooth", block: "start" }); };
    const ck = X.querySelector("[data-chk]");
    if (ck) ck.onclick = () => { const err = ck.closest(".pw-chk").querySelector(".pw-err"); ck.disabled = true; err.textContent = "";
      (window.LC && LC.checkPkg ? LC.checkPkg() : Promise.reject({ show: "Trang chưa tải xong, bố mẹ thử lại nhé." })).then(afterUnlock)
        .catch(x => { err.textContent = (x && x.show) || "Chưa mở được, bố mẹ thử lại nhé."; ck.disabled = false; }); };
    const f = X.querySelector("form.pw-code"); if (!f) return;
    f.onsubmit = e => { e.preventDefault(); const err = f.querySelector(".pw-err"), btn = f.querySelector("button"); btn.disabled = true; err.textContent = "";
      (window.LC && LC.unlock ? LC.unlock(f.querySelector("input").value) : Promise.reject({ show: "Bố mẹ đăng nhập cho bé trước nhé." })).then(afterUnlock)
        .catch(x => { err.textContent = (x && x.show) || "Chưa mở được, bố mẹ thử lại nhé."; btn.disabled = false; }); };
  }
  function paintLocks() {
    const paid = PAID();
    document.querySelectorAll("#tabs .tab[data-t]").forEach(b => { const lk = !paid && LOCKED.indexOf(b.dataset.t) >= 0; b.classList.toggle("locked", lk); if (lk && !b.querySelector(".lk")) b.insertAdjacentHTML("beforeend", LOCK); if (!lk) { const x = b.querySelector(".lk"); if (x) x.remove(); } });
  }

  /* ---------- âm thanh trong Quiz ---------- */
  function playA(src, btn) {
    if (!src) return; QA = QA || new Audio(); try { QA.pause(); QA.src = E.ROOT + src; const p = QA.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
    if (btn) { btn.classList.add("playing"); QA.onended = () => btn.classList.remove("playing"); }
  }
  function tone(ok) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime; (ok ? [523, 659, 784] : [330, 247]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ok ? "triangle" : "square"; o.frequency.value = f; g.gain.value = .07; o.connect(g).connect(ac.destination); o.start(t + i * .11); o.stop(t + i * .11 + .12); }); } catch (e) {} }

  /* ---------- trang Hoạt động: các bước và hoạt động bổ trợ ---------- */
  function hub(host) {
    const L = E.L, inf = info(L), fl = E.flags(), paid = PAID();
    const imgs = L.pages.map(p => p.img).concat(L.cards.map(c => c[3])).filter(Boolean);
    const th = (i, em) => '<span class="th" aria-hidden="true">' + (imgs.length ? '<img src="' + E.ROOT + imgs[i % imgs.length] + '" alt="" loading="lazy">' : em) + '</span>';
    const steps = [];
    if (L.pages.length) steps.push({ t: "truyen", h: L.kind === "bb" ? "Big Book" : "Truyện", p: "Truyện tự đọc cho con nghe, hết trang tự lật.", f: "truyen", e: "📖" });
    if (L.cards.length || L.sents.length) steps.push({ t: "tu", h: "Từ · Cụm từ · Câu", p: "Thẻ lật Anh – Trung, bấm loa nghe giọng thật.", f: "tu", e: "🃏" });
    if (inf.games) steps.push({ t: "games", h: "Đua vịt", p: "Trả lời đúng để vịt nhảy qua đá.", f: "game", e: "🦆", lock: !paid && E.pos > 3 });
    steps.push({ t: "dub", h: "Lồng tiếng", p: "Bật camera, nói theo truyện rồi xem lại, tải về. Xong được +5★.", f: "long-tieng", e: "🎬" });
    const aux = [];
    if (inf.games) aux.push({ t: "games", k: "Bổ trợ · Chơi", h: "Game Kéo co", p: "Trả lời đúng để kéo quái vật ngã.", e: "🪢", lock: !paid });
    if (inf.quiz) aux.push({ t: "quiz", k: "Bổ trợ · Kiểm tra", h: "Quiz", p: "Câu hỏi từ bài, mỗi câu đúng được +1★.", e: "❓", f: "quiz", lock: !paid });
    if (inf.audio) aux.push({ t: "audio", k: "Bổ trợ · Nghe ngấm", h: "Audio nghe ngấm", p: "Nghe lặp lại cả bài để ngấm dần.", e: "🎧", lock: !paid });
    if (L.wb.length) aux.push({ t: "phieu", k: "Bổ trợ · Ôn tập", h: "Phiếu bài tập", p: "Phiếu bài tập để con ôn tập, in ra làm.", e: "📝" });
    aux.push({ t: "", z: 1, k: "Bổ trợ · Cùng cô", h: "Buổi Zoom", p: "Ôn tập, luyện phát âm cùng cô giáo Anh – Trung.", e: "🎥", lock: !paid });
    const card = (s, i, kk) => {
      const chip = s.f && fl[s.f] ? '<span class="st ok">✓ Đã xong</span>' : s.lock ? '<span class="st lk2">' + LOCK + 'Gói 49K</span>' : "";
      return '<button type="button" class="hc' + (s.f && fl[s.f] ? " done" : "") + (s.lock ? " locked" : "") + '" ' + (s.z ? "data-zoom" : 'data-go="' + s.t + '"') + '>' + th(i, s.e) +
        '<span><small class="lb"><span>' + esc(kk) + '</span>' + chip + '</small><b>' + s.e + " " + esc(s.h) + '</b><p>' + esc(s.p) + '</p></span></button>';
    };
    host.innerHTML = '<div class="hub"><p class="hint" style="margin:0">Con làm lần lượt các bước nhé. Bước nào xong sẽ có dấu ✓.</p>' +
      '<div class="hgrid">' + steps.map((s, i) => card(s, i, "Bước " + (i + 1) + " · " + ({ truyen: "Nghe", tu: "Học từ", games: "Chơi", dub: "Nói" }[s.t]))).join("") + '</div>' +
      '<h3 class="sec">Hoạt động bổ trợ</h3><div class="hgrid">' + aux.map((s, i) => card(s, i + 3, s.k)).join("") + '</div>' +
      '<div id="zoomBox" hidden><p class="note" style="margin-top:6px">Buổi Zoom ôn tập, luyện phát âm, tăng phản xạ cùng cô giáo Anh – Trung. Có trong gói mở khoá cho cả 100 bài học.</p>' + (paid ? "" : paywall("Buổi Zoom", "Mở khoá gói 49K để vào các buổi Zoom cùng cô")) + '</div></div>';
    host.querySelectorAll("[data-go]").forEach(b => b.onclick = () => E.open(b.dataset.go));
    const z = host.querySelector("[data-zoom]"), zb = host.querySelector("#zoomBox");
    if (z) z.onclick = () => { zb.hidden = !zb.hidden; if (!zb.hidden) { wirePaywall(zb); zb.scrollIntoView({ behavior: "smooth", block: "nearest" }); } };
  }

  /* ---------- Trò chơi: Đua vịt (miễn phí 3 bài đầu) và Kéo co (gói 49K), mã ở assets/games/games.js ---------- */
  function hookLog() {
    unhookLog(); const L = window.LC; if (!L || !L.log) return; const orig = L.log;
    L.log = function (type, extra) { try { if (type === "score" && extra && /Đua vịt|Kéo co/.test(extra.game) && E) E.done("game"); } catch (e) {} return orig.apply(this, arguments); };   /* chơi xong một lượt thì bước "Chơi" có dấu ✓ */
    logWrap = { L, orig };
  }
  function unhookLog() { if (logWrap) { try { logWrap.L.log = logWrap.orig; } catch (e) {} logWrap = null; } }
  function games(host) {
    if (!window.LTGAMES) { host.innerHTML = '<p class="note">Trò chơi chưa tải xong, con thử lại sau nhé.</p>'; return; }
    const it = itemsOf(E.L); hookLog();
    LTGAMES.render({ X: host, day: E.pos, D: { words: it.words, phrases: it.phrases }, MR: () => E.ROOT, PAID, shuffle, esc, rubyZH, SPK, LOCK, paywall, wirePaywall });
    stopFn = () => { try { LTGAMES.stop(); } catch (e) {} unhookLog(); };
  }

  /* ---------- Quiz: câu hỏi sinh từ từ, cụm từ, lời truyện của bài (gói 49K, chưa mua thì xem thử 2 câu) ---------- */
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, "");
  const norm = s => " " + String(s || "").toLowerCase().replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim() + " ";
  const same = (a, b) => a.en.toLowerCase() === b.en.toLowerCase() || a.zh === b.zh;
  const near = (a, b) => { const x = norm(a.en), y = norm(b.en); return same(a, b) || x.indexOf(y) >= 0 || y.indexOf(x) >= 0 || a.zh.indexOf(b.zh) >= 0 || b.zh.indexOf(a.zh) >= 0 || plain(a.py) === plain(b.py); };
  function optionsOf(w, pool, n) {
    const rest = pool.filter(x => x !== w), sk = shuffle(rest.filter(x => x.kind === w.kind)), ok = shuffle(rest.filter(x => x.kind !== w.kind)), out = [];
    [].concat(sk.filter(x => !near(w, x)), ok.filter(x => !near(w, x)), sk.filter(x => !same(w, x)), ok.filter(x => !same(w, x))).forEach(x => { if (out.length < n - 1 && out.indexOf(x) < 0 && !out.some(y => same(x, y))) out.push(x); });
    return shuffle([w].concat(out));
  }
  function buildQuiz(it) {
    const pool = it.words.map(w => Object.assign({ kind: "w" }, w)).concat(it.phrases.map(w => Object.assign({ kind: "p" }, w)));
    const W = shuffle(pool.filter(x => x.kind === "w")), P = shuffle(pool.filter(x => x.kind === "p")), take = [], N = Math.min(6, pool.length);
    while (take.length < N && (W.length || P.length)) { if (W.length) take.push(W.pop()); if (take.length < N && P.length) take.push(P.pop()); }
    const flip = Math.random() < .5;
    return shuffle(take).map((w, k) => ({ w, dir: (k % 2 === 0) === flip ? "en2zh" : "zh2en", opts: optionsOf(w, pool, 3) }));
  }
  function quiz(host) {
    const L = E.L, QS = buildQuiz(itemsOf(L)); let qi = 0, qok = 0, doneQ = false; const paid = PAID(), TRIAL = paid ? 0 : 2;
    if (QS.length < 2) { host.innerHTML = '<p class="note">Bài này chưa đủ từ để làm Quiz. Con nghe truyện và lồng tiếng trước nhé.</p>'; return; }
    const draw = () => {
      if (TRIAL && qi >= TRIAL) { host.innerHTML = paywall("2 câu Quiz", "Mở khoá Quiz cho cả 100 bài học, không chỉ bài này") + '<div class="row" style="justify-content:center;margin-top:12px"><button class="pill" type="button" id="qBack">‹ Về trang Hoạt động</button></div>'; wirePaywall(host); host.querySelector("#qBack").onclick = () => E.open("hd"); return; }
      if (qi >= QS.length) {
        const n = QS.length;
        host.innerHTML = '<div class="qend"><h3>Chúc mừng con đã hoàn thành ' + qok + '/' + n + ' câu!</h3><p class="hint">Mỗi câu đúng được 1 sao ⭐. Lồng tiếng xong là xong bài.</p><div class="row" style="justify-content:center"><button class="bigbtn" id="qAgain" type="button">Làm lại</button><button class="pill" id="qDub" type="button">Sang Lồng tiếng ›</button></div></div>';
        if (!doneQ) { doneQ = true; E.done("quiz"); try { if (window.LC && !E.preview) LC.score("Quiz", qok, n, "Little Seed " + L.id); } catch (e) {} }
        host.querySelector("#qAgain").onclick = () => quiz(host); host.querySelector("#qDub").onclick = () => E.open("dub"); return;
      }
      const q = QS[qi], w = q.w, en2zh = q.dir === "en2zh", LT = "ABC";
      host.innerHTML = '<div class="x-head"><p class="hint" style="margin:0">' + (paid ? "Câu " + (qi + 1) + "/" + QS.length : "Xem thử câu " + (qi + 1) + "/" + TRIAL) + ' · ' + (en2zh ? "Nghe và đọc tiếng Anh, chọn từ tiếng Trung cùng nghĩa." : "Nghe tiếng Trung, chọn từ tiếng Anh cùng nghĩa.") + '</p><span class="qscore">⭐ ' + qok + '</span></div>' +
        '<div class="qcard"><div class="qtext"><button class="spk big' + (en2zh ? "" : " zh") + '" id="qSay" type="button" aria-label="Nghe câu hỏi">' + SPK + '</button><div>' + (en2zh ? '<div class="t">' + esc(w.en) + '</div>' : '<div class="t zh">' + rubyZH(w.zh, w.py) + '</div>') + '</div></div>' +
        '<div class="aopts">' + q.opts.map((x, i) => '<div class="aopt" data-i="' + i + '" role="button" tabindex="0"><span class="L">' + LT[i] + '</span>' + (en2zh ? '<span class="ot zh">' + rubyZH(x.zh, x.py) + '</span>' : '<span class="ot">' + esc(x.en) + '</span>') + '<button class="spk' + (en2zh ? " zh" : "") + '" type="button" data-s aria-label="Nghe">' + SPK + '</button></div>').join("") + '</div>' +
        '<div class="qres" id="qRes" hidden></div></div>';
      const say = host.querySelector("#qSay"); say.onclick = () => playA(en2zh ? w.aen : w.azh, say);
      let answered = false; const t0 = performance.now();
      host.querySelectorAll(".aopt").forEach(el => {
        const pick = () => {
          if (answered || performance.now() - t0 < 600) return; answered = true; const i = +el.dataset.i, ok = q.opts[i] === w; if (ok) qok++; tone(ok);
          host.querySelectorAll(".aopt").forEach(o => o.classList.add(q.opts[+o.dataset.i] === w ? "good" : (o === el ? "bad" : "dim")));
          const r = host.querySelector("#qRes"); r.hidden = false;
          r.innerHTML = '<img src="' + E.ROOT + w.img + '" alt=""><div><b class="' + (ok ? "g" : "b") + '">' + (ok ? "Đúng rồi! 太棒了！" : "Chưa đúng, con xem đáp án nhé.") + '</b><p>' + esc(w.en) + ' · ' + esc(w.zh) + ' (' + esc(w.py) + ')</p><button class="bigbtn" id="qNext" type="button">' + (qi < QS.length - 1 && (!TRIAL || qi < TRIAL - 1) ? "Câu tiếp ›" : (TRIAL ? "Tiếp ›" : "Xem kết quả ›")) + '</button></div>';
          setTimeout(() => playA(en2zh ? w.azh : w.aen, null), ok ? 650 : 900);
          host.querySelector("#qNext").onclick = () => { qi++; draw(); }; try { r.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
        };
        el.onclick = e => { const s = e.target.closest("[data-s]"); if (s) { e.stopPropagation(); const x = q.opts[+el.dataset.i]; playA(en2zh ? x.azh : x.aen, s); return; } pick(); };
        el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
      });
      setTimeout(() => { if (cur === "quiz") playA(en2zh ? w.aen : w.azh, null); }, 150);
    };
    stopFn = () => { try { if (QA) QA.pause(); } catch (e) {} };
    draw();
  }

  /* ---------- Audio nghe ngấm: nghe lặp lại cả bài (từng câu truyện rồi từng thẻ từ, Anh trước Trung sau); không cần tệp mp3 riêng ---------- */
  function audio(host) {
    const L = E.L, list = clipsOf(L), paid = PAID();
    if (!list.length) { host.innerHTML = '<p class="note">Bài này chưa có audio để nghe ngấm.</p>'; return; }
    host.innerHTML = '<div class="x-head"><p class="hint" style="margin:0">Bố mẹ bật loa cho con nghe lúc con chơi, lúc ăn, lúc đi xe. Con không cần ngồi nhìn màn hình. Nghe nhiều lần, từ và câu của bài này sẽ <b>ngấm dần</b>.</p></div>' +
      '<div class="na' + (paid ? "" : " lock") + '"><img class="na-pic" id="naPic" src="' + E.ROOT + list[0].img + '" alt=""><div class="na-body"><b class="na-t">' + esc(E.chip) + ' · ' + esc(L.title) + '</b><span class="hint" style="margin:0">' + list.length + ' đoạn · audio nghe ngấm</span>' +
      '<div class="na-now" id="naNow" aria-live="off"></div>' +
      '<div class="na-ctl"><button class="bigbtn" id="naPlay" type="button" aria-label="Phát">' + PLAYI + '<span>Nghe</span></button><label class="switch"><input type="checkbox" id="naLoop" checked> Nghe lặp lại</label><label class="switch">Tốc độ <select id="naSpd" aria-label="Tốc độ nghe"><option value="0.8">Chậm</option><option value="1" selected>Thường</option></select></label></div>' +
      '<input type="range" id="naBar" min="0" max="' + (list.length - 1) + '" step="1" value="0" aria-label="Chọn đoạn"><div class="na-tm"><span id="naCur">1 / ' + list.length + '</span><span id="naDur"></span></div><p class="note" id="naMsg" hidden></p></div></div>' +
      (paid ? "" : paywall("Audio nghe ngấm", "Mở khoá Audio nghe ngấm cho cả 100 bài học, không chỉ bài này"));
    const $ = id => host.querySelector("#" + id), btn = $("naPlay"), bar = $("naBar"), msg = $("naMsg"), now = $("naNow");
    const show = () => { const c = list[idx]; $("naPic").src = E.ROOT + c.img; now.innerHTML = c.lang === "en" ? '<span class="e">' + esc(E.clean(c.text)) + '</span>' : '<span class="z">' + esc(E.clean(c.text)) + '</span>' + (c.py ? '<span class="p">' + esc(c.py) + '</span>' : ""); bar.value = idx; $("naCur").textContent = (idx + 1) + " / " + list.length; };
    let idx = 0, on = false, run = 0, errs = 0, t0 = 0, loop = true, spd = 1;
    show();
    if (!paid) { bar.disabled = true; $("naLoop").disabled = true; $("naSpd").disabled = true; btn.onclick = () => flashPw(host); wirePaywall(host); return; }
    const NA = new Audio(); NA.preload = "auto"; try { NA.setAttribute("playsinline", ""); } catch (e) {}
    const paint = () => { btn.innerHTML = (on ? PAUSEI : PLAYI) + "<span>" + (on ? "Dừng" : "Nghe") + "</span>"; btn.setAttribute("aria-label", on ? "Dừng" : "Phát"); };
    const flush = () => { if (t0) { const s = Math.round((Date.now() - t0) / 1000); t0 = 0; if (s >= 5 && !E.preview) try { window.LC && LC.record("audio", s, "Audio nghe ngấm"); } catch (e) {} } };
    const fail = t => { on = false; run++; try { NA.pause(); } catch (e) {} flush(); paint(); msg.hidden = false; msg.textContent = t; };
    const playIdx = i => { idx = i; show(); NA.src = E.ROOT + list[idx].src; NA.playbackRate = spd; try { NA.preservesPitch = true; } catch (e) {} const p = NA.play(); if (p && p.catch) p.catch(() => fail("Máy chưa phát được. Bố mẹ kiểm tra loa hoặc bấm lại nhé.")); };
    const advance = d => { const my = run; setTimeout(() => { if (!on || my !== run) return; if (idx < list.length - 1) playIdx(idx + 1); else if (loop) playIdx(0); else { on = false; idx = 0; flush(); paint(); show(); } }, d); };
    NA.onended = () => { errs = 0; if (on) advance(600); };
    NA.onerror = () => { if (!on) return; if (++errs >= list.length) { fail("Audio của bài này đang được chuẩn bị. Cô sẽ cập nhật sớm, bố mẹ quay lại sau nhé."); return; } advance(120); };
    btn.onclick = () => {
      msg.hidden = true;
      if (on) { on = false; run++; NA.pause(); flush(); paint(); return; }
      on = true; run++; errs = 0; t0 = Date.now(); paint();
      if (NA.src && NA.src.indexOf(list[idx].src) >= 0 && NA.currentTime > 0 && !NA.ended) { const p = NA.play(); if (p && p.catch) p.catch(() => fail("Máy chưa phát được. Bố mẹ kiểm tra loa hoặc bấm lại nhé.")); } else playIdx(idx);
    };
    $("naLoop").onchange = e => { loop = e.target.checked; };
    $("naSpd").onchange = e => { spd = +e.target.value; NA.playbackRate = spd; };
    bar.oninput = () => { $("naCur").textContent = (+bar.value + 1) + " / " + list.length; };
    bar.onchange = () => { const i = +bar.value; if (on) { run++; errs = 0; playIdx(i); } else { idx = i; show(); try { NA.pause(); NA.removeAttribute("src"); } catch (e) {} } };
    try { if (navigator.mediaSession) { navigator.mediaSession.metadata = new MediaMetadata({ title: E.chip + " · " + L.title, artist: "Anh – Trung Kids · nghe ngấm" }); navigator.mediaSession.setActionHandler("play", () => { if (!on) btn.click(); }); navigator.mediaSession.setActionHandler("pause", () => { if (on) btn.click(); }); } } catch (e) {}
    stopFn = () => { on = false; run++; try { NA.pause(); } catch (e) {} flush(); try { if (navigator.mediaSession) { navigator.mediaSession.setActionHandler("play", null); navigator.mediaSession.setActionHandler("pause", null); } } catch (e) {} };
  }

  /* ---------- giao diện gọi vào ---------- */
  function info(L) { const it = itemsOf(L); return { games: it.pool.length >= 3, quiz: it.pool.length >= 3, audio: clipsOf(L).length >= 2 }; }
  function unmount() { if (stopFn) { try { stopFn(); } catch (e) {} stopFn = null; } unhookLog(); try { if (QA) QA.pause(); } catch (e) {} cur = ""; }
  function mount(tab, host, env) {
    unmount(); E = env; cur = tab; paintLocks();
    if (tab === "hd") hub(host); else if (tab === "games") games(host); else if (tab === "quiz") quiz(host); else if (tab === "audio") audio(host);
  }
  /* CES tick "Kích hoạt học liệu" trong file Mùa 3 → mở bài là tự hỏi lại máy chủ, có gói thì mở khoá ngay không cần bấm */
  function arm(rerender) {
    reAll = rerender; if (armed) return; armed = true;
    setTimeout(() => { try { if (window.LC && LC.api && LC.user() && !PAID()) LC.checkPkg().then(() => { paintLocks(); if (reAll) reAll(); }).catch(() => {}); } catch (e) {} }, 1200);
  }
  window.LSPLAY = { mount, unmount, info, paintLocks, arm, paid: PAID, _rubyZH: rubyZH, _items: itemsOf, _clips: clipsOf };
})();
