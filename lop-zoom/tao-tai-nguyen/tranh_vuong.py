#!/usr/bin/env python3
"""Đặt một tranh nhân vật (cắt rời, dáng đứng cao hoặc dáng ngang rộng) vào khung vuông trong suốt, để thẻ vuông của lớp Zoom không cắt mất đầu.
Dùng: python3 tranh_vuong.py <tranh gốc> <tranh ra>
In 'same' nếu tranh gốc đã gần vuông (không tạo tệp), 'vuong' nếu đã tạo tranh ra.
Chỉ đổi khung, không vẽ lại, không thêm gì vào tranh. Được gọi từ lib.js khi bank(..., {vuong:true})."""
import sys
from PIL import Image

CANH = 512      # cạnh khung vuông
LE = 0.92       # nhân vật chiếm tối đa 92% cạnh khung


def main():
    src, dst = sys.argv[1], sys.argv[2]
    im = Image.open(src).convert('RGBA')
    w, h = im.size
    if 0.9 <= w / h <= 1.1:
        print('same')
        return
    k = min(CANH * LE / w, CANH * LE / h)
    nw, nh = max(1, round(w * k)), max(1, round(h * k))
    im = im.resize((nw, nh), Image.LANCZOS)
    khung = Image.new('RGBA', (CANH, CANH), (0, 0, 0, 0))
    khung.paste(im, ((CANH - nw) // 2, (CANH - nh) // 2), im)
    khung.save(dst, 'WEBP', quality=92, method=6)
    print('vuong')


if __name__ == '__main__':
    main()
