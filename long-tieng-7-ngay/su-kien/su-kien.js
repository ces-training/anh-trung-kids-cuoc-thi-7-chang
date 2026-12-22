/* Sự kiện Giáng sinh – Năm mới: các video lồng tiếng. VIẾT TAY. Số buổi 901+ để không đụng lịch 100 buổi (lich.js).
   Học liệu: su-kien/video/ngay<n>.mp4 + .jpg. Thêm video: thêm 1 dòng ở SU_KIEN, chép 2 tệp; có bản chép lời thì thêm vào LINES. */
window.SU_KIEN = [
  {n: 901, title: "圣诞节要到了", vi: "Giáng sinh sắp đến rồi", sub: "Truyện ngắn · có bản chép lời để con đọc theo"},
  {n: 902, title: "小雪人", vi: "Người tuyết nhỏ", sub: "Bài hát · con hát và lồng tiếng theo video", song: true},
  {n: 903, title: "新年好", vi: "Chúc mừng năm mới", sub: "Bài hát · con hát và lồng tiếng theo video", song: true}
];
window.LICH = [];
window.SU_KIEN.forEach(function (x) {
  window.LICH[x.n - 1] = {n: x.n, kind: "bai", stage: 0, title: x.title + " · " + x.vi, topic: "Sự kiện Giáng sinh – Năm mới", lvl: "", ready: true, song: !!x.song};
});
window.LT_MEDIA = function () { return "../../su-kien/"; };
/* mốc giờ theo tiếng trong video; câu, pinyin theo phụ đề trên hình; phần tiếng Anh, tiếng Việt do CES thêm */
window.LINES = {"901": {lines: [
  [8.1, 11.6, "我们挂装饰品。", "wǒ men guà zhuāng shì pǐn", "We hang decorations. · Chúng mình treo đồ trang trí."],
  [14.65, 16.9, "我们购物。", "wǒ men gòu wù", "We go shopping. · Chúng mình đi mua sắm."],
  [18.8, 22.0, "我们包装礼物。", "wǒ men bāo zhuāng lǐ wù", "We wrap presents. · Chúng mình gói quà."],
  [24.4, 26.8, "我们分享。", "wǒ men fēn xiǎng", "We share. · Chúng mình chia sẻ."],
  [30.2, 33.4, "我们烘烤食物。", "wǒ men hōng kǎo shí wù", "We bake food. · Chúng mình nướng bánh."],
  [38.35, 41.4, "我们吃美食。", "wǒ men chī měi shí", "We eat yummy food. · Chúng mình ăn món ngon."],
  [45.85, 48.4, "我们唱歌。", "wǒ men chàng gē", "We sing songs. · Chúng mình hát."],
  [54.85, 59.0, "我们说：“圣诞快乐！”", "wǒ men shuō shèng dàn kuài lè", "We say, “Merry Christmas!” · Chúng mình nói: “Giáng sinh vui vẻ!”"]
].map(function (a) { return {t0: a[0], t1: a[1], p: 3, l: "zh", zh: a[2], py: a[3], en: "", vi: a[4]}; })}};
