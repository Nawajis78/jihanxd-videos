A=at
put(mus,boom(1.6,.8),0,.6,0,.5);sn(0,end('isa')+.25,24,.045,.05,.3)
R0=A('rule')-.2;put(mus,riser(.6,300,7000),R0-.6,.10,0,.4);sn(R0,end('shoe')+.1,116,.075,.05,.3);sn(end('shoe')+.05,T-.02,177.6,.125,.05,.5);put(mus,boom(2.4,1),end('shoe')+.1,.6,0,.6)
def knock():t=tt(.16);return (np.sin(2*np.pi*185*t)*np.exp(-t*34)+filt(rs.randn(len(t)),[300,2200],'bp')*np.exp(-t*70)*1.2)*.8
for q,g in((.18,.8),(.42,.9),(.66,1.0)):put(fx,knock(),q,g,0,.35)
put(fx,wind(T-.1),0,.12,0,.4);put(fx,whoosh(.5,1,300,3000),A('knock',3)-.2,.35,0,.4);put(fx,pop(500,.12),A('hands',2),.3,0,.2);put(fx,whoosh(.35,1,400,4000),A('isa')-.05,.3,0,.3);put(fx,pop(760,.16),A('isa',3)-.05,.4,0,.3);put(fx,bell(1760,1.2),A('isa',3),.12,0,.7)
put(fx,whoosh(.9,1,200,2600),R0,.35,0,.4)
for k in range(26):put(fx,foot(.7),R0+k*.115+.02*(k%3),.16+.05*(k%2),(-1)**k*.5,.3)
for k in range(5):put(fx,spark(.5),R0+k*.5,.05,(-1)**k*.6,.7)
put(fx,pop(330,.18),A('umb',3),.35,.1,.3);put(fx,creak(.35,620),A('umb')+.2,.12,.3,.3)
for k in range(5):put(fx,foot(1),A('shoe')-.05+k*np.pi/7,.38,(-1)**k*.2,.2)
put(fx,bell(588,2.6),end('shoe')+.35,.22,0,.9);put(fx,bell(588,2.4),end('shoe')+1.15,.18,0,.9)
