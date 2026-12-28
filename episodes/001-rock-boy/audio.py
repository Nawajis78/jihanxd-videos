"""Sound effects, synthesised in code. The music is a licensed NCS track (see GUIDE.md rule 6)."""
import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000;TL=json.load(open('timing.json'));T=TL['T'];N=int(T*SR)+SR
L={l['id']:l for l in TL['lines']};at=lambda i,w=0:L[i]['words'][w]['t']
rs=np.random.RandomState(4)
mus=np.zeros((N,2));fx=np.zeros((N,2));wet=np.zeros((N,2))
def tt(d):return np.arange(int(d*SR))/SR
def filt(x,f,k='lp',o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
def put(b,x,t,g=1,pan=0,send=0):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)]
    s=np.stack([x*np.cos((pan+1)*np.pi/4),x*np.sin((pan+1)*np.pi/4)],1)*g*1.2
    b[i:i+len(x)]+=s
    if send:wet[i:i+len(x)]+=s*send
def env(d,a,r):
    t=tt(d);return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
hz=lambda m:440*2**((m-69)/12)
def saw(f,d,h=14,vib=0,det=0):
    t=tt(d);ph=2*np.pi*f*(1+det)*t+vib*np.sin(2*np.pi*5.2*t)*np.clip(t/.3,0,1)
    return sum(np.sin(ph*k)/k for k in range(1,h+1) if f*k<15000)
# instruments
def strings(m,d,bright=2600,a=.09,r=.18):
    f=hz(m);x=sum(saw(f,d,12,.12*f/440,q) for q in(-.0032,0,.0035))/3
    return filt(x,bright)*env(d,a,min(r,d*.5))*.35
def choir(m,d):
    f=hz(m);t=tt(d);x=sum(saw(f,d,20,.2*f/440,q) for q in(-.004,.001,.005))/3
    y=sum(filt(x,[c*.86,c*1.14],'bp')*g for c,g in((520,1),(1050,.6),(2600,.22)))
    return y*env(d,.12,min(.35,d*.5))*.9
def brass(m,d):
    f=hz(m);x=saw(f,d,18)+saw(f,d,18,det=.003);t=tt(d);e=np.clip(t/.03,0,1)*(.55+.45*np.exp(-t*3))
    lo=filt(x,900);hi=filt(x,3600);return (lo*.5+hi*.5*e)*e*np.clip((d-t)/.08,0,1)*.24
def piano(m,d=2.2):
    f=hz(m);t=tt(d);x=sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(1.1+k*.75))/k**1.25 for k in range(1,11))
    k=filt(rs.randn(len(t)),1800)*np.exp(-t*160)*.35;return (x+k)*np.clip(t/.002,0,1)*np.clip((d-t)/.1,0,1)*.42
def pluck(m,d=.5):
    f=hz(m);t=tt(d);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+3*k))/k for k in range(1,9))*np.clip((d-t)/.05,0,1)*.4
def kick(g=1,lo=44,d=.45):
    t=tt(d);ph=2*np.pi*np.cumsum(lo+130*np.exp(-t*34))/SR;return (np.sin(ph)*np.exp(-t*7.5)+filt(rs.randn(len(t)),3000)*np.exp(-t*260)*.4)*g
def taiko(g=1,f=62,d=1.0):
    t=tt(d);ph=2*np.pi*np.cumsum(f+60*np.exp(-t*22))/SR
    return (np.sin(ph)*np.exp(-t*5)+.4*np.sin(ph*1.58)*np.exp(-t*9)+filt(rs.randn(len(t)),1100)*np.exp(-t*28)*.9)*g
def clap(d=.3):
    t=tt(d);n=filt(rs.randn(len(t)),[900,6500],'bp');e=sum(np.where(t>=q,np.exp(-(t-q)*(26 if q>.02 else 150)),0) for q in(0,.011,.023));return n*e*.55
def hat(d=.08):t=tt(d);return filt(rs.randn(len(t)),8000,'hp')*np.exp(-t*60)*.3
def boom(d=3.2,g=1):
    t=tt(d);ph=2*np.pi*np.cumsum(30+70*np.exp(-t*6))/SR;x=np.sin(ph)*np.exp(-t*1.5)+filt(rs.randn(len(t)),240)*np.exp(-t*2.3)*2.4+filt(rs.randn(len(t)),2600)*np.exp(-t*11)*.6
    return np.tanh(x*1.5)*g*np.clip((d-t)/.4,0,1)
