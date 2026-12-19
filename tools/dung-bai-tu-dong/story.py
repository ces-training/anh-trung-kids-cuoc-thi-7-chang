import os, sys, json, subprocess, shutil, re, random
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
from pypinyin import pinyin, Style, lazy_pinyin
sys.path.insert(0, '/tmp/claude-0/s/714431335688/scratchpad/build')
from specs import SPECS
SC = '/tmp/claude-0/s/714431335688/scratchpad'
SITE = '/home/user/anh-trung-kids-cuoc-thi-7-chang/long-tieng-7-ngay'
M = SITE + '/demo-101'
SR = 44100
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FZ = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc'
BG = (255, 246, 229)
TTS_FIX = {'ATM': 'A T M'}
_KO = None

def pyn(t):
    t = t.replace('。', '').replace('？', '').replace('，', '')
    t = t.replace('好玩儿', '好玩R')
    if '长椅' in t:
        return pyn(t.replace('长椅', '常椅')).replace('cháng yǐ','cháng yǐ')
    syl = pinyin(t, style=Style.TONE)
    t3 = lazy_pinyin(t, style=Style.TONE3)
    out = []
    for i, ch in enumerate(t):
        s = syl[i][0] if i < len(syl) else ''
        if ch == 'R': s = 'r'; out.append(s); continue
        if ch == '一' and i + 1 < len(t):
            nt = re.findall(r'\d', t3[i + 1] if i + 1 < len(t3) else '')
            s = 'yí' if (nt and nt[0] == '4') else 'yì'
        out.append(s)
    res = []
    for s in out:
        if s == 'r' and res: res[-1] += 'r'
        else: res.append(s)
    return ' '.join(res)

def norm(x, db=-21):
    r = np.sqrt((x ** 2).mean() + 1e-12); g = min(10 ** (db / 20) / r, 6); return np.clip(x * g, -.98, .98)
def fade(x, ms=30):
    n = int(ms / 1000 * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def sil(s): return np.zeros(int(s * SR), 'float32')
def en_audio(text, speed):
    global _KO
    if _KO is None:
        from kokoro_onnx import Kokoro
        _KO = Kokoro(SC + '/tts/kokoro.onnx', SC + '/tts/voices.bin')
    for k, v in TTS_FIX.items(): text = text.replace(k, v)
    s, sr = _KO.create(text, voice='af_heart', speed=speed, lang='en-us')
    x = np.interp(np.linspace(0, len(s) - 1, int(len(s) * SR / sr)), np.arange(len(s)), s).astype('float32'); x = norm(fade(x, 20))
    return np.concatenate([sil(.04), x, sil(.06)])

def fit(path, text, maxw, size, idx=0):
    while size > 14:
        f = ImageFont.truetype(path, size, index=idx) if path == FZ else ImageFont.truetype(path, size)
        if f.getlength(text) <= maxw: return f
        size -= 2
    return f

def card(part, img, en, zh=None, py=None, title=None):
    im = Image.new('RGB', (720, 1280), BG); d = ImageDraw.Draw(im)
    names = ['Words', 'Phrases', 'Sentences']; x = 30
    for i, n in enumerate(names, 1):
        on = (i == part); f = ImageFont.truetype(FB, 26); w = int(f.getlength(f'{i} {n}')) + 44
        d.rounded_rectangle((x, 40, x + w, 100), 30, fill=(31, 59, 107) if on else (231, 218, 196))
        d.text((x + 22, 56), f'{i} {n}', font=f, fill='white' if on else (150, 140, 120)); x += w + 12
    if title:
        d.text((360, 430), f'Part {title[0]}', font=ImageFont.truetype(FB, 110), fill=(150, 140, 120), anchor='mm')
        d.text((360, 590), title[1], font=fit(FB, title[1], 640, 120), fill=(31, 59, 107), anchor='mm')
        d.text((360, 780), zh[0], font=fit(FB, zh[0], 640, 48), fill=(26, 166, 160), anchor='mm')
        f = fit(FZ, zh[1], 640, 160); d.text((360, 930), zh[1], font=f, fill=(214, 52, 44), anchor='mm', stroke_width=2, stroke_fill=(214, 52, 44))
        return im
    pic = Image.open(img).convert('RGB').resize((640, 355)); m = Image.new('L', (640, 355), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 640, 355), 40, fill=255)
    im.paste(pic, (40, 170), m)
    d.text((360, 740), en, font=fit(FB, en, 640, 76), fill=(31, 59, 107), anchor='mm')
    if zh:
        d.text((360, 850), py, font=fit(FB, py, 660, 46), fill=(26, 166, 160), anchor='mm')
        f = fit(FZ, zh, 660, 130); d.text((360, 990), zh, font=f, fill=(214, 52, 44), anchor='mm', stroke_width=2, stroke_fill=(214, 52, 44))
    return im

