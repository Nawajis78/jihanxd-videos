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
# ---------- soft piano and strings for the emotional scenes (our own) ----------
def pno(t0,t1,g=.5,prog=((57,60,64,69),(53,57,60,65),(48,55,60,64),(55,59,62,67)),beat=.44,mel=True,st=.13,seed=2):
    r=np.random.RandomState(seed);t=t0;k=0;bar=beat*8;M=(76,74,72,71,72,69,67,69,72,74,76,79,76,74,72,71)
    while t<t1-.15:
        c=prog[(k//8)%len(prog)];j=k%8
        if j==0:
            d=min(bar,t1-t);put(mus,piano(c[0]-12,min(3.4,d+.6)),t,g*.8,-.2,.5)
            for a in c[1:]:put(mus,strings(a,d+.1,1500,.5,.5),t,st*g*2,0,.6)
        n=c[(0,1,2,3,2,1,2,1)[j]];put(mus,piano(n,1.9),t+r.uniform(0,.012),g*(.42+.12*r.rand()),-.25+.1*j,.6)
        if mel and j in(0,3,6):put(mus,piano(M[(k//3)%16],2.4),t,g*(.75+.15*r.rand()),.15,.8)
        k+=1;t+=beat
def heart(t0,t1,p=.8,g=.6):
    q=t0
    while q<t1-.3:put(mus,kick(.9,42,.28),q,g);put(mus,kick(.6,42,.28),q+.2,g*.8);q+=p
def wind(d):n=filt(rs.randn(int(d*SR)),[250,900],'bp');t=tt(d);return n*(.6+.4*np.sin(2*np.pi*.23*t+1))*env(d,.6,.6)
def sob(d=.5,f=330,s=1):return voice_ah(d,f,s)*np.interp(tt(d),[0,.1,.2,.3,d],[0,1,.35,.8,0])
def tickc():t=tt(.06);return np.sin(2*np.pi*1900*t)*np.exp(-t*110)*.5
at=lambda i,w=0:L[i]['words'][w]['t'];end=lambda i:L[i]['e']
track(0,at('how')-.18,DROP,.15,.002,.12);put(mus,boom(1.4,.8),0,.5,0,.2)
pno(at('how')-.1,at('mine')-.2,.50,seed=2)
S0=at('stop')-.2;track(at('mine')-.14,S0,BEATS,.14,.005,.02);put(mus,boom(1.4,.9),at('mine')-.12,.6,0,.2)
put(mus,boom(2.2,1),at('stole',5),.8,0,.4);put(mus,riser(1.8,200,9000),S0-1.8,.4,0,.3);put(mus,boom(2.8,1.1),S0,1.0,0,.5)
heart(S0+.5,at('warm')-.3,.8,.45)
pno(at('warm')-.3,at('traitor')-.1,.52,prog=((53,57,60,65),(55,59,62,67),(57,60,64,69),(48,55,60,64)),beat=.42,seed=4)
pno(at('never')-.1,at('sorry')-.1,.46,beat=.5,seed=6)
pno(at('sorry')+.0,at('nice')-.15,.36,beat=.44,mel=False,seed=7)
track(at('nice')-.12,at('msg')-.22,DROP,.15,.004,.04)
pno(at('msg')-.2,at('end')-.5,.60,prog=((53,57,60,65),(55,59,62,67),(48,55,60,64),(57,60,64,69)),beat=.40,st=.22,seed=8)
E0=at('end',4)+.02;track(at('end')-.4,E0-.05,DROP-(E0-.05-at('end')+.4),.05,.3,.02);put(mus,boom(2.2,1.1),E0,1.0,0,.4);track(E0+.12,T-.4,DROP,.17,.004,.02)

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
put(fx,spark(1.0),.05,.4,0,.6);put(fx,roar(1.6,34,1,.62),at('hook',5),.26,0,.5)
put(fx,roar(1.2,30,1,.5),at('heard')-.05,.12,0,.6);put(fx,wind(3),at('heard',3)-.1,.16,0,.4)
for k in range(4):put(fx,sob(.42,290+12*k,6+k),at('heard',3)+.2+k*.6,.09,0,.45)
put(fx,sob(.45,300,3),end('nana')+.05,.15,0,.4)
put(fx,wind(at('mine')-at('snow')+.1),at('snow')-.25,.22,0,.3)
for k in range(4):put(fx,foot(),at('snow')-.2+k*.42,.28,-.2,.2)
put(fx,spark(.9),at('snow',6),.26,0,.6)
put(fx,roar(.8,66,1),at('mine')+.9,.30,.2,.3);put(fx,roar(1.0,70,1),at('stole')+.1,.3,.3,.3)
for k in range(5):put(fx,foot(1.4),at('stole')+k*.2,.4,.3,.2)
put(fx,roar(2.4,36,1.1,.62),at('stole',5)+.05,.55,0,.5);put(fx,roar(1.8,32,1,.55),at('fall')+.2,.36,0,.5)
put2(crowd(3.2,False,28,1.1),at('fall'),.24,.25)
for k in range(12):put(fx,foot(1.2),at('ran')+k*.14,.34,.4*(-1)**k,.15)
put(fx,wind(3.4),S0+.2,.12,0,.4);put(fx,spark(1.2),at('warm')-.1,.28,0,.7);put(fx,roar(1.6,30,1,.5),at('warm')-.05,.10,0,.6)
for k in range(4):put(fx,foot(1.5),at('dragon')-.05+k*.36,.4,.3,.2)
put(fx,spark(1.0),at('dragon',10),.3,0,.6);put(fx,roar(.6,120,.6,1.4),at('dragon',7),.10,.3,.2)
put(fx,wind(3.4),at('never')-.2,.24,0,.3);put(fx,roar(1.0,140,.5,1.5),at('never')+1.3,.10,.3,.4)
for k in range(5):put(fx,foot(),at('never')+k*.5,.26,-.3,.2)
put(fx,foot(1.5),at('sorry')-.05,.5,0,.2);put(fx,sob(.4,240,11),end('sorry')-.02,.12,0,.3)
put(fx,foot(1.3),at('gift',10),.4,0,.2);put2(crowd(1.0,True,14),at('nice',2)+.1,.16,.2)
put(fx,flame(2.6),at('nmsg')-.2,.10,-.5,.2);put(fx,spark(1.0),at('nmsg')-.35,.3,0,.7);put(fx,sob(.4,300,12),end('nmsg')+.1,.12,0,.4)
put(fx,wind(2.2),at('end')-.4,.2,0,.3);put(fx,crack(.4),at('end',4)+.02,.7,0,.4);put(fx,crack(.3),at('end',4)+.38,.5,.1,.4)
W2=int(.4*SR)

# reverb
rt=tt(1.9);ir=np.stack([filt(rs.randn(len(rt)),5200)*np.exp(-rt*3.4) for _ in(0,1)],1);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1);rev=np.stack([filt(rev[:,c],160,'hp') for c in(0,1)],1)*.55
v,_=sf.read('audio/voice.wav');v=np.pad(v,(0,N-len(v)))
v=v+.35*filt(v,3200,'hp')
# low octave double on the power lines
for a in():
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
