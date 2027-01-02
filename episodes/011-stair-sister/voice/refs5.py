# reference clips for story 011, made with our own Kokoro voices: nobody real is copied
import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
K=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
R={'ivy':('af_heart',1.17,1.0,["Come on, hurry up! I will race you to the river!","Hey, don't be sad. I am right here.","What is that? Did you hear it too?","Ha ha! You are the best brother in the world."]),
'ottoo':('am_michael',.97,.98,["Well, well, what a lovely morning this is.","Oh no. Oh no, no, no. What is that?","I always told you it was nothing. I was wrong, my friend.","Ha ha! That is the best thing I ever saw!"])}
for n,(v,p,sp,L) in R.items():
    o=[]
    for tx in L:
        x,r=K.create(tx,voice=v,speed=sp/p*1.05,lang='en-us')
        y=resample_poly(x,240,int(r*p/100));y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.12;o+=[y,np.zeros(5000)]
    a=np.concatenate(o);sf.write(f'refs/ref_{n}.wav',np.tanh(a),24000);print(n,round(len(a)/24000,1))
