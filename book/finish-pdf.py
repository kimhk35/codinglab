# 본문 PDF 앞에 표지를 붙이고 머리글(책 제목·장 이름)과 쪽 번호를 찍는다. 장이 시작하는 쪽은 머리글을 안 찍는다.
# 사용: python finish-pdf.py 본문 표지 결과 heads.json   heads = {title, heads:[[시작 쪽, 이름], …], color}
import sys, json, fitz
body, cover, out, hf = sys.argv[1:5]
H = json.load(open(hf, encoding='utf8'))
d = fitz.open(body); d.insert_pdf(fitz.open(cover), start_at=0)
FONT = 'C:/Windows/Fonts/malgun.ttf'
c = H.get('color', '#1e4a86').lstrip('#'); main = tuple(int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)); grey = (.42, .46, .53)
starts = {s for s, _ in H['heads']}
def chap(n):
    name = ''
    for s, t in H['heads']:
        if s <= n: name = t
    return name
for i, p in enumerate(d):
    n = i + 1
    if n == 1: continue
    W, Ht = p.rect.width, p.rect.height
    p.insert_font(fontname='mg', fontfile=FONT)
    num = str(n); tw = fitz.get_text_length(num, fontname='helv', fontsize=9)
    x = W - 54 - tw if n % 2 else 54
    p.insert_text((x, Ht - 30), num, fontname='helv', fontsize=9, color=main)
    if n in starts or n == 2: continue
    left = H['title'] if n % 2 == 0 else chap(n)
    f = fitz.Font(fontfile=FONT); lw = f.text_length(left, fontsize=8)
    lx = 54 if n % 2 == 0 else W - 54 - lw
    p.insert_text((lx, 36), left, fontname='mg', fontsize=8, color=grey)
    p.draw_line((54, 42), (W - 54, 42), color=(.85, .82, .76), width=.5)
d.set_metadata({'title': H['title'], 'author': 'Coding Lab'})
# 크기 줄이기: 삽화(크롬이 PNG 로 바꿔 넣음)는 JPEG 로, 머리글 글꼴은 쓴 글자만 남김
done = set()
for p in d:
    for im in p.get_images(full=True):
        x = im[0]
        if x in done: continue
        done.add(x)
        info = d.extract_image(x)
        if info['ext'] == 'png' and len(info['image']) > 300000:
            pix = fitz.Pixmap(d, x)
            if pix.alpha: pix = fitz.Pixmap(pix, 0)
            p.replace_image(x, stream=pix.tobytes('jpg', jpg_quality=82))
try: d.subset_fonts()
except Exception as e: print('글꼴 줄이기 건너뜀:', e)
d.save(out, garbage=4, deflate=True, deflate_images=True, deflate_fonts=True, clean=True, use_objstms=1)
