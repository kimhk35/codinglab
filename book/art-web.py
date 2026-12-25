# 삽화 PNG 를 웹·인쇄용 JPEG 로 줄인다(이미 있고 더 새것이면 건너뜀). 사용: python art-web.py 원본폴더 결과폴더 언어
import sys, os
from PIL import Image
src, out, lang = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
for f in sorted(os.listdir(src)):
    if not (f.startswith(lang + '-') and f.endswith('.png')): continue
    a, b = os.path.join(src, f), os.path.join(out, f[:-4] + '.jpg')
    if os.path.exists(b) and os.path.getmtime(b) >= os.path.getmtime(a): continue
    im = Image.open(a).convert('RGB'); w, h = im.size; k = min(1, 1400 / max(w, h))
    if k < 1: im = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
    im.save(b, 'JPEG', quality=84, optimize=True, progressive=True)
