/* Sự kiện Giáng sinh – Năm mới: các video lồng tiếng. VIẾT TAY. Số buổi 901+ để không đụng lịch 100 buổi (lich.js).
   Mỗi video là 1 bài đủ khuôn (dựng bằng tools/dung-bai-su-kien/dung.py → res/ngay<n>/, video/ngay<n>.mp4) và có thể lồng tiếng video gốc (video/goc<n>.mp4, ?goc=1). */
window.SU_KIEN = [
  {n: 908, title: "We Wish You a Merry Christmas", vi: "Chúc Giáng sinh vui vẻ (hát Anh – Trung)", sub: "⭐ Dễ · Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 906, title: "铃儿响叮当", vi: "Chuông ngân vang (Jingle Bells)", sub: "⭐ Dễ · Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 907, title: "祝你圣诞快乐", vi: "Chúc bạn Giáng sinh vui vẻ", sub: "⭐ Dễ · Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 901, title: "圣诞节要到了", vi: "Giáng sinh sắp đến rồi", sub: "Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 904, title: "噢，圣诞树！", vi: "Ôi, cây thông Noel!", sub: "Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 902, title: "小雪人", vi: "Người tuyết nhỏ", sub: "Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 903, title: "新年好！", vi: "Chúc mừng năm mới (hoạt hình)", sub: "Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"},
  {n: 905, title: "新年好", vi: "Chúc mừng năm mới (hát theo lời)", sub: "Từ vựng · Câu · Tiếng Anh · Trò chơi · Quiz"}
];
window.LICH = [];
window.SU_KIEN.forEach(function (x) {
  window.LICH[x.n - 1] = {n: x.n, kind: "bai", stage: 0, title: x.title + " · " + x.vi, topic: "Sự kiện Giáng sinh – Năm mới", lvl: "", ready: true};
});
window.LT_MEDIA = function () { return "../../su-kien/"; };
/* mốc giờ theo tiếng trong video; câu, pinyin theo phụ đề trên hình; phần tiếng Anh, tiếng Việt do CES thêm */
window.GOC_LINES = {"901": {lines: [
  [8.1, 11.6, "我们挂装饰品。", "wǒ men guà zhuāng shì pǐn", "We hang decorations. · Chúng mình treo đồ trang trí."],
  [14.65, 16.9, "我们购物。", "wǒ men gòu wù", "We go shopping. · Chúng mình đi mua sắm."],
  [18.8, 22.0, "我们包装礼物。", "wǒ men bāo zhuāng lǐ wù", "We wrap presents. · Chúng mình gói quà."],
  [24.4, 26.8, "我们分享。", "wǒ men fēn xiǎng", "We share. · Chúng mình chia sẻ."],
  [30.2, 33.4, "我们烘烤食物。", "wǒ men hōng kǎo shí wù", "We bake food. · Chúng mình nướng bánh."],
  [38.35, 41.4, "我们吃美食。", "wǒ men chī měi shí", "We eat yummy food. · Chúng mình ăn món ngon."],
  [45.85, 48.4, "我们唱歌。", "wǒ men chàng gē", "We sing songs. · Chúng mình hát."],
  [54.85, 59.0, "我们说：“圣诞快乐！”", "wǒ men shuō shèng dàn kuài lè", "We say, “Merry Christmas!” · Chúng mình nói: “Giáng sinh vui vẻ!”"]
].map(function (a) { return {t0: a[0], t1: a[1], p: 3, l: "zh", zh: a[2], py: a[3], en: "", vi: a[4]}; })}};
window.GOC_LINES["905"] = {lines: [
  [9.40, 14.40, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [14.60, 17.30, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [17.50, 19.40, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [19.50, 20.80, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [20.90, 23.90, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [23.90, 26.70, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [26.90, 29.40, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [29.60, 31.40, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [31.50, 32.80, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [32.90, 35.90, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [47.70, 50.70, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [50.90, 53.50, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [53.70, 55.20, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [55.30, 57.00, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [57.10, 60.10, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [59.70, 62.50, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [62.70, 65.30, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [65.50, 67.30, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [67.40, 68.90, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [69.00, 72.00, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [73.70, 76.30, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [76.50, 78.90, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [79.10, 80.80, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [80.90, 82.30, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [82.40, 85.40, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [85.50, 88.10, "新年好呀，新年好呀，", "xīn nián hǎo ya xīn nián hǎo ya", "Happy New Year, oh Happy New Year. · Chúc mừng năm mới."],
  [88.30, 90.90, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."],
  [91.10, 92.80, "我们唱歌，", "wǒ men chàng gē", "We sing, · Chúng mình hát,"],
  [92.90, 94.30, "我们跳舞，", "wǒ men tiào wǔ", "We dance. · Chúng mình nhảy múa."],
  [94.40, 97.40, "祝贺大家新年好。", "zhù hè dà jiā xīn nián hǎo", "Wishing everyone a Happy New Year. · Chúc mọi người năm mới vui vẻ."]
].map(function (a) { return {t0: a[0], t1: a[1], p: 3, l: "zh", zh: a[2], py: a[3], en: "", vi: a[4]}; })};
