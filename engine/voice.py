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
('hook',H,1.05,P,"In this world, every kid hatches a beast.",.08),
('mine',H,1.02,P,"This is how mine broke my heart.",.3,'soft'),
('lost',H,1.02,P,"I had no parents. Just my grandma, and one egg.",.2,'soft'),
('keep',NANA,.98,.96,"Keep him warm, Milo. He only needs someone to love him.",.35,'soft'),
('year',H,1.04,P,"So I did. For a whole year. But he never hatched.",.15),
('rock',D,1.04,1.02,"That's not an egg. That's a rock!",.08,'happy'),
('boy1',KID1,1.12,1.10,"Rock Boy!",.02,'happy'),
('boy2',KID2,1.12,1.06,"Rock Boy!",.1,'happy'),
('luna',LU,1.06,1.05,"Stop it! He's trying!",.25,'angry'),
('sick',H,1.0,P,"Then Grandma got sick. Every night, she asked me the same thing.",.25,'sad'),
('ask',NANA,.92,.94,"Did he hatch yet, my boy?",.4,'whisper'),
('lie',H,1.0,P,"Almost, Grandma. Almost.",.6,'cry'),
('gone',H,1.0,P,"By winter, her bed was empty.",.55,'sad'),
('left',H,1.02,P,"That egg was all I had left of her.",.35,'sad'),
('final',H,1.08,P,"And at the beast battle, Drake wanted it gone.",.12),
('burn',D,1.02,1.0,"Burn it!",.15,'shout'),
('no',H,1.08,P,"No! Please! It's all I have!",.2,'shout'),
('jump',H,1.06,P,"I jumped in front of the fire.",.6),
('moved',H,.98,P,"And in my arms, something moved.",.5,'whisper'),
('eye',H,.95,P,"It was never an egg. It was an eye.",.9,'soft'),
('sky',H,1.04,P,"Then the sky opened. And something huge looked down at me.",.7,'scared'),
('milo',G,.80,.76,"Milo.",.7,'epic'),
('name',H,1.0,P,"It knew my name.",.9,'whisper'),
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
