# Bản thử: buổi 101 = Little Fox · Where Am I 5 (chưa vào lộ trình)

Dựng tự động từ PDF và video trong Drive. Dùng đúng khuôn của web lồng tiếng: video 3 phần (Words, Phrases, Sentences), Từ vựng, Đọc Anh, Đọc Trung, Trò chơi (Đua vịt, Kéo co), Quiz, Audio nghe ngấm. Không có Phiếu bài tập.
Xem: `unit-101/long-tieng/` và `hoat-dong-demo/` (không sửa lich.js; `demo-101/demo-101.js` thêm buổi 101 trong trình duyệt).
- Giọng Trung: cắt từ giọng gốc của video (nhận dạng bằng paraformer để định ranh giới câu, cụm, từ).
  Chưa nghe, cần chị nghe thử: 服务员 (cắt tại 56,55 giây, máy chép sai nên chưa kiểm được) và 餐厅, 食物, 叉子 (từ ngắn).
- Giọng Anh: Kokoro af_heart (AI), câu 0,8; cụm 0,85; từ 0,9.
- Chữ Hán đọc bằng OCR từ sách PDF; pinyin sinh bằng pypinyin, chỉnh tay 一张, 一家; lời Anh, Việt do Claude viết, chờ duyệt.
- Tranh cắt từ khung hình video Little Fox (bỏ góc logo), cần chị quyết quyền dùng.
- `assets/lc-track.js`: thêm cờ `LT_FORCE_PREVIEW` chỉ trang demo dùng; bỏ qua nếu không đặt.
