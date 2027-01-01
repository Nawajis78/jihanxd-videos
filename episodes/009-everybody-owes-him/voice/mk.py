# mk.py : chosen takes -> ep8/audio/voice.wav + timing.json (pick.json: {id: seed}); words are timed by listening (faster-whisper)
import json,re,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
from pick import f0,nm,m
from act import A
PK=json.load(open('pick.json')) if os.path.exists('pick.json') else {};PS=json.load(open('pitch.json')) if os.path.exists('pitch.json') else {}
who={'toby':'am_adam','tobys':'am_adam','coll':'bm_george','bruno':'bruno','gran':'gran'};MON={'every','dbl','take','nil','cup','all','that'}
from scipy.signal import fftconvolve
rr=np.random.RandomState(3);rt=np.arange(int(1.2*48000))/48000;IR=sosfilt(butter(2,3200,fs=48000,output='sos'),rr.randn(len(rt))*np.exp(-rt*5));IR/=np.sqrt((IR**2).sum())
def rb(x,r,st):return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-af',f'rubberband=pitch={2**(st/12)}:formant=preserved:pitchq=quality','-f','f32le','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True).stdout,np.float32)
SR=48000;t=.10;out=[];tl=[]
for id,sp,tx,ex,cf,gap,ld in A:
    x,r=sf.read(f'takes/{id}_{PK.get(id,7)}.wav');st=PS.get(id,(-.8 if id in('nil','cup','that') else -2.2) if id in MON else -1.5 if sp=='coll' else PS.get(sp,0))
    e=np.array([np.sqrt((x[i:i+240]**2).mean()) for i in range(0,len(x)-240,240)]);k=np.where(e>.035*e.max())[0];x=x[max(0,k[0]*240-480):min(len(x),k[-1]*240+1400)]
    if st:x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(r),'-ac','1','-i','-','-af',f'rubberband=pitch={2**(st/12)}:formant=preserved:pitchq=quality','-f','f32le','-'],input=x.astype('float32').tobytes(),capture_output=True,check=True).stdout,np.float32)
    f=240;x=x.copy();x[:f]*=np.linspace(0,1,f);x[-f*2:]*=np.linspace(1,0,f*2)
    s=resample_poly(x,SR//100,r//100);s=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),s);dry=s/np.sqrt((s[np.abs(s)>.02]**2).mean())*.14*ld
    s=dry;d=len(s)/SR
    if id in MON:
        lo=rb(dry,SR,-9);lo=np.pad(lo,(0,max(0,len(dry)-len(lo))))[:len(dry)];wetm=dry+.28*lo;wetm=np.concatenate([wetm,np.zeros(int(.5*SR))]);wetm=wetm+.10*fftconvolve(wetm,IR)[:len(wetm)];wetm*=.98
    ws=tx.split();y=np.concatenate([np.zeros(4000),resample_poly(s,1,3),np.zeros(6000)]).astype('float32')
    H=[(w.word,max(0,w.start-.25),min(d,w.end-.25)) for g in m.transcribe(y,beam_size=5,word_timestamps=True)[0] for w in g.words]
    cl=lambda q:re.sub(r'[^a-z0-9]','',q.lower());cost=np.cumsum([0]+[len(cl(w))+1.5+(3 if w[-1] in ',.!?' else 0) for w in ws]);cost=cost/cost[-1]*d
    from difflib import SequenceMatcher
    X,Y=[0.],[0.];ht=[cl(h[0]) for h in H];wt=[cl(w) for w in ws]
    for bl in SequenceMatcher(None,wt,ht,autojunk=False).get_matching_blocks():
        for q in range(bl.size):
            i,j=bl.a+q,bl.b+q
            if i>0 and H[j][1]>Y[-1]+.04:X.append(cost[i]);Y.append(H[j][1])
    X.append(d+1e-6);Y.append(max(d,Y[-1]+.05));S=list(np.interp(cost,X,Y));ok=len(X)-1>=len(ws)*.6;S[0]=0
    en={bl.a+q:H[bl.b+q][2] for bl in SequenceMatcher(None,wt,ht,autojunk=False).get_matching_blocks() for q in range(bl.size)}
    words=[dict(w=re.sub(r'[.,]','',w).upper(),t=round(t+S[i],3),e=round(t+max(S[i]+.08,min(en.get(i,d),S[i+1])),3)) for i,w in enumerate(ws)]
    env=[float(np.sqrt((s[int(i*SR/30):int((i+1)*SR/30)]**2).mean())) for i in range(int(d*30))]
    tl.append(dict(id=id,who=who[sp],t=round(t,3),e=round(t+d,3),words=words,env=[round(min(1,v*5),2) for v in env]));out.append((t,wetm if id in MON else s));print(id,round(t,2),round(d,2),'words' if ok else 'GUESS '+' '.join(h[0] for h in H));t+=d+gap
T=t;mix=np.zeros(int(T*SR)+SR)
for a,s in out:mix[int(a*SR):int(a*SR)+len(s)]+=s
os.makedirs('/home/claude/ep10/audio',exist_ok=True);sf.write('/home/claude/ep10/audio/voice.wav',mix[:int(T*SR)],SR);json.dump(dict(T=round(T,3),lines=tl),open('/home/claude/ep10/timing.json','w'));print('T',round(T,2),'words/min',round(sum(len(a[2].split()) for a in A)/sum(len(s) for _,s in out)*SR*60))
