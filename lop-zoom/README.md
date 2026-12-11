# Lớp Zoom cùng cô · Cuộc thi Anh – Trung – Kids mùa 3

Buổi Zoom 40 phút, nhóm tối đa 8 bé, 11 phần: Chờ vào lớp · Hát chào · Chào bạn mới (bạn đóng vai cô giáo) · Nói theo cô · Ôn nhanh · Máy bay thanh điệu · Đọc theo cô · Đập chuột · Nghe truyện xếp tranh · Cô nói con nói tiếng kia · Huy hiệu.
**Đập chuột** = cả lớp cùng đánh một chú **chuột khổng lồ** (thanh kéo co, chuột nổi giận, cả lớp sắp thua, Búa Vàng bứt phá, thắng thì chuột biến thành quả trứng). Nhạc nền tự tạo bằng Web Audio, phát ở màn chiếu của cô (máy bé chỉ có tiếng "bốp" ngắn); hình vẽ SVG/CSS ở `lz-boss.js` + `lz.css`.

Cô điều khiển ở `co.html`, chia sẻ màn chiếu (`co.html` → "Bắt đầu chiếu") lên Zoom; các con vào `index.html` bằng mã phòng 4 số trên máy thứ hai.

## Link (https://ces-training.github.io/anh-trung-kids-cuoc-thi-7-chang/lop-zoom/)
| Việc | Link |
|---|---|
| Màn cô | `co.html` (Seedling: thêm `?lop=sd-c1t1`; chặng 1 · Zoom 2: `?lop=ls-c1t2` / `?lop=sd-c1t2`; chặng 2: `?lop=ls-c2t1` / `?lop=sd-c2t1`) |
| Bé vào lớp | `./` (nhập mã phòng) |
| Đăng ký lịch (gửi ba mẹ) | `dang-ky.html` |
| Cô mở phòng đúng mã đã cấp | `co.html?mo=MÃ` (Seedling: thêm `&lop=sd-c1t1`; chặng 2: `&lop=ls-c2t1` / `&lop=sd-c2t1`) |
| Chuẩn bị vào lớp | `./?chuan-bi&lop=ls-c1t1` · `./?chuan-bi&lop=sd-c1t1` · `./?chuan-bi&lop=ls-c1t2` · `./?chuan-bi&lop=sd-c1t2` · `./?chuan-bi&lop=ls-c2t1` · `./?chuan-bi&lop=sd-c2t1` |
| Tập thử một máy | `co.html?mock=1` + vài tab `index.html?mock=1` (không cần mạng, không ghi dữ liệu thật) |
| Hướng dẫn giáo viên | `huong-dan.html` |

Mã khoá (`?lop=`): `ls-c1t1` = Little Seed · Chặng 1 · Zoom 1 (bài ngày 1–6), `sd-c1t1` = Seedling · Chặng 1 · Zoom 1, `ls-c1t2` = Little Seed · Chặng 1 · Zoom 2 (bài ngày 7–12, buổi kết chặng 1), `sd-c1t2` = Seedling · Chặng 1 · Zoom 2, `ls-c2t1` = Little Seed · Chặng 2 · Zoom 1 (bài ngày 15–20), `sd-c2t1` = Seedling · Chặng 2 · Zoom 1. Khai báo ở `LZ_LOPS` trong `lz-core.js`. Phòng nhớ khoá đã chọn (`state/lop`); mở bằng `co.html?mo=MÃ` mà không có `&lop=` thì vào khoá mặc định `ls-c1t1`, nên link của chặng 1 · Zoom 2 và chặng 2 luôn thêm `&lop=`.

