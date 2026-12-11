#!/usr/bin/env bash
# 建一個本機預覽用的測試頁（不連正式資料庫）到指定資料夾
# 用法：bash tools/group-theme/preview/make-preview.sh <輸出資料夾>
#       風格用 repo 的 theme/（遊戲真的用的打包檔，改了 pack43/ 等要先跑 tools/group-theme/build-theme.py）
# 之後：python3 -m http.server 8765 --bind 127.0.0.1 --directory <輸出資料夾>
#       網址 http://127.0.0.1:8765/?view=home&gt=<團名>（view：home／book／card／task／settle／draw／themes／unlock；&logo=0 不用團名字樣）
# 截圖：bash <輸出資料夾>/shotall.sh（每團 × 3 畫面；SHOT_Q 會加在網址後面）
set -euo pipefail
OUT="${1:?要給輸出資料夾}"
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
G="$REPO/tools/group-theme"
mkdir -p "$OUT/shots/g"
ln -sfn "$REPO/images" "$OUT/images"
# 風格用遊戲真的用的打包檔（theme/，先跑 build-theme.py）
rm -rf "$OUT/theme"; cp -r "$REPO/theme" "$OUT/theme"
cp "$G/preview/fake-firebase.js" "$G/preview/auto.js" "$G/preview/audit.js" "$G/preview/shot2.sh" "$G/preview/shotall.sh" "$OUT/"
cp "$G/pack43/themes-data.js" "$OUT/"   # shotall.sh 用來列出團名
python3 - "$REPO/index.html" "$OUT/index.html" <<'PY'
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
s = re.sub(r'\s*<script src="https://www.gstatic.com/firebasejs/[^"]+"></script>', '', s, count=3)
s = s.replace('<style>', '<script src="fake-firebase.js"></script>\n    <style>', 1)
s = s.replace('</body>', '<script src="auto.js"></script>\n<script src="audit.js"></script>\n</body>', 1)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
PY
echo "測試頁建好了：$OUT"
