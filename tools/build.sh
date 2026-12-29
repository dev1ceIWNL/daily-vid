#!/bin/bash
# tools/build.sh episodes/001-pizza-box en  -> renders every frame, mixes sound, writes final.<lang>.mp4
set -e; cd "$(dirname "$0")/.."; ep=$1; l=$2; rm -rf "$ep/frames"
python3 "$ep/mix.py" "$ep/voice.$l.wav" "$ep/mix.$l.wav" & pids=($!)
for i in 0 1 2 3; do node tools/render.js "$ep" "$l" $i 4 & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
ffmpeg -v error -y -framerate 30 -i "$ep/frames/%04d.jpg" -i "$ep/mix.$l.wav" -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:v libx264 -b:v 14M -maxrate 18M -bufsize 28M -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$ep/final.$l.mp4"
rm -rf "$ep/frames"; ls -la "$ep/final.$l.mp4"
