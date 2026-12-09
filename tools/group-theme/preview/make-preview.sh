#!/usr/bin/env bash
# 建一個本機預覽用的測試頁（不連正式資料庫）到指定資料夾
# 用法：bash tools/group-theme/preview/make-preview.sh <輸出資料夾>
# 之後：python3 -m http.server 8765 --bind 127.0.0.1 --directory <輸出資料夾>
#       網址 http://127.0.0.1:8765/?view=home&gt=<團名>（view：home／book／card）
# 截圖：先把 shot2.sh、shotall.sh 裡的 T= 改成輸出資料夾，再跑 shotall.sh（42 團 × 3 畫面）
set -euo pipefail
OUT="${1:?要給輸出資料夾}"
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
G="$REPO/tools/group-theme"
mkdir -p "$OUT/shots/g"
ln -sfn "$REPO/images" "$OUT/images"
cp "$G/preview/fake-firebase.js" "$G/preview/auto.js" "$G/preview/shot2.sh" "$G/preview/shotall.sh" \
   "$G/icons.js" "$G/themes-data.js" "$G/theme-engine.js" "$G/ui-icons.js" "$G/themes.css" "$OUT/"
python3 - "$REPO/index.html" "$OUT/index.html" <<'PY'
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
s = re.sub(r'\s*<script src="https://www.gstatic.com/firebasejs/[^"]+"></script>', '', s, count=3)
s = s.replace('<style>', '<script src="fake-firebase.js"></script>\n    <style>', 1)
tail = ''.join(f'<script src="{f}"></script>\n' for f in ['auto.js', 'icons.js', 'themes-data.js', 'theme-engine.js', 'ui-icons.js'])
s = s.replace('</body>', tail + '</body>', 1)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
PY
echo "測試頁建好了：$OUT"
