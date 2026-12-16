#!/usr/bin/env python3
"""Chép các tệp tranh và giọng mà các bài đã mở cần, từ bản sao KHO LỚP OFFLINE (chỉ đọc) sang gốc kho web cuộc thi.
Dùng:  python3 lay_tai_nguyen.py <thư mục bản sao kho lớp offline> <gốc kho web> <assets_ready.txt>
Chỉ chép tệp CHƯA có ở kho web. Không xoá, không ghi đè. In ra tệp thiếu ở nguồn (nếu có)."""
import os, shutil, sys
nguon, dich, ds = sys.argv[1:4]
da_co = thieu = chep = 0
for f in open(ds, encoding="utf-8").read().split("\n"):
    f = f.strip()
    if not f: continue
    d = os.path.join(dich, f)
    if os.path.exists(d): da_co += 1; continue
    a = os.path.join(nguon, f)
    if not os.path.exists(a): thieu += 1; print("THIẾU Ở NGUỒN:", f); continue
    os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy2(a, d); chep += 1; print("chép:", f)
print("đã có %d, chép mới %d, thiếu %d" % (da_co, chep, thieu))
