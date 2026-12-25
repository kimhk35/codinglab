# 찾아보기: 낱말이 그 장 쪽 범위 안 어디에 나오는지 PDF 에서 찾는다(본문 PDF 1쪽 = 책 2쪽, 표지 때문). 사용: python find-terms.py 본문.pdf terms.json
import sys, json, fitz
d = fitz.open(sys.argv[1]); items = json.load(open(sys.argv[2], encoding='utf8')); out = {}
text = [p.get_text().replace('\n', ' ') for p in d]
for it in items:
    pages = []
    for a, b in it['r']:
        for n in range(a, b + 1):
            i = n - 2
            if 0 <= i < len(text) and it['t'] in text[i]: pages.append(n); break
    out[it['t']] = pages or [it['r'][0][0]]
sys.stdout.write(json.dumps(out))
