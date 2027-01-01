src=open('/home/claude/work/head.py').read().replace('#MUSIC',"TRK,_=sf.read('/home/claude/music/aphelion.wav')");exec(src.replace("timing.json","snd_timing.json"))
def wash(d,lo=180,hi=5200,a=.05):t=tt(d);n=filt(rs.randn(len(t)),[lo,hi],'bp')+filt(rs.randn(len(t)),[60,260],'bp')*2.4;return n*np.clip(t/a,0,1)*np.exp(-t*1.5)*np.clip((d-t)/.4,0,1)
def deep(d,f0=46,g=1):t=tt(d);f=f0*(1+.35*np.sin(np.pi*t/d))*(1+.02*np.sin(2*np.pi*5*t));ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(ph*k+k*k)/k**.75 for k in range(1,20));return np.tanh(filt(x+filt(rs.randn(len(t)),900)*1.5,1300)*.55)*env(d,.18,.9)*g
t=tt(T);sea=filt(rs.randn(len(t)),[200,1800],'bp')*(.5+.5*np.sin(2*np.pi*t/3.6)**2);put(fx,sea,0,.16,0,.2);put(fx,wind(T-.1),0,.14,0,.4)
track(0,T-.05,296,.13,.5,.6);put(mus,riser(.85,80,1800),.02,.20,0,.4)
B=.88;put(mus,boom(3.4,1.4),B,1.1,0,.6);put(fx,wash(3.2),B,1.0,.3,.5);put(fx,wash(2.2,400,7000),B+.25,.55,-.2,.5);put(fx,deep(2.3,52),B+.55,.75,-.2,.8)
put(fx,whoosh(1.5,1.3,90,1900),2.10,.95,-.3,.3);put(fx,whoosh(1.9,1.2,120,2600),3.36,.8,.3,.3);put(fx,wash(2.9,250,4200,.3),2.27,.55,.1,.3)
put(fx,wash(1.8),5.06,.5,.2,.4);put(mus,boom(2.6,1),5.76,.6,0,.6);put(fx,deep(2.4,38),5.96,.8,0,.9)
rt=tt(2.4);ir=np.stack([filt(rs.randn(len(rt)),4200)*np.exp(-rt*2.6) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));rev=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)*.6
m=(mus*.45+fx*.8+rev*.6+trk*1.0)[:int(T*SR)];m=np.tanh(m*1.1);sf.write('audio/mix.wav',m,SR)
