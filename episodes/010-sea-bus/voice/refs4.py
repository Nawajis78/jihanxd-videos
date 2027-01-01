# reference clips for story 010, made with our own Kokoro voices: nobody real is copied
import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly
K=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
R={'bram':('am_puck',1.26,1.0,["Hey! Wait for me! I have the best idea ever!","No way. Did you really see that?","I was a little bit scared. Just a little.","Ha ha! That was so much fun!"]),
'fer':('bm_fable',1.06,1.02,["Good morning, good morning! What a splendid day!","Nobody asked me. But I have a marvellous plan!","Oh dear. Oh dear, oh dear. That is not good.","Everybody get on board, please!"]),
'mum':('bf_emma',1.02,1.0,["Oh, my darling. Come here, you are freezing.","Where have you been? I looked for you everywhere!","Please, somebody help me.","I am so glad you are home."])}
for n,(v,p,sp,L) in R.items():
    o=[]
    for tx in L:
        x,r=K.create(tx,voice=v,speed=sp/p*1.05,lang='en-gb' if v[0]=='b' else 'en-us')
        y=resample_poly(x,240,int(r*p/100));y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.12;o+=[y,np.zeros(5000)]
    a=np.concatenate(o);sf.write(f'refs/ref_{n}.wav',np.tanh(a),24000);print(n,round(len(a)/24000,1))
