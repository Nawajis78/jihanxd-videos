# Music: "Pumpkin Polka", "Moonlight" and "Song Of The Forge" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
PKN,_=sf.read('/home/claude/music/pumpkin.wav');MOO,_=sf.read('/home/claude/music/moonlight.wav');FOR,_=sf.read('/home/claude/music/forge.wav');TRK=PKN
def _t(X,*a):
    global TRK
    TRK=X;track(*a)
pk=lambda *a:_t(PKN,*a)
mo=lambda *a:_t(MOO,*a)
fo=lambda *a:_t(FOR,*a)
def creak(d=.5,f=420,g=1):
    t=tt(d);w=f*(1+.25*np.sin(2*np.pi*(1.2/d)*t));x=np.tanh(4*np.sin(2*np.pi*np.cumsum(w)/SR))*(.5+.5*np.sign(np.sin(2*np.pi*37*t)));return filt(x,[500,2600],'bp')*env(d,.04,.12)*.35*g
def rumble(d,g=1):t=tt(d);n=filt(rs.randn(len(t)),130)*4+filt(rs.randn(len(t)),500)*.5;return np.tanh(n*np.clip(t/d,0,1)**1.4*2)*np.clip((d-t)/.08,0,1)*g
# one new floor: wood pops out, a deep thump, and a few loose boards
def bump(t0,g=1,send=.25,pan=0,hi=1):
    put(fx,rumble(.16,.7),t0-.06,.30*g,pan,send)
    t=tt(.34);put(fx,np.sin(2*np.pi*np.cumsum(190+260*np.clip(t/.2,0,1))/SR)*np.exp(-t*13)*.8,t0,.34*g*hi,pan,send)
    put(fx,taiko(1,58,.8),t0+.20,.95*g,pan,send);put(fx,crack(.3,.9),t0+.19,.34*g,pan,send)
    for k,q in enumerate((.30,.37,.47)):put(fx,foot(.8-.2*k),t0+q,.42*g,pan+(-1)**k*.3,send)
# a floor goes away
def sink(t0,g=1,pan=0):
    t=tt(.3);put(fx,np.sin(2*np.pi*np.cumsum(520-360*t/.3)/SR)*env(.3,.01,.12)*.5,t0,.42*g,pan,.3);put(fx,foot(1.4),t0+.24,.7*g,pan,.3)
def mega(t0,d):put(fx,filt(rs.randn(int(d*SR)),[1200,3200],'bp')*env(d,.02,.05),t0,.02,0,.2)
