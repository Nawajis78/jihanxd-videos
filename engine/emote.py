"""Acting for the Kokoro voices. Kokoro only reacts to punctuation, so the emotion is shaped afterwards with WORLD (pyworld):
pitch height, pitch range, speed, stressed words, breath, tremble and loudness. Values follow Burkhardt & Sendlmeier 2000, toned down by ear-safe limits.

Write a line like an actor's script:   "{shock}What are YOU DOING?! {furious}You are MY DRAGON!!"
  {tag}  starts a new emotion inside the line        CAPS  = stressed word: higher, longer, louder
"""
import re,numpy as np,pyworld as pw
from scipy.signal import butter,sosfilt,resample_poly
from scipy.ndimage import gaussian_filter1d
# speed, pitch(semitones), range x, stress(semitones), stress length x, breath 0-1, tremble(semitones), rough 0-1, loud x, end slide(semitones), gap x, blend voice
E={
 '':          (1.00, 0.0,1.00,2.0,1.10,0,  0,  0,  1.00, 0,1.0,None),
 'happy':     (1.06, 2.0,1.45,3.0,1.10,0,  0,  0,  1.05, 1,1.0,('am_puck',.25)),
 'excited':   (1.06, 3.5,1.80,4.0,1.15,0,  0,  .10,1.18, 2,0.8,('am_puck',.25)),   # YES!! WE DID IT!!
 'love':      (0.90,-0.5,0.95,1.5,1.15,.35,0,  0,  0.86,-1,1.4,('af_nicole',.25)),  # warm, close
 'proud':     (0.92,-0.5,1.25,2.5,1.20,0,  0,  0,  1.08,-1,1.2,None),
 'smug':      (0.90,-1.0,1.55,3.0,1.35,.05,0,  0,  1.00, 2,1.1,None),              # slow, sing-song mocking
 'cold':      (0.82,-2.5,0.60,1.0,1.20,.15,0,  .05,0.95,-2,1.5,('am_onyx',.30)),   # quiet threat
 'angry':     (0.98, 1.0,1.60,3.5,1.10,0,  0,  .25,1.18,-2,0.9,('am_onyx',.20)),
 'furious':   (0.98, 4.0,2.00,4.5,1.25,0,  .15,.55,1.38,-3,0.9,('am_fenrir',.25)), # YOU ARE MY DRAGON!!
 'shout':     (0.95, 3.5,1.55,4.0,1.25,0,  0,  .35,1.35,-1,1.0,('am_fenrir',.20)),
 'shock':     (1.00, 4.5,1.90,4.0,1.20,.08,.10,.15,1.25, 5,1.0,None),              # WHAT?! rises at the end
 'scared':    (1.12, 3.0,1.20,2.5,1.05,.30,.45,0,  0.95, 2,1.0,None),
 'panic':     (1.12, 5.0,1.60,3.5,1.05,.22,.50,.20,1.28, 2,0.8,None),              # HELP!! HE'S FALLING!!
 'sad':       (0.80,-1.8,0.75,1.5,1.20,.35,.20,0,  0.84,-3,1.7,('am_michael',.25)),
 'cry':       (0.84, 2.0,0.90,2.5,1.25,.45,.75,.05,0.92,-3,1.7,('af_nicole',.20)), # high, shaky, breaking
 'despair':   (0.88, 4.5,1.50,4.0,1.40,.28,.80,.30,1.28,-4,1.3,None),              # NO!! PLEASE!! screaming and crying
 'whisper':   (0.86,-0.5,0.70,1.0,1.10,.75,0,  0,  0.80,-1,1.5,('af_nicole',.45)),
 'awe':       (0.80, 1.0,1.35,2.5,1.40,.40,.10,0,  0.92, 1,1.6,('af_nicole',.20)), # whoa...
 'confused':  (0.94, 1.5,1.45,2.5,1.20,.05,0,  0,  0.98, 5,1.1,None),
 'relieved':  (0.88,-0.5,1.10,2.0,1.25,.40,.10,0,  0.92,-3,1.5,None),
 'determined':(0.94,-0.5,1.20,3.0,1.20,0,  0,  .15,1.15,-2,1.2,('am_onyx',.20)),
 'epic':      (0.84,-1.5,1.35,3.0,1.30,.05,0,  .15,1.15,-2,1.5,('am_onyx',.30)),
}
E['soft']=E['love']
LOUD={'furious','shout','shock','panic','despair','excited','angry'}
SR=48000;FP=5.0
_w=None
def _align(x,n):
    """word borders in seconds from Whisper; None if it does not find the same number of words"""
    global _w
    try:
        if _w is None:
            from faster_whisper import WhisperModel;_w=WhisperModel('base.en',compute_type='int8')
        s,_=_w.transcribe(resample_poly(x,1,3).astype('float32'),language='en',word_timestamps=True)
        a=[(w.start,w.end) for g in s for w in g.words]
        return a if len(a)==n else None
    except Exception:return None
def parts(text,default=''):
    """'{a}Hi YOU. {b}No!' -> [('a','Hi YOU.'),('b','No!')]"""
    out=[];em=default
    for tok in re.split(r'(\{\w*\})',text):
        if re.fullmatch(r'\{\w*\}',tok):
            em=tok[1:-1]
            if em not in E:raise SystemExit('unknown emotion '+em)
        elif tok.strip():out.append((em,tok.strip()))
    return out
