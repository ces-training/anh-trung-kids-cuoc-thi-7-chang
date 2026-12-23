# Ghi chú tiến độ dựng dần (nhánh lo-trinh-3-duong)

Số chặng đang mở: 3 (chặng 1 ở web thật từ 16/12/2026; chặng 2 và 3 mở ngày 23/12/2026 theo yêu cầu của chị Duyên; không có lịch tự động)
(Quy trình mở thêm chặng: xem little-seed/cong-cu/QUY_TRINH.md)

| Ngày | Chặng | Việc đã làm | Kiểm |
|---|---|---|---|
| 16/12/2026 | 1 | Little Seed Bài 1–7 (d1–d6 + ôn 1); Seedling và Canopy mở 7 bài đầu; đánh số 1–N | kiem_tra.js: ĐẠT (246 tệp tham chiếu đều có, 0 lỗi JS, 0 tệp 404) |
| 16/12/2026 | 1 | Đưa chặng 1 vào main (web thật) theo yêu cầu của chị Duyên | thử chế độ thật: chọn đường, mở khoá bài kế, bản đồ cũ, nút Học tiếp như cũ; 0 lỗi |
| 16/12/2026 | — | Màn "Chọn chương trình" sau khi chọn lộ trình (?lt=little\|seedling\|canopy): chương trình CES đang mở vào bản đồ (?lt=…&ct=ces); các bộ truyện chưa lên web (Smart Cat, Little Fox, Rainbow Dragon, Mrs. Kelly's…) chỉ trưng bày, ổ khoá nhỏ, bấm vào báo "đang khoá, liên hệ CES" + nút Zalo CES. Danh sách ở assets/kho-truyen.js (viết tay), bìa ở assets/kho/ (khung bìa thật cắt từ video đầu của mỗi bộ) | chạy thử 3 đường × điện thoại 390 / máy 1280, chế độ thật và xem thử: 0 lỗi JS, 0 tệp 404 |
| 16/12/2026 | — | Màn "Chọn chương trình": đưa CẢ 17 bộ truyện vào CẢ 3 lộ trình (xếp bộ hợp đường lên đầu), tiêu đề "17 bộ truyện · hơn 700 bài", bìa to 16:9 (720×405, 1 cột trên điện thoại, 2 cột từ 600px), nhãn số bài trên bìa, ổ khoá to; hộp "đang khoá" có bìa lớn trên đầu. Bài đang mở ở Seedling và Canopy ghi đúng tên WAWAYAYA (Little Seed giữ "Little Seed · Anh – Trung Kids · CES"). Bìa 3 chương trình đang mở: Big Book (Little Seed) và tranh trong bài WAWAYAYA ngày 3, ngày 5 | chạy thử 3 đường × 390 / 1280: 17 thẻ khoá mỗi đường, 18 ảnh tải đủ, không trượt ngang, 0 lỗi JS, 0 tệp 404 |
| 17/12/2026 | — | Màn "Chọn chương trình": cả 18 thẻ (1 đang mở + 17 bộ khoá) nằm trong MỘT màn hình, không cuộn. Lưới tự chia số cột theo cỡ màn hình (hàm fitPick: máy tính 5–6 cột, iPad 4–5, điện thoại 3–4), bìa luôn 16:9 và to nhất có thể; còn chỗ thì thêm chữ Hán và dòng phụ dưới tên; thẻ "Đang mở" nằm đầu lưới (viền màu đường, nhãn số bài đã học, nút VÀO HỌC). Bỏ lề thừa dưới trang, tránh đè nút nhạc | thử 12 cỡ màn hình (1920×1080 tới 360×740 và ngang 844×390): không cuộn dọc/ngang, không đè nút nhạc, 18 ảnh tải đủ, 0 lỗi JS, 0 tệp 404; luồng bấm (khoá, vào bản đồ, quay lại, link cũ) và chế độ học viên thật vẫn đúng |
| 17/12/2026 | — | Màn "Chọn chương trình": làm NỔI BẬT chương trình đang học. Máy tính/iPad rộng: thẻ lớn gấp 4 thẻ khoá (2 cột × 2 hàng) ở góc trên trái; điện thoại: thẻ ngang chiếm cả hàng trên cùng. Thẻ ghi "ĐANG HỌC" (hoặc "ĐANG MỞ" khi chưa học bài nào), tên chương trình, "Bài tiếp theo: Bài k · tên bài", thanh tiến độ k/n bài đã học và nút to HỌC TIẾP / VÀO HỌC; viền nhấp nháy (tắt khi máy bật giảm chuyển động). 17 bộ khoá xếp quanh, vẫn vừa một màn hình | thử 12 cỡ màn hình: không cuộn, không đè nút nhạc, 0 lỗi JS, 0 tệp 404; chế độ học viên thật (đã học bài 1) hiện "Bài 2 · Hello, Teacher!", 1/7, HỌC TIẾP và bấm vào đúng bản đồ |
| 23/12/2026 | 2–3 | Little Seed Bài 8–21 (d7–d16, Big Book 1, Reader 1, ôn 2–3); Seedling Bài 8–15 (hết bài đã dựng); Canopy Bài 8–21 (buổi 23–36). Bài 10 "Vè chào" không có truyện: mở thẳng tab Từ · Cụm từ · Câu. Little Seed chưa có video Từ – Cụm – Câu (quy tắc 6, CLAUDE.md) | kiem_tra.js 3: ĐẠT; thử mọi tab của Bài 8–21 Little Seed: 0 lỗi JS, 0 tệp 404 |

Ghi chú nội dung:
- Big Book unit 4–12 chưa có lời: nút "Sắp có", chưa mở được.
- Mở khoá, Ôn chặng, Cuối khoá, Lễ hội: mới chỉ là kế hoạch, chưa dựng.
