/* Danh sách chương trình trên màn "Chọn chương trình" của từng lộ trình (little | seedling | canopy).
   VIẾT TAY (khác lo-trinh.js là tệp sinh tự động). Nguồn: Sheet "Học liệu lồng tiếng" (tab Phân loại kho, Danh sách video).
   mo:true  = chương trình đã có bài trên web: bấm vào là vào bản đồ (?lt=<đường>&ct=<id>); mỗi đường chỉ nên có 1 chương trình mo:true.
   Không có mo = bộ truyện CHƯA đẩy lên web, chỉ trưng bày: hiện ổ khoá nhỏ, bấm vào báo "đang khoá, liên hệ CES".
   Cách xếp bộ truyện vào đường: theo "Cấp gốc" của bộ (Level 1 → Little Seed / Seedling, Level 2–5 → Seedling / Canopy). Cột YCT / Cấp CES trong Sheet còn để trống ("chờ chốt"), nên đây là ĐỀ XUẤT; muốn đổi đường chỉ cần chuyển dòng sang mảng khác.
   zh = tên chữ Hán (hiện ở dòng riêng dưới tên); img = ảnh bìa trong assets/kho/ (khung hình bìa thật cắt từ video đầu tiên của bộ trong Drive; chương trình CES dùng bìa Big Book và khung video của CES); cc = màu nền ảnh bìa; sub = dòng phụ; so = chữ trên nhãn số lượng (chỉ ghi số có trong Sheet). */
window.KHO_TRUYEN = {
  little: [
    {id: "ces", mo: true, ten: "Little Seed", sub: "Anh – Trung Kids · CES", img: "kho/ces-little.webp", cc: "#e9771a"},
    {id: "smartcat-1", ten: "Smart Cat", zh: "轻松猫", sub: "Level 1", so: "8 truyện", img: "kho/smartcat-1.webp", cc: "#f0a23a"},
    {id: "dino", ten: "Dino Buddies", zh: "小恐龙朋友们", sub: "Little Fox · Level 1", so: "72 bài", img: "kho/dino.webp", cc: "#3fae6a"},
    {id: "bat", ten: "Bat and Friends", zh: "小蝙蝠和朋友们", sub: "Little Fox · Level 1", so: "72 bài", img: "kho/bat.webp", cc: "#7d4fd0"},
    {id: "car", ten: "Car School", zh: "汽车学校", sub: "Little Fox · Level 1", so: "72 bài", img: "kho/car.webp", cc: "#d63c65"},
    {id: "where", ten: "Where Am I", zh: "我在哪里？", sub: "Little Fox · Level 1", so: "20 bài", img: "kho/where.webp", cc: "#e07aa0"}
  ],
  seedling: [
    {id: "ces", mo: true, ten: "Anh – Trung Kids", sub: "Bài lồng tiếng của CES", img: "kho/ces-seedling.webp", cc: "#2f8f3e"},
    {id: "rainbow", ten: "Rainbow Dragon", sub: "WAWAYAYA · Level 1", so: "15 chủ đề", img: "kho/rainbow.webp", cc: "#d63c65"},
    {id: "smartcat-2", ten: "Smart Cat", zh: "轻松猫", sub: "Level 2", so: "8 truyện", img: "kho/smartcat-2.webp", cc: "#f0a23a"},
    {id: "single-1", ten: "Single Stories", sub: "Little Fox · Level 1", so: "71 bài", img: "kho/single-1.webp", cc: "#3fae6a"},
    {id: "single-2", ten: "Single Stories", sub: "Little Fox · Level 2", so: "49 bài", img: "kho/single-2.webp", cc: "#e07aa0"},
    {id: "kelly", ten: "Mrs. Kelly's Class", zh: "凯丽老师的课堂", sub: "Truyện · flashcard", so: "146 bài", img: "kho/kelly.webp", cc: "#7d4fd0"}
  ],
  canopy: [
    {id: "ces", mo: true, ten: "Anh – Trung Kids", sub: "Bài lồng tiếng của CES", img: "kho/ces-canopy.webp", cc: "#2b7fd0"},
    {id: "smartcat-3", ten: "Smart Cat", zh: "轻松猫", sub: "Level 3", so: "10 truyện", img: "kho/smartcat-3.webp", cc: "#f0a23a"},
    {id: "single-3", ten: "Single Stories", sub: "Little Fox · Level 3", so: "25 bài", img: "kho/single-3.webp", cc: "#3fae6a"},
    {id: "single-4", ten: "Single Stories", sub: "Little Fox · Level 4", so: "32 bài", img: "kho/single-4.webp", cc: "#e07aa0"},
    {id: "single-5", ten: "Single Stories", sub: "Little Fox · Level 5", so: "28 bài", img: "kho/single-5.webp", cc: "#d63c65"},
    {id: "who", ten: "Who Am I", zh: "我是谁？", sub: "Little Fox", so: "44 bài", img: "kho/who.webp", cc: "#7d4fd0"},
    {id: "animals", ten: "认识动物", sub: "Little Fox · có pinyin", so: "20 bài", img: "kho/animals.webp", cc: "#2f8f3e"},
    {id: "forest", ten: "The Big Green Forest", zh: "绿色的大森林", sub: "Little Fox", so: "24 bài", img: "kho/forest.webp", cc: "#2b7fd0"}
  ]
};
