# Music: "Moonlight" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
TRK,_=sf.read('/home/claude/music/moonlight.wav')
CH,_=sf.read('/home/claude/work/chorus.wav')            # the lost people shouting "Jump!" (Kokoro voices)
def far(g=1,slow=1,lp=9000):
    x=CH if slow==1 else resample_poly(CH,int(slow*10),10);return filt(x,lp)*g
def thunder(d=2.6,g=1):
    t=tt(d);n=filt(rs.randn(len(t)),160)*3.2+filt(rs.randn(len(t)),420)*.7;e=np.clip(t/.25,0,1)*np.clip((d-t)/1.2,0,1)*(.6+.4*np.abs(filt(rs.randn(len(t)),5)*18))
    return np.tanh(n*e*1.6)*g
def click():return np.concatenate([tickc(),np.zeros(int(.03*SR)),tickc()*.7])
def clank(g=1):t=tt(.7);return (sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*(9+i*3)) for i,f in enumerate((310,517,843,1290,2110)))*.22+filt(rs.randn(len(t)),2400)*np.exp(-t*60)*.7)*g
def hum_on(d=.7,up=True):t=tt(d);f=np.interp(t,[0,d],[70,150] if up else [150,45]);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(d,.02,.3)*.6+np.sin(4*np.pi*np.cumsum(f)/SR)*env(d,.02,.3)*.25
