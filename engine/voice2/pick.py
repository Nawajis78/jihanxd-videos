import json,re,glob,sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
from difflib import SequenceMatcher
from act import A
m=WhisperModel('base.en',compute_type='int8',cpu_threads=1)
nm=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('-',' ').replace('41','forty one').replace('40','forty').replace('99','ninety nine').replace('100','one hundred').replace('60','sixty')).split()
def f0(x,sr):
    x=resample_poly(x,1,2);sr//=2;o=[]
    for i in range(0,len(x)-1024,480):
        w=x[i:i+1024]
        if np.sqrt((w**2).mean())<.03:continue
        w=w-w.mean();c=np.correlate(w,w,'full')[1023:];a,b=int(sr/520),int(sr/70);k=a+np.argmax(c[a:b])
        if c[k]>.5*c[0]:o.append(sr/k)
    return (np.median(o),np.percentile(o,90)/np.percentile(o,10)) if o else (0,0)
if __name__=='__main__':
    rf={n:f0(*sf.read(f'refs/ref_{n}.wav'))[0] for n in {a[1] for a in A}};print({k:round(v) for k,v in rf.items()})
    for a in A:
        for f in sorted(glob.glob(f'takes/{a[0]}_*.wav')):
            x,sr=sf.read(f);y=resample_poly(x,2,3).astype('float32');tx=' '.join(s.text.strip() for s in m.transcribe(np.concatenate([np.zeros(4000,'float32'),y,np.zeros(8000,'float32')]),beam_size=3)[0]);r=SequenceMatcher(None,nm(a[2]),nm(tx)).ratio();p,sp=f0(x,sr);print(f.split('/')[1][:-4].ljust(10),round(len(x)/sr,2),f'{r:.2f}',round(p),f'{sp:.2f}','' if r>.85 else '<< '+tx)
