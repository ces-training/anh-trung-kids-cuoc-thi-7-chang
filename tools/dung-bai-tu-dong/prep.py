import sys,os,glob,json
os.chdir('/tmp/claude-0/s/714431335688/scratchpad/asr'); sys.path.insert(0,'.')
from seg import asr,segments
from rapidocr_onnxruntime import RapidOCR
o=RapidOCR()
for n in sys.argv[1:]:
    b=f'../dino/{n}/'
    print('=== OCR',n)
    for f in sorted(glob.glob(b+'pg-*.png')):
        r,_=o(f); print(os.path.basename(f)[3:5],' / '.join(t[1] for t in (r or []) if t[0][0][1]<880 and t[0][0][1]>20))
    x,sr,segs=segments(b+'a16.wav',noise=-30,dur=0.2); print('--- ASR')
    for a,c in segs: print(f'{a:6.2f}-{c:6.2f}',asr(x[int(a*sr):int(c*sr)]))
