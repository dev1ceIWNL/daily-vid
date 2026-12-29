#!/bin/bash
# One-time per new workspace: libraries, fonts, speech models. Safe to run again.
set -e; cd "$(dirname "$0")"; mkdir -p .models; U=https://github.com/k2-fsa/sherpa-onnx/releases/download
get(){ [ -d ".models/$2" ] || { curl -fsSL "$U/$1/$2.tar.bz2" -o ".models/$2.tar.bz2"; tar xf ".models/$2.tar.bz2" -C .models; rm ".models/$2.tar.bz2"; }; }
npm i --silent & a=$!; pip install -q --root-user-action=ignore sherpa-onnx soundfile numpy & b=$!
[ -d .models/pylib-tts/sherpa_onnx ] || pip install -q --root-user-action=ignore --target .models/pylib-tts "sherpa-onnx==1.10.46" & c=$!
get asr-models sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8 & d=$!; get tts-models kokoro-en-v0_19 & e=$!
get tts-models vits-piper-es_MX-claude-high & f=$!
for p in $a $b $c $d $e $f; do wait $p; done; echo ready
