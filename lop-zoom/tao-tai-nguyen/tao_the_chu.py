#!/usr/bin/env python3
"""Tranh minh hoạ cho các thẻ chữ (name, what, my, you, your) của lớp Zoom Little Seed, thay thẻ chỉ có chữ.
- name, you: dùng lại thẻ có tranh sẵn của bài Seedling (Bông cạnh bảng tên; Bông chỉ vào bạn).
- your: thẻ "you" + gấu bông trong tay bạn được chỉ (của bạn).
- my: Bông ôm gấu bông (của tớ).
- what: Bông + dấu hỏi to.
Biểu tượng gấu bông, dấu hỏi: Fluent Emoji 3D của Microsoft (giấy phép MIT), tệp ở tao-tai-nguyen/fluent/. Không tranh AI mới.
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
    """nền kem, sàn gạch nhạt (giống tông thẻ phòng khách của bài)"""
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
    # your: bạn được chỉ cầm gấu bông
    your = you.copy(); paste(your, fl('teddy', 190), (372, 300)); save(your, 'your')
    # my: Bông ôm gấu bông trước ngực
    my = nen(); b = bong(470); paste(my, b, ((S - b.width) // 2, 105)); paste(my, fl('teddy', 200), (S // 2 - 92, 250)); save(my, 'my')
    # what: Bông nghĩ, dấu hỏi to bên cạnh
    wh = nen(); b = bong(470); paste(wh, b, (110, 105)); paste(wh, fl('q', 250), (330, 70)); save(wh, 'what')


if __name__ == '__main__':
    main()
