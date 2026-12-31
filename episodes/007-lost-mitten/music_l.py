# Music: "Origami" and "I Walk With Ghosts" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
ORI,_=sf.read('/home/claude/music/origami.wav');GHO,_=sf.read('/home/claude/music/ghosts.wav');TRK=ORI
def oi(*a):
    global TRK
    TRK=ORI;track(*a)
def gh(*a):
    global TRK
    TRK=GHO;track(*a)
def creak(d=.5,f=420,g=1):
    t=tt(d);w=f*(1+.25*np.sin(2*np.pi*(1.2/d)*t));x=np.tanh(4*np.sin(2*np.pi*np.cumsum(w)/SR))*(.5+.5*np.sign(np.sin(2*np.pi*37*t)));return filt(x,[500,2600],'bp')*env(d,.04,.12)*.35*g
def knock(f=185,g=1):t=tt(.16);return (np.sin(2*np.pi*f*t)*np.exp(-t*34)+filt(rs.randn(len(t)),[300,2200],'bp')*np.exp(-t*70)*1.2)*.8*g
def crunch(g=1):t=tt(.17);n=filt(rs.randn(len(t)),[700,5200],'bp');return n*np.clip(filt(np.abs(rs.randn(len(t))),90)*2.6-1.1,0,2)*np.exp(-t*16)*np.clip(t/.01,0,1)*2.2*g
def pat(g=1):t=tt(.10);return (filt(rs.randn(len(t)),1400)*np.exp(-t*50)*1.4+np.sin(2*np.pi*150*t)*np.exp(-t*45)*.5)*g
def whistle(d=1.0):t=tt(d);f=np.interp(t,[0,d*.4,d],[900,2100,2250]);x=np.sin(2*np.pi*np.cumsum(f)/SR+.8*np.sin(2*np.pi*22*t));return (x*.5+filt(rs.randn(len(t)),[1500,5000],'bp')*.7)*env(d,.25,.15)*.4
def steps(t0,t1,rate,g=.3,fn=crunch):
    q=t0;k=0
    while q<t1:put(fx,fn(),q,g*(1 if k%2 else .85),(-1)**k*.18,.15);q+=1/rate;k+=1
