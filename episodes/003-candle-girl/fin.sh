# fin.sh dir name : join seg, add sound, one final encode
cd /home/claude/$1; ls seg/*.mp4 | grep -v tmp_ | sort | sed "s#^#file '#;s#\$#'#" > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
ffmpeg -v error -y -i joined.mp4 -i audio/final.wav -map 0:v -map 1:a -c:v libx264 -preset fast -crf 19 -maxrate 11M -bufsize 22M -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart $2.mp4
cp thumb_full.jpg $2-thumbnail.jpg; ffprobe -v error -show_entries format=duration,size:stream=width,height,nb_frames -of csv $2.mp4
