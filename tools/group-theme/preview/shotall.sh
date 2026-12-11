#!/usr/bin/env bash
# 每團 × 3 畫面，同時 4 個，最後每團拼成一張
T="$(cd "$(dirname "$0")" && pwd)"; cd $T
node -e "global.window=global; require('./themes-data.js'); for (const g of Object.keys(GROUP_THEMES)) for (const v of (process.env.VIEWS || 'home book card').split(' ')) console.log(g+'\t'+v)" > jobs.tsv
safe() { echo "$1" | tr -c 'A-Za-z0-9\n' '_'; }
export -f safe
export SHOT_Q VIEWS; xargs -P 4 -d '\n' -I{} bash -c 'g=$(cut -f1 <<<"{}"); v=$(cut -f2 <<<"{}"); ./shot2.sh "$g" $v shots/g/$(safe "$g")_$v.png' < jobs.tsv
node -e "global.window=global; require('./themes-data.js'); console.log(Object.keys(GROUP_THEMES).join('\n'))" | while read -r g; do s=$(safe "$g"); magick $(for v in ${VIEWS:-home book card}; do echo shots/g/${s}_$v.png; done) -resize 50% +append -quality 85 shots/g/${s}_all.jpg; done
rm -rf $T/prof.*
ls shots/g/*_all.jpg | wc -l