def riser(d,lo=300,hi=5000):
    n=rs.randn(int(d*SR));out=np.zeros_like(n);B=2400
    for i in range(0,len(n),B):
        k=i/len(n);f=lo*(hi/lo)**k;seg=n[max(0,i-B):i+B];y=filt(seg,[f*.7,min(f*1.4,20000)],'bp');out[i:i+B]=y[-len(n[i:i+B]):]*k**2
    return out*1.4
def roar(d,base=70,g=1,pitch=1):
    t=tt(d);f=base*pitch*(1+.5*np.exp(-((t-d*.25)/(d*.25))**2))*(1+.05*np.sin(2*np.pi*23*t)+.04*filt(rs.randn(len(t)),30)*8)
    ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(ph*k+k)/k**.6 for k in range(1,26));x=x*(1+.8*np.sin(2*np.pi*31*t))+filt(rs.randn(len(t)),1500)*3
    y=filt(x,[250*pitch,800*pitch],'bp')*1.3+filt(x,[900*pitch,2100*pitch],'bp')*.8+filt(x,200)*.6
    return np.tanh(y*.45)*np.clip(t/.06,0,1)*np.clip((d-t)/(d*.55),0,1)**1.3*g
def voice_ah(d,f0,seed,laugh=False):
    r=np.random.RandomState(seed);t=tt(d);f=f0*(1+.05*np.sin(2*np.pi*r.uniform(3,6)*t+r.rand()*6))
    rate=r.uniform(4.6,6.4)
    if laugh:f=f*(1.15-.25*((t*rate)%1))
    ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(ph*k)/k for k in range(1,22));F=r.uniform(.9,1.15)
    y=filt(x,[700*F,1000*F],'bp')+.6*filt(x,[1150*F,1600*F],'bp')+.25*filt(x,[2500,3200],'bp')
    if laugh:
        q=(t*rate)%1;e=np.clip(np.sin(np.pi*q/.55),0,1)**.7*(q<.55);y=(y+.12*filt(rs.randn(len(t)),[1200,4000],'bp'))*e
    return y*np.clip(t/.05,0,1)*np.clip((d-t)/.2,0,1)
def crowd(d,laugh,n=26,g=1):
    out=np.zeros((int(d*SR),2))
    for i in range(n):
        o=rs.uniform(0,.3);dd=d-o
        if dd<.3:continue
        v=voice_ah(dd,rs.uniform(190,430),i+(100 if laugh else 0),laugh);p=rs.uniform(-.9,.9);k=int(o*SR);v=v[:len(out)-k]
        out[k:k+len(v),0]+=v*(1-p)*.5;out[k:k+len(v),1]+=v*(1+p)*.5
    nz=filt(rs.randn(len(out)),[500,2600],'bp')*.5*np.clip(tt(d)[:len(out)]/.2,0,1)*np.clip((d-tt(d)[:len(out)])/.4,0,1)
    if not laugh:out+=nz[:,None]
    return out/n**.5*g
def put2(x,t,g=1,send=0):
    i=int(t*SR);x=x[:N-i];fx[i:i+len(x)]+=x*g;wet[i:i+len(x)]+=x*g*send
def pop(f=520,d=.14):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.2*t/d))/SR)*np.exp(-t*24)*.6
def chord(fn,ms,t,d,g,send=.25,**k):
    for i,m in enumerate(ms):put(mus,fn(m,d,**k) if k else fn(m,d),t,g,(i/(max(1,len(ms)-1))-.5)*1.1,send)

# ---------- MUSIC: "FAVELA" (slowed) by MXZI, Deno, provided by NCS. Only cut to fit, credit goes in the description ----------
TRK,_=sf.read('/home/claude/music/favela-slowed.wav')
DROP=124.0;BEATS=5.45;QUIET=98.5
trk=np.zeros((N,2))
def track(t0,t1,src,level=.15,fi=.01,fo=.03):
    """Play the track from second `src` at time t0 until t1, at an RMS of `level`."""
    x=TRK[int(src*SR):int(src*SR)+int((t1-t0)*SR)].copy();x*=level/np.sqrt((x**2).mean());n=len(x)
    a,b=int(fi*SR),int(fo*SR);x[:a]*=np.linspace(0,1,a)[:,None];x[-b:]*=np.linspace(1,0,b)[:,None]
    i=int(t0*SR);x=x[:N-i];trk[i:i+len(x)]+=x
