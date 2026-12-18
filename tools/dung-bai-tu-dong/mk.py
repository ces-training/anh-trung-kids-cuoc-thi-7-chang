import sys, json
sys.path.insert(0,'/tmp/claude-0/s/714431335688/scratchpad/build')
from dino1 import *
import story
def run(n, title_vi, S, W, P):
    """S: (a,b,page,zh,en,vi,parts); W/P: (si,i,j,zh_override|None,en,vi)"""
    SENT={}
    for k,s in enumerate(S):
        parts=s[6]
        if len(parts)>1: SENT[k]=(s[0],s[1],parts)
    need=set(w[0] for w in W+P)|set(k for k,s in enumerate(S) if len(s)>7)
    o,x,sr=make(n,None,{k:v for k,v in SENT.items() if k in need})
    def span(si,i,j):
        s=S[si]
        if si not in o: return (s[0],s[1]),''.join(s[6])
        b=o[si]; return (b[i],b[j]),''.join(s[6][i:j])
    def item(si,i,j,en,vi,sc=None):
        sp,zh=span(si,i,j); a,b=sp
        t=asr(x[int(a*sr):int(b*sr)]); ok=sim(t,zh)>=0.6
        return dict(zh=zh,en=en,vi=vi,page=S[si][2],sp=[(round(a,2),round(b,2))],ok=ok)
    spec={'day':200+n,'W':[item(*w) for w in W],'P':[item(*w) for w in P],
          'S':[dict(zh=s[3],en=s[4],vi=s[5],page=s[2],sp=[((o[k][s[7][0]],o[k][s[7][1]]) if len(s)>7 else (s[0],s[1]))]) for k,s in enumerate(S)]}
    # sentence multi-seg merges are encoded by a,b directly
    rep=story.build(n,spec)
    dm=json.load(open('/tmp/claude-0/s/714431335688/scratchpad/build/dino_meta.json')); dm[str(200+n)]={'vi':f'{title_vi} (Dino Buddies {n})'}; json.dump(dm,open('/tmp/claude-0/s/714431335688/scratchpad/build/dino_meta.json','w'),ensure_ascii=False)
    print([ (w['zh'],w['ok']) for w in spec['W']+spec['P'] if not w['ok']])
