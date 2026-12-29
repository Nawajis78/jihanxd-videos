# mkaudio.sh dir music score
cd /home/claude/work; python3 - $1 $2 $3 <<'P'
import sys
d,m,s=sys.argv[1:]
h=open('head.py').read().replace('#MUSIC',open("/home/claude/work/"+m).read());open(f'/home/claude/{d}/audio.py','w').write(h+open(s).read()+open('tail.py').read())
P
cd /home/claude/$1 && python3 audio.py > a.txt 2>&1 || tail -5 a.txt
grep "voice" a.txt | awk '{print $1,$3,$5,$7}' | tr '\n' ';'; ffmpeg -v error -y -i audio/mix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=9,aresample=48000" audio/final.wav; ffprobe -v error -show_entries format=duration -of csv=p=0 audio/final.wav
