# prev.py step : film strip of the whole story at small size -> /tmp/p*.jpg
import sys,os,base64,numpy as np,cv2;sys.path.insert(0,'.');os.environ['JW']='216';os.environ['JP']='8131'
from shoot import open_page
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))['T'];st=float(sys.argv[1]);a=float(sys.argv[2]) if len(sys.argv)>2 else 0;b_=float(sys.argv[3]) if len(sys.argv)>3 else T
with sync_playwright() as p:
    b,pg=open_page(p);I=[]
    for t in np.arange(a,b_,st):
        d=pg.evaluate(f'draw({t:.3f},.9,false)');im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);im=cv2.resize(im,(135,240),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{t:.1f}',(3,12),0,.4,(255,255,255),1);I.append(im)
C=16;n=C*8
for k in range(0,len(I),n):
    J=I[k:k+n]
    while len(J)%C:J.append(I[0]*0)
    cv2.imwrite(f'/tmp/p{k//n}.jpg',np.vstack([np.hstack(J[i:i+C]) for i in range(0,len(J),C)]),[1,86])
print(len(I))
