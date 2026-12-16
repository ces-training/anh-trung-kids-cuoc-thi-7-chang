# Dựng dần bài cho ba lộ trình (nhánh lo-trinh-3-duong)

TRẠNG THÁI: chặng 1 (7 nút đầu mỗi đường) đã được chị Duyên cho đưa lên WEB THẬT (main) ngày 16/12/2026. Chị bảo tạm dừng dựng thêm để chị chỉnh tiếp. Từ đây: mở chặng mới thì làm trên nhánh phụ `lo-trinh-3-duong`, báo chị xem, và chỉ vào `main` khi chị nói rõ. Không có lịch tự động.

## Đang có gì
- `long-tieng-7-ngay/hoc/index.html`: bản đồ ba lộ trình (đánh số "Bài 1, 2, 3…" theo vị trí trong lộ trình; mở theo chặng, mỗi chặng 7 nút, thêm một chặng "Sắp có").
- `long-tieng-7-ngay/assets/lo-trinh.js`: danh sách bài của ba đường, SINH TỰ ĐỘNG bằng `gen_ls.js` (đừng sửa tay). Có `LT_CHANG` (số chặng đã mở) và `LS_READY` (bài Little Seed đã mở).
- `long-tieng-7-ngay/little-seed/index.html`: trang bài Little Seed (truyện lật trang, Từ – Cụm từ – Câu, Lồng tiếng, Phiếu bài tập). `ls-bai.js` là dữ liệu, SINH TỰ ĐỘNG. `wb/ws01..ws86.webp` là 86 trang workbook bản sửa gần nhất (LittleSeed_Workbook_DayDu.pdf, 14/11/2026).
- `long-tieng-7-ngay/GHI_CHU_TIEN_DO.md`: số chặng đang mở và nhật ký.
- `long-tieng-7-ngay/little-seed/cong-cu/`: bộ sinh dữ liệu (`gen_ls.js`), kiểm tra (`kiem_tra.js`), chép tệp (`lay_tai_nguyen.py`).

## Quy ước
- Little Seed: 99 ngày của web lớp offline, mỗi unit thêm Big Book rồi Reader thành hai bài riêng ở cuối unit, cứ 6 bài mới có 1 buổi ôn tự chọn. Tổng 143 nút. Mã bài: `d<ngày>`, `bb<unit>`, `rd<unit>`, `on<k>`. Chặng k = nút (7k−6) đến 7k. Nút thứ 100 nằm trong chặng 15.
- Big Book unit 4–12 chưa có lời (chỉ tranh và tiếng): nút vẫn nằm trên đường nhưng ở trạng thái "Sắp có", `gen_ls.js` tự bỏ qua; ghi vào GHI_CHU_TIEN_DO.md.
- Seedling và Canopy: dùng các bài đã dựng của lịch 100 buổi (`lich.js`, giữ nguyên số buổi n, đường dẫn unit-N, khoá lt7-*). Mở theo chặng giống Little Seed (đường Seedling có 15 nút, Canopy có 35 nút; hết thì thôi, không tự dựng thêm bài mới).
- Chữ Trung mới phát sinh: theo skill tra-tieng-trung-tu-dien. Việc này chỉ chép nguyên chữ và giọng từ web lớp offline, KHÔNG tự viết chữ Trung mới.
- Kho lớp offline `Anh-Trung-Kids-CES/hoc.mot.lan.duoc.hai.ngon.ngu` CHỈ ĐỌC: không sửa, không đẩy, không mở PR.
- Không dán khoá API, mật khẩu, tên hay số Zalo của ba mẹ vào kho. Không xoá tệp, không ghi đè hàng loạt ngoài các tệp sinh tự động liệt kê dưới đây.

## Mở thêm một chặng (mỗi lần chạy theo lịch là phiên mới, chưa có gì trên máy)
1. Gắn kho đích bằng add_repo (owner ces-training, repo anh-trung-kids-cuoc-thi-7-chang, quyền push). Nếu bị từ chối: DỪNG, ghi lý do vào câu trả lời cuối, không thử cách khác.
2. Lấy bản sao thưa của nhánh phụ (kho nặng khoảng 750 MB, đừng clone đầy đủ):
   ```
   git clone --filter=blob:none --no-checkout --branch lo-trinh-3-duong https://github.com/ces-training/anh-trung-kids-cuoc-thi-7-chang /tmp/web
   cd /tmp/web
   git config core.sparseCheckout true
   printf '/long-tieng-7-ngay/*\n!/long-tieng-7-ngay/video/\n!*.mp3\n!*.mp4\n!*.pdf\n' > .git/info/sparse-checkout
   git checkout lo-trinh-3-duong
   ```
   Chỉ chạy MỘT lệnh git nặng mỗi lần (proxy chỉ cho 2 kết nối cùng lúc).
