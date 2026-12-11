# 把別的 AI 交回的 43 團風格包（original/）轉成預覽工具用的格式
# 用法：python3 tools/group-theme/pack43/convert.py
# 產生：themes-data.js（GROUP_THEMES）、icons.js（ICONS）、logos.js（GROUP_LOGOS）、themes-43.css
import json, re
from pathlib import Path

D = Path(__file__).resolve().parent
O = D / 'original'
themes = json.loads((O / 'themes_43_groups.json').read_text(encoding='utf-8'))
icons = json.loads((O / 'group_icons_all.json').read_text(encoding='utf-8'))
logos = json.loads((O / 'group_logos_43.json').read_text(encoding='utf-8'))
css = (O / 'themes_43_groups.css').read_text(encoding='utf-8')

# 風格包是在沒有我們 8 種共用版型的模擬畫面上設計的，疊上共用版型會互相打架（例：After School 復古紙底配深色面板）。
# 所以不套共用版型：base 一律 'pack'（themes.css 沒有 b-pack），原本寫的版型留在 style。

# 字樣模式（after-mode）另外指定的字型
logo_font = dict(re.findall(r"body\.g-([a-z0-9-]+)\.after-mode \{ --nf: '([^']+)'", css))

# 對比：遊戲裡很多字用 --accent/--highlight/--gold（風格開了就等於主色）。深底配深主色（MEOVV、After School）會看不到，
# 所以每團算一個「強調色」hl：主色、副色裡跟底色對比好的那個，都不到 4.5 就把比較好的那個調亮或調暗到 4.5。
def rgb(h): h = h.lstrip('#'); return [int(h[i:i+2], 16) for i in (0, 2, 4)]
def lum(c):
    f = lambda v: v / 255 / 12.92 if v / 255 <= .03928 else ((v / 255 + .055) / 1.055) ** 2.4
    return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2])
def ratio(a, b): x, y = lum(a), lum(b); return (max(x, y) + .05) / (min(x, y) + .05)
def hexc(c): return '#%02X%02X%02X' % tuple(round(v) for v in c)
inks = {}  # 每團最後一次指定的 --c1-ink／--c2-ink（後面的修正段會用 !important 再改）
for k, v in re.findall(r"body\.g-([a-z0-9-]+) \{([^}]*)\}", css):
    inks.setdefault(k, {}).update(dict(re.findall(r'--(c[12])-ink: (#[0-9A-Fa-f]{6})', v)))
bg_of = {k: re.findall(r'#[0-9A-Fa-f]{6}', v)[0] for k, v in re.findall(r"body\.g-([a-z0-9-]+) \{[^}]*?--bg: ([^;]*?)(?: !important)?;", css)}
def accent(c1, c2, bg):
    b = rgb(bg); best = max((c1, c2), key=lambda c: ratio(rgb(c), b))
    if ratio(rgb(best), b) >= 5: return best  # 留一點餘裕：字常放在稍微染色的面板上
    target = [0, 0, 0] if lum(b) > .18 else [255, 255, 255]
    c = rgb(best)  # 對比比較好的那個再調
    for i in range(1, 21):
        m = [c[j] + (target[j] - c[j]) * i / 20 for j in range(3)]
        if ratio(m, b) >= 5: return hexc(m)
    return hexc(target)

# 改名的團：風格包可能用新名字，換回遊戲 GIRL_GROUPS 的 key（遊戲裡 key 不改，只改顯示，見 index.html 的 GROUP_DISPLAY_NAME）
RENAMED = {'i-dle': '(G)I-DLE', 'idle': '(G)I-DLE'}
for t in themes.values():
    t['group'] = RENAMED.get(t['group'].lower(), t['group'])