A1=at('this')-.12;I0=at('years')+1.08
track(0,A1,DROP,.17,.002,.05)
track(at('never')-.1,I0-.02,DROP-(I0-.02-at('never')+.1),.085,.6,.02)
track(I0,T,DROP,.20,.002,.02)
put(mus,boom(1.6,.9),0,.6,0,.2)
F0,F1=at('fire')-.22,at('fire',5)-.05
for k in range(5):put(mus,taiko(1,56),F0+k*(F1-F0)/5,.55+.07*k,0,.3)
G0,G1=at('fire',5)-.05,at('eye')+.24
put(mus,riser(1.5,200,9000),G1-1.5,.34,0,.3);put(mus,boom(2.6,1),G1,.95,0,.5)
H0=at('owner')-.2;H1=I0;q=H0;gp=.62
while q<H1-.05:put(mus,taiko(1,48),q,.6+.35*(q-H0)/(H1-H0),0,.35);gp*=.93;q+=gp
put(mus,riser(2.2,120,9000),H1-2.2,.42,0,.3);put(mus,boom(3.4,1.1),I0,1.0,0,.4)

# ---------- SFX ----------
def foot(g=1):t=tt(.12);return (filt(rs.randn(len(t)),900)*np.exp(-t*45)*2+np.sin(2*np.pi*95*t)*np.exp(-t*40))*g*.5
def crack(d=.35,g=1):
    t=tt(d);x=np.zeros(len(t))
    for k in range(9):
        i=int(rs.uniform(0,.16)*SR);n=filt(rs.randn(len(t)-i),[1200,7500],'bp')*np.exp(-tt(d)[:len(t)-i]*rs.uniform(60,140));x[i:]+=n*rs.uniform(.4,1)
    return x*g
def splat(d=.6):t=tt(d);x=filt(rs.randn(len(t)),1300)*np.exp(-t*13)*2.4;b_=sum(np.where(t>q,np.sin(2*np.pi*(180+500*(t-q)*6)*(t-q))*np.exp(-np.clip(t-q,0,9)*38),0) for q in(.03,.09,.16,.22,.3));return x+b_*.5+np.sin(2*np.pi*70*t)*np.exp(-t*16)
def spark(d=.9):t=tt(d);return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*(3+i*.6)) for i,f in enumerate((740,1108,1480,2217,2960)))*.16
def flame(d):t=tt(d);n=filt(rs.randn(len(t)),[90,900],'bp')*2.2+filt(rs.randn(len(t)),[900,5000],'bp')*.5;return n*(.75+.25*filt(rs.randn(len(t)),14)*12)*env(d,.12,.35)
put(fx,crack(.5),0,.6,0,.2);put(fx,roar(1.5,62,1),.3,.40,0,.35);put2(crowd(1.9,False,g=.9),0,.13,.2)
put(fx,crack(),at('wolf')-.05,.45);put(fx,roar(.6,118,1,1.25),at('wolf',3)+.02,.34,.2,.3)
put(fx,crack(),at('lion')-.05,.45);put(fx,roar(.75,90,1,1.1),at('lion',3)+.02,.38,-.2,.3)
put(fx,roar(1.0,60,1,.95),at('drake')+.55,.36,0,.35)
def cricket(d=.35):t=tt(d);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*env(d,.02,.1)*.3
put(fx,cricket(),at('this',2)+.45,.4,.5,.2)
def tick(d=.05):t=tt(d);return np.sin(2*np.pi*2200*t)*np.exp(-t*120)*.5
for k in range(7):put(fx,tick(),at('never')+k*.25,.3,.3*(-1)**k,.2)
put2(crowd(at('nice')-at('rockboy')+.3,True,28),at('rockboy')+.05,.34,.2);put2(crowd(1.0,True,14),at('nice')+.55,.16,.2)
put(fx,foot(1.6),at('mud')+.2,.8);put(fx,splat(),at('mud')+.72,.62,.1,.15)
for k in range(4):put(fx,foot(),at('gave')-.1+k*.436,.36,.1*(-1)**k,.25)
put(fx,cricket(.5),at('warm')+.6,.12,-.6,.4)
for k in range(4):put(fx,foot(),at('final')+.05+k*.37,.35,.1*(-1)**k,.2)
put(fx,roar(.9,60,1,.95),at('final')+.6,.36,0,.35);put(fx,roar(.8,66,1),at('burn')+.35,.30,-.2,.3)
put(fx,flame(1.45),at('fire')-.2,.62,-.1,.25);put(fx,crack(.4),at('fire')+.75,.5,.2,.2)
for k,o in enumerate((0,.35,.6)):put(fx,crack(.35),G0+.15+o,.55+.1*k,.1,.35)
put(fx,spark(.8),G0+.5,.35,0,.5);put(fx,crack(.5),G1-.02,.7,0,.4);put(fx,spark(1.2),G1,.5,0,.7)
put(fx,roar(2.4,34,1,.62),at('owner')+.1,.36,0,.5)
for s_ in(-1,1):put(fx,boom(1.3,.8),at('owner')+1.25+.09*(s_>0),.5,.4*s_,.3)
put(fx,spark(1.0),at('years')+.15,.35,-.2,.6);put(fx,spark(1.3),H1,.55,0,.7)
put(fx,roar(1.9,42,1.1,.72),at('years')+1.45,.85,0,.45);put(fx,roar(1.8,84,.8,1.0),at('years')+1.48,.33,.1,.45)
put(fx,foot(1.5),at('bowed')+.6,.6,.2,.2);put(fx,roar(.6,120,.6,1.4),at('bowed')+.2,.14,.3,.2)
put(fx,foot(1.4),at('sorry')-.02,.5,0,.2);put(fx,foot(1.5),at('gave2')+.8,.55);put2(crowd(1.0,True,16),at('callback',2)+.35,.2,.2)
put(fx,spark(.6),at('callback')+1.1,.25,.2,.5);put2(crowd(T-at('loop')+.3,False,22),at('loop')-.3,.12,.2)
W2=int(.4*SR)