## Bản khung mới Chặng 1 · Zoom 2 (`ls-c1t2b`, `sd-c1t2b`, 10/12/2026)
Bản riêng, chạy song song với bản đã chốt `ls-c1t2` / `sd-c1t2` (bản cũ không đổi). Cùng bài ngày 7–12, khung buổi theo hai skill Little Seed / Canopy:
Hát chào → 🃏 Thẻ từ (nói theo) → 🔗 Ghép thẻ cả lớp (mỗi bé ghép 4 cặp thẻ chữ ↔ tranh, 4 vòng EN/中文) → 🎣 Câu cá cả lớp (thay Đập chuột: cá ngậm tranh, cá mập phá lưới, Lưới Vàng, thuyền đầy cá) → ✈️ Máy bay thanh điệu → 📖 Nghe truyện, xếp tranh → 🎤 Gameshow MC Leo (8 câu, đồng hồ 25 giây, 50:50, +15 giây, Câu hỏi vàng) → 🎁 Hộp quà bí mật (BRIDGE 1: nghe một tiếng, mở hộp tiếng kia) → 🌟 Show and Tell (quay chọn bạn, 5 bước câu mẫu, các bạn bấm 👏) → Huy hiệu.
- Link cô: `co.html?mo=<mã phòng>&lop=ls-c1t2b` (hoặc `sd-c1t2b`); link có ghi `&lop=` thì phòng của cô đổi theo khoá đó, bé vào phòng tự theo. Thử một máy: `co.html?mock=1&lop=ls-c1t2b` + vài tab `index.html?mock=1`.
- Tệp: `lz-ls-c1t2b.js`, `lz-sd-c1t2b.js` (sinh từ `tao-tai-nguyen/tao_ls_c1t2b.js`, `tao_sd_c1t2b.js`, kiểm bằng `kiem_b.js`), `lz-b.js` + `lz-b.css` (màn bé, màn chiếu các phần mới), `lz-ca.js` + `lz-ca.css` (Câu cá, chỉ bật khi khoá có `tro: 'ca'`), `lz-co-b.js` (màn cô các phần mới, nạp trước `lz-co.js`). Danh sách phần ở `LZ_PH_B` trong `lz-core.js` (khoá có `ban: 'b'`).
- Dữ liệu: `answers/ghep_<vòng>_<thẻ>_<run>` (lần thử đầu), `ghepm_<vòng>_<run>` (số cặp đã ghép), `gs_<câu>_<run>`, `hop_<câu>_<run>`, `clap_<lượt>` (vỗ tay, không tính sao), `marks/<chỗ>/show/en|zh` (Show and Tell, +1 🎤 mỗi tiếng). Trận Câu cá giữ đúng dữ liệu của Đập chuột. Báo cáo thêm 5 cột ở CUỐI dòng (Ghép thẻ, Gameshow, Hộp quà, Show and Tell, Bản buổi học) nên tab "Lớp Zoom" không lệch cột.
- Chưa có: lời "Cô nói" Anh/Trung cho các phần mới (cần tra từ điển và người rà), mục riêng trong trang hướng dẫn giáo viên (mẹo dẫn nằm ngay trên màn cô).

## Tệp
- `lz-core.js` (khung dùng chung, mạch 40 phút), `lz-con.js` (màn bé và màn chiếu), `lz-co.js` (màn cô, báo cáo, gửi sao), `lz-head.js`, `lz-tay.js`, `lz-boss.js`, `lz.css`, `co.css`: bộ máy chép từ lớp Zoom của web lớp offline, đã đổi sang web cuộc thi (máy chủ Apps Script, khoá nhớ tên bé `lle3-kid`, nhãn, huy hiệu).
- `lz-ls-c1t1.js`, `lz-sd-c1t1.js`, `lz-ls-c1t2.js`, `lz-sd-c1t2.js`, `lz-ls-c2t1.js`, `lz-sd-c2t1.js`: nội dung từng khoá. **Sinh tự động, đừng sửa tay.**
- `tranh/`: tranh vuông dựng lại từ tranh nhân vật cao của bài (chặng 2), do `tao-tai-nguyen/tranh_vuong.py` sinh; thẻ vuông không còn cắt mất đầu nhân vật. Không có tranh AI mới, không có giọng mới.
- `tranh/the_<từ>.webp`: tranh minh hoạ thay thẻ chỉ có chữ (name, what, my, you, your) của Little Seed, do `tao-tai-nguyen/tao_the_chu.py` dựng: name, you lấy thẻ có tranh sẵn của bài Seedling; your = thẻ you + gấu bông; my = Bông ôm gấu bông; what = Bông + dấu hỏi. Gấu bông, dấu hỏi là Fluent Emoji 3D của Microsoft (giấy phép MIT, tệp ở `tao-tai-nguyen/fluent/`). `lib.js` tự dùng các tranh này khi sinh nội dung.
- `tao-tai-nguyen/`: bộ sinh nội dung và trang hướng dẫn.
- `vendor/`: thư viện Firebase (do `cuoc-thi-mua-3/cong-cu/lay_bai_tu_web_offline.py` đồng bộ; công cụ này không đụng các tệp khác của `lop-zoom/`).

