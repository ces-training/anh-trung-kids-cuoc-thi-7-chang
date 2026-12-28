#!/usr/bin/env python3
"""Dựng bài lồng tiếng đủ khuôn (video Từ – Cụm – Câu, thẻ từ, đọc Anh, đọc Trung, trò chơi, quiz, nghe ngấm) từ video gốc.
Chạy:  python3 dung.py <thư mục model Kokoro: kokoro-v1.0.onnx + voices-v1.0.bin> [số bài…]  (bỏ trống = dựng tất cả)
Cần: pip install kokoro-onnx "misaki[zh]" soundfile pypinyin pillow; ffmpeg; font DejaVu và WenQuanYi.
Đọc su-kien/video/goc<n>.mp4, ghi su-kien/res/ngay<n>/, su-kien/video/ngay<n>.mp4|jpg và su-kien/goc.js."""
import sys, json, random, subprocess, shutil, pathlib, tempfile, re
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
from pypinyin import lazy_pinyin, Style
from kokoro_onnx import Kokoro
from misaki import zh as mzh
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
from spec_giang_sinh import LESSONS, GOC
OUT = HERE.parent.parent / "long-tieng-7-ngay/su-kien"
SR = 44100; T = pathlib.Path(tempfile.mkdtemp())
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; FZ = "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"
md = pathlib.Path(sys.argv[1]); KO = Kokoro(str(md / "kokoro-v1.0.onnx"), str(md / "voices-v1.0.bin")); G2P = mzh.ZHG2P()

def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)
def pyn(t):
    s = [x for x in lazy_pinyin(t, style=Style.TONE, errors="ignore")]
    return " ".join(s)
