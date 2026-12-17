import pickle, json, numpy as np, soundfile as sf, subprocess
SC='/tmp/claude-0/s/714431335688/scratchpad'; SITE='/home/user/anh-trung-kids-cuoc-thi-7-chang/long-tieng-7-ngay'; M=SITE+'/demo-101'; RES=M+'/res/ngay101'
W,P,S,EN,ZH,TA=pickle.load(open(SC+'/build/day.pkl','rb')); SR=44100
from pypinyin import pinyin, Style
FIX={'一张菜单':'yì zhāng cài dān','我看到一张菜单。':'wǒ kàn dào yì zhāng cài dān','一家餐厅':'yì jiā cān tīng','我在一家餐厅。':'wǒ zài yì jiā cān tīng'}
py=lambda t:FIX.get(t) or ' '.join(x[0] for x in pinyin(t.strip('。？'),style=Style.TONE))
R='res/ngay101/'
words=[{'en':en,'zh':zh,'py':py(zh),'vi':vi,'img':R+k+'.webp','aen':R+k+'_en.mp3','azh':R+k+'_zh.mp3'} for k,zh,en,vi,_,_ in W]
phr=[{'en':en,'zh':zh,'py':py(zh),'vi':vi,'img':R+k+'.webp','aen':R+k+'_en.mp3','azh':R+k+'_zh.mp3'} for k,zh,en,vi,_,_ in P]
rd_en=[{'text':en,'vi':vi,'img':R+k+'.webp','a':R+k+'_en.mp3'} for k,zh,en,vi,_,_ in S]
rd_zh=[{'zh':zh,'py':py(zh),'vi':vi,'en':en,'img':R+k+'.webp','a':R+k+'_zh.mp3'} for k,zh,en,vi,_,_ in S]
def qen(q,vi,opts,ans,k): return {'kind':'en','q':q,'vi':vi,'opts':opts,'ans':ans,'img':k,'say':k+'_en'}
SM={k:(zh,en,vi) for k,zh,en,vi,_,_ in S}
def qzh(k,opts,ans):
    zh,en,vi=SM[k]; return {'kind':'zh','clip':k+'_en','q':en,'vi':vi,'opts':[[SM[o][0],py(SM[o][0]),o+'_zh'] for o in opts],'ans':ans,'img':k}
quiz=[qen('I see a red …','Con thấy một chiếc … màu đỏ',['napkin','fork'],0,'s1'),
 qzh('s2',['s2','s3'],0),
 qen('I see a white …','Con thấy cái … màu trắng',['menu','plate'],1,'s4'),
 qzh('s5',['s7','s5'],1),
 qen('I see a very busy …','Con thấy một … rất bận',['waiter','table'],0,'s6'),
 qzh('s7',['s7','s9'],0),
 qen('I see a lot of …','Con thấy rất nhiều …',['fork','food'],1,'s7'),
 qzh('s9',['s8','s9'],1),
 qen('I am in a …','Con đang ở một …',['restaurant','plate'],0,'s9')]
BAI={'words':words,'phrases':phr,'read_en':rd_en,'read_zh':rd_zh,'quiz':quiz,'pdf':'','pages':[]}
L=json.load(open(SC+'/build/lines.json')); LI={'parts':L['parts'],'lines':L['lines']}
open(RES+'/bai.js','w').write('window.LINES=window.LINES||{};window.LINES["101"]='+json.dumps(LI,ensure_ascii=False,separators=(',',':'))+';window.BAI=window.BAI||{};window.BAI["101"]='+json.dumps(BAI,ensure_ascii=False,separators=(',',':'))+';')
# nghe ngam
sil=lambda s:np.zeros(int(s*SR),'float32'); seq=[]
for k,*_ in S: seq+= [ZH[k],sil(.8),EN[k],sil(.8),ZH[k],sil(1.4)]
x=np.concatenate(seq); sf.write(SC+'/build/_n.wav',x,SR); subprocess.run(['ffmpeg','-v','error','-y','-i',SC+'/build/_n.wav','-ac','1','-b:a','64k',RES+'/nghe-ngam.mp3'],check=True)
print('nghe-ngam',len(x)/SR,'s; bai.js',len(open(RES+'/bai.js').read()))
