#!/usr/bin/env python3
"""Sinh su-kien/long-tieng/index.html từ trang lồng tiếng của buổi 2 (cùng bộ máy quay, lồng tiếng). Chạy lại khi bộ máy ở unit-2 được sửa."""
import pathlib, re
goc = pathlib.Path(__file__).resolve().parent.parent
h = (goc / "unit-2/long-tieng/index.html").read_text(encoding="utf-8")
def thay(cu, moi, n=1):
    global h
    assert h.count(cu) >= 1, "không thấy: " + cu
    h = h.replace(cu, moi) if n == 0 else h.replace(cu, moi, n)
# chỉ giữ hai thẻ Video mẫu và Lồng tiếng
thay("</style>", " .tab[data-t],#parts{display:none!important}\n</style>")
h, k = re.subn(r'<script src="\.\./\.\./assets/khao-sat\.js" defer></script>\n', "", h); assert k == 1
h, k = re.subn(r'<script src="\.\./\.\./assets/lich\.js"></script>.*?(?=<script>/\*LT100\*/)', '<script src="../../assets/khung-camera.js?v=1"></script>\n<script src="../su-kien.js"></script>\n', h, flags=re.S); assert k == 1
# tên bài thay cho "Ngày n"
thay("$('#hTitle').textContent='Ngày '+d.n+' · '+d.title", "$('#hTitle').textContent=d.title")
thay("document.title='Ngày '+d.n+' · Lồng tiếng'", "document.title=d.title+' · Lồng tiếng'")
thay("th.href='../../hoat-dong/?ngay='+day;th.hidden=ISON();", "th.href='../giang-sinh/';th.hidden=false;th.textContent='‹ Chọn video';")
thay("'Video này đang được chuẩn bị phụ đề và mốc giờ. Con vẫn xem được ở tab Video mẫu.'", "(DAYS[day-1].song?'Bài hát này chưa có bản chép lời. Con nghe và hát theo video nhé.':'')")
h = h.replace("” (Ngày '+day+')'", "”'").replace("'Ngày '+day", "(DAYS[day-1]||{}).title")
(goc / "su-kien/long-tieng/index.html").write_text(h, encoding="utf-8")
print("ok", len(h))
