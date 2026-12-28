import sys,base64,subprocess,os,time
from playwright.sync_api import sync_playwright
from shoot import open_page
a,b=int(sys.argv[1]),int(sys.argv[2]);out=f'seg/{a:05d}.mp4';tmp=f'seg/tmp_{a:05d}.mp4'
with sync_playwright() as p:
    br,pg=open_page(p)
    f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','medium','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000',tmp],stdin=subprocess.PIPE)
    t=time.time()
    for i in range(a,b):
        f.stdin.write(base64.b64decode(pg.evaluate(f'draw({(i+.001)/30},.95)').split(',')[1]))
        if (i-a)%20==0: print(i,round(time.time()-t),flush=True)
    f.stdin.close();rc=f.wait();br.close()
if rc==0: os.rename(tmp,out);print('DONE',flush=True)
