#!/usr/bin/env python3
"""Tranh minh hoạ cho các thẻ chữ (name, what, my, you, your) của lớp Zoom Little Seed, thay thẻ chỉ có chữ.
- name, you: dùng lại thẻ có tranh sẵn của bài Seedling (Bông cạnh bảng tên; Bông chỉ vào bạn).
- your: thẻ "you" + bạn được chỉ ôm mèo con (của bạn).
- my: Bông ôm mèo con trước ngực (của tớ): bỏ tay đang vẫy, vẽ hai cẳng tay đỡ dưới mèo.
- what: Bông + dấu hỏi to.
Mèo con: tranh pets_meo_ngoi_a của bài. Dấu hỏi: Fluent Emoji 3D của Microsoft (giấy phép MIT), tệp ở tao-tai-nguyen/fluent/. Không tranh AI mới.
Chạy: python3 lop-zoom/tao-tai-nguyen/tao_the_chu.py  → lop-zoom/tranh/the_<từ>.webp (600×600)"""
import os
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(REPO, 'lop-zoom', 'tranh')
FL = os.path.join(HERE, 'fluent')
S = 600
NAME = os.path.join(REPO, 'seedling/tai-nguyen/little-seed/img/v2_n8_tu_name_l1.webp')
YOU = os.path.join(REPO, 'seedling/tai-nguyen/little-seed/img/v2_n9_tu_you_l1.webp')
BONG = os.path.join(REPO, 'xem-truoc/tai-nguyen/nhan-vat/kids_bong_a.webp')
MEO = os.path.join(REPO, 'xem-truoc/tai-nguyen/nhan-vat/pets_meo_ngoi_a.webp')
DA, VIEN, AO = (247, 205, 165, 255), (58, 36, 24, 255), (213, 54, 42, 255)


def meo(w):
    """mèo con của bài, bỏ bóng xám dưới chân (để mèo nằm trong tay, không như đặt trên sàn)"""
    im = Image.open(MEO).convert('RGBA'); px = im.load()
    for y in range(255, im.height):
        for x in range(im.width):
            r, g, b_, a = px[x, y]
            if a and 205 < r < 238 and 190 < g < 220 and 175 < b_ < 208: px[x, y] = (0, 0, 0, 0)
    return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


def tay(d, pts, k):
    """cánh tay nét vẽ tay: viền nâu đậm, trong màu da; bàn tay tròn ở cuối"""
    d.line(pts, fill=VIEN, width=round(30 * k), joint='curve'); d.line(pts, fill=DA, width=round(22 * k), joint='curve')
    x, y = pts[-1]; r = 17 * k
    d.ellipse([x - r - 4 * k, y - r - 4 * k, x + r + 4 * k, y + r + 4 * k], fill=VIEN); d.ellipse([x - r, y - r, x + r, y + r], fill=DA)


def bong_om():
    """Bông (293×665 gốc) ôm mèo con: xoá cẳng tay và bàn tay đang vẫy (giữ ống tay áo), xoá cẳng tay phải buông,
    đặt mèo trước ngực, vẽ hai cẳng tay vòng xuống đỡ dưới mèo, hai bàn tay chụm lại trước bụng mèo"""
    im = Image.open(BONG).convert('RGBA'); px = im.load(); W_, H_ = im.size
    for y in range(200, 405):
        for x in range(0, 101):
            if x < 74 or y > 334 or (y >= 290 and x < 72 + (y - 300) * 0.8): px[x, y] = (0, 0, 0, 0)   # tay vẫy + mép da chéo dưới ống tay
    for y in range(347, 495):
        for x in range(238 if y < 432 else 247, W_): px[x, y] = (0, 0, 0, 0)
    d = ImageDraw.Draw(im)
    ARMS = ([(86, 318), (93, 418), (182, 458)], [(252, 336), (254, 418), (160, 462)])
    for pts in ARMS:
        x, y = pts[0]; d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=VIEN); d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=DA)
        tay(d, pts, 1)
    # ống tay áo gốc phủ lại lên đầu cánh tay: tay chui ra từ trong ống tay
    o = Image.open(BONG).convert('RGBA').load()
    for (x0, x1, y0, y1) in ((70, 120, 276, 342), (224, 280, 284, 352)):
        for y in range(y0, y1):
            for x in range(x0, x1):
                r, g, b_, a = o[x, y]
                if a > 200 and ((r > 140 and g < 95 and b_ < 85) or (r < 100 and g < 70 and b_ < 60 and x > 76 + (y - 300) * 0.8)): px[x, y] = o[x, y]
    # mèo trước ngực, rồi vẽ lại hai cẳng tay đỡ dưới mèo (nằm trước mèo)
    m = meo(156); im.alpha_composite(m, (172 - 78, 462 - m.height))
    d = ImageDraw.Draw(im)
    for pts in ARMS: tay(d, pts[1:], 1)
    return im


