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
# The emotions live in emote.py. 7th value = emotion of the line, or write it inside the text like an actor's script:
#   ('mine',D,1.04,1.02,"{shock}WHAT are you DOING?! {furious}You are MY DRAGON!!",.2)      CAPS = stressed word
import emote
ph=lambda x:re.sub('[ˈˌː ]','',K.tokenizer.phonemize(x,'en-us'))
SR=48000; t=.12; out=[]; tl=[]; plain=0; last=None; same=0
for row in L:
    id,v,sp,p,tx,gap=row[:6]
    s,ws,g=emote.line(K,tx,v,sp,p,row[6] if len(row)>6 else '',ph); d=len(s)/SR
    words=[dict(w=re.sub(r'[.,]','',x).upper(),t=round(t+a,3),e=round(t+b,3),em=em,st=st) for x,a,b,st,em in ws]
    e=[float(np.sqrt((s[int(i*SR/30):int((i+1)*SR/30)]**2).mean())) for i in range(int(d*30))]
    tl.append(dict(id=id,who=v,em=ws[0][4],t=round(t,3),e=round(t+d,3),words=words,env=[round(min(1,x*5),2) for x in e]))
    k=[w[4] for w in ws]; plain+=not any(k); same=same+1 if k[0]==last else 0; last=k[-1]
    if same>=2: print('WARNING: three lines in a row with the same emotion at',id)
    out.append((t,s)); t+=d+gap*g
print('emotions used:',sorted({w['em'] for l in tl for w in l['words']}-{''}),'| lines without emotion:',plain,'of',len(L))
if plain>len(L)*.3: print('WARNING: too many lines without emotion, at most 3 in 10')
T=t+.15
mix=np.zeros(int(T*SR)+SR)
for a,s in out: mix[int(a*SR):int(a*SR)+len(s)]+=s
sf.write('audio/voice.wav',mix[:int(T*SR)],SR)
json.dump(dict(T=round(T,3),lines=tl),open('timing.json','w'))
for x in tl: print(x['id'],x['t'],x['e'])
print('T',T)
