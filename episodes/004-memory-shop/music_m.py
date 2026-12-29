# Music: waera - harinezumi, provided by NoCopyrightSounds (ncs.io/harinezumi), only cut to fit
TRK,_=sf.read('/home/claude/music/harinezumi.wav')
INTRO,D1,CALM,D2,D3=8.0,20.42,61.4,71.5,81.7
CP=((60,63,67,72),(56,60,63,68),(58,63,67,70),(58,62,65,70));CM_=(79,77,75,74,75,72,70,72,75,77,79,82,79,77,75,74)
HUM=((67,.42),(70,.42),(72,.62),(70,.36),(67,.42),(65,.36),(67,.80))
def humv(m,d):
    f=hz(m)*(1+.006*np.sin(2*np.pi*5*tt(d)));ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(ph*k)/k**1.7 for k in range(1,9));return filt(x,900)*env(d,.07,.12)*.42
def hum(t,g=.5,n=7,v=True,p=False):
    for m,d in HUM[:n]:
        if v:put(fx,humv(m-12 if False else m-7+7-0,d+.06),t,g,.1,.6)
        if p:put(mus,piano(m+12,2.6),t,g,.1,.8);put(mus,strings(m,d+.2,2000,.08,.2),t,g*.6,-.1,.6)
        t+=d
    return t
