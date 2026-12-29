#!/bin/bash
# Fresh machine: installs everything into /home/claude/film2 and /home/claude/tts (paths are fixed in the scripts)
set -e
D=/home/claude/film2; HERE=$(cd "$(dirname "$0")"; pwd)
mkdir -p $D/audio $D/seg $D/still /home/claude/tts; cp $HERE/* $D/
pip install -q --break-system-packages kokoro-onnx soundfile scipy opencv-python-headless playwright pyworld faster-whisper
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s /home/claude/tts/$f ] || curl -sSL -o /home/claude/tts/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
cd $D; [ -d node_modules/three ] || { npm init -y >/dev/null; npm i three@0.188.0 >/dev/null; }
curl -s -o /dev/null http://127.0.0.1:8124/index.html || (setsid python3 serve.py >/dev/null 2>&1 &)
echo "ready in $D"
