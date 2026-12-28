# sheet.sh out cols files...
o=$1;c=$2;shift 2; python3 - "$o" "$c" "$@" <<'P'
import sys,cv2,numpy as np
o,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
ims=[cv2.resize(cv2.imread(f),(432,768),interpolation=cv2.INTER_AREA) for f in fs]
while len(ims)%c: ims.append(np.zeros_like(ims[0]))
cv2.imwrite(o,np.vstack([np.hstack(ims[i:i+c]) for i in range(0,len(ims),c)]),[1,88])
P
