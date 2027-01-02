# one.py [fraction] [idx,idx..]: one still per shot -> /tmp/s*.jpg sheets, labelled with the shot number
import sys,os,base64,numpy as np,cv2;sys.path.insert(0,'.');os.environ.setdefault('JW','324');os.environ['JP']='8133'
from shoot import open_page
from playwright.sync_api import sync_playwright
F=[float(x) for x in sys.argv[1].split(',')];ix=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None
with sync_playwright() as p:
    b,pg=open_page(p);sh=pg.evaluate('shots()');I=[]
    for i,(a,e) in enumerate(sh):
        if ix and i not in ix:continue
        for f in F:
            d=pg.evaluate(f'draw({a+(e-a)*f:.3f},.92)');im=cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1);im=cv2.resize(im,(248,441),interpolation=cv2.INTER_AREA);cv2.putText(im,f'{i} {a:.1f}+{e-a:.1f}',(4,16),0,.5,(0,0,255),2);I.append(im)
C=8;n=C*3
for f in __import__('glob').glob('/tmp/s*.jpg'):os.remove(f)
for k in range(0,len(I),n):
    J=I[k:k+n]
    while len(J)%C:J.append(I[0]*0)
    cv2.imwrite(f'/tmp/s{k//n}.jpg',np.vstack([np.hstack(J[i:i+C]) for i in range(0,len(J),C)]),[1,88])
print(len(I))
