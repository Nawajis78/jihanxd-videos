# reference clips (about 11 s) made with our own Kokoro voices: nobody real is copied
import re,sys
s=open('/home/claude/ep8/voice.py').read();s=s[:s.index("SR=48000; t=.12")].replace("from lines import L","")
exec(s)
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
R={'toby':('am_adam',1.30,1.0,[("You will never believe what happened to me today!",'happy'),("I ran all the way home, and nobody was there.",''),("Why would anybody do that? I just wanted to help.",'soft'),("Wait. Did you hear that?",'scared')]),
'gp':('bm_george',.96,.98,[("Come in, come in. Sit down with me, little one.",'soft'),("When I was young we walked to school in the snow.",''),("Oh, that is a wonderful story, isn't it?",'happy'),("I am so proud of you.",'soft')]),
'lulu':('af_jessica',1.24,1.05,[("Look what I found! It was under the big tree!",'happy'),("Can I keep it? Please, please, please?",''),("It wasn't me. I promise it wasn't me.",'soft'),("Yay! This is the best day ever!",'happy')]),
'mayor':('bm_lewis',1.10,1.04,[("Silence, everybody! I am speaking!",'angry'),("This town would be nothing without me. Nothing at all.",''),("How dare you! I have never heard such nonsense!",'angry'),("Now go home, all of you.",'')]),
'dent':('am_michael',1.04,1.04,[("Good morning! Please open wide for me.",'happy'),("You are doing very well. Almost finished now.",''),("There we go. That was easy, wasn't it?",'happy')]),
'plum':('bf_isabella',1.04,1.0,[("Well, well. Look who is late again this morning.",''),("I have lived on this street for thirty years.",'angry'),("Oh dear. I never told anybody about that.",'soft'),("Good night, my love.",'soft')]),
'man':('am_puck',1.04,1.0,[("Hey there, neighbour! Nice weather today, isn't it?",'happy'),("No, no. I am all right. Really, I am.",'soft'),("I was only looking for my keys.",'')])}
for n,(v,p,sp,L) in R.items():
    o=[]
    for tx,e in L:
        em=EMO[e];x,r=K.create(tx,voice=voice_of(v,em[3]),speed=sp*em[0],lang='en-gb' if v[0]=='b' else 'en-us')
        y=resample_poly(x,240,int(r*p*em[1]/100));y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.12;o+=[y,np.zeros(5000)]
    a=np.concatenate(o);sf.write(f'refs/ref_{n}.wav',np.tanh(a),24000);print(n,round(len(a)/24000,1))
