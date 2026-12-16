/* Nút chat góp ý / báo lỗi — gắn vào mọi trang bản thử.
   Gửi về Google Sheet qua Apps Script nếu đặt window.FEEDBACK_URL; chưa đặt thì lưu tạm trong máy và cho sao chép. */
(function(){
  if (window.__fbLoaded) return; window.__fbLoaded = 1;
  var URL_ = window.FEEDBACK_URL || '';
  var KEY = 'ces_fb_demo';
  var css = '#fbB{position:fixed;right:14px;bottom:14px;z-index:99999;background:#1f3b6b;color:#fff;border:0;border-radius:28px;padding:12px 16px;font:600 15px system-ui,sans-serif;box-shadow:0 4px 14px #0004;cursor:pointer}'+
  '#fbP{position:fixed;right:14px;bottom:70px;z-index:99999;width:min(340px,calc(100vw - 28px));max-height:80vh;overflow:auto;background:#fffaf0;border:2px solid #1f3b6b;border-radius:16px;padding:14px;font:14px system-ui,sans-serif;color:#222;box-shadow:0 8px 26px #0005;display:none}'+
  '#fbP h3{margin:0 0 8px;font-size:16px}#fbP label{display:block;margin:8px 0 3px;font-weight:600}#fbP select,#fbP textarea,#fbP input{width:100%;box-sizing:border-box;border:1px solid #bbb;border-radius:8px;padding:8px;font:inherit}'+
  '#fbP textarea{min-height:70px}#fbP button.s{margin-top:10px;width:100%;background:#d6342c;color:#fff;border:0;border-radius:10px;padding:11px;font:700 15px system-ui;cursor:pointer}#fbP .m{margin-top:8px;font-size:13px;color:#555}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var b = document.createElement('button'); b.id = 'fbB'; b.textContent = '💬 Góp ý / Báo lỗi'; document.body.appendChild(b);
  var p = document.createElement('div'); p.id = 'fbP';
  p.innerHTML = '<h3>Góp ý hoặc báo lỗi trang này</h3>'+
   '<label>Bạn là</label><select id="fbR"><option>Giáo viên</option><option>Học sinh</option><option>Phụ huynh</option></select>'+
   '<label>Loại góp ý</label><select id="fbT"><option>Sai chữ Hán / pinyin</option><option>Sai nghĩa Anh / Việt</option><option>Giọng đọc chưa đúng / bị dính âm</option><option>Hình chưa phù hợp</option><option>Trò chơi / câu hỏi bị lỗi</option><option>Ý kiến khác</option></select>'+
   '<label>Mô tả (bạn thấy gì?)</label><textarea id="fbD" placeholder="Ví dụ: Từ 餐厅 đọc chưa rõ…"></textarea>'+
   '<label>Đáp án đúng theo bạn (nếu có)</label><input id="fbA" placeholder="Chữ / nghĩa / cách đọc đúng">'+
   '<button class="s" id="fbS">Gửi góp ý</button><div class="m" id="fbM"></div>';
  document.body.appendChild(p);
  b.onclick = function(){ p.style.display = p.style.display === 'block' ? 'none' : 'block'; };
  function ctx(){
    var h = location.hash || ''; var t = ''; try { var a = document.querySelector('.on,.active,[aria-selected=true]'); t = a ? a.textContent.trim().slice(0,40) : ''; } catch(e){}
    return { trang: location.pathname.replace(/^.*long-tieng-7-ngay\//,'') + location.search + h, tab: t, luc: new Date().toISOString(), may: navigator.userAgent.slice(0,80) };
  }
  document.getElementById('fbS').onclick = function(){
    var d = document.getElementById('fbD').value.trim(); var m = document.getElementById('fbM');
    if (!d) { m.textContent = 'Bạn hãy viết vài chữ mô tả nhé.'; return; }
    var rec = Object.assign({ vai: document.getElementById('fbR').value, loai: document.getElementById('fbT').value, mota: d, dung: document.getElementById('fbA').value.trim() }, ctx());
    var list = []; try { list = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){}
    list.push(rec); try { localStorage.setItem(KEY, JSON.stringify(list)); } catch(e){}
    if (URL_) {
      fetch(URL_, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(rec) })
        .then(function(){ m.textContent = 'Đã gửi. Cảm ơn bạn!'; document.getElementById('fbD').value=''; document.getElementById('fbA').value=''; })
        .catch(function(){ m.textContent = 'Chưa gửi được, đã lưu tạm trong máy.'; });
    } else {
      m.innerHTML = 'Đã ghi nhận (bản thử, lưu tạm trong máy). <a href="#" id="fbC">Sao chép toàn bộ góp ý</a> để gửi cho cô Duyên.';
      document.getElementById('fbC').onclick = function(e){ e.preventDefault(); var txt = JSON.stringify(list, null, 1); if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ m.textContent = 'Đã sao chép ' + list.length + ' góp ý.'; }); else prompt('Sao chép:', txt); };
      document.getElementById('fbD').value=''; document.getElementById('fbA').value='';
    }
  };
})();
