A=at
# ---------------- music
put(mus,boom(1.8,.8),0,.55,0,.5)
oi(A('rule')-.16,A('clos')-.10,20.0,.090,.02,.25)
oi(A('clos')-.10,A('talk')+1.05,72.0,.050,.05,.10)
gh(A('but')-.15,A('foll')-.10,4.0,.052,.6,.5)
gh(A('foll')-.12,A('two')-.05,46.0,.060,.5,.12)
gh(A('pair')-.35,A('fight')-.12,186.0,.066,.7,.12)
gh(A('fight')-.12,A('tell')-.2,262.0,.056,.10,.8)
gh(A('tell')-.2,end('much')+.10,272.0,.046,.8,.25)
U=end('walk')+.14
put(mus,riser(1.0,200,5000),U-1.0,.07,0,.5);put(mus,boom(2.6,1),U,.45,0,.6)
gh(U,A('clos2')-.30,360.0,.125,.03,1.0)
gh(A('clos2')+.9,A('so')-.10,272.0,.050,.6,.4)
Q=A('so')-.12
gh(Q,T-.02,435.0,.115,.25,.9)
# ---------------- the knock
for q,g in((.18,.8),(.42,.9),(.66,1.0)):put(fx,knock(),q,g,0,.35)
put(fx,wind(T-.1),0,.10,0,.4);put(fx,whoosh(.5,1,300,3000),A('knock',3)-.2,.35,0,.4);put(fx,pop(500,.12),A('hands',2),.3,0,.2);put(fx,whoosh(.35,1,400,4000),A('isa')-.05,.3,0,.3);put(fx,pop(760,.16),A('isa',3)-.05,.4,0,.3);put(fx,bell(1760,1.2),A('isa',3),.10,0,.7)
# ---------------- jokes
R0=A('rule')-.2;put(fx,whoosh(.9,1,200,2600),R0,.35,0,.4)
for k in range(24):put(fx,foot(.7),R0+k*.13+.02*(k%3),.17+.05*(k%2),(-1)**k*.5,.3)
for k in range(4):put(fx,bell(2350,.3),R0+.6+k*.16,.05,.4,.4)
put(fx,pop(330,.18),A('hat',2)-.05,.35,.1,.3);put(fx,pop(420,.18),A('hat',3)+.05,.3,-.1,.3);put(fx,creak(.35,620),A('hat')+.1,.10,.3,.3)
put(fx,whistle(1.5),A('tea')-.1,.26,.15,.4);steps(A('tea')-.05,end('tea'),5.6,.35,foot)
steps(A('shoe')-.1,end('shoe')+.1,5.4,.42,foot);steps(A('shoe'),end('shoe'),2.1,.25)
# ---------------- closet
for q in(.25,.62,1.0):put(fx,knock(150,1.1),A('clos',1)+q-.02,.85,.1,.35)
put(fx,creak(.4,300),A('clos',1)+1.05,.25,.2,.3);q=A('talk')-.10;d=(A('but')-.14)-q;put(fx,knock(140,1.3),q+.80*d,1.0,0,.4);put(mus,boom(1.2,.6),q+.80*d,.35,0,.3)
# ---------------- the mitten
steps(A('but')-.1,A('but',12),3.9,.20,pat);put(fx,down(.4),A('but',15),.18,0,.3);put(fx,foot(1.3),A('but',15)+.33,.6,0,.3);put(fx,crunch(1),A('but',15)+.34,.3,0,.2)
put(fx,whoosh(.7,.7,250,1600),A('kind')+.05,.25,0,.3);put(fx,spark(1.0),end('kind')-.1,.09,0,.7)
put(fx,pop(520,.12),A('thumb',7)-.05,.25,-.4,.3);put(fx,pop(620,.12),A('thumb',12)-.05,.25,.4,.3);put(fx,voice_ah(.7,170,3)*.5,A('thumb',13)-.05,.08,0,.3)
steps(A('yarn')-.1,end('yarn')+.1,3.8,.18,pat);put(fx,creak(1.4,900,.5),A('yarn',3),.10,.2,.4);put(fx,sob(.4,520,3),end('last')+.02,.05,0,.4)
# ---------------- the two doors
put(fx,creak(.3,820),A('foll',3),.20,.3,.3);steps(A('foll')-.1,A('rosa')-.2,2.1,.42)
put(fx,knock(170,1),A('rosa')-.16,.6,0,.35);put(fx,creak(.8,330),A('rosa')+.05,.38,-.1,.35);put(fx,clicks_(A('notm')) ,A('notm')-.05,.0) if 'clicks_' in globals() else None
put(fx,sob(.4,470,4),end('stare')+.02,.05,0,.4);put(fx,whoosh(.8,.8,250,2400),A('sec')-.1,.25,.2,.4);steps(A('sec',6),A('fern')-.2,2.1,.38)
put(fx,creak(.7,390),A('fern')-.35,.34,.1,.35)
steps(A('home')-.1,A('home',4),1.7,.36)
put(mus,boom(2.4,.9),A('two',2)+.10,.55,0,.6);put(fx,bell(880,2.2),A('two',2)+.12,.14,0,.8);heart(A('two',2)+.75,A('pair')-.2,.62,.28)
steps(A('way')-.1,A('way',8),3.9,.16,pat);put(fx,whoosh(1.4,1,200,2600),A('way',8)-.1,.3,0,.5)
# ---------------- forty winters ago
put(fx,whoosh(.6,1,400,5000),A('sis')-.35,.35,0,.5);put2(crowd(1.3,True,4,.3),A('sis')-.05,.22,.5);steps(A('sis'),A('sis',4),3.8,.22)
put(fx,wind(A('steps')-A('fight')),A('fight')-.1,.34,0,.5);put(mus,boom(1.8,.9),A('fight')-.12,.55,0,.5)
put(fx,whoosh(.5,1.2,250,3200),A('threw')+.10,.5,0,.3);put(fx,crunch(1.4),A('threw')+1.05,.5,0,.3);steps(A('threw',8),end('threw')+.3,2.0,.34)
put(fx,bell(588,2.8),A('steps')-.05,.20,0,.9);put(fx,bell(588,2.6),A('steps')+.95,.16,0,.9)
# ---------------- the truth
put(fx,sob(.45,470,5),end('much')+.35,.08,0,.5);put(fx,sob(.4,470,7),end('walk')-.02,.07,0,.4)
q=U+.1
while q<A('open')-.3:put(fx,crunch(1),q,.40,-.1,.2);put(fx,knock(420,.5),q+.16,.22,.15,.2);q+=.68
put(fx,creak(.5,360),A('open',4)-.1,.22,.2,.4)
steps(end('open')+.15,A('late')-.4,2.6,.34)
put(fx,sob(.4,560,8),end('late')+.0,.06,.2,.4);put(fx,sob(.4,470,9),end('slip')+.02,.06,-.2,.4)
put(fx,spark(2.0),end('slip')+.25,.14,0,.9);steps(end('slip')+.25,A('clos2')-.5,4.4,.14,pat)
# ---------------- the cap
for q in(.25,.45):d=(A('clos2',4)-.12)-(A('clos2')-.20);put(fx,knock(150,1.1),A('clos2')-.22+q*d,.8,.1,.4)
C0=A('clos2',4)-.12;put(fx,creak(.7,300),C0-.02,.45,0,.35)
for k,q in enumerate((.32,.62,.92,1.2)):put(fx,foot(.8),C0+q,.35-.05*k,0,.3)
put(fx,sob(.4,520,11),end('max',)+.02,.06,0,.4);put(fx,sob(.4,520,12),A('month')-.35,.06,0,.4)
steps(Q,A('kick')-.45,2.2,.42)
put(fx,pop(420,.16),A('kick',2),.3,.2,.3)
for k in range(4):put(fx,knock(230,.7),A('kick',3)+.02+k*.17,.35,.2,.3)
put2(crowd(1.0,True,3,.35),A('told')-.35,.22,.4);put(fx,pop(560,.16),A('told')-.25,.35,.2,.3)
steps(A('told',3),T-.6,2.0,.30)
put(fx,bell(588,3.0),end('told')-.1,.22,0,.95)