def sil(s): return np.zeros(int(s * SR), "float32")
def norm(x):
    r = np.sqrt((x ** 2).mean() + 1e-12); x = np.clip(x * min(10 ** (-21 / 20) / r, 6), -.98, .98).astype("float32")
    n = int(.02 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return np.concatenate([sil(.04), x, sil(.06)])
def res(x, sr): return np.interp(np.linspace(0, len(x) - 1, int(len(x) * SR / sr)), np.arange(len(x)), x).astype("float32")
def en_audio(t, speed): s, sr = KO.create(t, voice="af_heart", speed=speed, lang="en-us"); return norm(res(s, sr))
def zh_audio(t, speed):
    ph = G2P(t); ph = ph[0] if isinstance(ph, tuple) else ph
    s, sr = KO.create(ph, voice="zf_xiaoxiao", speed=speed, is_phonemes=True); return norm(res(s, sr))
def mp3(x, path):
    sf.write(T / "a.wav", x, SR); ff("-i", T / "a.wav", "-ac", "1", "-b:a", "64k", path)
def frame(src, t, path, cao=.82):
    ff("-ss", t, "-i", OUT / f"video/goc{src}.mp4", "-frames:v", "1", T / "f.png")
    im = Image.open(T / "f.png").convert("RGB"); W, H = im.size
    h = int(H * cao); w = int(h * 1.8)      # bỏ dải phụ đề phía dưới
    im.crop(((W - w) // 2, 0, (W + w) // 2, h)).resize((720, 400)).save(path, quality=82)
def fit(path, text, maxw, size):
    while size > 14 and ImageFont.truetype(path, size).getlength(text) > maxw: size -= 2
    return ImageFont.truetype(path, size)
def card(part, img=None, en=None, zh=None, title=None):
    im = Image.new("RGB", (720, 1280), (255, 246, 229)); d = ImageDraw.Draw(im); x = 30
    for i, n in enumerate(["Words", "Phrases", "Sentences"], 1):
        f = ImageFont.truetype(FB, 26); w = int(f.getlength(f"{i} {n}")) + 44
        d.rounded_rectangle((x, 40, x + w, 100), 30, fill=(31, 59, 107) if i == part else (231, 218, 196))
        d.text((x + 22, 56), f"{i} {n}", font=f, fill="white" if i == part else (150, 140, 120)); x += w + 12
    red, teal, navy = (214, 52, 44), (26, 166, 160), (31, 59, 107)
    if title:
        d.text((360, 430), f"Part {part}", font=ImageFont.truetype(FB, 110), fill=(150, 140, 120), anchor="mm")
        d.text((360, 590), title[0], font=fit(FB, title[0], 640, 120), fill=navy, anchor="mm")
        d.text((360, 780), pyn(title[1]), font=fit(FB, pyn(title[1]), 640, 48), fill=teal, anchor="mm")
        d.text((360, 930), title[1], font=fit(FZ, title[1], 640, 160), fill=red, anchor="mm")
        return im
    pic = Image.open(img).resize((640, 355)); m = Image.new("L", pic.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 640, 355), 40, fill=255)
    im.paste(pic, (40, 170), m)
    w = en.split(); two = ImageFont.truetype(FB, 52).getlength(en) > 660 and len(w) > 2
    if two:   # câu dài: xuống 2 dòng cho chữ đủ to
        i = min(range(1, len(w)), key=lambda i: abs(len(" ".join(w[:i])) - len(" ".join(w[i:]))))
        for row, y in ((" ".join(w[:i]), 660), (" ".join(w[i:]), 732)): d.text((360, y), row, font=fit(FB, row, 660, 56), fill=navy, anchor="mm")
    else: d.text((360, 700), en, font=fit(FB, en, 660, 70), fill=navy, anchor="mm")
    if zh:
        d.text((360, 850), pyn(zh), font=fit(FB, pyn(zh), 660, 46), fill=teal, anchor="mm")
        d.text((360, 990), zh, font=fit(FZ, zh, 660, 130), fill=red, anchor="mm", stroke_width=2, stroke_fill=red)
    return im

def build(n, L):
    R = OUT / f"res/ngay{n}"; shutil.rmtree(R, ignore_errors=True); R.mkdir(parents=True)
    ff("-i", OUT / f"video/goc{n}.mp4", "-ac", "1", "-ar", SR, T / "src.wav"); src, _ = sf.read(T / "src.wav", dtype="float32")
    cut = L.get("cat", {})
    groups = []; ZH, EN = {}, {}
    for pre, key, spd in (("w", "W", .85), ("p", "P", .82), ("s", "S", .8)):
        items = []
        for i, (zh, en, vi, t) in enumerate(L[key], 1):
            k = f"{pre}{i}"; items.append(dict(k=k, zh=zh, en=en, vi=vi, py=pyn(zh))); frame(L["anh"], t, R / f"{k}.webp", LESSONS[L["anh"]].get("cao", .82))
            z = norm(src[int(cut[zh][0] * SR):int(cut[zh][1] * SR)]) if zh in cut else zh_audio(zh, spd)
            e = en_audio(en, spd + .03); ZH[k], EN[k] = z, e; mp3(z, R / f"{k}_zh.mp3"); mp3(e, R / f"{k}_en.mp3")
        groups.append(items)
    audio, lines, scenes, parts = [sil(.43)], [], [], []; t = [.43]
    def add(x): audio.append(x); a = t[0]; t[0] += len(x) / SR; return round(a, 2), round(t[0], 2)
    def shot(im, dur): p = T / f"fr{len(scenes)}.png"; im.save(p); scenes.append((p, dur))
    for part, items, tit in zip((1, 2, 3), groups, (("Words", "词语"), ("Phrases", "短语"), ("Sentences", "句子"))):
        ps = t[0]; parts.append(round(ps, 2)); add(en_audio(f"Part {['one','two','three'][part-1]}. {tit[0]}.", .85)); add(sil(.6))
        shot(card(part, title=tit), t[0] - ps)
        for it in items:
            k = it["k"]; t0 = t[0]; add(sil(.35)); a = add(EN[k]); add(sil(.35))
            base = dict(p=part, en=it["en"], vi=it["vi"])
            lines.append(dict(t0=a[0], t1=a[1], l="en", **base))
            b0 = t[0]
            for rep in range(2 if part < 3 else 1):
                if rep: add(sil(.6))
                a = add(ZH[k]); lines.append(dict(t0=a[0], t1=a[1], l="zh", zh=it["zh"], py=it["py"], **base))
            add(sil(.75))
            shot(card(part, R / f"{k}.webp", it["en"]), b0 - t0); shot(card(part, R / f"{k}.webp", it["en"], it["zh"]), t[0] - b0)
    add(sil(1.0)); scenes[-1] = (scenes[-1][0], scenes[-1][1] + 1.0)
    sf.write(T / "all.wav", np.concatenate(audio), SR)
    (T / "list.txt").write_text("".join(f"file '{p}'\nduration {d:.3f}\n" for p, d in scenes) + f"file '{scenes[-1][0]}'\n")
    ff("-f", "concat", "-safe", "0", "-i", T / "list.txt", "-i", T / "all.wav", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", OUT / f"video/ngay{n}.mp4")
    Image.open(scenes[1][0]).resize((360, 640)).save(OUT / f"video/ngay{n}.jpg", quality=80)
    W, P, S = groups; P_ = f"res/ngay{n}/"
    item = lambda it: dict(en=it["en"], zh=it["zh"], py=it["py"], vi=it["vi"], img=P_ + it["k"] + ".webp", aen=P_ + it["k"] + "_en.mp3", azh=P_ + it["k"] + "_zh.mp3")
    rnd = random.Random(n); quiz = []
    for i, s in enumerate(S):
        other = S[(i + 1 + rnd.randrange(len(S) - 1)) % len(S)]
        w = W[i % len(W)]; wd = W[(i + 2) % len(W)]
        o = [w["en"], wd["en"]]; rnd.shuffle(o)
        quiz.append(dict(kind="en", q=f"{w['zh']} = …", vi=w["vi"], opts=o, ans=o.index(w["en"]), img=w["k"], say=w["k"] + "_en"))
        o = [s, other]; rnd.shuffle(o)
        quiz.append(dict(kind="zh", clip=s["k"] + "_en", q=s["en"], vi=s["vi"], opts=[[x["zh"], x["py"], x["k"] + "_zh"] for x in o], ans=o.index(s), img=s["k"]))
    bai = dict(words=[item(x) for x in W], phrases=[item(x) for x in P],
               read_en=[dict(text=s["en"], vi=s["vi"], img=P_ + s["k"] + ".webp", a=P_ + s["k"] + "_en.mp3") for s in S],
               read_zh=[dict(zh=s["zh"], py=s["py"], vi=s["vi"], en=s["en"], img=P_ + s["k"] + ".webp", a=P_ + s["k"] + "_zh.mp3") for s in S],
               quiz=quiz[:10], pdf="", pages=[])
    j = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
    (R / "bai.js").write_text(f'window.LINES=window.LINES||{{}};window.LINES["{n}"]={j(dict(parts=parts, lines=lines))};window.BAI=window.BAI||{{}};window.BAI["{n}"]={j(bai)};', encoding="utf-8")
    seq = []
    for s in S: seq += [ZH[s["k"]], sil(.8), EN[s["k"]], sil(.8), ZH[s["k"]], sil(1.4)]
    mp3(np.concatenate(seq * 2), R / "nghe-ngam.mp3")
    print(n, f"{t[0]:.0f}s", len(W), len(P), len(S), flush=True)

# bản chép lời video gốc: tiếng Anh + Việt lấy theo câu cùng nghĩa
MEAN = {}
for L in LESSONS.values():
    for zh, en, vi, _ in L["S"]: MEAN[re.sub(r"\W", "", zh)] = f"{en} · {vi}"
MEAN.update({re.sub(r"\W", "", k): v for k, v in {
 "胖又圆":"I am chubby and round. · Tớ vừa mập vừa tròn.", "看我在寒风中站立":"See me stand in the cold wind. · Nhìn tớ đứng trong gió lạnh.",
 "这是我的手套我的帽子":"These are my mittens and my hat. · Đây là găng tay và mũ của tớ.", "加上围巾胡萝卜鼻子":"Add a scarf and a carrot nose. · Thêm khăn và mũi cà rốt.",
 "我是个小雪人":"I am a little snowman. · Tớ là người tuyết nhỏ.", "噢圣诞树圣诞树":"Oh Christmas tree! · Ôi cây thông Noel!",
 "夏天时绿油油":"Green in summer. · Mùa hè xanh mướt.", "下雪时也绿油油":"Green in the snow too. · Tuyết rơi vẫn xanh mướt.", "天热时也绿油油":"Green on hot days. · Trời nóng vẫn xanh mướt.",
 "新年好恭喜恭喜":"Happy New Year! · Chúc mừng năm mới!", "祝福大家新年好":"Happy New Year to everyone! · Chúc mọi người năm mới tốt lành!", "大家新年好":"Happy New Year, everyone! · Chúc mọi người năm mới!",
 "恭喜恭喜发财":"Good luck to you! · Chúc phát tài!", "新年快乐新年快乐":"Happy New Year! · Năm mới vui vẻ!", "我们唱歌我们跳舞":"We sing and we dance. · Chúng mình hát và nhảy.",
}.items()})
MEAN.update({re.sub(r"\W", "", k): v for k, v in {
 "叮叮当叮叮当":"Ding ding dong! · Leng keng leng keng!", "我们滑雪多快乐":"We have fun in the snow. · Trượt tuyết thật vui.", "冲破大风雪":"Through the big snowstorm. · Vượt qua bão tuyết.",
 "奔驰过田野":"Dashing across the fields. · Phi qua cánh đồng.", "马儿铃声响":"The horse bells ring. · Chuông ngựa vang.", "令人精神多欢畅":"It makes us so cheerful. · Ai cũng thấy phấn khởi.",
 "今晚滑雪真快乐":"Sledding tonight is so fun. · Tối nay trượt tuyết thật vui.", "把滑雪歌儿唱":"Sing a sleighing song. · Cùng hát bài trượt tuyết.", "祝你圣诞快乐":"Merry Christmas to you. · Chúc bạn Giáng sinh vui vẻ.",
}.items()})
# câu hát tiếng Anh trong video gốc
MEAN_EN = {"We wish you a merry Christmas,": "Chúng tớ chúc bạn Giáng sinh vui vẻ,", "And a happy New Year!": "Và năm mới hạnh phúc!"}
goc = {}
for n, rows in GOC.items():
    goc[str(n)] = dict(lines=[dict(t0=a, t1=b, p=3, l="zh", zh=z, py=pyn(z), en="", vi=MEAN[re.sub(r"\W", "", z)]) if re.search(r"[\u4e00-\u9fff]", z)
        else dict(t0=a, t1=b, p=3, l="en", en=z, vi=MEAN_EN[z]) for a, b, z in rows])
(OUT / "goc.js").write_text("/* SINH TỰ ĐỘNG bằng tools/dung-bai-su-kien/dung.py: bản chép lời video gốc (bài hát, lời do máy nghe, cần giáo viên soát). */\nObject.assign(window.GOC_LINES," + json.dumps(goc, ensure_ascii=False, separators=(",", ":")) + ");\n", encoding="utf-8")
for n, L in LESSONS.items():
    if len(sys.argv) < 3 or str(n) in sys.argv[2:]: build(n, L)
