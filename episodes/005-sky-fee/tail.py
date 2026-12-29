# reverb
rt=tt(1.9);ir=np.stack([filt(rs.randn(len(rt)),5200)*np.exp(-rt*3.4) for _ in(0,1)],1);ir[:int(.012*SR)]=0;ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1);rev=np.stack([filt(rev[:,c],160,'hp') for c in(0,1)],1)*.55
v,_=sf.read('audio/voice.wav');v=np.pad(v,(0,N-len(v)))
v=v+.35*filt(v,3200,'hp')
# low octave double on the power lines
for a in():
    i,j=int(L[a]['t']*SR),int(L[a]['e']*SR);s=v[i:j];lo=resample_poly(s,3,2)
    # overlap-add stretch back to the original length
    W=2400;out=np.zeros(len(s)+W);hop=W//2;w=np.hanning(W)
    for k in range(0,len(s)-W,hop):
        p=int(k*1.5);g=lo[p:p+W];out[k:k+len(g)]+=g*w[:len(g)]
    v[i:j]+=out[:len(s)]*.55
    wet_v=np.stack([fftconvolve(v[i:j],ir[:,c]) for c in(0,1)],1)*.10;e=min(N,i+len(wet_v));rev[i:e]+=wet_v[:e-i]
rmsv=np.sqrt((v[np.abs(v)>.02]**2).mean());v*=.16/rmsv;v=np.tanh(v*1.6)/1.6*1.15
bed=mus*.40+rev*.55
# duck under voice
e=np.abs(v);k=int(.02*SR);e=np.convolve(e,np.ones(k)/k,'same');sm=sosfilt(butter(1,5,fs=SR,output='sos'),np.clip(e/.05,0,1));duck=1-.68*np.clip(sm,0,1)
duckt=1-.62*np.clip(sm,0,1)
mix=bed*duck[:,None]+trk*duckt[:,None]+fx*.85*(1-.62*np.clip(sm,0,1))[:,None]+v[:,None]
mix=mix[:int(round(T*30)/30*SR)];f=int(.012*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
print('voice rms',np.sqrt((v[np.abs(v)>.02]**2).mean()))
for a in L:
    i,j=int(L[a]['t']*SR),int(L[a]['e']*SR);print(a,'voice %.3f bed %.3f fx %.3f'%tuple(np.sqrt((x[i:j]**2).mean()) for x in(v,trk*duckt[:,None],fx*.85*(1-.62*np.clip(sm,0,1))[:,None])))
mix=np.tanh(mix*1.05);sf.write('audio/mix.wav',mix,SR,subtype='PCM_24')
