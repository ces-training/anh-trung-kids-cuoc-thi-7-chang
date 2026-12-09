/* Kiểm phần riêng của bản khung mới (ghép thẻ, gameshow, hộp quà, Show and Tell): khoá có thật, có tranh, có giọng hai tiếng, không trùng tranh. */
module.exports = function (W, miss, { MATCH, GS, HOP, SHOW }) {
  const has = (k, w) => { if (!W[k]) { miss.push(w + ': thiếu khoá ' + k); return false; } if (!W[k].ea || !W[k].za) miss.push(w + ': ' + k + ' thiếu giọng'); if (!W[k].im) miss.push(w + ': ' + k + ' thiếu tranh'); return true; };
  const im = k => W[k] ? W[k].im : k;
  MATCH.forEach((r, i) => {
    r.k.forEach(k => has(k, 'Ghép thẻ vòng ' + (i + 1)));
    if (new Set(r.k.map(im)).size < r.k.length) miss.push('Ghép thẻ vòng ' + (i + 1) + ': trùng tranh');
    if (['en', 'zh'].indexOf(r.l) < 0) miss.push('Ghép thẻ vòng ' + (i + 1) + ': l phải là en/zh');
  });
  [['Gameshow', GS], ['Hộp quà', HOP]].forEach(([n, L]) => L.forEach((q, i) => {
    q.o.forEach(k => has(k, n + ' ' + (i + 1)));
    if (q.o.indexOf(q.k) < 0) miss.push(n + ' ' + (i + 1) + ': đáp án không nằm trong lựa chọn');
    if (new Set(q.o.map(im)).size < q.o.length) miss.push(n + ' ' + (i + 1) + ': trùng tranh');
    if (new Set(q.o).size < q.o.length) miss.push(n + ' ' + (i + 1) + ': trùng lựa chọn');
  }));
  SHOW.buoc.forEach((x, i) => { if (x.k) has(x.k, 'Show and Tell bước ' + (i + 1)); (x.tu || []).forEach(k => has(k, 'Show and Tell từ')); });
};
