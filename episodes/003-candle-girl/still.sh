# still.sh dir port sel cols out : contact sheet in parallel (2 browsers)
d=$1;cd /home/claude/$d; for f in base world_x common_x; do :; done
JW=${JW:-432} JP=$2 JD=/home/claude/$d timeout ${TO:-280} python3 stills.py x $3 $6 && bash sheet.sh $5 $4 still/*.jpg
