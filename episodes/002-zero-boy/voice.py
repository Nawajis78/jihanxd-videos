import json,numpy as np,soundfile as sf,re
from scipy.signal import resample_poly,butter,sosfilt
from kokoro_onnx import Kokoro
K=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
# id, voice, speed, pitch, text, gap after, emotion
# One fixed voice per character: (Kokoro voice, base pitch)
H='am_adam';P=1.15            # Finn (hero, narrator)
PIP='af_sky';Q=1.17           # Pip, his little sister
V='bm_fable'                  # Vance, number 9,999
M='bm_lewis'                  # Old Moss, the lift man
LADY='bf_isabella';KID='am_puck'
L=[
('hook',H,1.05,P,"In this world, the number above your head decides everything.",.2),
('mine',H,1.0,P,"Mine says zero.",.4,'sad'),
('live',H,1.05,P,"High numbers live in the sky. Zeros live in the dark.",.2),
('pip',H,1.02,P,"But I had Pip. My little sister.",.2,'soft'),
('halo',PIP,1.0,Q,"That's not a zero, Finn. It's a halo!",.3,'happy'),
('made',H,1.04,P,"So she made me a real one. Out of paper.",.3,'soft'),
('see',PIP,1.0,Q,"So you never forget.",.35,'soft'),
('sick',H,1.02,P,"Then Pip got sick. And her number started falling.",.25,'sad'),
('fade',H,1.06,P,"At zero, people fade away. Nobody knew why I never did.",.22),
('ten',H,1.05,P,"Ten points would save her. Down here, nobody had ten.",.22),
('beg',H,1.08,P,"So I climbed to the very top, and I begged.",.15),
('please',H,1.06,P,"Please! She only needs ten points!",.18,'cry'),
('lady',LADY,1.1,1.05,"Look, everyone! A zero!",.06,'happy'),
('kneel',V,1.05,1.02,"Ten points? For a nobody? Then kneel.",.3),
('knelt',H,1.0,P,"I knelt.",.3,'sad'),
('hat',V,1.02,1.02,"Cute hat.",.6,'happy'),
('week',H,1.02,P,"She worked on that for a week.",.3,'cry'),
('out',V,1.05,1.0,"Now throw him out!",.25,'shout'),
('one',H,1.02,P,"When I got home, Pip was at one.",.3,'sad'),
('okay',PIP,1.0,Q,"It's okay, Finn. Zeros are halos. Remember?",.45,'whisper'),
('no',H,1.06,P,"No! Take mine! Take everything I have!",.5,'cry'),
('moved',H,1.0,P,"And above my head, the zero moved.",.5,'whisper'),
('where',V,1.12,1.05,"My number! Where is it going?",.2,'scared'),
('fly',H,1.0,P,"Every number in the city was flying to me.",.7,'epic'),
]
# Emotion presets: speed x, pitch x, gap after x, blend (voice, share), tremble, breath, loudness
EMO={'':(1,1,1,None,0,0,1),
 'sad':(.84,.955,1.7,('am_michael',.35),.010,.10,.86),      # slow, low, breaking voice
 'soft':(.88,.985,1.5,('af_nicole',.30),.004,.16,.82),      # close, warm, almost a whisper
 'cry':(.80,1.0,1.9,('af_nicole',.25),.022,.18,.85),        # shaky, nearly crying
 'scared':(1.10,1.05,1.1,None,.020,.10,.95),
 'angry':(1.06,1.03,1.0,('am_onyx',.30),0,0,1.12),
 'epic':(.86,.93,1.5,('am_onyx',.35),0,.03,1.08),
 'shout':(1.0,1.07,1.1,('am_fenrir',.25),.004,.06,1.25),
 'whisper':(.86,.99,1.5,('af_nicole',.45),.006,.22,.80),
 'happy':(1.05,1.05,1.0,('am_puck',.35),0,0,1.0)}
def voice_of(v,b):
    a=K.get_voice_style(v)
    return a if not b else a*(1-b[1])+K.get_voice_style(b[0])*b[1]
SR=48000; t=.12; out=[]; tl=[]
for row in L:
    id,v,sp,p,tx,gap=row[:6]; em=EMO[row[6] if len(row)>6 else '']; sp*=em[0]; p*=em[1]; gap*=em[2]
    s,r=K.create(tx,voice=voice_of(v,em[3]),speed=sp,lang='en-gb' if v[0]=='b' else 'en-us')
    a=np.abs(s); w=int(.01*r); env=np.array([a[i:i+w].max() for i in range(0,len(a)-w,w)]); idx=np.where(env>.02*env.max()+.004)[0]
    s=s[max(0,idx[0]*w-int(.02*r)):min(len(s),(idx[-1]+2)*w+int(.05*r))]
    s=resample_poly(s,int(SR/100),int(r*p/100))
    s=sosfilt(butter(2,70,'hp',fs=SR,output='sos'),s); s=s/np.sqrt((s[np.abs(s)>.02]**2).mean())*.14*em[6]
    if em[4]:
        q=np.arange(len(s)); s=np.interp(q+em[4]*SR/(2*np.pi*5.6)*np.sin(2*np.pi*5.6*q/SR),q,s)*(1-6*em[4]*(.5+.5*np.sin(2*np.pi*6.3*q/SR)))
    if em[5]:
        e=np.convolve(np.abs(s),np.ones(960)/960,'same'); s=s+sosfilt(butter(2,[1800,7500],'bp',fs=SR,output='sos'),np.random.RandomState(1).randn(len(s)))*e*em[5]
    ws=tx.split(); cost=[]
    for x in ws:
        n=len(re.sub('[ˈˌː ]','',K.tokenizer.phonemize(re.sub(r'[^\w\']','',x),'en-us')))+.8
        cost.append(n+(2.2 if x[-1] in ',.!?' and x is not ws[-1] else 0))
    c=np.cumsum([0]+cost)/sum(cost); d=len(s)/SR
    words=[dict(w=re.sub(r'[.,]','',x).upper(),t=round(t+c[i]*d,3),e=round(t+c[i+1]*d,3)) for i,x in enumerate(ws)]
    # mouth envelope 30fps
    e=[float(np.sqrt((s[int(i*SR/30):int((i+1)*SR/30)]**2).mean())) for i in range(int(d*30))]
    tl.append(dict(id=id,who=v,t=round(t,3),e=round(t+d,3),words=words,env=[round(min(1,x*5),2) for x in e]))
    out.append((t,s)); t+=d+gap
T=t+.15
mix=np.zeros(int(T*SR)+SR)
for a,s in out: mix[int(a*SR):int(a*SR)+len(s)]+=s
sf.write('audio/voice.wav',mix[:int(T*SR)],SR)
json.dump(dict(T=round(T,3),lines=tl),open('timing.json','w'))
for x in tl: print(x['id'],x['t'],x['e'])
print('T',T)