def fl(n, size):
    return Image.open(os.path.join(FL, n + '.png')).convert('RGBA').resize((size, size), Image.LANCZOS)


def shadow(im, off=(0, 8), blur=8, a=70):
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); m = im.split()[3].point(lambda v: v * a // 255)
    sh.putalpha(m); return sh.filter(ImageFilter.GaussianBlur(blur)), off


def paste(bg, im, xy, sh=True):
    if sh:
        s, (dx, dy) = shadow(im); bg.alpha_composite(s, (xy[0] + dx, xy[1] + dy))
    bg.alpha_composite(im, xy)


def nen():
    """nền kem, sàn gỗ nhạt"""
    bg = Image.new('RGBA', (S, S), (255, 246, 226, 255)); d = ImageDraw.Draw(bg)
    d.rectangle([0, 430, S, S], fill=(244, 222, 190, 255))
    for x in range(-40, S, 60): d.line([(x, 430), (x - 60, S)], fill=(232, 205, 168, 255), width=3)
    d.line([(0, 430), (S, 430)], fill=(214, 180, 140, 255), width=5)
    d.ellipse([90, 60, 510, 440], fill=(255, 236, 196, 255))
    return bg


def bong(h):
    im = Image.open(BONG).convert('RGBA'); w = round(im.width * h / im.height)
    return im.resize((w, h), Image.LANCZOS)


def save(im, n):
    p = os.path.join(OUT, 'the_' + n + '.webp'); im.convert('RGB').save(p, 'WEBP', quality=90, method=6); print('ghi', p)


def main():
    os.makedirs(OUT, exist_ok=True)
    # name, you: thẻ có sẵn của bài
    save(Image.open(NAME).convert('RGBA').resize((S, S), Image.LANCZOS), 'name')
    you = Image.open(YOU).convert('RGBA').resize((S, S), Image.LANCZOS)
    save(you, 'you')
    # your: bạn được chỉ ôm mèo con
    your = you.copy(); m = meo(162); your.alpha_composite(m, (445 - 81, 450 - m.height))
    # hai bàn tay của bạn đặt lên hai bên mèo: chép lại đúng điểm ảnh bàn tay (da, viền) từ tranh gốc lên trên mèo
    sp, dp = you.load(), your.load()
    for (x0, x1, y0, y1) in ((350, 380, 400, 446), (498, 540, 406, 455)):
        for y in range(y0, y1):
            for x in range(x0, x1):
                r, g, b_, _ = sp[x, y]
                if (r > 170 and 100 < g < 185 and b_ < 145 and r - g > 35) or (r < 115 and g < 75 and b_ < 55): dp[x, y] = sp[x, y]
    save(your, 'your')
    # my: Bông ôm mèo con trước ngực
    my = nen(); b = bong_om().crop((0, 0, 293, 520)); k = 560 / b.height; b = b.resize((round(b.width * k), 560), Image.LANCZOS); paste(my, b, ((S - b.width) // 2, S - 560), sh=False); save(my, 'my')   # cận nửa người để thấy rõ mèo
    # what: Bông nghĩ, dấu hỏi to bên cạnh
    wh = nen(); b = bong(470); paste(wh, b, (110, 105)); paste(wh, fl('q', 250), (330, 70)); save(wh, 'what')


if __name__ == '__main__':
    main()
