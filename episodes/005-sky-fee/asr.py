import sys,json,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m=WhisperModel('base.en',compute_type='int8')
for a in sys.argv[1:]:
    d,f=a.split(':');x,r=sf.read(f'/home/claude/{d}/audio/{f}.wav');x=x if x.ndim==1 else x.mean(1);y=resample_poly(x,1,3).astype('float32')
    print(d,f);print(' | '.join(f'{s.start:.1f} {s.text.strip()}' for s in m.transcribe(y,beam_size=5)[0]))
