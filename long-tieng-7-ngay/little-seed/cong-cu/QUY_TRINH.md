# Dựng dần bài cho ba lộ trình (nhánh lo-trinh-3-duong)

Nhánh này CHỈ để dựng và xem thử. KHÔNG đẩy vào `main`, không đổi web thật. Web thật chỉ đổi khi chị Duyên duyệt và sau 20/12/2026.

## Đang có gì
- `long-tieng-7-ngay/hoc/index.html`: bản đồ ba lộ trình (đánh số "Bài 1, 2, 3…" theo vị trí; mở theo chặng, mỗi chặng 7 nút).
- `long-tieng-7-ngay/assets/lo-trinh.js`: danh sách bài của ba đường, SINH TỰ ĐỘNG bằng `gen_ls.js` (đừng sửa tay). Có `LT_CHANG` (số chặng đã mở) và `LS_READY` (các bài Little Seed đã mở).
- `long-tieng-7-ngay/little-seed/index.html`: trang bài Little Seed (truyện lật trang, từ – cụm từ – câu, lồng tiếng, phiếu bài tập). `ls-bai.js` là dữ liệu, SINH TỰ ĐỘNG. `wb/ws01..ws86.webp` là 86 trang workbook bản sửa gần nhất (LittleSeed_Workbook_DayDu.pdf, 14/11).
- `cong-cu/`: bộ sinh dữ liệu.

## Quy ước
- Little Seed: 99 ngày của web lớp offline (n = 1–99), mỗi unit thêm Big Book rồi Reader thành hai bài riêng, cứ 6 bài mới có 1 buổi ôn tự chọn. 143 nút. Mã bài: `d<ngày>`, `bb<unit>`, `rd<unit>`, `on<k>`. Chặng k = nút (7k−6) đến 7k.
- Big Book unit 4–12 chưa có lời (chỉ tranh và tiếng): chưa mở được, bị bỏ qua cho tới khi có lời.
- Seedling và Canopy: dùng các buổi của lịch 100 buổi đã dựng (`lich.js`, giữ nguyên số buổi n, đường dẫn unit-N, ô nhớ lt7-*). Mở theo chặng giống Little Seed; bài chưa dựng thì chưa có.
- Tiếng Trung mới phát sinh: theo skill tra-tieng-trung-tu-dien. Ở đây chỉ chép nguyên chữ và giọng của web lớp offline, không tự viết chữ Trung mới.
- Kho lớp offline `Anh-Trung-Kids-CES/hoc.mot.lan.duoc.hai.ngon.ngu` CHỈ ĐỌC: không sửa, không đẩy, không mở PR.

## Mở thêm một chặng (làm mỗi lần chạy theo lịch)
1. Đọc `GHI_CHU_TIEN_DO.md`, lấy số chặng đang mở `K`. Chặng cần mở là `K+1`.
2. Lấy bản sao kho lớp offline chỉ để đọc tệp: `git clone --depth 1 --filter=blob:none --no-checkout https://github.com/Anh-Trung-Kids-CES/hoc.mot.lan.duoc.hai.ngon.ngu /tmp/nguon`.
3. Sinh dữ liệu (trong thư mục này): `OUT=/tmp/ra CHANG=<K+1> node gen_ls.js`. Kiểm số: "tệp không có trong kho lớp offline" phải là 0, "bài đã mở" = 7×(K+1) trừ các nút chưa dựng được (tối đa 7 mỗi chặng).
4. Lấy các tệp cần từ kho lớp offline: ở `/tmp/nguon`, `git checkout HEAD -- <từng tệp trong /tmp/ra/assets_ready.txt>` (làm theo lô, mỗi lô vài trăm tệp), rồi `python3 lay_tai_nguyen.py /tmp/nguon <gốc kho web> /tmp/ra/assets_ready.txt` để chép những tệp web còn thiếu.
5. Chép `/tmp/ra/ls-bai.js` → `long-tieng-7-ngay/little-seed/ls-bai.js`, `/tmp/ra/lo-trinh.js` → `long-tieng-7-ngay/assets/lo-trinh.js`.
6. Kiểm: `node --check` các tệp .js; chạy `python3 -m http.server` ở gốc kho; mở bằng Playwright `long-tieng-7-ngay/hoc/index.html?lt=little&xemtruoc=1`, `?lt=seedling`, `?lt=canopy`: không lỗi JS, không 404; số nút và nhãn "Bài k" đúng; bấm từng bài của chặng mới, lật hết trang truyện, mở tab Từ và Phiếu bài tập. Chụp màn hình cỡ điện thoại và tự xem.
7. Commit MỘT lần cho mỗi chặng, đẩy lên nhánh `lo-trinh-3-duong` (không phải `main`). Ghi dòng mới vào `GHI_CHU_TIEN_DO.md`.

## Khi nào dừng
- Little Seed: dừng khi bản đồ đủ 100 nút (cuối chặng 15; nút 101–105 để mờ hoặc bỏ, tuỳ chị Duyên), hoặc hết nút dựng được (Big Book chưa có lời thì bỏ qua và ghi vào ghi chú).
- Seedling và Canopy: mỗi lần mở thêm một chặng cho tới khi mở hết các bài đã dựng. Không tự dựng bài mới cho hai đường này (cần video và giọng người thật).
- Khi cả ba đường đã dừng: ghi "XONG" vào `GHI_CHU_TIEN_DO.md` và tắt chính tác vụ theo lịch.
