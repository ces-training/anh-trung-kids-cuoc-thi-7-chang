/* Danh sách chương trình trên màn "Chọn chương trình" của từng lộ trình (little | seedling | canopy).
   VIẾT TAY (khác lo-trinh.js là tệp sinh tự động). Nguồn: Sheet "Học liệu lồng tiếng" (tab Phân loại kho, Danh sách video).
   Mỗi lộ trình có 1 chương trình ĐANG MỞ (mo:true, ở MO bên dưới): bấm vào là vào bản đồ (?lt=<đường>&ct=<id>).
   Little Seed = Big Book và Reader của lớp CES; Seedling và Canopy = các bài lồng tiếng của WAWAYAYA đang có trên web.
   17 bộ truyện còn lại (SET) CHƯA đẩy lên web nên chỉ trưng bày, và hiện ở CẢ BA lộ trình (chị chốt 16/12/2026, mục đích khoe kho học liệu nhiều): ổ khoá nhỏ, bấm vào báo "đang khoá, liên hệ CES".
   FIRST = những bộ xếp lên đầu của từng lộ trình (đề xuất theo "Cấp gốc" của bộ trong Sheet; cột YCT / Cấp CES còn trống); các bộ còn lại theo sau theo thứ tự SET. Muốn đổi thứ tự chỉ sửa FIRST.
   Trường: id, ten (tên), zh (tên chữ Hán, hiện dòng riêng dưới tên), sub (dòng phụ), so (chữ trên nhãn số lượng, chỉ ghi số có trong Sheet), n (số bài/video trong Sheet, dùng cộng tổng "hơn … bài"), img (ảnh bìa 720×405 trong assets/kho/: khung hình bìa thật cắt từ video đầu của bộ trong Drive; bộ ảnh vuông đặt giữa nền màu cc), cc (màu nền). */
(function(){
  var MO = {
    little:   {id: "ces", mo: true, ten: "Little Seed", sub: "Anh – Trung Kids · CES", img: "kho/ces-little.webp", cc: "#e9771a"},
    seedling: {id: "ces", mo: true, ten: "WAWAYAYA", sub: "Bài lồng tiếng Anh – Trung", img: "kho/wawayaya-seedling.webp", cc: "#2f8f3e"},
    canopy:   {id: "ces", mo: true, ten: "WAWAYAYA", sub: "Bài lồng tiếng Anh – Trung", img: "kho/wawayaya-canopy.webp", cc: "#2b7fd0"}
  };
  var SET = [
    {id: "smartcat-1", ten: "Smart Cat", zh: "轻松猫", sub: "Level 1", so: "8 truyện", n: 8, img: "kho/smartcat-1.webp", cc: "#f0a23a"},
    {id: "smartcat-2", ten: "Smart Cat", zh: "轻松猫", sub: "Level 2", so: "8 truyện", n: 8, img: "kho/smartcat-2.webp", cc: "#f0a23a"},
    {id: "smartcat-3", ten: "Smart Cat", zh: "轻松猫", sub: "Level 3", so: "10 truyện", n: 10, img: "kho/smartcat-3.webp", cc: "#f0a23a"},
    {id: "dino", ten: "Dino Buddies", zh: "小恐龙朋友们", sub: "Little Fox · Level 1", so: "72 bài", n: 72, img: "kho/dino.webp", cc: "#3fae6a"},
    {id: "bat", ten: "Bat and Friends", zh: "小蝙蝠和朋友们", sub: "Little Fox · Level 1", so: "72 bài", n: 72, img: "kho/bat.webp", cc: "#7d4fd0"},
    {id: "car", ten: "Car School", zh: "汽车学校", sub: "Little Fox · Level 1", so: "72 bài", n: 72, img: "kho/car.webp", cc: "#d63c65"},
    {id: "where", ten: "Where Am I", zh: "我在哪里？", sub: "Little Fox · Level 1", so: "20 bài", n: 20, img: "kho/where.webp", cc: "#e07aa0"},
    {id: "rainbow", ten: "Rainbow Dragon", sub: "WAWAYAYA · Level 1", so: "75 bài · 15 chủ đề", n: 75, img: "kho/rainbow.webp", cc: "#d63c65"},
    {id: "single-1", ten: "Single Stories", sub: "Little Fox · Level 1", so: "71 bài", n: 71, img: "kho/single-1.webp", cc: "#3fae6a"},
    {id: "single-2", ten: "Single Stories", sub: "Little Fox · Level 2", so: "49 bài", n: 49, img: "kho/single-2.webp", cc: "#e07aa0"},
    {id: "single-3", ten: "Single Stories", sub: "Little Fox · Level 3", so: "25 bài", n: 25, img: "kho/single-3.webp", cc: "#3fae6a"},
    {id: "single-4", ten: "Single Stories", sub: "Little Fox · Level 4", so: "32 bài", n: 32, img: "kho/single-4.webp", cc: "#e07aa0"},
    {id: "single-5", ten: "Single Stories", sub: "Little Fox · Level 5", so: "28 bài", n: 28, img: "kho/single-5.webp", cc: "#d63c65"},
    {id: "who", ten: "Who Am I", zh: "我是谁？", sub: "Little Fox", so: "44 bài", n: 44, img: "kho/who.webp", cc: "#7d4fd0"},
    {id: "animals", ten: "认识动物", sub: "Little Fox · có pinyin", so: "20 bài", n: 20, img: "kho/animals.webp", cc: "#2f8f3e"},
    {id: "forest", ten: "The Big Green Forest", zh: "绿色的大森林", sub: "Little Fox", so: "24 bài", n: 24, img: "kho/forest.webp", cc: "#2b7fd0"},
    {id: "kelly", ten: "Mrs. Kelly's Class", zh: "凯丽老师的课堂", sub: "Truyện · flashcard", so: "146 bài", n: 146, img: "kho/kelly.webp", cc: "#7d4fd0"}
  ];
  var FIRST = {
    little:   ["smartcat-1", "dino", "bat", "car", "where"],
    seedling: ["rainbow", "smartcat-2", "single-1", "single-2", "kelly"],
    canopy:   ["smartcat-3", "single-3", "single-4", "single-5", "who", "animals", "forest"]
  };
  var out = {};
  Object.keys(MO).forEach(function(p){
    var f = FIRST[p], head = [], tail = [];
    f.forEach(function(id){ SET.forEach(function(k){ if(k.id === id) head.push(k); }); });
    SET.forEach(function(k){ if(f.indexOf(k.id) < 0) tail.push(k); });
    out[p] = [MO[p]].concat(head, tail);
  });
  window.KHO_TRUYEN = out;
})();
