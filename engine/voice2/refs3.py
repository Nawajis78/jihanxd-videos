# reference clips (about 11 s) made with our own Kokoro voices: nobody real is copied
import re,sys
s=open('/home/claude/ep8/voice.py').read();s=s[:s.index("SR=48000; t=.12")].replace("from lines import L","")
exec(s)
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
R={'coll':('bm_george',.80,.92,[("I have waited for a very long time.",'epic'),("Every door has a key. Every key has a price.",'epic'),("Do not lie to me, little one. I count everything.",'angry')])}
for n,(v,p,sp,L) in R.items():
    o=[]
    for tx,e in L:
        em=EMO[e];x,r=K.create(tx,voice=voice_of(v,em[3]),speed=sp*em[0],lang='en-gb' if v[0]=='b' else 'en-us')
        y=resample_poly(x,240,int(r*p*em[1]/100));y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.12;o+=[y,np.zeros(5000)]
    a=np.concatenate(o);sf.write(f'refs/ref_{n}.wav',np.tanh(a),24000);print(n,round(len(a)/24000,1))
