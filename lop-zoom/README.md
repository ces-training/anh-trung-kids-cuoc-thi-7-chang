# Lớp Zoom cùng cô · Cuộc thi Anh – Trung – Kids mùa 3

Buổi Zoom 40 phút, nhóm tối đa 6 bé, 11 phần: Chờ vào lớp · Hát chào · Chào bạn mới (bạn đóng vai cô giáo) · Nói theo cô · Ôn nhanh · Máy bay thanh điệu · Đọc theo cô · Rồng Lửa · Nghe truyện xếp tranh · Cô nói con nói tiếng kia · Huy hiệu.
Cô điều khiển ở `co.html`, chia sẻ màn chiếu (`co.html` → "Bắt đầu chiếu") lên Zoom; các con vào `index.html` bằng mã phòng 4 số trên máy thứ hai.

## Link (https://ces-training.github.io/anh-trung-kids-cuoc-thi-7-chang/lop-zoom/)
| Việc | Link |
|---|---|
| Màn cô | `co.html` (Seedling: thêm `?lop=sd-c1t1`) |
| Bé vào lớp | `./` (nhập mã phòng) |
| Chuẩn bị vào lớp | `./?chuan-bi&lop=ls-c1t1` · `./?chuan-bi&lop=sd-c1t1` |
| Tập thử một máy | `co.html?mock=1` + vài tab `index.html?mock=1` (không cần mạng, không ghi dữ liệu thật) |
| Hướng dẫn giáo viên | `huong-dan.html` |

Mã khoá (`?lop=`): `ls-c1t1` = Little Seed · Chặng 1 · Zoom 1, `sd-c1t1` = Seedling · Chặng 1 · Zoom 1. Khai báo ở `LZ_LOPS` trong `lz-core.js`.

## Tệp
- `lz-core.js` (khung dùng chung, mạch 40 phút), `lz-con.js` (màn bé và màn chiếu), `lz-co.js` (màn cô, báo cáo, gửi sao), `lz-head.js`, `lz-tay.js`, `lz-boss.js`, `lz.css`, `co.css`: bộ máy chép từ lớp Zoom của web lớp offline, đã đổi sang web cuộc thi (máy chủ Apps Script, khoá nhớ tên bé `lle3-kid`, nhãn, huy hiệu).
- `lz-ls-c1t1.js`, `lz-sd-c1t1.js`: nội dung từng khoá. **Sinh tự động, đừng sửa tay.**
- `tao-tai-nguyen/`: bộ sinh nội dung và trang hướng dẫn.
- `vendor/`: thư viện Firebase (do `cuoc-thi-mua-3/cong-cu/lay_bai_tu_web_offline.py` đồng bộ; công cụ này không đụng các tệp khác của `lop-zoom/`).

## Sinh lại nội dung buổi Zoom
Nội dung chỉ dùng câu, từ, tranh, giọng của bài ngày 1–6 (đọc từ `cuoc-thi-mua-3/bai-ls/little-seed-data.js` và `bai-sd/seedling-data.js`), không thêm chữ Trung mới. Mã thanh điệu được kiểm bằng pinyin trong lúc sinh.
```
node lop-zoom/tao-tai-nguyen/tao_ls_c1t1.js     # → lz-ls-c1t1.js + ls-c1t1.json
node lop-zoom/tao-tai-nguyen/tao_sd_c1t1.js     # → lz-sd-c1t1.js + sd-c1t1.json
python3 lop-zoom/tao-tai-nguyen/tao_huong_dan.py # → huong-dan.html (từ huong-dan.mau.html) và lz-loi-co.js (lời cô nói Anh/Trung/pinyin cho màn cô; nguồn: tao-tai-nguyen/loi_co.py)
```
Bộ sinh dừng với lỗi rõ nếu thiếu tranh/giọng, đáp án không nằm trong lựa chọn, hai tranh trùng nhau trong một câu hoặc mã thanh điệu lệch pinyin. Buổi Zoom 2 của chặng, hoặc chặng khác: chép `tao_ls_c1t1.js`, đổi ngày, câu, `id` rồi thêm một mục vào `LZ_LOPS`.
Sửa nội dung bài học thì sửa ở web lớp offline (Project "Chương trình Anh - Trung 9 level"), lấy bài lại, rồi sinh lại các tệp trên.

## Sao
Sao chỉ cộng vào ví sao của con khi cô bấm **📤 Gửi về Sheet & cộng sao vào web cuộc thi** sau buổi: báo cáo vào tab "Lớp Zoom", sao vào tab "Sao Zoom" (Apps Script action `zoom`, `zoommm`); web cuộc thi đọc `?action=zoomsao` (`qua.js`). Gửi lại thì ghi đè, không cộng trùng. Bé không ghép được tên thì dán mã bé vào cột "Mã bé web" của tab "Sao Zoom".

## Dữ liệu và riêng tư
Phòng chạy trên Firebase Realtime Database `anh-trung-kids-zoom` (dùng chung dự án với lớp Zoom của web lớp offline, mỗi phòng một mã 4 số). Tên ba mẹ chỉ vào phòng Firebase và Sheet, không bao giờ vào kho này. Không đặt khoá, mật khẩu, số Zalo trong tệp nào ở đây.
