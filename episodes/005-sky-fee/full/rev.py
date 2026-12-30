import base64,subprocess,sys
sys.path.insert(0,'.')
from shoot import open_page
from playwright.sync_api import sync_playwright
f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','14','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000','reveal.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as p:
    b,pg=open_page(p)
    for i in range(36):f.stdin.write(base64.b64decode(pg.evaluate(f'draw({i/36*.8+.001},.95,false)').split(',')[1]))
    b.close()
f.stdin.close();f.wait()