# 1) 每團設定：以團名當 key（跟 GIRL_GROUPS 一樣）；成員名單、css、key 不用（遊戲用自己的名單，CSS 另外整理）
out = {}
for k, t in themes.items():
    g = dict(t)
    for f in ('members', 'css', 'key'):
        g.pop(f, None)
    g['style'] = g['base']
    g['base'] = 'pack'
    if k in logo_font and logo_font[k] != g['font']:
        g['logoFont'] = logo_font[k]
    if k in bg_of:
        g['bg'] = bg_of[k]
        g['hl'] = t.get('hl') or accent(g['c1'], g['c2'], bg_of[k])  # 風格包有給就照用
        g['light'] = lum(rgb(bg_of[k])) > .5
    # 風格包自己指定的主色、副色上的文字色（引擎原本依亮度自動算，會蓋掉這個）
    for c in ('c1', 'c2'):
        if inks.get(k, {}).get(c): g[c + 'ink'] = inks[k][c]
    # 主色當底、上面放 c1-ink 字（粉絲稱號、兌換歌手按鈕）對比不到 4.5 時，底色調深或調淺 → c1s
    ik = rgb(g.get('c1ink') or ('#2b2b2b' if lum(rgb(g['c1'])) > .4 else '#ffffff'))
    c = rgb(g['c1']); tgt = [0, 0, 0] if lum(ik) > .5 else [255, 255, 255]
    for i in range(0, 21 if not t.get('c1s') else 0):  # 風格包有給 c1s 就照用
        m = [c[j] + (tgt[j] - c[j]) * i / 20 for j in range(3)]
        if ratio(m, ik) >= 4.6:
            if i: g['c1s'] = hexc(m)
            break
    if g.get('display') == g['group']:
        g['display'] = ''
    out[t['group']] = g
(D / 'themes-data.js').write_text(
    '// 由 convert.py 從 original/themes_43_groups.json 產生，不要手改\n'
    'window.GROUP_THEMES = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')

# 2) 圖示：{{c1}}/{{c2}} 換成顏色，介面同 ../icons.js 的 ICONS[name](t, asMotif)
body = {n: re.sub(r'^\s*<svg[^>]*>|</svg>\s*$', '', s.strip()) for n, s in icons.items()}
(D / 'icons.js').write_text('''// 由 convert.py 從 original/group_icons_all.json 產生，不要手改
(function(){
  const P = %s;
  const fill = (s, a, b) => s.replace(/\\{\\{c1\\}\\}/g, a).replace(/\\{\\{c2\\}\\}/g, b);
  const fx = (name, t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${fill(P[name], t.fxA || t.c1, t.fxB || t.c2)}</svg>`;
  const tile = (name, t) => { const a = t.moA || t.c1, b = t.moB || t.c2, op = t.moOp || .14, s = fill(P[name], a, b);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" opacity="${op}"><g transform="translate(10 10) rotate(-12 12 12)">${s}</g><g transform="translate(58 54) scale(.8) rotate(14 12 12)">${s}</g></svg>`; };
  window.ICON_NAMES = Object.keys(P);
  window.ICONS = new Proxy({}, { get: (_, name) => (t, asMotif) => asMotif ? tile(name, t) : fx(name, t) });
})();
''' % json.dumps(body, ensure_ascii=False, indent=1), encoding='utf-8')

# 3) 團名字樣：以團名當 key
code2group = {t['key']: t['group'] for t in themes.values()}
(D / 'logos.js').write_text(
    '// 由 convert.py 從 original/group_logos_43.json 產生，不要手改\n'
    'window.GROUP_LOGOS = ' + json.dumps({code2group[k]: v for k, v in logos.items()}, ensure_ascii=False, indent=1) + ';\n',
    encoding='utf-8')

# 4) CSS：拿掉預覽器專用的部分、把沒加範圍的規則限制在開了風格時（body.th）、換成遊戲真的有的元素
# 改名的團：新風格包的 class 可能是 g-i-dle，遊戲依 GIRL_GROUPS 的 key「(G)I-DLE」產生的是 g-g-i-dle
css = re.sub(r'\.g-i-dle\b', '.g-g-i-dle', css)
css = re.sub(r"@import url\([^)]*\);\n?", '', css)  # 字型由 theme-engine.js 依團載入，不一次載 25 種
css = re.sub(r"\s*\.compare-box \{.*?\}\s*\.compare-box\.visible \{[^}]*\}\s*\.compare-title \{[^}]*\}", '\n', css, flags=re.S)
# 遊戲沒有 .panel-box：主畫面的歌手名冊、卡片統計、排行榜框
css = css.replace('.panel-box', ':is(#card-stat-box, #ranking-box, .home-singer-section)')
# 開頭沒有 body 的規則（.member-card.owned、.card-view-content、.sb-faces img…）會影響預設風格，加上 body.th
css = re.sub(r'(?m)^(\s*)(\.[a-z][^{\n]*\{)', lambda m: m.group(1) + ', '.join('body.th ' + s.strip() for s in m.group(2)[:-1].split(',')) + ' {', css)
(D / 'themes-43.css').write_text('/* 由 convert.py 從 original/themes_43_groups.css 產生，不要手改；修正放 fixes.css */\n' + css, encoding='utf-8')
print('groups', len(out), 'icons', len(icons), 'logos', len(logos))