def plural(phr):
    w = phr.split()
    if w[0] in ('many', 'two', 'three') or phr.startswith('a few'): return True
    if w[0] == 'some' and w[-1].endswith('s') and w[-1] not in ('luggage',): return True
    return False

def build(n, spec):
    D = spec['day']; SC_ = SC
    a44, _ = sf.read(f'{SC}/dino/{n}/a44.wav', dtype='float32')
    RES = f'{M}/res/ngay{D}'; VID = f'{M}/video'
    shutil.rmtree(RES, ignore_errors=True); os.makedirs(RES); os.makedirs(VID, exist_ok=True)
    W_ = f'{SC}/dino/{n}/work'; os.makedirs(W_, exist_ok=True)
    def sec(a, b): return a44[int(a * SR):int(b * SR)]
    def tidy(p):
        k = int(.01 * SR); m = len(p) // k
        if m < 6: return p
        e = 20 * np.log10(np.sqrt((p[:m * k].reshape(m, k) ** 2).mean(1)) + 1e-9); pk = np.percentile(e, 95)
        idx = np.where(e > pk - 30)[0]
        if len(idx) == 0: return p
        a = max(0, (idx[0] - 3) * k); b = min(len(p), (idx[-1] + 4) * k); return p[a:b]
    def zh_clip(spans):
        parts = [tidy(sec(a, b + 0.05)) for a, b in spans]; gap = sil(.25); x = parts[0]
        for p in parts[1:]: x = np.concatenate([x, gap, p])
        x = norm(fade(x)); return np.concatenate([sil(.04), x, sil(.06)])
    flags = []
    S = spec['S']; Wd = spec['W']; Ph = spec['P']
    for i, s_ in enumerate(S): s_['k'] = f's{i+1}'
    for i, s_ in enumerate(Wd): s_['k'] = f'w{i+1}'
    for i, s_ in enumerate(Ph): s_['k'] = f'p{i+1}'
    def frame(it, name):
        from PIL import Image as I
        im = I.open(f"{SC}/dino/{n}/pg-{it['page']:02d}.png").convert('RGB'); W, H = im.size
        sx = W / 910; sy = H / 1288
        import numpy as _np
        boxes = [(167, 45, 743, 367), (167, 915, 743, 1235)]
        sd = [float(_np.asarray(im.crop((int(x0*sx), int(y0*sy), int(x1*sx), int(y1*sy)))).astype('float32').std()) for x0, y0, x1, y1 in boxes]
        x0, y0, x1, y1 = boxes[0 if sd[0] >= sd[1] else 1]
        im.crop((int(x0*sx), int(y0*sy), int(x1*sx), int(y1*sy))).resize((720, 400)).save(f'{RES}/{name}.webp', quality=82)
    for L in (Wd, Ph, S):
        for it in L: frame(it, it['k'])
    for it in Wd + Ph:
        if not it.get('ok', True): flags.append((it['k'], it['zh'], 'ASR không khớp'))
    # audio clips
    ZH = {}; EN = {}
    for L, sp_ in ((Wd, .9), (Ph, .85), (S, .8)):
        for it in L:
            z = zh_clip(it['sp']); sf.write(f'{W_}/_z.wav', z, SR)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W_}/_z.wav', '-ac', '1', '-b:a', '64k', f"{RES}/{it['k']}_zh.mp3"], check=True)
            e = en_audio(it['en'], sp_); sf.write(f'{W_}/_e.wav', e, SR)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W_}/_e.wav', '-ac', '1', '-b:a', '64k', f"{RES}/{it['k']}_en.mp3"], check=True)
            ZH[it['k']], _ = sf.read(f"{RES}/{it['k']}_zh.mp3", dtype='float32'); EN[it['k']], _ = sf.read(f"{RES}/{it['k']}_en.mp3", dtype='float32')
    TIT = {1: 'Part one. Words.', 2: 'Part two. Phrases.', 3: 'Part three. Sentences.'}
    TA = {k: en_audio(v, 0.85) for k, v in TIT.items()}
    # video
    audio = []; lines = []; scenes = []; parts = []; t = [0.43]; audio.append(sil(.43))
    def add(x): audio.append(x); t[0] += len(x) / SR
    def save(im, name, dur):
        p = f'{W_}/fr_{name}.png'; im.save(p); scenes.append((p, dur))
    def item(part, it, twice):
        t0 = t[0]; add(sil(.35)); a0 = t[0]; add(EN[it['k']]); a1 = t[0]
        lines.append({'t0': round(a0, 2), 't1': round(a1, 2), 'p': part, 'l': 'en', 'en': it['en'], 'vi': it['vi']})
        add(sil(.35)); b0 = t[0]; add(ZH[it['k']]); b1 = t[0]
        py = pyn(it['zh']); lines.append({'t0': round(b0, 2), 't1': round(b1, 2), 'p': part, 'l': 'zh', 'en': it['en'], 'vi': it['vi'], 'zh': it['zh'], 'py': py})
        if twice:
            add(sil(.6)); c0 = t[0]; add(ZH[it['k']]); c1 = t[0]
            lines.append({'t0': round(c0, 2), 't1': round(c1, 2), 'p': part, 'l': 'zh', 'en': it['en'], 'vi': it['vi'], 'zh': it['zh'], 'py': py})
        add(sil(.75)); return t0, b0, t[0]
    TT = {1: ('Words', '词语', 'cí yǔ'), 2: ('Phrases', '短语', 'duǎn yǔ'), 3: ('Sentences', '句子', 'jù zi')}
    for part, L in ((1, Wd), (2, Ph), (3, S)):
        ps = t[0]; parts.append(round(ps, 2)); add(TA[part]); add(sil(.6))
        save(card(part, None, None, title=(part, TT[part][0]), zh=(TT[part][2], TT[part][1])), f'T{part}', t[0] - ps)
        for it in L:
            dur = it['sp'][-1][1] - it['sp'][0][0]
            twice = part in (1, 2)
            i0, b0, i1 = item(part, it, twice)
            img = f"{RES}/{it['k']}.webp"
            save(card(part, img, it['en']), it['k'] + 'a', b0 - i0); save(card(part, img, it['en'], it['zh'], pyn(it['zh'])), it['k'] + 'b', i1 - b0)
    add(sil(1.0)); scenes[-1] = (scenes[-1][0], scenes[-1][1] + 1.0)
    x = np.concatenate(audio); sf.write(f'{W_}/_all.wav', x, SR)
    with open(f'{W_}/list.txt', 'w') as f:
        for p, d in scenes: f.write(f"file '{p}'\nduration {d:.3f}\n")
        f.write(f"file '{scenes[-1][0]}'\n")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{W_}/list.txt', '-i', f'{W_}/_all.wav', '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '26', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', f'{VID}/ngay{D}.mp4'], check=True)
    Image.open(scenes[0][0]).convert('RGB').resize((360, 640)).save(f'{VID}/ngay{D}.jpg', quality=80)
    # bai.js
    R = f'res/ngay{D}/'
    words = [{'en': it['en'], 'zh': it['zh'], 'py': pyn(it['zh']), 'vi': it['vi'], 'img': R + it['k'] + '.webp', 'aen': R + it['k'] + '_en.mp3', 'azh': R + it['k'] + '_zh.mp3'} for it in Wd]
    phr = [{'en': it['en'], 'zh': it['zh'], 'py': pyn(it['zh']), 'vi': it['vi'], 'img': R + it['k'] + '.webp', 'aen': R + it['k'] + '_en.mp3', 'azh': R + it['k'] + '_zh.mp3'} for it in Ph]
    rd_en = [{'text': s['en'], 'vi': s['vi'], 'img': R + s['k'] + '.webp', 'a': R + s['k'] + '_en.mp3'} for s in S]
    rd_zh = [{'zh': s['zh'], 'py': pyn(s['zh']), 'vi': s['vi'], 'en': s['en'], 'img': R + s['k'] + '.webp', 'a': R + s['k'] + '_zh.mp3'} for s in S]
    rnd = random.Random(n)
    def qen(si):
        s = S[si]; wds = s['en'].rstrip('.').split(); ans = wds[-1]
        others = [S[j]['en'].rstrip('.').split()[-1] for j in range(9) if j not in (si, 7) and S[j]['en'].rstrip('.').split()[-1] != ans]
        o = [ans, rnd.choice(others)]; rnd.shuffle(o)
        return {'kind': 'en', 'q': ' '.join(wds[:-1]) + ' …', 'vi': 'Chọn từ còn thiếu', 'opts': o, 'ans': o.index(ans), 'img': s['k'], 'say': s['k'] + '_en'}
    def qzh(si):
        s = S[si]; d = rnd.choice([j for j in range(9) if j not in (si, 7)])
        o = [si, d]; rnd.shuffle(o)
        return {'kind': 'zh', 'clip': s['k'] + '_en', 'q': s['en'], 'vi': s['vi'], 'opts': [[S[j]['zh'], pyn(S[j]['zh']), S[j]['k'] + '_zh'] for j in o], 'ans': o.index(si), 'img': s['k']}
    quiz = []
    for a, b in zip([0, 2, 4, 5, 6], [1, 3, 6, 8]):
        quiz.append(qen(a))
        quiz.append(qzh(b))
    quiz = quiz[:9]
    BAI = {'words': words, 'phrases': phr, 'read_en': rd_en, 'read_zh': rd_zh, 'quiz': quiz, 'pdf': '', 'pages': []}
    LI = {'parts': parts, 'lines': lines}
    open(f'{RES}/bai.js', 'w').write(f'window.LINES=window.LINES||{{}};window.LINES["{D}"]=' + json.dumps(LI, ensure_ascii=False, separators=(',', ':')) + f';window.BAI=window.BAI||{{}};window.BAI["{D}"]=' + json.dumps(BAI, ensure_ascii=False, separators=(',', ':')) + ';')
    seq = []
    for s in S: seq += [ZH[s['k']], sil(.8), EN[s['k']], sil(.8), ZH[s['k']], sil(1.4)]
    x = np.concatenate(seq); sf.write(f'{W_}/_n.wav', x, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W_}/_n.wav', '-ac', '1', '-b:a', '64k', f'{RES}/nghe-ngam.mp3'], check=True)
    rep = dict(n=n, day=D, dur=round(t[0], 1), flags=flags)
    json.dump(rep, open(f'{SC}/dino/{n}/report.json', 'w'), ensure_ascii=False)
    print(f'lesson {n} -> day {D}: {t[0]:.0f}s, words {len(Wd)}, phrases {len(Ph)}, flags {len(flags)}')
    return rep

