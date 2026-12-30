#!/bin/bash
# fin_long.sh dir name : join seg/*.mp4, add audio/final.wav, two-pass encode to about 90 MB (GitHub refuses files over 100 MB).
# Takes several minutes: run it in the background, never at the same time as a render, and check the length afterwards.
set -e
cd /home/claude/$1; ls seg/*.mp4 | grep -v tmp_ | sort | sed "s#^#file '#;s#\$#'#" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4)
B=$(python3 -c "print(min(11000,int(90*8*1000*1000/1024/float('$D')*1.024-200)))")k
O="-c:v libx264 -preset medium -b:v $B -maxrate 14M -bufsize 28M -pix_fmt yuv420p -passlogfile p2"
ffmpeg -v error -y -i joined.mp4 $O -pass 1 -an -f null /dev/null
ffmpeg -v error -y -i joined.mp4 -i audio/final.wav -map 0:v -map 1:a $O -pass 2 -c:a aac -b:a 192k -shortest -movflags +faststart $2.tmp.mp4
mv $2.tmp.mp4 $2.mp4   # the final name exists only when the file is complete
ffprobe -v error -show_entries format=duration,size:stream=width,height,nb_frames -of csv $2.mp4
