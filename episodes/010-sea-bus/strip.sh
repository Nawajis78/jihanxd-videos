# strip.sh from to : two pictures a second from finished segments -> /tmp/f.jpg
cd /home/claude/ep11; rm -rf /tmp/fr; mkdir /tmp/fr; for f in $(ls seg/0*.mp4); do n=$((10#$(basename $f .mp4))); [ $n -ge $1 ] && [ $n -lt $2 ] && ffmpeg -v error -i $f -vf "select='not(mod(n,10))',scale=180:-1" -vsync 0 /tmp/fr/$(printf %05d $n)_%02d.jpg; done
python3 - <<'P'
import glob,cv2,numpy as np
F=sorted(glob.glob('/tmp/fr/*.jpg'));C=14;I=[]
for f in F:
    b=f.split('/')[-1][:-4].split('_');i=cv2.imread(f);cv2.putText(i,str(int(b[0])+(int(b[1])-1)*10),(3,14),0,.45,(255,255,255),1);I.append(i)
while len(I)%C:I.append(I[0]*0)
cv2.imwrite('/tmp/f.jpg',np.vstack([np.hstack(I[i:i+C]) for i in range(0,len(I),C)]),[1,86]);print(len(F))
P
