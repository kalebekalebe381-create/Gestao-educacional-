import sys,json,numpy as np,soundfile as sf
from scipy.fft import dct
def feat(y,sr):
    n=512;h=160;F=np.array([np.abs(np.fft.rfft(y[i:i+400]*np.hanning(400),n))**2 for i in range(0,len(y)-400,h)])
    m=lambda f:2595*np.log10(1+f/700);im=lambda q:700*(10**(q/2595)-1);p=im(np.linspace(m(80),m(6000),30));b=np.fft.rfftfreq(n,1/sr);M=np.array([np.clip(np.minimum((b-p[i])/(p[i+1]-p[i]),(p[i+2]-b)/(p[i+2]-p[i+1])),0,None) for i in range(28)])
    L=np.log(F@M.T+1e-7);return dct(L,norm='ortho')[:,1:14],L.mean(1)
for d in('.','k2','k3'):
    x,sr=sf.read(d+'/cut16.wav')
    for q in json.load(open(d+'/edl.json'))['seg']:
        y=x[int(q['cut']*sr):int((q['cut']+q['len'])*sr)];C,E=feat(y,sr);C=(C-C.mean(0))/C.std(0);C/=np.linalg.norm(C,axis=1,keepdims=True);n=len(C);W=32;best=(0,)
        v=E>np.percentile(E,30)
        for a in range(0,n-W,3):
            if v[a:a+W].mean()<.7:continue
            for b in range(a+30,n-W,2):
                s=max((C[a:a+W]*C[np.minimum(b+(np.arange(W)*r).astype(int),n-1)]).sum(1).mean() for r in(.85,1,1.15));
                if s>best[0]:best=(round(float(s),2),a/100,b/100)
        print(d,q['id'],best,'<<<' if best[0]>.55 else '',q['txt'][:40])
