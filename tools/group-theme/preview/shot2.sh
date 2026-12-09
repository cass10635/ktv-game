#!/usr/bin/env bash
# 用法：shot2.sh <團名> <view> <輸出.png>
T=/tmp/claude-1000/s/647428778022/scratchpad/test
g=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$1")
chromium --headless=new --user-data-dir=$(mktemp -d -p $T prof.XXXX) --disable-extensions --no-first-run --hide-scrollbars \
  --window-size=390,844 --force-device-scale-factor=2 --virtual-time-budget=20000 \
  --screenshot="$3" "http://127.0.0.1:8765/?view=$2&gt=$g" >/dev/null 2>&1
