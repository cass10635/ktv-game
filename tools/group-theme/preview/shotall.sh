#!/usr/bin/env bash
# 42 團 × 3 畫面，同時 4 個，最後每團拼成一張
T=/tmp/claude-1000/s/647428778022/scratchpad/test; cd $T
node -e "global.window=global; require('./themes-data.js'); for (const g of Object.keys(GROUP_THEMES)) for (const v of ['home','book','card']) console.log(g+'\t'+v)" > jobs.tsv
safe() { echo "$1" | tr -c 'A-Za-z0-9\n' '_'; }
export -f safe
xargs -P 4 -d '\n' -I{} bash -c 'g=$(cut -f1 <<<"{}"); v=$(cut -f2 <<<"{}"); ./shot2.sh "$g" $v shots/g/$(safe "$g")_$v.png' < jobs.tsv
node -e "global.window=global; require('./themes-data.js'); console.log(Object.keys(GROUP_THEMES).join('\n'))" | while read -r g; do s=$(safe "$g"); magick shots/g/${s}_home.png shots/g/${s}_book.png shots/g/${s}_card.png -resize 50% +append -quality 85 shots/g/${s}_all.jpg; done
rm -rf $T/prof.*
ls shots/g/*_all.jpg | wc -l
