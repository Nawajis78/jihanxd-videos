#!/bin/bash
# Fetches the music for a video into /home/claude/music:
#   bash music.sh royaltyfunk super-slowed   (NCS track and version)
#   bash music.sh moonlight | ghosts | snowfall | aphelion | forge | origami | pumpkin   (Scott Buckley, CC BY 4.0)
# Never commit the audio files. Credit lines: GUIDE.md rule 6.
set -e
s=$1; v=$2; D=/home/claude/music; mkdir -p $D; cd $D; n=$s${v:+-$v}
B=https://www.scottbuckley.com.au/library/wp-content/uploads
case $s in
  moonlight) u=$B/2022/07/Moonlight.mp3;; ghosts) u=$B/2021/04/sb_iwalkwithghosts.mp3;; snowfall) u=$B/2018/12/sb_snowfall.mp3;;
  aphelion) u=$B/2026/04/Aphelion.mp3;; forge) u=$B/2025/11/SongOfTheForge.mp3;; origami) u=$B/2025/10/Origami.mp3;; pumpkin) u=$B/2026/08/PumpkinPolka.mp3;;
esac
if [ ! -s "$n.mp3" ]; then
  if [ -n "$u" ]; then curl -fsSL -o "$n.part" "$u"
  else curl -fsSL -c jar -b jar -o page.html "https://ncs.io/$s"; sleep 3
    curl -fsSL -c jar -b jar -e "https://ncs.io/$s" -o "$n.part" "https://ncs.io/api/download/$s${v:+?v=$v}"; fi
  mv "$n.part" "$n.mp3"
fi
ffmpeg -v error -y -i "$n.mp3" -ar 48000 -ac 2 "$n.wav"; echo "$D/$n.wav"
