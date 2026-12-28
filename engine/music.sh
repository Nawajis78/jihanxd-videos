#!/bin/bash
# Fetches an NCS track for a video: bash music.sh favela slowed  ->  /home/claude/music/favela-slowed.wav
# Never commit the audio file: NCS does not allow the music to be shared on its own.
set -e
s=$1; v=$2; D=/home/claude/music; mkdir -p $D; cd $D; n=$s${v:+-$v}
curl -fsSL -c jar -b jar -o page.html "https://ncs.io/$s"
curl -fsSL -c jar -b jar -e "https://ncs.io/$s" -o "$n.mp3" "https://ncs.io/api/download/$s${v:+?v=$v}"
ffmpeg -v error -y -i "$n.mp3" -ar 48000 -ac 2 "$n.wav"; echo "$D/$n.wav"
