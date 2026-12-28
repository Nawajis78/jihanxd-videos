import json,numpy as np,soundfile as sf,re
from scipy.signal import resample_poly,butter,sosfilt
from kokoro_onnx import Kokoro
K=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
# id, voice, speed, pitch, text, gap after
H='am_adam';D='am_fenrir'
P=1.15
L=[
('hook',H,1.04,P,"In this world, every kid hatches a beast.",.08),
('wolf',H,1.06,P,"Some get a wolf.",.04),
('lion',H,1.06,P,"Some get a lion.",.04),
('drake',H,1.04,P,"And Drake got a dragon.",.22),
('this',H,.98,P,"I got... this.",.4),
('never',H,1.04,P,"I waited a whole year. It never hatched.",.12),
('rockboy',H,1.04,P,"Everyone called me Rock Boy.",.08),
('nice',D,1.02,1.04,"Nice rock, loser!",.12),
('mud',H,1.06,P,"Then he kicked it in the mud.",.35),
('gave',H,1.0,P,"But I never gave up on it.",.1),
('warm',H,1.0,P,"Every single night, I kept it warm.",.3),
('final',H,1.04,P,"Then came the final battle.",.15),
('burn',D,1.02,1.04,"Burn his rock!",.3),
('fire',H,1.02,P,"The fire hit my egg, and it opened.",.35),
('notegg',H,.98,P,"But it was never an egg.",.25),
('eye',H,.92,1.12,"It was an eye.",.45),
('owner',H,1.0,P,"And its owner had been looking for it.",.25),
('years',H,.92,1.12,"For a thousand years.",1.9),
('bowed',H,1.02,P,"Even his dragon bowed.",.12),
('sorry',D,1.1,1.1,"Please! I'm sorry!",.15),
('gave2',H,1.04,P,"So I gave him something to take care of.",.18),
('callback',H,.95,1.1,"Nice rock, loser.",.45),
('loop',H,1.04,P,"Because in this world...",.12),
]
# Emotion presets: speed x, pitch x, gap after x, blend (voice, share), tremble, breath, loudness
EMO={'':(1,1,1,None,0,0,1),
 'sad':(.84,.955,1.7,('am_michael',.35),.010,.10,.86),      # slow, low, breaking voice
 'soft':(.88,.985,1.5,('af_nicole',.30),.004,.16,.82),      # close, warm, almost a whisper
 'cry':(.80,1.0,1.9,('af_nicole',.25),.022,.18,.85),        # shaky, nearly crying
 'scared':(1.10,1.05,1.1,None,.020,.10,.95),
 'angry':(1.06,1.03,1.0,('am_onyx',.30),0,0,1.12),
 'epic':(.86,.93,1.5,('am_onyx',.35),0,.03,1.08),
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