## Sinh lại nội dung buổi Zoom
Nội dung chỉ dùng câu, từ, tranh, giọng của bài đã học: chặng 1 · Zoom 1 là ngày 1–6, chặng 1 · Zoom 2 là ngày 7–12, chặng 2 là ngày 15–20 (đọc từ `cuoc-thi-mua-3/bai-ls/little-seed-data.js` và `bai-sd/seedling-data.js`), không thêm chữ Trung mới. Mã thanh điệu được kiểm bằng pinyin trong lúc sinh.
```
node lop-zoom/tao-tai-nguyen/tao_ls_c1t1.js     # → lz-ls-c1t1.js + ls-c1t1.json
node lop-zoom/tao-tai-nguyen/tao_sd_c1t1.js     # → lz-sd-c1t1.js + sd-c1t1.json
node lop-zoom/tao-tai-nguyen/tao_ls_c1t2.js     # → lz-ls-c1t2.js + ls-c1t2.json (cần python3 + Pillow cho tranh vuông)
node lop-zoom/tao-tai-nguyen/tao_sd_c1t2.js     # → lz-sd-c1t2.js + sd-c1t2.json
node lop-zoom/tao-tai-nguyen/tao_ls_c2t1.js     # → lz-ls-c2t1.js + ls-c2t1.json (cần python3 + Pillow cho tranh vuông)
node lop-zoom/tao-tai-nguyen/tao_sd_c2t1.js     # → lz-sd-c2t1.js + sd-c2t1.json
python3 lop-zoom/tao-tai-nguyen/tao_huong_dan.py # → huong-dan.html (từ huong-dan.mau.html) và lz-loi-co.js (lời cô nói Anh/Trung/pinyin cho màn cô; nguồn: tao-tai-nguyen/loi_co.py)
```
Bộ sinh dừng với lỗi rõ nếu thiếu tranh/giọng, đáp án không nằm trong lựa chọn, hai tranh trùng nhau trong một câu hoặc mã thanh điệu lệch pinyin. Chặng khác: chép `tao_ls_c2t1.js` / `tao_sd_c2t1.js` (có `bank(…, ngayToiDa, ngayTu, { vuong: true })`, `phamVi`, `chao:false` cho buổi không có bạn mới), đổi ngày, câu, `id` (`ls-c3t1`…) rồi thêm một mục vào `LZ_LOPS`, hai thẻ `<script>` vào `index.html` và `co.html`, và dòng nội dung trong `tao_huong_dan.py`.
Sửa nội dung bài học thì sửa ở web lớp offline (Project "Chương trình Anh - Trung 9 level"), lấy bài lại, rồi sinh lại các tệp trên.

## Đăng ký lịch (từ 03/12/2026)
**Zoom kết thúc Chặng 1 (12–13/12/2026): trang đăng ký đổi cách chạy.** 4 khung giờ chung cho mọi nhóm (không chia theo đối tượng): 19:00–20:00 và 20:30–21:30 tối thứ Bảy, 09:00–10:00 và 10:30–11:30 sáng Chủ nhật; từ 11/12/2026 trang hiện đủ 4 khung còn chỗ (`SO_HIEN = 4` trong `dk.js`, `ZDK_SO_LICH_HIEN = 4` trong `apps-script/LopZoomDangKy.gs`), mỗi khung tối đa 12 bé (cột Số chỗ), khung đủ bé thì tự ẩn. Ca dự phòng T7 15:30–16:30 (Mã lịch 15, phòng 3172) chỉ hiện khi cả 4 ca chính đều đầy hoặc đóng (`DU_PHONG` trong `dk.js`). Ba mẹ vẫn chọn "Nhóm của con" (mùa 3 / mùa 2 / cộng đồng) ở form để thống kê. Màn đăng ký thành công có video hướng dẫn thao tác Thiết bị 2 (`video/huong-dan-thiet-bi-2.mp4`, quay bằng chế độ mock `?mock=1`, không có tiếng, dùng tên bé mẫu). Máy chủ đang chạy bản cũ nên trang luôn gọi lịch với nhóm `mua3` và gửi nhóm thật trong `dtthat` + Ghi chú "Đối tượng thật" (bản `LopZoomDangKy.gs` mới sẽ đọc `dtthat`). Dữ liệu 4 khung nằm ở tab "Khung giờ" của Sheet (mỗi dòng một Mã lịch, Mã phòng riêng).

