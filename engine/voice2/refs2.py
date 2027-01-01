# reference clips (about 11 s) made with our own Kokoro voices: nobody real is copied
import re,sys
s=open('/home/claude/ep8/voice.py').read();s=s[:s.index("SR=48000; t=.12")].replace("from lines import L","")
exec(s)
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
R={'tobys':('am_adam',1.30,1.0,[("I didn't know what to say. So I just sat there, next to him.",'soft'),("Please don't go. I miss you already.",'sad'),("Maybe tomorrow it will be better.",'soft')]),
'gps':('bm_george',.96,1.0,[("It is all right, my boy. Don't you worry about me.",'soft'),("I did not want you to see me like this.",'sad'),("You are all I have, you know.",'soft')])}
for n,(v,p,sp,L) in R.items():
    o=[]
    for tx,e in L:
        em=EMO[e];x,r=K.create(tx,voice=voice_of(v,em[3]),speed=sp*em[0],lang='en-gb' if v[0]=='b' else 'en-us')
        y=resample_poly(x,240,int(r*p*em[1]/100));y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.12;o+=[y,np.zeros(5000)]
    a=np.concatenate(o);sf.write(f'refs/ref_{n}.wav',np.tanh(a),24000);print(n,round(len(a)/24000,1))