3. Đọc `long-tieng-7-ngay/GHI_CHU_TIEN_DO.md`, lấy số chặng đang mở `K`. Chặng cần mở là `K+1`. Nếu Little Seed đã đủ (xem "Khi nào dừng") thì chỉ xét Seedling và Canopy.
4. Lấy bản sao kho lớp offline chỉ để đọc tệp (không checkout hết): `git clone --depth 1 --filter=blob:none --no-checkout https://github.com/Anh-Trung-Kids-CES/hoc.mot.lan.duoc.hai.ngon.ngu /tmp/nguon`.
5. Sinh dữ liệu: `cd /tmp/web/long-tieng-7-ngay/little-seed/cong-cu && OUT=/tmp/ra CHANG=<K+1> node gen_ls.js`.
   Phải thấy "tệp không có trong kho lớp offline: 0" và "thiếu: 0". Ghi lại "bài đã mở" (7×(K+1), trừ các nút "Sắp có") vào ghi chú. Nếu `gen_ls.js` báo thiếu tệp thì DỪNG, không đẩy.
6. Lấy các tệp mà bài đã mở cần, từ kho lớp offline (theo lô 200–300 tệp, mỗi lần một lệnh git):
   ```
   cd /tmp/nguon
   git checkout HEAD -- $(sed -n '1,250p' /tmp/ra/assets_ready.txt)   # rồi 251–500, …
   ```
   Cách nhanh hơn nếu danh sách dài: `xargs -a /tmp/ra/assets_ready.txt -n 250 git checkout HEAD --`.
   Dựng thư mục thử `/tmp/site`: chép cả `/tmp/web/long-tieng-7-ngay` và toàn bộ tệp trong `assets_ready.txt` (từ `/tmp/nguon`) vào đúng đường dẫn tương đối, cùng `/tmp/web/nghe/audio/ls-s*.mp3` nếu đã có.
7. Phần đưa vào kho (chỉ tệp CHƯA có trên nhánh): liệt kê tệp đã có `git -C /tmp/web ls-tree -r --name-only HEAD` (nhanh, không dùng -l vì rất chậm), rồi chép từ `/tmp/nguon` sang `/tmp/web` các tệp trong `assets_ready.txt` không nằm trong danh sách đó, bằng `python3 lay_tai_nguyen.py` hoặc `cp --parents`. Các tệp này nằm ngoài vùng thưa nên khi thêm phải dùng `git add --sparse`.
8. Chép `/tmp/ra/ls-bai.js` → `long-tieng-7-ngay/little-seed/ls-bai.js` và `/tmp/ra/lo-trinh.js` → `long-tieng-7-ngay/assets/lo-trinh.js`. KHÔNG sửa tay hai tệp này.
9. Kiểm: `node --check` hai tệp .js; `node little-seed/cong-cu/kiem_tra.js /tmp/site <K+1>`. Phải ra "KẾT QUẢ: ĐẠT" (0 thiếu tệp, 0 lỗi JS, 0 tệp 404; các 404 của tiếng nền/tap ở assets/sfx và nong-trai/music tự được bỏ qua). Nếu "CÓ VẤN ĐỀ" thì sửa nguyên nhân gốc rồi chạy lại; không đạt thì KHÔNG đẩy.
   Chụp thêm một ảnh màn hình cỡ điện thoại (390×844) của `long-tieng-7-ngay/hoc/index.html?xemtruoc=1&lt=little` và một bài mới, tự nhìn lại.
10. Cập nhật `GHI_CHU_TIEN_DO.md` (số chặng mở = K+1, một dòng nhật ký: ngày, chặng, số bài mở, nút "Sắp có" nào bị bỏ qua, kết quả kiểm).
11. `git add --sparse` đúng các tệp ở bước 7, 8, 10; xem `git status` chỉ có những tệp đó; MỘT commit cho mỗi chặng, lời commit bằng tiếng Việt (làm gì, vì sao, đã kiểm gì); `git -c push.negotiate=true push origin lo-trinh-3-duong`. Không bao giờ đẩy `main`.

## Khi nào dừng
- Little Seed: dừng khi bản đồ đủ 100 nút, tức là mở xong chặng 15 (105 nút; nút 101–105 vẫn hiện như đã mở, chị Duyên sẽ quyết có cắt không), hoặc nếu đến một chặng chỉ toàn nút "Sắp có".
- Seedling và Canopy: mỗi lần mở thêm một chặng cho tới khi mở hết các bài đã dựng (Seedling 15 nút, Canopy 35 nút). Hai đường này không thể tới 100 nút nếu chưa có bài mới (cần video và giọng người thật); ghi rõ vào ghi chú để chị Duyên quyết.
- Hết việc: ghi "XONG" vào `GHI_CHU_TIEN_DO.md`, đẩy, rồi tắt chính tác vụ theo lịch (delete_trigger hoặc update_trigger enabled=false cho đúng tác vụ này). Không đụng tác vụ nào khác của chị Duyên.
- Dừng cứng: nếu số lần chạy đã quá 30 thì tắt tác vụ và báo lại.