Phần mô tả dưới đây là bản đăng ký cũ (chọn nhóm trước, 3 lịch, 10 lịch ưu tiên) nên chỉ đúng cho các đợt trước. Trang `dang-ky.html` (`dk.js`, `dk.css`) cho ba mẹ: chọn nhóm (mùa 3, mùa 2, cộng đồng) → 3 lịch còn chỗ của nhóm → thông tin, khảo sát, ảnh bé (bắt buộc) → mã phòng cố định của lịch, nút sao chép, thẻ PNG tải về, hướng dẫn 2 thiết bị. Máy chủ `apps-script/LopZoomDangKy.gs` (cách dán: `apps-script/HUONG-DAN.md`) giữ luật: 10 lịch ưu tiên, mỗi lịch tối đa 8 bé, cộng đồng chỉ lịch 1/3/6/10, mùa 3 và mùa 2 lịch 2/4/5/7/8/9, một lịch đầy thì lịch kế tiếp của nhóm hiện ra. Dữ liệu ở Sheet (tab "Khung giờ", "Đăng ký slot", "Ảnh nhỏ"), ảnh ở thư mục Drive riêng. Cô vào `co.html?mo=MÃ` hoặc nhập mã ở ô "Mở phòng theo mã đã cấp" để mở đúng phòng ba mẹ đã nhận. Ảnh, số Zalo, tên ba mẹ chỉ ở Sheet và Drive, không vào kho này.

Giữ chỗ 24 giờ: trang đăng ký ghi rõ ban tổ chức giữ chỗ 24 giờ và gọi xác nhận; gọi chưa được thì nhường chỗ cho bạn khác. Tab "Đăng ký slot" có cột *Hạn giữ chỗ (24h)* và *Xác nhận tham gia* (dòng quá hạn chưa xác nhận tô đỏ, cô đổi Trạng thái thành Huỷ, hoặc chọn Xác nhận tham gia = Không tham gia, để trả chỗ; cột *Đã đăng ký / Còn lại* ở tab "Khung giờ" là công thức tự đếm). Không còn hỏi mã gia đình khi đăng ký. Bước "Thông tin của con" có ô bắt buộc *Tỉnh / thành phố đang sống* (34 tỉnh, thành hiện hành + "Ở nước ngoài"); danh sách nằm ở `TINH` trong `dk.js` và `ZDK_TINH` trong `LopZoomDangKy.gs`, giữ hai nơi giống nhau. Máy chủ lưu vào cột *Tỉnh/thành* ở cuối tab "Đăng ký slot". Trang còn gửi kèm câu "Tỉnh/thành: …" trong Ghi chú để máy chủ cũ (trước v22) không mất dữ liệu; từ v22 câu đó tự được bỏ khỏi Ghi chú.

Màn cô (`co.html`): thẻ "Lịch đã đăng ký" (nhập Mã cô một lần, chọn khung giờ, mở lớp đúng mã phòng) và tab "Điểm danh" trong phòng (danh sách bé đã đăng ký có sẵn, Có mặt/Vắng, thêm bạn chưa đăng ký, lưu về Sheet). Máy chủ: `zoomco` trong `LopZoomDangKy.gs`; Mã cô ở tab "Cài đặt quản trị". Màn cô không nhận số Zalo. Ảnh nhỏ của bé (ba mẹ đồng ý) đi cùng danh sách `ds` vào chỗ ngồi `dk_…` của phòng; màn bé có bước "Con là bạn nào?" (`pickScreen` trong `lz-con.js`). Link cô: `co.html?mo=<mã phòng>&mac=<Mã cô>`.

## Sao
Sao chỉ cộng vào ví sao của con khi cô bấm **📤 Gửi về Sheet & cộng sao vào web cuộc thi** sau buổi: báo cáo vào tab "Lớp Zoom", sao vào tab "Sao Zoom" (Apps Script action `zoom`, `zoommm`); web cuộc thi đọc `?action=zoomsao` (`qua.js`). Gửi lại thì ghi đè, không cộng trùng. Bé không ghép được tên thì dán mã bé vào cột "Mã bé web" của tab "Sao Zoom".

## Dữ liệu và riêng tư
Phòng chạy trên Firebase Realtime Database `anh-trung-kids-zoom` (dùng chung dự án với lớp Zoom của web lớp offline, mỗi phòng một mã 4 số). Tên ba mẹ chỉ vào phòng Firebase và Sheet, không bao giờ vào kho này. Không đặt khoá, mật khẩu, số Zalo trong tệp nào ở đây.
