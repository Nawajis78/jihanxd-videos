import json,numpy as np,soundfile as sf,re
from scipy.signal import resample_poly,butter,sosfilt
from kokoro_onnx import Kokoro
K=Kokoro('/home/claude/tts/kokoro-v1.0.onnx','/home/claude/tts/voices-v1.0.bin')
# id, voice, speed, pitch, text, gap after
H='am_adam';D='am_fenrir'
P=1.15
# One fixed voice per character: (Kokoro voice, base pitch)
G='bm_george'; NANA='bf_emma'; LU='af_heart'; KID1='am_puck'; KID2='af_jessica'
L=[
('hook',H,1.04,P,"My egg was a giant's eye. And he knew my name.",.3),
('how',H,1.02,P,"How do you know me?",.3,'scared'),
('heard',G,1.16,.78,"I heard you. Every night, when you cried.",.4,'soft'),
('nana',H,1.02,P,"Then you heard her too. My grandma.",.35,'cry'),
('snow',G,1.16,.78,"She found me in the snow. She said, someone will love you.",.4,'soft'),
('mine',D,1.06,1.02,"Out of my way, Rock Boy! That power is mine!",.15,'angry'),
('stole',H,1.08,P,"Drake ripped out the eye, and the giant went blind.",.15),
('fall',H,1.06,P,"He was falling. Right onto the whole school.",.12,'scared'),
('run',LU,1.08,1.05,"Milo! Run!",.15,'shout'),
('ran',H,1.04,P,"Everyone ran away. I ran to him.",.25),
('here',H,1.04,P,"I'm here! Follow my voice! I won't leave you!",.4,'shout'),
('stop',H,1.1,P,"His hand stopped, one inch above me.",.45,'whisper'),
('warm',G,1.05,.78,"Warm hands. It is you.",.55,'soft'),
('dragon',H,1.02,P,"Then Drake's own dragon took the eye, and brought it back to me.",.2),
('traitor',D,1.08,1.05,"What are you doing? You're my dragon!",.2,'scared'),
('never',H,1.0,P,"But in all those years, Drake never once hugged him.",.35,'sad'),
('sorry',D,1.08,1.10,"Please don't crush me! I'm sorry!",.2,'cry'),
('gift',H,1.1,P,"I won't. But you have to keep this warm. For a whole year.",.2,'soft'),
('nice',LU,1.02,1.05,"Nice rock, Drake.",.35,'happy'),
('msg',G,1.12,.78,"Milo. She left you one message.",.5,'soft'),
('nmsg',NANA,1.02,.95,"I knew he would hatch, my boy. I am so proud of you.",.6,'whisper'),
('end',H,1.12,P,"That night, Drake's rock moved.",.6,'whisper'),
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
