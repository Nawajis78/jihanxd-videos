# Music: "Origami", "Moonlight" and "Aphelion" by Scott Buckley, CC BY 4.0 (www.scottbuckley.com.au), only cut to fit
ORI,_=sf.read('/home/claude/music/origami.wav');MOO,_=sf.read('/home/claude/music/moonlight.wav');APH,_=sf.read('/home/claude/music/aphelion.wav');TRK=ORI
def _t(X,*a):
    global TRK
    TRK=X;track(*a)
og=lambda *a:_t(ORI,*a);mo=lambda *a:_t(MOO,*a);ap=lambda *a:_t(APH,*a)
def wash(d,lo=180,hi=5200,a=.05):t=tt(d);n=filt(rs.randn(len(t)),[lo,hi],'bp')+filt(rs.randn(len(t)),[60,260],'bp')*2.4;return n*np.clip(t/a,0,1)*np.exp(-t*1.5)*np.clip((d-t)/.4,0,1)
# the call of the sea monster: a deep warm horn, like a ship that is alive
def horn(d=1.2,f0=62,g=1,h=22):
    t=tt(d);f=f0*(1+.16*np.sin(np.pi*np.clip(t/d,0,1))**1.2)*(1+.008*np.sin(2*np.pi*5*t));ph=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(ph*k+k*k)/k**.82 for k in range(1,h));y=filt(x,[90,420],'bp')*1.1+filt(x,[500,900],'bp')*.55+filt(x,120)*.9+.25*np.sin(ph*.5)
    return np.tanh(y*.55)*np.clip(t/.07,0,1)*np.clip((d-t)/(d*.45),0,1)**1.2*g
def whis(d=.5,f=2350,g=1):
    t=tt(d);w=f*(1+.035*np.sin(2*np.pi*27*t))*(1+.05*np.clip(t/.06,0,1)-.05);x=np.sin(2*np.pi*np.cumsum(w)/SR)+.25*np.sin(4*np.pi*np.cumsum(w)/SR)+.10*filt(rs.randn(len(t)),[2000,5000],'bp');return x*np.clip(t/.02,0,1)*np.clip((d-t)/.08,0,1)*g*.5
def fogh(d=1.0,f=233):t=tt(d);return np.tanh(filt(saw(f,d,10)+saw(f*1.26,d,10),1500)*.7)*env(d,.05,.15)*.4
def creak(d=.5,f=420,g=1):
    t=tt(d);w=f*(1+.25*np.sin(2*np.pi*(1.2/d)*t));x=np.tanh(4*np.sin(2*np.pi*np.cumsum(w)/SR))*(.5+.5*np.sign(np.sin(2*np.pi*37*t)));return filt(x,[500,2600],'bp')*env(d,.04,.12)*.35*g
