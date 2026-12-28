import os,sys,base64,time,json
from playwright.sync_api import sync_playwright
def open_page(p):
    b=p.chromium.launch(**({'executable_path':'/opt/pw-browsers/chromium'} if os.path.exists('/opt/pw-browsers/chromium') else {}),args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-watchdog'])
    pg=b.new_page(viewport=dict(width=1440,height=2560));pg.on('console',lambda m:print('C',m.text[:600]) if m.type in('error','warning') and 'ReadPixels' not in m.text and 'fallback' not in m.text else None);pg.on('pageerror',lambda e:print('E',e))
    pg.set_default_timeout(400000);pg.goto(f'http://127.0.0.1:{os.environ.get("JP","8124")}/index.html?w={os.environ.get("JW","720")}');pg.wait_for_function('window.ready===true');return b,pg
if __name__=='__main__':
    with sync_playwright() as p:
        b,pg=open_page(p)
        if sys.argv[1]=='list':print(json.dumps(pg.evaluate('shots()')));sys.exit()
        if sys.argv[1]=='thumb':open(sys.argv[3],'wb').write(base64.b64decode(pg.evaluate(f'thumb({sys.argv[2]})').split(',')[1]));sys.exit()
        for a in sys.argv[1:]:
            t=time.time();d=pg.evaluate(f'draw({a})');open(f'still/{float(a):06.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1]));print(a,round(time.time()-t,2),flush=True)
