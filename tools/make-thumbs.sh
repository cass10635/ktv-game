#!/usr/bin/env bash
# 處理新上傳的成員圖：
# 1. 原圖超過 750x1000 的縮到 750x1000 以內（品質 82；有色彩設定檔的先轉成 sRGB）
# 2. 產生蒐集冊用的小圖：images/<檔名>.jpg → images/thumbs/<檔名>.jpg
#    120x120，從上方裁切（對應蒐集冊 object-position: top center）
# 用法：bash tools/make-thumbs.sh        只補還沒有小圖的
#       bash tools/make-thumbs.sh --all  小圖全部重做
# 需要 ImageMagick（magick 指令）
set -euo pipefail
cd "$(dirname "$0")/.."
SRGB=/usr/share/ghostscript/iccprofiles/srgb.icc
mkdir -p images/thumbs
for f in images/*.jpg; do
    read -r w h < <(magick identify -format '%w %h\n' "$f")
    if (( w > 750 || h > 1000 )); then
        prof=()
        if [[ -f "$SRGB" && -n "$(magick identify -format '%[profile:icc]' "$f" 2>/dev/null | head -c1)" ]]; then
            prof=(-profile "$SRGB")
        fi
        magick "$f" "${prof[@]}" -resize '750x1000>' -strip -quality 82 -sampling-factor 4:2:0 "$f.tmp"
        mv "$f.tmp" "$f"
        echo "縮小 $f（原本 ${w}x${h}）"
    fi
    out="images/thumbs/$(basename "$f")"
    if [[ "${1:-}" != "--all" && -f "$out" ]]; then continue; fi
    magick "$f" -resize '120x120^' -gravity north -extent 120x120 -strip -quality 75 "$out"
    echo "產生 $out"
done
