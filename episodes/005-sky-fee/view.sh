# view.sh dir out cols from count : small contact sheets for looking
cd /home/claude/$1/still; ls *.jpg | sort | tail -n +$4 | head -n $5 | tr '\n' ' '; python3 - $2 $3 $(ls *.jpg | sort | tail -n +$4 | head -n $5) <<'Q'
import sys,cv2,numpy as np
o,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
ims=[cv2.resize(cv2.imread(f),(270,480),interpolation=cv2.INTER_AREA) for f in fs]
while len(ims)%c: ims.append(np.zeros_like(ims[0]))
cv2.imwrite(o,np.vstack([np.hstack(ims[i:i+c]) for i in range(0,len(ims),c)]),[1,88])
Q
