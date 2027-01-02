# Music: "Aphelion", "Origami" and "Snowfall" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
ORI,_=sf.read('/home/claude/music/origami.wav');SNO,_=sf.read('/home/claude/music/snowfall.wav');APH,_=sf.read('/home/claude/music/aphelion.wav');TRK=ORI
def _t(X,*a):
    global TRK
    TRK=X;track(*a)
og=lambda *a:_t(ORI,*a);sn=lambda *a:_t(SNO,*a);ap=lambda *a:_t(APH,*a)
def wash(d,lo=180,hi=5200,a=.05):t=tt(d);n=filt(rs.randn(len(t)),[lo,hi],'bp')+filt(rs.randn(len(t)),[60,260],'bp')*2.4;return n*np.clip(t/a,0,1)*np.exp(-t*1.5)*np.clip((d-t)/.4,0,1)
# the roar of falling snow: deep rumble with a hiss on top; k0..k1 = how loud at the start and at the end
def snowr(d,k0=.3,k1=1.,hi=2600):t=tt(d);n=filt(rs.randn(len(t)),110)*5+filt(rs.randn(len(t)),[110,500],'bp')*1.6+filt(rs.randn(len(t)),[600,hi],'bp')*.5;return np.tanh(n*(1+.35*np.sin(2*np.pi*2.3*t+np.sin(t*3)))*.8)*(k0+(k1-k0)*np.clip(t/d,0,1)**1.5)*np.clip(t/.15,0,1)*np.clip((d-t)/.12,0,1)
# slow time: a deep glassy hum
def slow(d,f=110):t=tt(d);return sum(np.sin(2*np.pi*f*m*t+.6*np.sin(2*np.pi*.35*t+i))*a for i,(m,a) in enumerate(((1,1),(1.5,.5),(2.01,.45),(3.02,.25),(4.99,.12))))*env(d,.15,.35)*.3
# somebody's word, n times slower and deeper
VO,_=sf.read('audio/voice.wav')
def deep(i,n,w=None):
    a=int(L[i]['t']*SR);b=int((L[i]['words'][w]['e'] if w is not None else L[i]['e'])*SR);x=VO[a:b];y=resample_poly(x,int(n*10),10);return filt(y,2600)*np.clip(np.arange(len(y))/SR/.05,0,1)*np.clip((len(y)-np.arange(len(y)))/SR/.2,0,1)
