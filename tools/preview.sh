#!/bin/bash
# tools/preview.sh episodes/001-pizza-box en 0.5,1.5,3  -> contact sheet preview.png (cheap check before a full render)
set -e; cd "$(dirname "$0")/.."; rm -f "$1"/frames/p*.jpg; node tools/render.js "$1" "$2" 0 1 "$3"
n=$(ls "$1"/frames/p*.jpg | wc -l); ffmpeg -v error -y -i "$1/frames/p%04d.jpg" -vf "scale=340:-1,tile=$(( n<7?n:7 ))x$(( (n+6)/7 ))" -frames:v 1 "$1/preview.png"; echo "$1/preview.png"
