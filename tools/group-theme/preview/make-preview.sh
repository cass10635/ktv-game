#!/usr/bin/env bash
# 建一個本機預覽用的測試頁（不連正式資料庫）到指定資料夾
# 用法：bash tools/group-theme/preview/make-preview.sh <輸出資料夾>
#       PACK=43 bash … 改用 pack43/（別的 AI 做的 43 團風格包，先跑 pack43/convert.py）；網址加 &logo=1 看團名字樣
# 之後：python3 -m http.server 8765 --bind 127.0.0.1 --directory <輸出資料夾>
#       網址 http://127.0.0.1:8765/?view=home&gt=<團名>（view：home／book／card）
# 截圖：bash <輸出資料夾>/shotall.sh（每團 × 3 畫面；SHOT_Q='&logo=1' 會加在網址後面）
set -euo pipefail
OUT="${1:?要給輸出資料夾}"
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
G="$REPO/tools/group-theme"
mkdir -p "$OUT/shots/g"
ln -sfn "$REPO/images" "$OUT/images"
cp "$G/preview/fake-firebase.js" "$G/preview/auto.js" "$G/preview/audit.js" "$G/preview/shot2.sh" "$G/preview/shotall.sh" \
   "$G/icons.js" "$G/themes-data.js" "$G/theme-engine.js" "$G/ui-icons.js" "$G/themes.css" "$OUT/"
EXTRA=()
if [[ "${PACK:-}" == 43 ]]; then
  cp "$G/pack43/themes-data.js" "$G/pack43/icons.js" "$G/pack43/logos.js" "$G/pack43/config.js" \
     "$G/pack43/themes-43.css" "$G/pack43/fixes.css" "$OUT/"
  EXTRA=(logos.js config.js)
fi
python3 - "$REPO/index.html" "$OUT/index.html" "${EXTRA[@]}" <<'PY'
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
s = re.sub(r'\s*<script src="https://www.gstatic.com/firebasejs/[^"]+"></script>', '', s, count=3)
s = s.replace('<style>', '<script src="fake-firebase.js"></script>\n    <style>', 1)
tail = ''.join(f'<script src="{f}"></script>\n' for f in ['auto.js', 'audit.js', 'icons.js', 'themes-data.js', *sys.argv[3:], 'theme-engine.js', 'ui-icons.js'])
s = s.replace('</body>', tail + '</body>', 1)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
PY
echo "測試頁建好了：$OUT"
