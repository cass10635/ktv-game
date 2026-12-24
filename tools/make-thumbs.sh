#!/usr/bin/env bash
# 處理新上傳的成員圖：
# 1. 原圖超過 750x1000 的縮到 750x1000 以內（品質 82；有色彩設定檔的先轉成 sRGB）
# 2. 產生蒐集冊用的小圖：images/<檔名>.jpg → images/thumbs/<檔名>.jpg
#    120x120，從上方裁切（對應蒐集冊 object-position: top center）
#    臉比較低、上方裁切只看到頭頂的，在 tools/thumb-crop.txt 寫一行就照那行裁：
#      <檔名> <臉中心 x %> <臉中心 y %> <裁切邊長 %>
#      x、y 是佔原圖寬、高的百分比；邊長是佔原圖短邊的百分比（100 = 整個寬度，小於 100 會拉近）
#      臉放在裁切框的中間偏上（45%）。這幾個數字可以用 tools/find-faces.py 找，再看縮圖調整
# 用法：bash tools/make-thumbs.sh        只補還沒有小圖的
#       bash tools/make-thumbs.sh --all  小圖全部重做
# 需要 ImageMagick（magick 指令）
set -euo pipefail
cd "$(dirname "$0")/.."
SRGB=/usr/share/ghostscript/iccprofiles/srgb.icc
CROPS=tools/thumb-crop.txt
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
    read -r cx cy side < <(awk -v f="$(basename "$f")" '$1 == f { print $2, $3, $4 }' "$CROPS" 2>/dev/null) || true
    if [[ -n "${cx:-}" ]]; then
        read -r w h < <(magick identify -format '%w %h\n' "$f")
        short=$(( w < h ? w : h )); s=$(( short * side / 100 ))
        x=$(( w * cx / 100 - s / 2 )); y=$(( h * cy / 100 - s * 45 / 100 ))
        (( x < 0 )) && x=0; (( x > w - s )) && x=$(( w - s ))
        (( y < 0 )) && y=0; (( y > h - s )) && y=$(( h - s ))
        magick "$f" -crop "${s}x${s}+${x}+${y}" +repage -resize 120x120 -strip -quality 75 "$out"
    else
        magick "$f" -resize '120x120^' -gravity north -extent 120x120 -strip -quality 75 "$out"
    fi
    cx=""
    echo "產生 $out"
done
