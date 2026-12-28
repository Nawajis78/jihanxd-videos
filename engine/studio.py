import sys,base64
from playwright.sync_api import sync_playwright
def go(fn,w,h,out):
    with sync_playwright() as p:
        b=p.chromium.launch(**({'executable_path':'/opt/pw-browsers/chromium'} if __import__('os').path.exists('/opt/pw-browsers/chromium') else {}),args=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=b.new_page();pg.on('pageerror',lambda e:print('E',e));pg.set_default_timeout(300000);pg.goto(f'http://127.0.0.1:8124/studio.html?w={w}&h={h}');pg.wait_for_function('window.ready===true')
        open(out,'wb').write(base64.b64decode(pg.evaluate(fn+'()').split(',')[1]));b.close()
for a in sys.argv[1:]:
    fn,w,h,o=a.split(',');go(fn,int(w),int(h),o)
