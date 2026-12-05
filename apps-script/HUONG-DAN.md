# Máy chủ Cuộc thi mùa 3 – cách bật (làm 1 lần, khoảng 10 phút)

Web mùa 3 (`chang-1/` … `chang-7/`, mã ở `cuoc-thi-mua-3/`) và trang quản trị mùa 3 (`cuoc-thi-mua-3/quan-tri/`) dùng **máy chủ và Sheet riêng**, không đụng vào máy chủ, Sheet "Anh-Trung-Kids – Dữ liệu dự án" của trang chính.
Hai tệp trong thư mục này là bản sao `apps-script/Code.gs` và `apps-script/QuanTri.gs` (bản 20/11/2026), chỉ khác:
- `DATA_ID` trỏ tới Sheet mùa 3 (đã điền sẵn).
- `OLD_DATA_ID` để trống: không đọc đơn đăng ký, danh sách đóng tiền của Sheet cũ.
- Thư mục ảnh Zoom có đuôi "– Mùa 3".
- "Link học" mặc định là link web mùa 3.

## 1. Tạo Sheet trống
1. Đã có: https://docs.google.com/spreadsheets/d/1Icr3Kq4J77v4VMmu-CEbCFWQtSxnufAvZ5FEQGsjXH8/edit
2. Tài khoản chạy máy chủ (anhtrung.home) phải có quyền **Chỉnh sửa** Sheet này.
3. Chỉ chia sẻ Sheet cho đội (không để "Bất kỳ ai có đường liên kết"), vì Sheet sẽ có tên ba mẹ và số Zalo.

Không cần tạo tab nào: máy chủ tự tạo các tab (TienDo, Diem, Gia đình, Đội, Cài đặt quản trị…) ở lần chạy đầu.

## 2. Tạo dự án Apps Script
1. Vẫn tài khoản anhtrung.home, mở `script.google.com` → **Dự án mới**. Đặt tên: `Cuộc thi mùa 3 – Máy chủ`.
2. Tệp `Code.gs`: xoá code mẫu, dán toàn bộ `apps-script/Code.gs` (mã Sheet mùa 3 `1Icr3Kq4J77v4VMmu-CEbCFWQtSxnufAvZ5FEQGsjXH8` đã điền sẵn ở `DATA_ID`).
3. Bấm **＋ → Tập lệnh**, đặt tên `QuanTri`, dán toàn bộ `apps-script/QuanTri.gs`. Bấm **Lưu**.
4. **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web**. Thực thi với tư cách: **Tôi**. Ai có quyền truy cập: **Bất kỳ ai**.
5. Bấm **Triển khai**, cho phép quyền (Sheets, Drive), chép **URL ứng dụng web** (đuôi `/exec`).
6. Kiểm tra: mở link đó thêm `?action=ping`, thấy `"ok":true` là được.

## 3. Dán link vào hai trang mùa 3
Gửi link `/exec` cho Claude để dán và đẩy lên GitHub, hoặc tự sửa:
- `cuoc-thi-mua-3/index.html`, dòng `const SCORE_API = "";`
- `cuoc-thi-mua-3/quan-tri/index.html`, dòng `const API = "";`

## 4. Tài khoản quản trị đầu tiên
1. Mở trang quản trị mùa 3. Trang báo chưa có tài khoản và hỏi **mã thiết lập**.
2. Mở Sheet mùa 3, tab **Cài đặt quản trị**, dòng **Mã thiết lập tài khoản**, chép mã, nhập trên trang để tạo tài khoản Quản lý.
3. Tài khoản đội (Sale, CTV, Cố vấn) tạo ở mục **Tài khoản** trên trang. Tài khoản mùa 2 không dùng được ở mùa 3.

## 5. Ngày và phí mùa 3 (đã điền 20/11/2026)
- Bắt đầu thứ Hai 30/11/2026, **không có hạn đăng ký**, phí **159.000đ**.
- Tab **Cài đặt quản trị** của Sheet mùa 3 tự tạo với các giá trị này ở lần chạy đầu; muốn đổi thì sửa ngay trong tab.
- Web: `DEMO_FEE`, `DEMO_KHAI_MAC` (`cuoc-thi-mua-3/index.html`), `XH_START` (`cuoc-thi-mua-3/xep-hang.js`).

## Cập nhật máy chủ sau này
Sửa `Code.gs`/`QuanTri.gs` trong thư mục này → dán vào dự án "Cuộc thi mùa 3 – Máy chủ" (nhớ giữ `DATA_ID` của mùa 3) → **Triển khai → Quản lý các bản triển khai** → bút chì → **Phiên bản mới** → Triển khai. Link `/exec` giữ nguyên.
Sửa máy chủ của trang chính (`apps-script/Code.gs`) không tự sang mùa 3, và ngược lại.

