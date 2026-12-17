import json, os, re, shutil, sys, glob
sys.path.insert(0,'/tmp/claude-0/s/714431335688/scratchpad/build')
from specs import SPECS
SITE='/home/user/anh-trung-kids-cuoc-thi-7-chang/long-tieng-7-ngay'; M=SITE+'/demo-101'
SC='/tmp/claude-0/s/714431335688/scratchpad'
days=sorted(int(os.path.basename(p)[4:]) for p in glob.glob(M+'/res/ngay*') if os.path.exists(p+'/nghe-ngam.mp3'))
COL=['#E8963A','#3F8FD2','#4BAE6B','#D6542C','#8E5BC7','#2C9FA6']
L=[]
for d in days:
    if d>=200:
        dm=json.load(open(SC+'/build/dino_meta.json'))[str(d)]; L.append({"n":d,"kind":"bai","stage":1,"bai":0,"title":dm['vi'],"mt":dm['vi'],"tag":dm['vi'],"topic":f"Little Fox · Dino Buddies {d-200}","lvl":"A","bk":COL[d%6],"ready":True,"demo":True}); continue
    n=d-100; sp=SPECS[n]
    L.append({"n":d,"kind":"bai","stage":1,"bai":0,"title":sp['day_vi'],"mt":sp['day_vi'],"tag":sp['day_vi'],"topic":f"Little Fox · Where Am I {n}","lvl":"A","bk":COL[n%6],"ready":True,"demo":True})
js='''/* BẢN THỬ (chưa vào lộ trình thật): thêm các buổi 101–120 = Little Fox · Where Am I 1–20 vào lịch trong bộ nhớ trình duyệt, không sửa lich.js.
   Học liệu nằm cùng thư mục với tệp này (res/ngayN, video/ngayN.mp4). */
(function(){
  var base=new URL('./',document.currentScript.src).href;
  window.LICH=window.LICH||[];
  var D=%s;
  D.forEach(function(x){ if(!window.LICH[x.n-1]) window.LICH[x.n-1]=x; });
  window.DEMO_DAYS=D;
  var old=window.LT_MEDIA;
  window.LT_MEDIA=function(n){return ((n>=101&&n<=120)||(n>=201&&n<=272))?base:(old?old(n):null);};
  window.LT_DEMO=true;
})();
'''%json.dumps(L,ensure_ascii=False)
open(M+'/demo-101.js','w').write(js)
# unit pages
src=SITE+'/unit-101/long-tieng/index.html'; h=open(src).read()
if 'feedback.js' not in h:
    h=h.replace('</body>','<script src="../../demo-101/feedback.js"></script></body>'); open(src,'w').write(h)
for d in days:
    if d==101: continue
    os.makedirs(f'{SITE}/unit-{d}/long-tieng',exist_ok=True); shutil.copy(src,f'{SITE}/unit-{d}/long-tieng/index.html')
# hub
hp=SITE+'/hoat-dong-demo/index.html'; hh=open(hp).read()
if 'feedback.js' not in hh:
    hh=hh.replace('</body>','<script src="../demo-101/feedback.js"></script></body>'); open(hp,'w').write(hh)
shutil.copy(SC+'/build/feedback.js',M+'/feedback.js')
# index (menu)
cards=''.join(f'<div class="c"><b>Ngày {x["n"]} · {x["title"]}</b><span>{x["topic"]}</span><a href="../hoat-dong-demo/?ngay={x["n"]}">Hoạt động</a> <a href="../unit-{x["n"]}/long-tieng/">Xem ngay</a></div>' for x in L)
open(M+'/index.html','w').write('<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bản thử · Little Fox Where Am I</title><style>body{font:16px system-ui;background:#fff6e5;margin:0;padding:16px;color:#1f3b6b}h1{font-size:22px}.c{background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px #0002}.c span{display:block;color:#666;font-size:13px;margin:2px 0 8px}a{background:#1f3b6b;color:#fff;border-radius:18px;padding:7px 14px;text-decoration:none;font-weight:600;margin-right:6px;display:inline-block}</style><h1>Bản thử · Little Fox – Where Am I</h1><p>Mỗi buổi dựng tự động từ video có tiếng Trung gốc. Chị nghe và dùng nút “💬 Góp ý / Báo lỗi” ở góc phải màn hình.</p>'+cards+'<script src="feedback.js"></script></html>')
print('days',days)
