import sys, os, json, numpy as np, soundfile as sf
sys.path.insert(0,'/tmp/claude-0/s/714431335688/scratchpad/asr'); sys.path.insert(0,'/tmp/claude-0/s/714431335688/scratchpad/build')
os.chdir('/tmp/claude-0/s/714431335688/scratchpad/asr')
from seg import asr
from pypinyin import lazy_pinyin
import difflib
SC='/tmp/claude-0/s/714431335688/scratchpad'
def py(t): return ''.join(lazy_pinyin(t))
def sim(a,b): return difflib.SequenceMatcher(None,py(a),py(b)).ratio() if b else (1. if not a else 0.)
def make(n, items, SENT):
    x,sr=sf.read(f'{SC}/dino/{n}/a16.wav',dtype='float32')
    def env(a,b):
        s=x[int(a*sr):int(b*sr)];k=int(.01*sr);m=len(s)//k
        return 20*np.log10(np.sqrt((s[:m*k].reshape(m,k)**2).mean(1)+1e-12)+1e-9)
    def cut(a,b,A,B):
        e=env(a,b);best=None
        for i in range(3,len(e)-3):
            if e[i]>e[i-3:i+4].min()+.01: continue
            t=a+i*.01
            if t-a<.1 or b-t<.1: continue
            s=sim(asr(x[int(a*sr):int(t*sr)]),A)+sim(asr(x[int(t*sr):int(b*sr)]),B)
            if best is None or s>best[0]+1e-6: best=(s,t)
        return best[1]
    out={};cache={}
    for key,(a,b,parts) in SENT.items():
        ck=(a,b,tuple(parts))
        if ck in cache: out[key]=cache[ck]; continue
        bounds=[a];cur=a
        for i in range(len(parts)-1):
            cur=cut(cur,b,''.join(parts[:i+1]) if False else parts[i],''.join(parts[i+1:])); bounds.append(cur)
        bounds.append(b); out[key]=bounds; cache[ck]=bounds
    return out,x,sr