## Mở khóa theo từng chặng (từ 25/11/2026, máy chủ v17)
- Không còn mở 99 ngày một lần. Trang quản trị có 7 ô số 1–7 cho mỗi gia đình; tick chặng nào thì bé vào được link chặng đó.
- Tab "Gia đình" thêm cột Z **Mở chặng** (ví dụ `1,2`). Cột X "Mở khóa 99 ngày" vẫn còn, nghĩa là "đã mở ít nhất một chặng".
- Dòng cũ chỉ có tick cột X, cột Z trống: được tính là mở đủ 7 chặng.
- Gia đình đóng phí qua tab "Đăng ký Web": tự mở chặng đang diễn ra.

## PIN học viên + Bảng điều khiển (từ 26/11/2026, máy chủ v20)
1. Mở dự án Apps Script "Cuộc thi mùa 3 – Máy chủ" (tài khoản anhtrung.home).
2. Dán đè `Code.gs` và `QuanTri.gs` bằng bản mới trong thư mục này.
3. Bấm **＋ → Tập lệnh**, đặt tên `Pin`, dán toàn bộ `apps-script/Pin.gs`. Bấm **Lưu**.
4. **Triển khai → Quản lý các bản triển khai** → bút chì → **Phiên bản mới** → Triển khai. Link `/exec` giữ nguyên.
5. Kiểm tra: link `/exec?action=ping` trả `"v":20`.
6. Mở Bảng điều khiển `cuoc-thi-mua-3/bang-dieu-khien/`, đăng nhập bằng tài khoản đội. Lần tải đầu, máy chủ đổi tên tab gid=0 thành "PIN học viên" và ghi dòng tiêu đề.
- CTV chỉ xem; Sale, Cố vấn, Quản lý cấp, khoá, cấp lại PIN.
- Bé từng học bằng số điện thoại: khi cấp PIN, ghi **Mã gia đình** (GD…) để máy chủ tìm lại tiến độ cũ (tab TienDo), con giữ sao và bài đã học.
- Chưa dán bản v20 thì web học không kiểm tra được PIN: mọi bé chỉ học được buổi 1 chặng 1.

## Đăng ký lịch buổi Zoom (từ 03/12/2026, máy chủ v21)
Ba mẹ vào `lop-zoom/dang-ky.html`, chọn đối tượng, chọn 1 trong 3 lịch còn chỗ, điền khảo sát, tải ảnh bé, rồi nhận **mã phòng** của lịch đó.
1. Mở dự án Apps Script "Cuộc thi mùa 3 – Máy chủ".
2. Dán đè `Code.gs` bằng bản mới trong thư mục này (nhớ giữ `DATA_ID` của mùa 3).
3. Bấm **＋ → Tập lệnh**, đặt tên `LopZoomDangKy`, dán toàn bộ `apps-script/LopZoomDangKy.gs`. Bấm **Lưu**.
4. Chọn hàm `khoiTaoLichZoom` ở thanh trên, bấm **Chạy**, cho phép quyền (Sheet, Drive) nếu Google hỏi. Hàm này tạo sẵn 10 lịch trong tab **Khung giờ** (mỗi lịch một mã phòng 4 số). Bỏ qua bước này cũng được: lần đầu có ba mẹ mở trang, máy chủ tự tạo.
5. **Triển khai → Quản lý các bản triển khai** → bút chì → **Phiên bản mới** → Triển khai. Link `/exec` giữ nguyên.
6. Kiểm tra: `/exec?action=ping` trả `"v":22`; `/exec?action=zoomlich&dt=cd` trả 3 lịch (1, 3, 6).

**Luật lịch (đã chốt 03/12/2026)**
- 10 lịch theo thứ tự ưu tiên 1→10. Mỗi lịch nhận tối đa **8 bé** (sửa ở cột *Số chỗ* của tab Khung giờ).
- Cộng đồng chỉ có lịch **1, 3, 6, 10**. Mùa 3 và mùa 2 có lịch **2, 4, 5, 7, 8, 9**. Hai nhóm không xếp lẫn lịch của nhau (cột *Nhóm*).
- Mỗi nhóm luôn thấy 3 lịch còn chỗ đầu tiên. Một lịch đủ 8 bé thì lịch kế tiếp của nhóm đó hiện ra.
- Không còn hỏi mã gia đình khi đăng ký (bỏ 03/12/2026). Cột *Mã gia đình* ở tab Đăng ký slot để trống, có thể ẩn đi. Nhóm mùa 3 ghi *Học trên web* = Có, mùa 2 và cộng đồng ghi Không.

