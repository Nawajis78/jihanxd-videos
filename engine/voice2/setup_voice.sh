#!/bin/bash
# The human voice (Chatterbox by Resemble AI, open source, MIT licence, free, runs on this computer). About 2 minutes.
set -e
[ -x /home/claude/cb/bin/python ] || python3 -m venv --system-site-packages /home/claude/cb
/home/claude/cb/bin/pip install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu
/home/claude/cb/bin/pip install -q chatterbox-tts
pip install -q --break-system-packages faster-whisper
/home/claude/cb/bin/python -c "from chatterbox.tts import ChatterboxTTS;print('voice ready')" 2>/dev/null
