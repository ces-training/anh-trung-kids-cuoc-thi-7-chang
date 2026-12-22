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
thay("</style>", " html.goc .tab[data-t],html.goc #parts,#tWs{display:none!important}\n</style>")
NAP = '''<script src="../../assets/games/games.js?v=4"></script>
<script src="../../assets/khung-camera.js?v=1"></script>
<script src="../su-kien.js"></script>
<script src="../goc.js"></script>
<script>(function(){var q=new URLSearchParams(location.search),n=+q.get("ngay")||901;window.GOC=q.get("goc")==="1";if(window.GOC)document.documentElement.className="goc";document.write('<script src="../res/ngay'+n+'/bai.js"><\\/script>');document.write('<script>if(window.GOC)window.LINES["'+n+'"]=window.GOC_LINES["'+n+'"];<\\/script>');})();</script>
'''
h, k = re.subn(r'<script src="\.\./\.\./assets/khao-sat\.js" defer></script>\n', "", h); assert k == 1
h, k = re.subn(r'<script src="\.\./\.\./assets/lich\.js"></script>.*?(?=<script>/\*LT100\*/)', lambda m: NAP, h, flags=re.S); assert k == 1
# tên bài thay cho "Ngày n"
thay("$('#hTitle').textContent='Ngày '+d.n+' · '+d.title", "$('#hTitle').textContent=d.title")
thay("document.title='Ngày '+d.n+' · Lồng tiếng'", "document.title=d.title+' · Lồng tiếng'")
thay("th.href='../../hoat-dong/?ngay='+day;th.hidden=ISON();", "th.href='../giang-sinh/';th.hidden=false;th.textContent='‹ Chọn video';")
thay("`${MR(vDay())}video/ngay${vDay()}.mp4`", "`${MR(vDay())}video/${window.GOC?'goc':'ngay'}${vDay()}.mp4`")
h = h.replace("” (Ngày '+day+')'", "”'").replace("'Ngày '+day", "(DAYS[day-1]||{}).title")
h = h.replace("giọng thật trong video", "giọng đọc")
# bài sự kiện mở miễn phí hết (Quiz, Audio nghe ngấm): chị Duyên chốt 22/12/2026
h, k = re.subn(r"const PAID=\(\)=>\{.*?\};\n", "const PAID=()=>true; /* bài sự kiện: miễn phí */\n", h, count=1); assert k == 1
h = h.replace("Ngày ${day} · ", "").replace("title:'Ngày '+day+' · '+", "title:")
(goc / "su-kien/long-tieng/index.html").write_text(h, encoding="utf-8")
print("ok", len(h))
