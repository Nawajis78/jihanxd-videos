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
('hook',H,1.06,P,"Every number in the city was flying to me!",.2,'scared'),
('home',M,1.02,.93,"They're not flying, boy. They're coming home.",.3,'soft'),
('what',H,1.04,P,"Home? To me?",.25,'scared'),
('dark',M,1.06,.93,"Ten years ago, the lights died. The whole city dropped to zero.",.2),
('gave',M,1.04,.93,"One tiny boy gave us his number. Every last point.",.28,'soft'),
('you',M,1.0,.93,"That boy was you, Finn.",.55,'soft'),
('first',H,1.02,P,"So I held Pip's hand, and gave her the first hundred.",.4,'soft'),
('on',PIP,1.0,Q,"Finn? Your halo is on.",.45,'whisper'),
('back',V,1.08,1.02,"Zero! Give me back my number!",.15,'angry'),
('yours',H,1.04,P,"Yours? I gave you that.",.2),
('two',PIP,.96,Q,"Look! He's only a two!",.3,'happy'),
('fall',H,1.08,P,"But the tower ran on those numbers. And without them, it fell.",.15),
('help',KID,1.1,1.08,"Help! Somebody help us!",.15,'shout'),
('laughed',H,1.02,P,"Everyone who ever laughed at me was inside.",.35,'sad'),
('halos',PIP,1.0,Q,"Finn. Halos save people.",.5,'soft'),
('caught',H,1.0,P,"So I caught it.",.9,'epic'),
('same',H,1.06,P,"Then I gave it all back. One hundred each. The same for everyone.",.2,'soft'),
('me',V,1.08,1.06,"Even me?",.2,'cry'),
('job',H,1.08,P,"Even you. But you owe my sister a halo.",.15),
('glitter',PIP,1.08,Q,"More glitter, Vance!",.35,'happy'),
('again',H,1.02,P,"And me? I'm back to zero.",.3,'soft'),
('told',PIP,1.0,Q,"Told you. It's a halo.",.5,'soft'),
('lift',H,1.02,P,"Then the lift rang. From a floor below zero.",.7,'whisper'),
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