# reverb
rt=tt(1.9);ir=np.stack([filt(rs.randn(len(rt)),5200)*np.exp(-rt*3.4) for _ in(0,1)],1);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1);rev=np.stack([filt(rev[:,c],160,'hp') for c in(0,1)],1)*.55
v,_=sf.read('audio/voice.wav');v=np.pad(v,(0,N-len(v)))
v=v+.35*filt(v,3200,'hp')
# low octave double on the power lines
for a in('eye','years'):
    i,j=int(L[a]['t']*SR),int(L[a]['e']*SR);s=v[i:j];lo=resample_poly(s,3,2)
    # overlap-add stretch back to the original length
    W=2400;out=np.zeros(len(s)+W);hop=W//2;w=np.hanning(W)
    for k in range(0,len(s)-W,hop):
        p=int(k*1.5);g=lo[p:p+W];out[k:k+len(g)]+=g*w[:len(g)]
    v[i:j]+=out[:len(s)]*.55
    wet_v=np.stack([fftconvolve(v[i:j],ir[:,c]) for c in(0,1)],1)*.10;e=min(N,i+len(wet_v));rev[i:e]+=wet_v[:e-i]
rmsv=np.sqrt((v[np.abs(v)>.02]**2).mean());v*=.16/rmsv;v=np.tanh(v*1.6)/1.6*1.15
bed=mus*.40+rev*.55
# duck under voice
e=np.abs(v);k=int(.02*SR);e=np.convolve(e,np.ones(k)/k,'same');sm=sosfilt(butter(1,5,fs=SR,output='sos'),np.clip(e/.05,0,1));duck=1-.68*np.clip(sm,0,1)
duckt=1-.62*np.clip(sm,0,1)
mix=bed*duck[:,None]+trk*duckt[:,None]+fx*.85*(1-.3*np.clip(sm,0,1))[:,None]+v[:,None]
mix=mix[:int(round(T*30)/30*SR)];f=int(.012*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
print('voice rms',np.sqrt((v[np.abs(v)>.02]**2).mean()))
for a in L:
    i,j=int(L[a]['t']*SR),int(L[a]['e']*SR);print(a,'voice %.3f bed %.3f fx %.3f'%tuple(np.sqrt((x[i:j]**2).mean()) for x in(v,trk*duckt[:,None],fx*.85)))
mix=np.tanh(mix*1.05);sf.write('audio/mix.wav',mix,SR,subtype='PCM_24')