def speak(K,text,voice,speed,pitch,em,phon):
    """one segment -> (samples at 48k, [(word, t0, t1, stressed)])"""
    e=E[em];sp,semi,rng,st,sl,br,tr,ro,loud,slide,_,bl=e;ws=text.split()
    stress=[len(re.sub(r'\W','',w))>1 and re.sub(r'\W','',w).isupper() for w in ws]
    say=' '.join(w.lower() if s else w for w,s in zip(ws,stress));say=re.sub(r"\bi\b","I",say)
    say=re.sub(r'([!?])[!?]+$',lambda m:'?' if '?' in m.group(0) else '!',say)
    v=K.get_voice_style(voice)
    if bl:v=v*(1-bl[1])+K.get_voice_style(bl[0])*bl[1]
    s,r=K.create(say,voice=v,speed=float(np.clip(speed*sp/pitch,.5,2)),lang='en-gb' if voice[0]=='b' else 'en-us')  # speed is divided by pitch: the resampling below changes the length
    a=np.abs(s);w=int(.01*r);env=np.array([a[i:i+w].max() for i in range(0,len(a)-w,w)]);i=np.where(env>.02*env.max()+.004)[0]
    s=s[max(0,i[0]*w-int(.02*r)):min(len(s),(i[-1]+2)*w+int(.05*r))]
    x=resample_poly(s,int(SR/100),int(r*pitch/100)).astype(float)                    # base pitch belongs to the character
    x=sosfilt(butter(2,70,'hp',fs=SR,output='sos'),x);d=len(x)/SR
    al=_align(x,len(ws))
    if al:
        b=[0]+[(al[k][1]+al[k+1][0])/2 for k in range(len(ws)-1)]+[d]
    else:
        c=[len(phon(re.sub(r"[^\w']",'',q)))+.8+(2.2 if q[-1] in ',.!?' and k<len(ws)-1 else 0) for k,q in enumerate(ws)];b=list(np.cumsum([0]+c)/sum(c)*d)
    b=[min(d,max(0,q)) for q in b]
    f0,t=pw.harvest(x,SR,f0_floor=60,f0_ceil=700,frame_period=FP);sg=pw.cheaptrick(x,f0,t,SR);ap=pw.d4c(x,f0,t,SR);n=len(f0);T=np.arange(n)*FP/1000
    vo=f0>0
    if vo.sum()<8:y=x
    else:
        lf=np.interp(np.arange(n),np.where(vo)[0],12*np.log2(f0[vo]));m=np.median(lf[vo])
        g=m+np.clip((lf-m)*rng,-9,13)+semi
        gain=np.ones(n);dur=np.ones(n)
        for k,s_ in enumerate(stress):
            if not s_:continue
            z=(T>=b[k])&(T<b[k+1]);c=np.sin(np.pi*np.clip((T-b[k])/max(.05,b[k+1]-b[k]),0,1))*z
            g+=st*gaussian_filter1d(c,6);gain*=1+gaussian_filter1d(z*.45,8);dur*=1+(sl-1)*gaussian_filter1d(z.astype(float),6)
        L=min(.42,d*.4);g+=slide*np.clip((T-(d-L))/L,0,1)**1.4
        rs=np.random.RandomState(len(text));fl=gaussian_filter1d(rs.randn(n),5);fl/=fl.std()+1e-9
        g+=tr*(.75*np.sin(2*np.pi*5.8*T+.8*np.sin(2*np.pi*.9*T))+.45*fl)                 # crying shake
        nf=np.where(vo,2**(np.clip(g,m-10,m+17)/12),0)
        fr=np.fft.rfftfreq((sg.shape[1]-1)*2,1/SR)
        ap=np.clip(ap+br*.75*(1-ap)*np.clip(fr/3500,.12,1),0,1)
        tilt=(ro*9-br*5)*np.clip(np.log2(np.maximum(fr,60)/700)/2.2,-1,1)*np.interp(fr,[0,5500,9000],[1,1,.2])   # tense = bright, breathy = dark
        sg=sg*10**(tilt/10)*(gain**2)[:,None]
        pos=np.interp(np.linspace(0,dur.sum(),int(round(dur.sum()))),np.cumsum(dur)-dur[0],np.arange(n));j=np.clip(np.round(pos).astype(int),0,n-1)
        y=pw.synthesize(nf[j],sg[j].copy(order='C'),ap[j].copy(order='C'),SR,FP)
        cum=np.concatenate([[0],np.cumsum(dur)])*FP/1000;b=[float(np.interp(q*1000/FP,np.arange(n+1),cum)) for q in b];d=len(y)/SR;b[-1]=d
    y=y/np.sqrt((y[np.abs(y)>.02*np.abs(y).max()]**2).mean()+1e-12)*.14
    if ro:                                                                               # a strained throat
        k=1+3*ro;y=np.tanh(y*k*2.2)/(k*2.2)*(1+.9*ro);q=np.arange(len(y))/SR
        y*=1-.22*ro*(.5+.5*np.sin(2*np.pi*(38*q+.6*np.sin(2*np.pi*3.1*q))))
        y=y/np.sqrt((y[np.abs(y)>.02*np.abs(y).max()]**2).mean())*.14
    y*=loud;f=int(.008*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
    return y,[(ws[k],b[k],b[k+1],stress[k]) for k in range(len(ws))]
def line(K,text,voice,speed,pitch,em,phon,gap=.09):
    """a whole line with one or more emotions -> samples, words, gap factor of the last emotion"""
    out=[];words=[];t=0;ps=parts(text,em)
    for i,(e,tx) in enumerate(ps):
        y,w=speak(K,tx,voice,speed,pitch,e,phon);out.append(y);words+=[(q,t+a,t+b,s,e) for q,a,b,s in w];t+=len(y)/SR
        if i<len(ps)-1:g=int(gap*E[e][10]*SR);out.append(np.zeros(g));t+=g/SR
    return np.concatenate(out),words,E[ps[-1][0]][10]
