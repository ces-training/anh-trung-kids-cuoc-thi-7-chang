/* Câu hỏi cho bố mẹ, hiện trong CỬA SỔ NỔI giữa màn hình (chị Duyên chốt 14/12/2026).
   Hai loại phiếu:
   · "quick" = câu hỏi nhanh Ngày 2 (khu vực, mong muốn): bỏ qua thoải mái, câu chưa trả lời dồn sang ngày sau, mỗi lần tối đa 3 câu.
   · 3 phiếu khảo sát s3 / s7 / s10 (chị chốt 14/12/2026 17:00): hiện khi mở bài Ngày 3, Ngày 7, Ngày 10 (và các ngày sau nếu chưa trả lời).
     "Để sau" được MỘT lần (đóng bằng ×, Esc, "Để sau" hay bấm nền đều tính là một lần); từ lần mở bài kế tiếp phiếu BẮT BUỘC:
     không còn nút đóng, mẹ trả lời đủ các câu có dấu * thì con mới vào học. Ngày 3 không còn 3 câu cũ (biết qua đâu, dùng video, Lead Mom).
   LỊCH HỎI (chị Duyên chốt 28/12/2026), dùng chung cho Little Seed, Seedling, Canopy. "Ngày n" = bài thứ n mà bé mở (đếm số bài khác nhau, không theo số unit):
   · Tài khoản MỚI (chưa học bài nào trước BU_TRUOC): Ngày 2 hỏi nhanh, Ngày 3, Ngày 7, Ngày 10.
   · Tài khoản ĐANG HỌC (đã học trước BU_TRUOC): trả lời bù, mỗi ngày (theo lịch) một phiếu còn thiếu: s3 → s7 → s10 → hỏi nhanh.
     s7 / s10 chỉ hỏi khi bé đã bắt đầu học được 7 / 10 ngày, hoặc đã mở 7 / 10 bài.
   Ngày bắt đầu học và số bài đã mở lấy từ nhật ký trên máy chủ (action=kid), nhớ ở lt7-ks-nhom:<mã bé>; bài mở trên máy này nhớ ở lt7-ks-bai:<mã bé>.
   Trả lời lưu trên máy (lt7-ks:<mã bé>) và gửi về máy chủ (action "ks"). Máy chủ báo lại những khoá đã lưu (done); khoá nào máy chủ chưa xác nhận
   (mất mạng, hoặc máy chủ chưa cập nhật bản mới) được giữ trong hàng đợi lt7-ks-out:<mã bé> và gửi lại ở lần mở bài sau, nên không mất câu trả lời
   và cũng không chặn bé học. Số lần "Để sau" lưu ở lt7-ks-defer:<mã bé>. */
