# gen.py seed [ids...] : one take of every line -> takes/ID_SEED.wav
import torch,sys,os,time,soundfile as sf
from chatterbox.tts import ChatterboxTTS
from act import A
torch.set_num_threads(2);seed=int(sys.argv[1]);ids=sys.argv[2:];m=ChatterboxTTS.from_pretrained("cpu");os.makedirs('takes',exist_ok=True);cur=None
for a in sorted([a for a in A if not ids or a[0] in ids],key=lambda a:a[1]):
    f=f'takes/{a[0]}_{seed}.wav'
    if os.path.exists(f):continue
    if cur!=a[1]:m.prepare_conditionals(f'refs/ref_{a[1]}.wav',exaggeration=.6);cur=a[1]
    torch.manual_seed(seed);w=m.generate(a[2],exaggeration=a[3],cfg_weight=a[4],temperature=.75).squeeze().numpy();sf.write(f,w,m.sr);print(a[0],round(len(w)/m.sr,2),flush=True)
print('GENDONE',flush=True)
