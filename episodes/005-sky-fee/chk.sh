# chk.sh file.mp4 out times... : contact sheet from a finished file
f=$1;o=$2;shift 2;d=$(mktemp -d);i=0;for t in "$@";do ffmpeg -v error -y -ss $t -i $f -frames:v 1 -vf scale=270:480 $d/$(printf %03d $i).jpg;i=$((i+1));done
python3 - $o $d <<'Q'
import cv2,numpy as np,glob,sys
I=[cv2.imread(x) for x in sorted(glob.glob(sys.argv[2]+'/*.jpg'))]
while len(I)%7:I.append(I[0]*0)
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(I[i:i+7]) for i in range(0,len(I),7)]))
Q
