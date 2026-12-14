/* Câu hỏi nhanh cho bố mẹ: hỏi dần từ Ngày 2, mỗi ngày 2–3 câu (chị Duyên chốt 14/12/2026).
   Trình độ Anh/Trung đã hỏi lúc đăng ký nên không hỏi lại. Ngày 2: khu vực, mong muốn · Ngày 3: biết qua đâu, dùng video, Lead Mom.
   Câu chưa trả lời được dồn sang ngày sau (mỗi lần tối đa 3 câu). Câu mẹ đã trả lời trong Google Form thì không hỏi lại.
   Trả lời lưu trên máy (lt7-ks:<mã bé>) và gửi về máy chủ (action "ks") → file Anh Trung Kids Mùa 3.
   HIỂN THỊ (chị Duyên chốt 14/12/2026 16:42): phiếu mở trong CỬA SỔ NỔI giữa màn hình, nền tối phía sau, bài học vẫn thấy dưới nền.
   Đóng bằng nút ×, "Để sau", phím Esc, hoặc bấm ra nền khi chưa điền gì (đã điền dở thì bấm nền không đóng, tránh mất chữ). Đóng = hỏi lại ở lần mở sau. */
(function () {
  "use strict";
  var Q = [
    { k: "area", d: 2, t: "Gia đình mình đang sống ở tỉnh/thành nào?", type: "text", ph: "Ví dụ: Hà Nội" },
    { k: "wish", d: 2, t: "Mẹ mong con được gì khi tham gia thử thách?", s: "Chọn được nhiều ý", type: "many", other: true,
      o: ["Con tăng vốn từ, nói được câu đơn và rèn kỹ năng đọc Anh – Trung", "Làm quen và thực hành song ngữ Anh – Trung tự nhiên", "Tạo thói quen học mỗi ngày (15 phút/ngày)", "Có thêm môi trường và tài liệu chuẩn để mẹ đồng hành cùng con"] },
    { k: "src", d: 3, t: "Mẹ biết thử thách qua đâu?", s: "Chọn được nhiều ý", type: "many",
      o: ["Cộng đồng Facebook", "Cộng đồng Zalo", "Người quen giới thiệu", "Đã tham gia mùa 2", "Đã tham gia mùa 3"] },
    { k: "video", d: 3, t: "Về việc dùng video lồng tiếng của con để lan toả niềm vui học tập", type: "one",
      o: ["Cho phép CES cứ dùng video của bé để đăng truyền thông và dựng video recap cuối chặng nhé!", "Dạ chưa, mình chỉ lưu trong nhóm để cô nhận xét cho bé thôi ạ."] },
    { k: "lead", d: 3, t: "Mẹ có muốn thử làm \"Lead Mom\" đồng hành mở bài và truyền lửa cùng nhóm không ạ?", type: "one",
      s: "Lead Mom hướng dẫn một nhóm mẹ, đăng bài lúc 9h sáng mỗi ngày để các mẹ nhận tài liệu và bình luận video của con, động viên các mẹ cùng về đích. Quyền lợi: FREE trọn bộ tài liệu cả chặng và được hướng dẫn phương pháp đồng hành cùng con.",
      o: ["Dạ có, Mẹ đăng ký làm Lead Mom đồng hành cùng nhóm nhé!", "Dạ thôi, lần này Mẹ xin tham gia như các mẹ khác để đồng hành cùng con."] }
  ];
  var MAX = 3, SHOW_DELAY = 500;

  function start() {
    var LC = window.LC; if (!LC || !LC.user) return;
    var u = LC.user(), day = LC.unit || 0;
    if (!u || day < 2) return;
    var key = "lt7-ks:" + u.id, mine = LC.get(key, {}) || {};
    try { if (sessionStorage.getItem("lt7-ks-later:" + u.id) === String(day)) return; } catch (e) {}
    var ready = function (serverDone) {
      (serverDone || []).forEach(function (k) { if (mine[k] == null) mine[k] = true; });
      var due = Q.filter(function (q) { return q.d <= day && mine[q.k] == null; }).slice(0, MAX);
      /* chờ một chút cho trang bài hiện xong rồi cửa sổ mới nổi lên */
      if (due.length) setTimeout(function () { render(LC, u, day, key, mine, due); }, SHOW_DELAY);
    };
    if (!LC.api) { ready([]); return; }
    var done = false, to = setTimeout(function () { if (!done) { done = true; ready([]); } }, 4000);
    fetch(LC.api + "?action=ks&id=" + encodeURIComponent(u.id)).then(function (r) { return r.json(); })
      .then(function (j) { if (done) return; done = true; clearTimeout(to); ready(j && j.ok ? j.done : []); })
      .catch(function () { if (done) return; done = true; clearTimeout(to); ready([]); });
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function css() {
    var s = document.createElement("style");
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
      ".ks-o{display:flex;flex-wrap:wrap;gap:8px}" +
      ".ks-o label{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#fff;border:2px solid var(--line,#EAD7B8);font-weight:700;font-size:15px;cursor:pointer;min-height:44px;line-height:1.3}" +
      ".ks-o label:has(input:checked){border-color:var(--good,#2f8f3e);background:#EEF9EC}" +
      ".ks-o input{accent-color:var(--good,#2f8f3e);width:18px;height:18px;margin:0;flex:none}" +
      ".ks select{font:inherit;font-size:16px;font-weight:700;padding:10px 40px 10px 14px;border:2px solid var(--line,#EAD7B8);border-radius:14px;background:#fff;width:min(460px,100%);min-height:48px;color:inherit;-webkit-appearance:none;appearance:none;" +
      "background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}" +
      ".ks select:focus{outline:none;border-color:var(--good,#2f8f3e)}" +
      ".ks input[type=text]{font:inherit;font-size:17px;font-weight:700;padding:10px 14px;border:2px solid var(--line,#EAD7B8);border-radius:14px;background:#fff;width:min(420px,100%);min-height:46px;box-sizing:border-box}" +
      ".ks input[type=text]:focus{outline:none;border-color:var(--good,#2f8f3e)}" +
      /* thanh Gửi / Để sau luôn thấy khi cuộn */
      ".ks-bar{position:sticky;bottom:0;margin:0 calc(-1 * var(--kx));padding:10px var(--kx) var(--ky);background:#FFFCF2;border-top:2px solid var(--line,#EAD7B8);display:grid;gap:6px}" +
      ".ks-b{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.ks-err{margin:0;color:#B42318;font-weight:800}.ks-err:empty{display:none}" +
      ".ks-later{font:inherit;font-weight:800;border:0;background:none;color:var(--muted,#7a6553);text-decoration:underline;cursor:pointer;padding:8px}" +
      ".ks.ok{text-align:center;font-weight:800;font-size:18px;padding-block:28px}" +
      "@media(max-width:480px){.ks{--kx:14px;--ky:14px}.ks-ov{padding:10px}.ks-win{max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px)}.ks-h b{font-size:20px}}";
    document.head.appendChild(s);
  }

  function render(LC, u, day, key, mine, due) {
    css();
    var ov = document.createElement("div");
    ov.className = "ks-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Câu hỏi nhanh cho bố mẹ");
    var win = document.createElement("div"); win.className = "ks-win";
    var xb = document.createElement("button");
    xb.type = "button"; xb.className = "ks-x"; xb.setAttribute("aria-label", "Đóng, mẹ trả lời sau"); xb.innerHTML = "&times;";
    var box = document.createElement("form");
    box.className = "ks"; box.setAttribute("novalidate", ""); box.setAttribute("tabindex", "-1");
    box.innerHTML =
      '<div class="ks-h"><b>Mẹ ơi, trả lời nhanh ' + due.length + ' câu nhé</b><span class="ks-n">30 giây</span>' +
      '<small>Giúp cô hiểu con hơn để đồng hành tốt hơn.</small></div>' +
      due.map(function (q) {
        var head = '<legend>' + esc(q.t) + '</legend>' + (q.s ? '<p class="ks-s">' + esc(q.s) + '</p>' : "");
        if (q.type === "text") return '<fieldset data-k="' + q.k + '">' + head + '<input type="text" name="' + q.k + '" maxlength="80" placeholder="' + esc(q.ph || "") + '" autocomplete="address-level1"></fieldset>';
        if (q.type === "one" && q.o.length > 3) return '<fieldset data-k="' + q.k + '">' + head + '<select name="' + q.k + '"><option value="">Chọn…</option>' +
          q.o.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join("") + '</select></fieldset>';
        var ty = q.type === "one" ? "radio" : "checkbox";
        return '<fieldset data-k="' + q.k + '">' + head + '<div class="ks-o">' +
          q.o.map(function (o) { return '<label><input type="' + ty + '" name="' + q.k + '" value="' + esc(o) + '"><span>' + esc(o) + '</span></label>'; }).join("") +
          (q.other ? '<label><input type="checkbox" name="' + q.k + '" value="__khac"><span>Mục khác</span></label>' : "") +
          '</div>' + (q.other ? '<input type="text" name="' + q.k + '_khac" maxlength="120" placeholder="Mong muốn khác của mẹ" hidden>' : "") + '</fieldset>';
      }).join("") +
      '<div class="ks-bar"><p class="ks-err" aria-live="polite"></p>' +
      '<div class="ks-b"><button class="bigbtn" type="submit">Gửi</button><button class="ks-later" type="button">Để sau</button></div></div>';
    win.appendChild(xb); win.appendChild(box); ov.appendChild(win);

    /* mở cửa sổ: khoá cuộn trang phía sau, đưa focus vào cửa sổ (không bật bàn phím) */
    var prevFocus = document.activeElement, html = document.documentElement, prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    document.body.appendChild(ov);
    try { box.focus({ preventScroll: true }); } catch (e) {}

    function closeAll() {
      document.removeEventListener("keydown", onKey, true);
      html.style.overflow = prevOverflow;
      ov.remove();
      try { if (prevFocus && prevFocus.focus && document.contains(prevFocus)) prevFocus.focus({ preventScroll: true }); } catch (e) {}
    }
    function later() {
      try { sessionStorage.setItem("lt7-ks-later:" + u.id, String(day)); } catch (e) {}
      closeAll();
    }
    function dirty() {
      if (box.querySelector("input:checked")) return true;
      return [].some.call(box.querySelectorAll("input[type=text],select"), function (x) { return (x.value || "").trim() !== ""; });
    }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); later(); return; }
      if (e.key !== "Tab") return;
      var f = [].filter.call(ov.querySelectorAll("button,input,select"), function (x) { return !x.disabled && !x.hidden && x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey && (cur === first || cur === box || !ov.contains(cur))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (cur === last || !ov.contains(cur))) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey, true);

    xb.onclick = later;
    box.querySelector(".ks-later").onclick = later;
    /* bấm ra nền tối để đóng, chỉ khi mẹ chưa điền gì */
    var downOnBg = false;
    ov.addEventListener("mousedown", function (e) { downOnBg = e.target === ov; });
    ov.addEventListener("touchstart", function (e) { downOnBg = e.target === ov; }, { passive: true });
    ov.addEventListener("click", function (e) { if (e.target === ov && downOnBg && !dirty()) later(); downOnBg = false; });

    box.addEventListener("change", function (e) {
      if (e.target.value === "__khac") { var t = box.querySelector('input[name="' + e.target.name + '_khac"]'); if (t) { t.hidden = !e.target.checked; if (e.target.checked) t.focus(); } }
    });
    box.onsubmit = function (e) {
      e.preventDefault();
      var ans = {}, err = box.querySelector(".ks-err");
      due.forEach(function (q) {
        if (q.type === "text" || box.elements[q.k].tagName === "SELECT") { var v = box.elements[q.k].value.replace(/\s+/g, " ").trim(); if (v) ans[q.k] = v; return; }
        var picked = [].slice.call(box.querySelectorAll('input[name="' + q.k + '"]:checked')).map(function (x) { return x.value; });
        if (q.other && picked.indexOf("__khac") >= 0) {
          picked = picked.filter(function (x) { return x !== "__khac"; });
          var o = (box.elements[q.k + "_khac"].value || "").trim(); if (o) picked.push(o);
        }
        if (picked.length) ans[q.k] = q.type === "one" ? picked[0] : picked;
      });
      if (!Object.keys(ans).length) { err.textContent = "Mẹ chọn ít nhất một câu rồi bấm Gửi nhé."; return; }
      Object.keys(ans).forEach(function (k) { mine[k] = ans[k]; });
      LC.set(key, mine);
      var btn = box.querySelector("button[type=submit]"); btn.disabled = true;
      var finish = function () {
        var left = due.filter(function (q) { return mine[q.k] == null; }).length;
        box.className = "ks ok";
        box.innerHTML = left ? "Cảm ơn mẹ! Câu còn lại cô hỏi mẹ vào lần sau nhé." : "Cảm ơn mẹ đã chia sẻ! 🌱";
        setTimeout(closeAll, 2600);
      };
      if (LC.api && !/^thu-/.test(u.id)) {
        LC.post({ action: "ks", id: u.id, ans: ans }, 12000).then(finish, function () {
          /* mạng lỗi: giữ trên máy, bỏ đánh dấu để lần sau gửi lại */
          Object.keys(ans).forEach(function (k) { delete mine[k]; }); LC.set(key, mine);
          err.textContent = "Chưa gửi được, mẹ kiểm tra mạng rồi bấm Gửi lại nhé."; btn.disabled = false;
        });
      } else finish();
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
