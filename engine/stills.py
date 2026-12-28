# JD=folder JP=port python3 stills.py x all|s0,3,7|1.2,3.4 [thumb.jpg] : two stills of every (or the chosen) shots into still/, in about a minute
import sys,os,base64
p=sys.argv[1];os.chdir(os.environ.get('JD','/home/claude/film2'));sys.path.insert(0,'.')
from shoot import open_page
from playwright.sync_api import sync_playwright
import glob
for f in glob.glob('still/*.jpg'):os.remove(f)
with sync_playwright() as pw:
    b,pg=open_page(pw);sh=pg.evaluate('shots()')
    if sys.argv[2]=='all':ts=[(i,q,a+(e-a)*q) for i,(a,e) in enumerate(sh) for q in (.3,.85)]
    elif sys.argv[2][0]=='s':ts=[(int(i),q,sh[int(i)][0]+(sh[int(i)][1]-sh[int(i)][0])*q) for i in sys.argv[2][1:].split(',') for q in (.3,.85)]
    else:ts=[(0,0,float(x)) for x in sys.argv[2].split(',')]
    for i,q,t in ts:
        d=pg.evaluate(f'draw({t})');open(f'still/{i:02d}_{t:06.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    if len(sys.argv)>3:open(sys.argv[3],'wb').write(base64.b64decode(pg.evaluate('thumb(1)').split(',')[1]))
