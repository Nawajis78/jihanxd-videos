import sys,json,glob,soundfile as sf,sherpa_onnx
from scipy.signal import resample_poly
b='/home/claude/asr/sherpa-onnx-whisper-base.en/base.en-'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=b+'encoder.int8.onnx',decoder=b+'decoder.int8.onnx',tokens=b+'tokens.txt',num_threads=4)
d,f=sys.argv[1:3];x,r=sf.read(f'/home/claude/{d}/audio/{f}.wav');x=x if x.ndim==1 else x.mean(1)
for l in json.load(open(f'/home/claude/{d}/timing.json'))['lines']:
    s=R.create_stream();a,e=int((l['t']-.1)*r),int((l['e']+.1)*r);s.accept_waveform(16000,resample_poly(x[max(0,a):e],1,3).astype('float32'));R.decode_stream(s)
    print(d,l['id'],round(l['t'],2),round(l['e'],2),'|',s.result.text.strip(),'|',' '.join(w['w'] for w in l['words']))
