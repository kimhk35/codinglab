# 본문 PDF 앞에 표지를 붙이고 쪽 번호를 찍는다. 사용: python finish-pdf.py 본문 표지 결과 제목
import sys, fitz
body, cover, out, title = sys.argv[1:5]
d = fitz.open(body)
d.insert_pdf(fitz.open(cover), start_at=0)
for i, p in enumerate(d):
    if i:
        s = str(i + 1)
        p.insert_text((p.rect.width / 2 - fitz.get_text_length(s, 'helv', 10) / 2, p.rect.height - 30), s, fontname='helv', fontsize=10, color=(.36, .42, .5))
d.set_metadata({'title': title, 'author': 'Coding Lab'})
d.save(out, garbage=3, deflate=True)