(function () {
  "use strict";
  var GAIN = ["Mạnh dạn, tự tin nói hơn", "Nhớ thêm từ / câu tiếng Anh – tiếng Trung", "Hứng thú học hơn", "Biết cách dùng tài liệu ở nhà tốt hơn"];
  var CHANGE = ["Thích học tiếng Anh – tiếng Trung hơn", "Tự nói từ / câu ở nhà mà không cần nhắc", "Nhớ được từ, câu bằng cả hai ngôn ngữ", "Phát âm, thanh điệu tiếng Trung tốt hơn", "Tự giác mở bài học mỗi ngày"];
  /* 11 hoạt động của mỗi buổi học, đúng tên và thứ tự ở trang /hoat-dong/ (chị Duyên chốt 14/12/2026 21:45) */
  var USEFUL = ["Video", "Từ vựng", "Đọc tiếng Anh", "Đọc tiếng Trung", "Đua vịt", "Lồng tiếng", "Game Kéo co", "Quiz", "Audio nghe ngấm", "Phiếu bài tập", "Buổi Zoom"];
  var WORRY = ["Thời gian của con và bố mẹ", "Chi phí", "Sợ con quá tải khi học hai ngôn ngữ", "Chưa biết lộ trình nào phù hợp với con", "Không có băn khoăn gì"];

  var SETS = {
    quick: { badge: "30 giây", title: "Mẹ ơi, mẹ giúp cô trả lời nhanh vài thông tin để cô hỗ trợ bé tốt hơn nhé" },
    s3: { d: 3, badge: "1 phút", title: "Mẹ ơi, mẹ hỏi con vài điều về những bài học vừa rồi giúp cô nhé" },
    s7: { d: 7, badge: "1 phút", title: "Sau 7 ngày học, mẹ chia sẻ cảm nhận để cô đồng hành tốt hơn nhé" },
    s10: { d: 10, badge: "1 phút", title: "Mẹ cho cô biết mong muốn của gia đình về hành trình học của con nhé" }
  };
  var SURVEYS = ["s3", "s7", "s10"];
  var BU_TRUOC = "2026-12-27";   /* bé có hoạt động học trước ngày này là "tài khoản đang học" */
  /* hoạt động của bài Little Seed, theo tên các tab ở trang little-seed/ */
  var USEFUL_LS = ["Truyện", "Big Book", "Từ · Cụm từ · Câu", "Lồng tiếng", "Đua vịt", "Game Kéo co", "Quiz", "Audio nghe ngấm", "Phiếu bài tập", "Buổi Zoom"];

  /* k = khoá lưu (máy chủ ghi theo khoá này) · set = phiếu · d = ngày bắt đầu hỏi · req = bắt buộc (chỉ ở 3 phiếu khảo sát)
     type: text (một dòng) · long (nhiều dòng) · one (chọn một) · many (chọn nhiều) · chips = luôn hiện nút bấm, không thả xuống */
  var Q = [
    { k: "area", set: "quick", d: 2, t: "Gia đình mình đang sống ở tỉnh/thành nào?", type: "text", ph: "Ví dụ: Hà Nội", ac: "address-level1" },
    { k: "wish", set: "quick", d: 2, t: "Mẹ mong con được gì khi tham gia thử thách?", s: "Chọn được nhiều ý", type: "many", other: true, otherPh: "Mong muốn khác của mẹ",
      o: ["Con tăng vốn từ, nói được câu đơn và rèn kỹ năng đọc Anh – Trung", "Làm quen và thực hành song ngữ Anh – Trung tự nhiên", "Tạo thói quen học mỗi ngày (15 phút/ngày)", "Có thêm môi trường và tài liệu chuẩn để mẹ đồng hành cùng con"] },

    /* Ngày 3 */
    { k: "s3_feel", set: "s3", d: 3, req: true, t: "Sau bài học, con cảm thấy thế nào?", s: "Bố mẹ hỏi con nhé", type: "one", chips: true,
      o: ["😍 Rất vui, muốn học tiếp", "🙂 Vui", "😐 Bình thường", "🙁 Chưa thích lắm"] },
    { k: "s3_fav", set: "s3", d: 3, req: true, t: "Con thích nhất phần nào trong bài học?", s: "Bố mẹ hỏi con và ghi lại lời con nói", type: "long", ph: "Ví dụ: con thích phần chơi game" },
    { k: "s3_gain", set: "s3", d: 3, req: true, t: "Theo bố mẹ, con nhận được gì sau buổi học?", s: "Chọn được nhiều ý", type: "many", o: GAIN, other: true, otherPh: "Điều khác mẹ thấy ở con" },
    { k: "s3_better", set: "s3", d: 3, t: "Điều gì giúp buổi sau tốt hơn cho con?", s: "Ví dụ: thời lượng, nội dung, cách dạy, giờ học…", type: "long", ph: "Mẹ viết ngắn gọn cũng được ạ" },

    /* Ngày 7 */
    { k: "s7_change", set: "s7", d: 7, req: true, t: "Sau 7 ngày, bố mẹ thấy con thay đổi thế nào?", s: "Chọn được nhiều ý", type: "many", o: CHANGE },
    { k: "s7_sat", set: "s7", d: 7, req: true, t: "Bố mẹ hài lòng với dự án lồng tiếng ở mức nào?", s: "1 là chưa hài lòng, 5 là rất hài lòng", type: "one", chips: true, o: ["1", "2", "3", "4", "5"] },
    { k: "s7_useful", set: "s7", d: 7, req: true, t: "Phần nào của dự án có ích nhất với con?", s: "Chọn được nhiều ý", type: "many", o: USEFUL },

    /* Ngày 10 */
    { k: "s10_goal", set: "s10", d: 10, req: true, t: "Trong 6–12 tháng tới, bố mẹ mong con đạt được điều gì với tiếng Anh và tiếng Trung?", type: "long", ph: "Ví dụ: con tự tin nói được câu đơn giản" },
    { k: "s10_path", set: "s10", d: 10, req: true, t: "Bố mẹ có muốn đăng ký tìm hiểu lộ trình học dài hạn Anh – Trung phù hợp với con không?", type: "one", chips: true,
      o: ["Có, muốn được tư vấn sớm", "Có, nhưng để sau", "Chưa có nhu cầu"] },
    { k: "s10_worry", set: "s10", d: 10, req: true, t: "Bố mẹ còn băn khoăn gì khi cho con học tiếp?", s: "Chọn được nhiều ý", type: "many", o: WORRY, other: true, otherPh: "Băn khoăn khác của mẹ" }
  ];
  var MAX = 3, SHOW_DELAY = 500;

  function open(id, mine) { return Q.some(function (q) { return q.set === id && q.req && mine[q.k] == null; }); }
  function outKey(u) { return "lt7-ks-out:" + u.id; }
  /* máy chủ coi là đã lưu khi danh sách "done" trả về có đủ các khoá vừa gửi */
  function confirmed(j, keys) { return !!(j && j.ok !== false && Array.isArray(j.done) && keys.every(function (k) { return j.done.indexOf(k) >= 0; })); }
  function queueOut(LC, u, ans) {
    var out = LC.get(outKey(u), null) || {};
    Object.keys(ans).forEach(function (k) { out[k] = ans[k]; });
    LC.set(outKey(u), out);
  }
  function resend(LC, u) {
    var out = LC.get(outKey(u), null), keys = out ? Object.keys(out) : [];
    if (!keys.length || !LC.api || /^thu-/.test(u.id)) return;
    LC.post({ action: "ks", id: u.id, ans: out }, 12000).then(function (j) { if (confirmed(j, keys)) LC.set(outKey(u), null); }, function () {});
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function daysFrom(a) { return Math.round((new Date(ymd() + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5) + 1; }   /* ngày đầu tiên tính là 1 */
  function getJson(url, ms) {
    return new Promise(function (res) {
      var to = setTimeout(function () { res(null); }, ms);
      fetch(url).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(to); res(j && j.ok ? j : null); }, function () { clearTimeout(to); res(null); });
    });
  }
  /* từ nhật ký của bé: ngày bắt đầu học và các bài đã mở */
  function readLog(events) {
    var first = "", seen = {};
    events.forEach(function (e) {
      if (e[5] === "Tặng sao") return;
      var d = ymd(e[0]); if (!first || d < first) first = d;
      if (+e[3] > 0) seen["u" + e[3]] = 1;
      var m = /^Little Seed ([a-z]+\d+)/.exec(String(e[11] || "")); if (m) seen[m[1]] = 1;
    });
    return { first: first, seen: seen };
  }

  /* bai = mã bài đang mở: "u8" (Seedling, Canopy) hoặc "d3", "bb1" (Little Seed) */
  function start(bai, still) {
    var LC = window.LC; if (!LC || !LC.user || LC.preview) return;
    var u = LC.user(); if (!u) return;
    var key = "lt7-ks:" + u.id, mine = LC.get(key, {}) || {}, gKey = "lt7-ks-nhom:" + u.id, sKey = "lt7-ks-bai:" + u.id;
    resend(LC, u);
    var seen = LC.get(sKey, {}) || {}; seen[bai] = 1; LC.set(sKey, seen);
    var ready = function (serverDone, g) {
      if (still && !still()) return;
      (serverDone || []).forEach(function (k) { if (mine[k] == null) mine[k] = true; });
      var n = Object.keys(seen).length, bu = !!(g && g.first && g.first < BU_TRUOC), today = ymd(), lastKey = "lt7-ks-ngay:" + u.id;
      var reached = function (d) { return n >= d || (bu && daysFrom(g.first) >= d); };
      /* trả lời bù: mỗi ngày một phiếu */
      if (bu && LC.get(lastKey, "") === today) return;
      /* phiếu khảo sát 3 mốc đi trước: lấy phiếu chưa xong đầu tiên; đã "Để sau" một lần thì từ nay bắt buộc */
      var sid = SURVEYS.filter(function (id) { return (bu && id === "s3" || reached(SETS[id].d)) && open(id, mine); })[0];
      var opt = { bai: bai, bu: bu, sent: function () { LC.set(lastKey, today); } };
      if (sid) {
        var must = ((LC.get("lt7-ks-defer:" + u.id, {}) || {})[sid] || 0) >= 1;
        var dueS = Q.filter(function (q) { return q.set === sid; }).map(function (q) {
          if (q.k !== "s7_useful" || /^u/.test(bai)) return q;
          var c = {}; for (var k in q) c[k] = q[k]; c.o = USEFUL_LS; return c;
        });
        render(LC, u, opt, key, mine, sid, dueS, must);
        return;
      }
      try { if (sessionStorage.getItem("lt7-ks-later:" + u.id) === bai) return; } catch (e) {}
      var due = Q.filter(function (q) { return q.set === "quick" && (bu || n >= q.d) && mine[q.k] == null; }).slice(0, MAX);
      if (due.length) render(LC, u, opt, key, mine, "quick", due, false);
    };
    var g = LC.get(gKey, null), t0 = Date.now();
    /* chờ một chút cho trang bài hiện xong rồi cửa sổ mới nổi lên */
    var go = function (d, g2) { setTimeout(function () { ready(d, g2); }, Math.max(0, SHOW_DELAY - (Date.now() - t0))); };
    if (!LC.api || /^thu-/.test(u.id)) { go([], null); return; }
    var id = encodeURIComponent(u.id);
    Promise.all([
      getJson(LC.api + "?action=ks&id=" + id, 6000),
      g ? null : getJson(LC.api + "?action=kid&id=" + id, 6000)
    ]).then(function (r) {
      if (!g && r[1] && Array.isArray(r[1].events)) {
        var L = readLog(r[1].events);
        g = { first: L.first || ymd() }; LC.set(gKey, g);
        seen = LC.get(sKey, {}) || {}; Object.keys(L.seen).forEach(function (k) { seen[k] = 1; }); LC.set(sKey, seen);
      }
      go(r[0] ? r[0].done : [], g);
    });
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function css() {
    if (document.getElementById("ks-css")) return;
    var s = document.createElement("style");
    s.id = "ks-css";
    s.textContent =
      /* cửa sổ nổi */
      ".ks-ov{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(31,45,69,.55);animation:ksfade .2s ease-out}" +
      "@keyframes ksfade{from{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ks-ov{animation:none}}" +
      ".ks-win{position:relative;width:min(720px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);display:flex}" +
      ".ks-x{position:absolute;top:10px;right:10px;z-index:3;width:44px;height:44px;border-radius:50%;border:2px solid var(--line,#EAD7B8);background:#fff;color:inherit;font:inherit;font-size:28px;font-weight:800;line-height:1;cursor:pointer;padding:0}" +
      ".ks-x:focus-visible,.ks-later:focus-visible{outline:3px solid var(--good,#2f8f3e);outline-offset:2px}" +
      /* thẻ câu hỏi trong cửa sổ */
      ".ks{--kx:18px;--ky:16px;width:100%;box-sizing:border-box;margin:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;box-shadow:0 18px 50px rgba(0,0,0,.35);" +
      "border:3px solid var(--sun,#FFC94A);border-radius:var(--r-lg,22px);background:#FFFCF2;padding:0 var(--kx);display:grid;gap:14px;align-content:start}" +
      ".ks:focus{outline:none}" +
      ".ks-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-right:48px;margin-top:var(--ky)}.ks-h b{font-family:var(--f-display,inherit);font-size:22px;line-height:1.15}" +
      ".ks-h small{color:var(--muted,#7a6553);font-weight:700;font-size:14px}.ks-h .ks-n{background:var(--sun,#FFC94A);border-radius:999px;padding:2px 10px;font-weight:800;font-size:14px}" +
      ".ks fieldset{border:0;margin:0;padding:0;display:grid;gap:8px;min-width:0}.ks legend{font-weight:800;font-size:17px;padding:0;margin-bottom:2px}" +
      ".ks .ks-s{margin:-2px 0 2px;color:var(--muted,#7a6553);font-size:14px;font-weight:600}" +
      ".ks .ks-intro{margin:-6px 0 0;color:var(--muted,#7a6553);font-size:15px;font-weight:700}" +
      ".ks-req{color:#B42318;font-weight:800}" +
      ".ks fieldset:focus{outline:none}.ks fieldset.ks-miss{outline:3px solid #B42318;outline-offset:6px;border-radius:10px}.ks fieldset.ks-miss legend{color:#B42318}" +
      ".ks-o{display:flex;flex-wrap:wrap;gap:8px}" +
      ".ks-o label{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#fff;border:2px solid var(--line,#EAD7B8);font-weight:700;font-size:15px;cursor:pointer;min-height:44px;line-height:1.3}" +
      ".ks-o label:has(input:checked){border-color:var(--good,#2f8f3e);background:#EEF9EC}" +
      ".ks-o input{accent-color:var(--good,#2f8f3e);width:18px;height:18px;margin:0;flex:none}" +
      ".ks select{font:inherit;font-size:16px;font-weight:700;padding:10px 40px 10px 14px;border:2px solid var(--line,#EAD7B8);border-radius:14px;background:#fff;width:min(460px,100%);min-height:48px;color:inherit;-webkit-appearance:none;appearance:none;" +
      "background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}" +
      ".ks select:focus{outline:none;border-color:var(--good,#2f8f3e)}" +
      ".ks input[type=text]{font:inherit;font-size:17px;font-weight:700;padding:10px 14px;border:2px solid var(--line,#EAD7B8);border-radius:14px;background:#fff;width:min(420px,100%);min-height:46px;box-sizing:border-box}" +
      ".ks textarea{font:inherit;font-size:16px;font-weight:600;padding:10px 14px;border:2px solid var(--line,#EAD7B8);border-radius:14px;background:#fff;width:100%;min-height:84px;box-sizing:border-box;resize:vertical;color:inherit}" +
      ".ks input[type=text]:focus,.ks textarea:focus{outline:none;border-color:var(--good,#2f8f3e)}" +
      /* thanh Gửi / Để sau luôn thấy khi cuộn */
      ".ks-bar{position:sticky;bottom:0;margin:0 calc(-1 * var(--kx));padding:10px var(--kx) var(--ky);background:#FFFCF2;border-top:2px solid var(--line,#EAD7B8);display:grid;gap:6px}" +
      ".ks-b{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.ks-err{margin:0;color:#B42318;font-weight:800}.ks-err:empty{display:none}" +
      ".ks-later{font:inherit;font-weight:800;border:0;background:none;color:var(--muted,#7a6553);text-decoration:underline;cursor:pointer;padding:8px}" +
      ".ks.ok{text-align:center;font-weight:800;font-size:18px;padding-block:28px}.ks.ok small{display:block;margin-top:8px;font-size:14px;color:var(--muted,#7a6553)}" +
      "@media(max-width:480px){.ks{--kx:14px;--ky:14px}.ks-ov{padding:10px}.ks-win{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}.ks-h b{font-size:20px}}";
    document.head.appendChild(s);
  }

  /* must = true: phiếu bắt buộc, không đóng được */
  function render(LC, u, opt, key, mine, setId, due, must) {
    if (document.querySelector(".ks-ov")) return;
    css();
    var S = SETS[setId], survey = setId !== "quick";
    var ov = document.createElement("div");
    ov.className = "ks-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Câu hỏi cho bố mẹ");
    var win = document.createElement("div"); win.className = "ks-win";
    var xb = null;
    if (!must) {
      xb = document.createElement("button");
      xb.type = "button"; xb.className = "ks-x"; xb.setAttribute("aria-label", "Đóng, mẹ trả lời sau"); xb.innerHTML = "&times;";
    }
    var box = document.createElement("form");
    box.className = "ks"; box.setAttribute("novalidate", ""); box.setAttribute("tabindex", "-1");
    var intro = !survey ? "" : '<p class="ks-intro">' + (opt.bu ? "Những ngày trước cô chưa kịp hỏi thăm, mẹ trả lời bù giúp cô phiếu này nhé. " : "") + (must
      ? "Mẹ trả lời xong, con vào học tiếp được ngay nhé. Câu có dấu <span class=\"ks-req\">*</span> cần trả lời."
      : "Câu có dấu <span class=\"ks-req\">*</span> cần trả lời. Mẹ bấm “Để sau” được một lần; lần mở bài tới, mẹ trả lời xong con mới vào học tiếp được nhé.") + "</p>";
    box.innerHTML =
      '<div class="ks-h"><b>' + esc(S.title) + '</b><span class="ks-n">' + esc(S.badge) + '</span></div>' + intro +
      due.map(function (q) {
        var head = '<legend>' + esc(q.t) + (q.req ? '&nbsp;<span class="ks-req" aria-hidden="true">*</span>' : "") + '</legend>' + (q.s ? '<p class="ks-s">' + esc(q.s) + '</p>' : "");
        var fs = '<fieldset data-k="' + q.k + '" tabindex="-1">';
        if (q.type === "text") return fs + head + '<input type="text" name="' + q.k + '" maxlength="80" placeholder="' + esc(q.ph || "") + '"' + (q.ac ? ' autocomplete="' + q.ac + '"' : "") + '></fieldset>';
        if (q.type === "long") return fs + head + '<textarea name="' + q.k + '" rows="3" maxlength="300" placeholder="' + esc(q.ph || "") + '"></textarea></fieldset>';
        if (q.type === "one" && q.o.length > 3 && !q.chips) return fs + head + '<select name="' + q.k + '"><option value="">Chọn…</option>' +
          q.o.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select></fieldset>';
        var ty = q.type === "one" ? "radio" : "checkbox";
        return fs + head + '<div class="ks-o">' +
          q.o.map(function (o) { return '<label><input type="' + ty + '" name="' + q.k + '" value="' + esc(o) + '"><span>' + esc(o) + '</span></label>'; }).join("") +
          (q.other ? '<label><input type="checkbox" name="' + q.k + '" value="__khac"><span>Mục khác</span></label>' : "") +
          '</div>' + (q.other ? '<input type="text" name="' + q.k + '_khac" maxlength="120" placeholder="' + esc(q.otherPh || "Ý khác của mẹ") + '" hidden>' : "") + '</fieldset>';
      }).join("") +
      '<div class="ks-bar"><p class="ks-err" aria-live="polite"></p>' +
      '<div class="ks-b"><button class="bigbtn" type="submit">Gửi</button>' + (must ? "" : '<button class="ks-later" type="button">Để sau</button>') + '</div></div>';
    if (xb) win.appendChild(xb);
    win.appendChild(box); ov.appendChild(win);

    /* mở cửa sổ: khoá cuộn trang phía sau, đưa focus vào cửa sổ (không bật bàn phím) */
    var prevFocus = document.activeElement, html = document.documentElement, prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    document.body.appendChild(ov);
    window.dispatchEvent(new CustomEvent("ks-mo"));
    try { box.focus({ preventScroll: true }); } catch (e) {}

    function closeAll() {
      document.removeEventListener("keydown", onKey, true);
      html.style.overflow = prevOverflow;
      ov.remove();
      window.dispatchEvent(new CustomEvent("ks-dong"));
      try { if (prevFocus && prevFocus.focus && document.contains(prevFocus)) prevFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    function later() {
      if (must) return;
      if (survey) {
        /* "Để sau" một lần: từ lần mở bài kế tiếp phiếu này bắt buộc */
        var d = LC.get("lt7-ks-defer:" + u.id, {}) || {}; d[setId] = (d[setId] || 0) + 1; LC.set("lt7-ks-defer:" + u.id, d);
      } else {
        try { sessionStorage.setItem("lt7-ks-later:" + u.id, opt.bai); } catch (e) {}
      }
      closeAll();
    }
    function dirty() {
      if (box.querySelector("input:checked")) return true;
      return [].some.call(box.querySelectorAll("input[type=text],textarea,select"), function (x) { return (x.value || "").trim() !== ""; });
    }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); later(); return; }
      if (e.key !== "Tab") return;
      var f = [].filter.call(ov.querySelectorAll("button,input,select,textarea"), function (x) { return !x.disabled && !x.hidden && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey && (cur === first || cur === box || !ov.contains(cur))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (cur === last || !ov.contains(cur))) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey, true);

    if (xb) xb.onclick = later;
    var lb = box.querySelector(".ks-later"); if (lb) lb.onclick = later;
    /* bấm ra nền tối để đóng, chỉ khi mẹ chưa điền gì (phiếu bắt buộc thì không đóng) */
    var downOnBg = false;
    ov.addEventListener("mousedown", function (e) { downOnBg = e.target === ov; });
    ov.addEventListener("touchstart", function (e) { downOnBg = e.target === ov; }, { passive: true });
    ov.addEventListener("click", function (e) { if (e.target === ov && downOnBg && !dirty()) later(); downOnBg = false; });

    box.addEventListener("change", function (e) {
      if (e.target.value === "__khac") { var t = box.querySelector('input[name="' + e.target.name + '_khac"]'); if (t) { t.hidden = !e.target.checked; if (e.target.checked) t.focus(); } }
      var fs = e.target.closest && e.target.closest("fieldset"); if (fs) fs.classList.remove("ks-miss");
    });
    box.addEventListener("input", function (e) { var fs = e.target.closest && e.target.closest("fieldset"); if (fs) fs.classList.remove("ks-miss"); });

    /* đọc câu trả lời của một câu; không trả lời thì trả null */
    function read(q) {
      var el = box.elements[q.k];
      if (q.type === "text" || q.type === "long" || (el && el.tagName === "SELECT")) { var v = (el.value || "").replace(/\s+/g, " ").trim(); return v || null; }
      var picked = [].slice.call(box.querySelectorAll('input[name="' + q.k + '"]:checked')).map(function (x) { return x.value; });
      if (q.other && picked.indexOf("__khac") >= 0) {
        picked = picked.filter(function (x) { return x !== "__khac"; });
        var o = (box.elements[q.k + "_khac"].value || "").trim(); if (o) picked.push(o);
      }
      if (!picked.length) return null;
      return q.type === "one" ? picked[0] : picked;
    }

    box.onsubmit = function (e) {
      e.preventDefault();
      var ans = {}, err = box.querySelector(".ks-err");
      [].forEach.call(box.querySelectorAll("fieldset"), function (f) { f.classList.remove("ks-miss"); });
      due.forEach(function (q) { var v = read(q); if (v != null) ans[q.k] = v; });
      if (survey) {
        var miss = due.filter(function (q) { return q.req && ans[q.k] == null; });
        if (miss.length) {
          miss.forEach(function (q) { var f = box.querySelector('fieldset[data-k="' + q.k + '"]'); if (f) f.classList.add("ks-miss"); });
          err.textContent = miss.length === 1 ? "Mẹ trả lời giúp cô câu có dấu * còn thiếu nhé." : "Mẹ trả lời giúp cô " + miss.length + " câu có dấu * còn thiếu nhé.";
          var first = box.querySelector("fieldset.ks-miss");
          if (first) { try { first.focus({ preventScroll: true }); first.scrollIntoView({ block: "center" }); } catch (x) {} }
          return;
        }
      } else if (!Object.keys(ans).length) { err.textContent = "Mẹ chọn ít nhất một câu rồi bấm Gửi nhé."; return; }
      Object.keys(ans).forEach(function (k) { mine[k] = ans[k]; });
      LC.set(key, mine); opt.sent();
      var btn = box.querySelector("button[type=submit]"); btn.disabled = true;
      var finish = function (sent) {
        if (!sent) queueOut(LC, u, ans);   /* chưa chắc máy chủ đã lưu: giữ lại, lần mở bài sau gửi lại */
        var left = due.filter(function (q) { return q.req ? mine[q.k] == null : (!survey && mine[q.k] == null); }).length;
        box.className = "ks ok";
        box.innerHTML = (left ? "Cảm ơn mẹ! Câu còn lại cô hỏi mẹ vào lần sau nhé." : "Cảm ơn mẹ đã chia sẻ! 🌱") +
          (sent ? "" : "<small>Cô đã lưu lại, web sẽ gửi khi mạng ổn nhé.</small>");
        setTimeout(closeAll, sent ? 2200 : 3200);
      };
      if (LC.api && !/^thu-/.test(u.id)) {
        LC.post({ action: "ks", id: u.id, ans: ans }, 12000).then(function (j) { finish(confirmed(j, Object.keys(ans))); }, function () { finish(false); });
      } else finish(true);
    };
  }

  /* trang bài Little Seed tự gọi mỗi khi bé mở một bài (đổi bài không tải lại trang) */
  window.KHAOSAT = { mo: start };
  var auto = function () { var n = window.LC && LC.unit; if (n) start("u" + n); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto); else auto();
})();
