# 把團體專屬風格打包成遊戲用的兩個檔：theme/theme.css、theme/theme.js，並更新 index.html 引用的版本號
# 用法（在 repo 根目錄）：python3 tools/group-theme/build-theme.py
# 改了 pack43/（風格包、fixes.css）、theme-engine.js、ui-icons.js、themes.css 之後都要重跑，再 commit theme/ 和 index.html
import hashlib, re
from pathlib import Path

G = Path(__file__).resolve().parent
REPO = G.parent.parent
OUT = REPO / 'theme'
P = G / 'pack43'

CSS = [G / 'themes.css', P / 'themes-43.css', P / 'fixes.css']
JS = [P / 'icons.js', P / 'themes-data.js', P / 'logos.js', G / 'ui-icons.js', G / 'theme-engine.js']

def rel(p): return p.relative_to(REPO).as_posix()
head = '/* 由 tools/group-theme/build-theme.py 產生，不要手改 */\n'
css = head + ''.join(f'\n/* ==== {rel(f)} ==== */\n' + f.read_text(encoding='utf-8') for f in CSS)
cv = hashlib.sha1(css.encode()).hexdigest()[:8]
js = (head.replace('/*', '//').replace(' */', '') +
      f"window.GROUP_THEME_CSS = ['theme/theme.css?v={cv}'];\n" +
      ''.join(f'\n// ==== {rel(f)} ====\n' + f.read_text(encoding='utf-8') for f in JS))
jv = hashlib.sha1(js.encode()).hexdigest()[:8]
OUT.mkdir(exist_ok=True)
(OUT / 'theme.css').write_text(css, encoding='utf-8')
(OUT / 'theme.js').write_text(js, encoding='utf-8')

# index.html：<script src="theme/theme.js?v=…"> 換成新的版本號（保留原本的 CRLF）
ix = REPO / 'index.html'
b = ix.read_bytes().decode('utf-8')
nb, n = re.subn(r'theme/theme\.js\?v=[0-9a-f]+', f'theme/theme.js?v={jv}', b)
if n != 1:
    raise SystemExit('index.html 裡找不到唯一的 theme/theme.js?v=…')
ix.write_bytes(nb.encode('utf-8'))
print(f'theme.css {len(css)//1024} KB v={cv}；theme.js {len(js)//1024} KB v={jv}')
