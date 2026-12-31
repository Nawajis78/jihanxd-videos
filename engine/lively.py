# lively.py K : more melody in the voice (wider pitch movement around the middle), same speaker, same length
import soundfile as sf,numpy as np,pyworld as pw,sys
k=float(sys.argv[1]);x,r=sf.read('audio/voice.wav');x=np.ascontiguousarray(x.astype(float))
f,t=pw.harvest(x,r,f0_floor=70,f0_ceil=450);sp=pw.cheaptrick(x,f,t,r);ap=pw.d4c(x,f,t,r);v=f>0;m=np.median(f[v]);g=f.copy();g[v]=m*(f[v]/m)**k
z=pw.synthesize(g,sp,ap,r)[:len(x)];z=np.pad(z,(0,len(x)-len(z)));sf.write('audio/voice.wav',z,r)
print('middle %.0f Hz, range before %.0f-%.0f, after %.0f-%.0f'%(m,*np.percentile(f[v],[5,95]),*np.percentile(g[v],[5,95])))
