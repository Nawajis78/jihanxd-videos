# Music: "Pumpkin Polka" and "Snowfall" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
PKN,_=sf.read('/home/claude/music/pumpkin.wav');SNW,_=sf.read('/home/claude/music/snowfall.wav');TRK=PKN
def pk(*a):
    global TRK
    TRK=PKN;track(*a)
def sn(*a):
    global TRK
    TRK=SNW;track(*a)
def creak(d=.5,f=420,g=1):
    t=tt(d);w=f*(1+.25*np.sin(2*np.pi*(1.2/d)*t));x=np.tanh(4*np.sin(2*np.pi*np.cumsum(w)/SR))*(.5+.5*np.sign(np.sin(2*np.pi*37*t)));return filt(x,[500,2600],'bp')*env(d,.04,.12)*.35*g
def clicks(t0,t1,rate=9,g=.10,pan=0):
    q=t0;k=0
    while q<t1:put(fx,tickc(),q,g*(1 if k%4 else 1.6),pan);k+=1;q+=1/rate
def bikebell():
    x=np.zeros(int(1.3*SR))
    for q in(0,.09,.18,.27):y=bell(2350,.9);i=int(q*SR);x[i:i+len(y)]+=y[:len(x)-i]
    return x
def clang(g=1):t=tt(1.1);return (sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*(5+i*2.4)) for i,f in enumerate((210,331,517,843,1290)))*.24+filt(rs.randn(len(t)),2400)*np.exp(-t*60)*.8)*g
def waves(d):t=tt(d);n=filt(rs.randn(len(t)),[300,2400],'bp');return n*(.35+.65*np.sin(np.pi*(t/3.4%1))**2)*env(d,.4,.4)
def rumble(d,g=1):t=tt(d);n=filt(rs.randn(len(t)),130)*4+filt(rs.randn(len(t)),500)*.5;return np.tanh(n*np.clip(t/d,0,1)**1.4*2)*np.clip((d-t)/.08,0,1)*g
def fallw(d):t=tt(d);f=np.interp(t,[0,d],[1500,260]);return np.sin(2*np.pi*np.cumsum(f)/SR+3*np.sin(2*np.pi*6*t))*env(d,.05,.1)*.35
