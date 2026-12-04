from pathlib import Path

root = Path(__file__).resolve().parent
src = root / 'src'
page = (src / 'layout.html').read_text(encoding='utf-8')
style = (src / 'style.css').read_text(encoding='utf-8')
scripts = '\n'.join((src / f'{part}.js').read_text(encoding='utf-8')
                    for part in ('lessons', 'engine', 'app'))
page = page.replace('/* STYLES */', style).replace('/* SCRIPTS */', scripts)
(root / 'index.html').write_text(page, encoding='utf-8')
