import json,re
h=open('/home/claude/work/head.py').read().replace('#MUSIC',open('/home/claude/work/music_h.py').read())
score='''
A=at;E=end
fo(1.6,11.80,60.0,.060,.8,.05);fo(11.95,T-.02,92.0,.15,.01,.9)
def jing(t0,g=.1,n=7,seed=1):
    r=np.random.RandomState(seed)
    for k in range(n):put(fx,bell(r.uniform(2600,5200),.35),t0+r.uniform(0,.45),g*r.uniform(.3,1),r.uniform(-.6,.6),.35)
put(fx,rumble(1.6,.5),0,.35,0,.4);put(fx,creak(.35,240),.33,.6,0,.5);put(mus,boom(2.2,.9),.42,.6,0,.6)
for k in range(44):put(fx,tickc(),.5+k*.33,.22 if k%2 else .32,(-1)**k*.3,.3)
for q in(.78,1.08,1.38):put(fx,pop(900,.06),q,.16,0,.3)
put(fx,groan(1.2,1),1.75,.5,0,.4)
for q in(2.35,3.15):put(fx,taiko(1,44,1.6),q,1.5,0,.5);put(fx,rumble(.5,1),q,.6,0,.4);jing(q+.06,.20,11,int(q*10))
for k in range(4):put(fx,crack(.3,.5),3.62+k*.11,.35,.3,.3)
put(fx,creak(.5,500),4.3,.25,-.3,.4);jing(4.4,.14,8,5);jing(4.86,.26,14,6);jing(5.35,.12,8,7)
put(fx,groan(2.2,1),5.4,.30,0,.5);jing(7.6,.08,5,8)
put(fx,whoosh(.25,1,500,5000),10.45,.4,0,.4);jing(10.55,.24,12,9);put(fx,creak(.3,700),10.56,.35,0,.4)
put(mus,riser(.9,200,7000),11.05,.18,0,.5)
put(mus,boom(3.0,1.2),11.97,1.0,0,.6);put(fx,roar(2.6,46,.9,.8),12.0,.55,0,.5);put(fx,clang(1.2) if 'clang' in globals() else crack(.5,1.5),11.98,.5,0,.5);jing(12.05,.25,26,10);put(fx,wind(3.0),12.0,.6,0,.4);jing(13.2,.16,14,11)
'''
open('a_.py','w').write(h+score+open('/home/claude/work/tail.py').read())
