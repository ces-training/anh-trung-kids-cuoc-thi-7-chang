import sherpa_onnx, soundfile as sf, numpy as np, sys, subprocess, re, json
d='sherpa-onnx-paraformer-zh-small-2024-03-09/'
R=sherpa_onnx.OfflineRecognizer.from_paraformer(paraformer=d+'model.int8.onnx',tokens=d+'tokens.txt',num_threads=2)
def asr(x,sr=16000):
    if len(x)<sr*0.25: return ''
    x=np.concatenate([np.zeros(int(.2*sr),'float32'),x,np.zeros(int(.3*sr),'float32')])
    s=R.create_stream(); s.accept_waveform(sr,x); R.decode_stream(s); return s.result.text.strip()
def segments(wav,noise=-38,dur=0.12,minlen=0.2):
    o=subprocess.run(['ffmpeg','-i',wav,'-af',f'silencedetect=noise={noise}dB:d={dur}','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',o)]; en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',o)]
    x,sr=sf.read(wav,dtype='float32'); T=len(x)/sr
    sil=list(zip(st,en+[T]*(len(st)-len(en))))
    segs=[];p=0
    for a,b in sil:
        if a-p>=minlen: segs.append((p,a))
        p=b
    if T-p>=minlen: segs.append((p,T))
    return x,sr,segs
if __name__=='__main__':
    x,sr,segs=segments('../wai5/a16.wav')
    for a,b in segs: print(f'{a:6.2f}-{b:6.2f} ({b-a:4.2f})',asr(x[int(a*sr):int(b*sr)]))