**Giữ chỗ 24 giờ và xác nhận tham gia (03/12/2026)**
- Trang đăng ký nói rõ: ban tổ chức giữ chỗ trong 24 giờ và gọi điện xác nhận; gọi chưa được thì chỗ nhường cho bạn khác.
- Tab *Đăng ký slot* có hai cột mới ở cuối: **Hạn giữ chỗ (24h)** (= giờ đăng ký + 24 giờ) và **Xác nhận tham gia** (danh sách thả xuống: Chưa xác nhận, Đã xác nhận, Gọi chưa được, Không tham gia; mặc định Chưa xác nhận).
- Màu dòng: **vàng** = đang trong 24 giờ chưa xác nhận; **đỏ** = quá 24 giờ mà chưa xác nhận (hoặc Gọi chưa được); **xanh** = Đã xác nhận.
- Dòng đỏ: cô đổi *Trạng thái* thành **Huỷ** (hoặc *Xác nhận tham gia* thành **Không tham gia**) để trả chỗ cho bạn khác (máy chủ không tự huỷ). Cả hai cách đều trả chỗ: trang đăng ký, màn cô và cột *Đã đăng ký / Còn lại* ở tab *Khung giờ* đều bỏ dòng đó. *Gọi chưa được* vẫn giữ chỗ. Cột *Hạn giữ chỗ* của bạn cô thêm tại lớp để trống nên không bị tô đỏ.
- Ô **Tỉnh / thành phố đang sống** ở bước Thông tin của con (bắt buộc, 34 tỉnh thành hiện hành + Ở nước ngoài) được lưu vào cột **Tỉnh/thành** (cột cuối của tab *Đăng ký slot*; máy chủ tự thêm cột nếu chưa có). Trước khi triển khai v22, máy chủ cũ không có cột này nên tỉnh/thành nằm tạm trong cột *Ghi chú* dạng "Tỉnh/thành: Đà Nẵng".

**Màn cô: lịch đã đăng ký, danh sách bé, điểm danh**
- `lop-zoom/co.html` có thẻ **Lịch đã đăng ký**: cô nhập **Mã cô** một lần trên mỗi máy, chọn đúng khung giờ rồi bấm *Mở lớp*. Phòng mở bằng đúng mã phòng của khung đó, các bé đã đăng ký có sẵn chỗ ngồi theo tên (bé vào bằng mã phòng sẽ nhận đúng tên).
- **Bé chọn tên mình (05/12/2026):** op `ds` trả thêm `nho` (ảnh nhỏ 160px lấy từ tab *Ảnh nhỏ*) cho bé có cột *Đồng ý chia sẻ hình ảnh* = Có; op `dd` không kèm ảnh. Màn cô đưa ảnh vào chỗ ngồi `players/dk_<mã đăng ký>/photo` của phòng; màn bé (`index.html`) sau khi nhập mã phòng hiện lưới ảnh + tên các bé trong phòng, con bấm tên mình để vào, hoặc "Con chưa có tên trong danh sách" để tạo mới. Ảnh chỉ nằm trong phòng đang mở; số Zalo, tên ba mẹ không đưa vào phòng.
- **Link cô mở sẵn danh sách:** `co.html?mo=<mã phòng>&mac=<Mã cô>` lưu Mã cô vào máy rồi bỏ nó khỏi thanh địa chỉ, mở đúng phòng và tự tải danh sách bé. Link này chỉ gửi cô, không gửi ba mẹ.
- **Mã cô** do máy chủ tự tạo lần đầu, nằm ở tab *Cài đặt quản trị*, dòng *Mã cô lớp Zoom* (sửa ô bên cạnh để đổi). Nhập sai 8 lần thì khoá 15 phút. Không gửi mã cho ba mẹ.
- Tab **Điểm danh** trong phòng: Có mặt / Vắng cho từng bé, thêm bạn chưa đăng ký, bấm **Lưu điểm danh về Sheet** (ghi cột *Điểm danh*; bạn cô thêm thành dòng mới, Trạng thái *Bổ sung tại lớp*). Bấm *Gửi về Sheet & cộng sao* ở thẻ Kết quả cũng tự lưu điểm danh.
- Màn cô chỉ nhận tên bé, tuổi, trình độ, tên ba mẹ, trạng thái xác nhận. Không có số Zalo, không có ảnh.
- Cập nhật máy chủ: dán đè cả `Code.gs` và `LopZoomDangKy.gs`, rồi Triển khai → Phiên bản mới.

**Dữ liệu**
- Tab *Đăng ký slot*: một dòng = một bé (tên, tuổi, SĐT/Zalo, trình độ Anh–Trung, mong muốn, khung giờ tiện, link ảnh trên Drive, mã phòng…). Đổi *Trạng thái* thành **Huỷ** hoặc *Xác nhận tham gia* thành **Không tham gia** để trả chỗ.
- Ảnh bé lưu vào thư mục Drive `1iLKzf0P58r4I9v6KRAF_ZcH4iV_rbPZG` (riêng tư, không chia sẻ công khai). Tab *Ảnh nhỏ* giữ bản thu nhỏ để màn cô dùng sau.
- Tab *Khung giờ*: điền *Giáo viên*, *Link Zoom* cho từng lịch (nếu có) → ba mẹ thấy link ngay sau khi đăng ký. Tắt một lịch: đổi *Mở đăng ký* từ Mở sang Đóng (cột *Trên web* ghi Không cũng ẩn). Ngày gõ dạng 06/12/2026, giờ gõ dạng 14:00.
- Gửi lại cùng SĐT + cùng tên bé: trả đăng ký cũ, không chiếm thêm chỗ.
- Mở phòng đúng mã: `lop-zoom/co.html?mo=MÃ` (màn cô).
