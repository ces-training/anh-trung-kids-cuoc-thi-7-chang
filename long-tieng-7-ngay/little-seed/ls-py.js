/* Ghép pinyin vào từng chữ Hán cho trang bài Little Seed.
   Dữ liệu Little Seed ghi pinyin theo TỪ ("zǎoshang hǎo", "xiǎomāo"), còn bản chép lời và trò chơi cần từng chữ một chữ, nên tách âm tiết ở đây.
   LSPY.align("早上好", "zǎoshang hǎo") -> {ok:true, u:[["早","zǎo"],["上","shang"],["好","hǎo"]]}
   Số âm tiết không khớp số chữ thì ok:false (không đoán, bên gọi hiện cả dòng pinyin một cụm). */
(function () {
  "use strict";
  if (window.LSPY) return;
  var V = "aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv", ISV = function (c) { return !!c && V.indexOf(c.toLowerCase()) >= 0; };
  var INIT = ["zh", "ch", "sh", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "j", "q", "x", "r", "z", "c", "s", "y", "w"];
  /* tách một cụm pinyin liền ("zǎoshang") thành các âm tiết: [phụ âm đầu][vần][n | ng | r của "er"].
     Âm "r" ở cuối từ (儿 hoá: nǎr, zhèr) tách thành âm tiết riêng "r" để ghép với chữ 儿. */
  function syl(w) {
    var out = [], i = 0, s = w.toLowerCase();
    while (i < s.length) {
      var st = i, ini = "";
      for (var k = 0; k < INIT.length; k++) if (s.substr(i, INIT[k].length) === INIT[k] && ISV(s[i + INIT[k].length])) { ini = INIT[k]; break; }
      i += ini.length;
      if (!ISV(s[i])) { if (!ini && s[i] === "r" && i === s.length - 1) { i++; out.push(w.slice(st, i)); continue; } return null; }
      while (ISV(s[i])) i++;
      var v = s.slice(st + ini.length, i);
      if (s.substr(i, 2) === "ng" && !ISV(s[i + 2])) i += 2;
      else if (s[i] === "n" && !ISV(s[i + 1])) i += 1;
      else if (!ini && /^[eēéěè]$/.test(v) && s[i] === "r" && !ISV(s[i + 1])) i += 1;
      out.push(w.slice(st, i));
    }
    return out;
  }
  /* một từ pinyin ("zǎoshang", "wǎn'ān") → các âm tiết; dấu nháy đơn là chỗ ngắt do người soạn đánh dấu */
  function sylTok(t) {
    var parts = String(t).replace(/[。，！？、.,!?；：…“”‘’"()（）]/g, "").split(/['’]/), out = [];
    for (var k = 0; k < parts.length; k++) { if (!parts[k]) continue; var r = syl(parts[k]); if (r === null) return null; out = out.concat(r); }
    return out;
  }
  var PUNCT = /[。，！？、.,!?；：…“”‘’"'()（）\s]/;
  var CJK = /[\u3400-\u9fff]/;
  var strip = function (t) { return String(t).replace(/[。，！？、.,!?；：…“”‘’"'()（）]/g, "").toLowerCase(); };
  /* ghép từng chữ Hán với một âm tiết; tên riêng viết Latin trong câu (Bông, Anna, Bé Bơ…) đi cặp với đúng từ đó trong dòng pinyin và không có pinyin riêng */
  function align(txt, py) {
    var cs = Array.from(String(txt || "")), plain = function () { return { ok: false, u: cs.map(function (c) { return [c, ""]; }), line: String(py || "").trim() }; };
    var toks = String(py || "").split(/\s+/).filter(function (t) { return strip(t); });
    if (!toks.length) return { ok: true, u: cs.map(function (c) { return [c, ""]; }), line: "" };
    var ti = 0, queue = [], out = [], i = 0;
    while (i < cs.length) {
      var c = cs[i];
      if (PUNCT.test(c)) { out.push([c, ""]); i++; continue; }
      if (CJK.test(c)) {
        while (!queue.length) { if (ti >= toks.length) return plain(); var r = sylTok(toks[ti]); ti++; if (r === null) return plain(); queue = r.slice(); }
        out.push([c, queue.shift()]); i++; continue;
      }
      var j = i, run = ""; while (j < cs.length && !PUNCT.test(cs[j]) && !CJK.test(cs[j])) { run += cs[j]; j++; }
      if (queue.length || ti >= toks.length || strip(toks[ti]) !== strip(run)) return plain();
      ti++; out.push([run, ""]); i = j;
    }
    if (queue.length || ti < toks.length) return plain();
    return { ok: true, u: out, line: "" };
  }
  window.LSPY = { align: align, syl: syl, sylTok: sylTok };
})();
