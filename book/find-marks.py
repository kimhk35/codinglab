# 본문 PDF 에서 장마다 숨겨 둔 표시(@@장id@@)를 찾아 장이 시작하는 쪽(표지 1쪽 더함)을 알려 준다.
# 사용: python find-marks.py 본문.pdf  → {"ch1": 11, ...} (ASCII JSON)
import sys, json, re, fitz
d = fitz.open(sys.argv[1]); found = {}
for i, p in enumerate(d):
    for m in re.finditer(r'@@(\w+)@@', p.get_text()):
        found.setdefault(m.group(1), i + 2)
print(json.dumps(found))
