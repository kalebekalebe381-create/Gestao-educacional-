# tempos de palavra + cabelo recortado por luminância
import json,numpy as np,soundfile as sf,subprocess,sys
import os;os.chdir('k'+sys.argv[1])
subprocess.run("ffmpeg -nostdin -y -v error -i cut48.wav -af highpass=f=80,afftdn=nr=8:nf=-55,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=3,acompressor=threshold=-30dB:ratio=3:attack=6:release=120:makeup=6,loudnorm=I=-18:TP=-3:LRA=7 -ar 48000 -ac 1 vo.wav",shell=True,check=True)
E=json.load(open('edl.json'));v,sr=sf.read('vo.wav');dur=E['n']/E['fps'];ID=2.9
L=[]
for q in E['seg']:
    a=int(q['on']*sr);b=v[a:int((q['cut']+q['len'])*sr)];h=480;e=np.array([np.sqrt((b[i:i+h]**2).mean()) for i in range(0,len(b),h)]);on=np.where(e>.012)[0];d=(on[-1]+1)*.01;t=q['txt'].split()
    br=[i for i,x in enumerate(t[:-1]) if x[-1] in ',:.?'];lo=e<.012;s=[];i=0
    while i<len(lo):
        j=i
        while j<len(lo) and lo[j]:j+=1
        if j-i>=7 and i>8 and j<on[-1]:s.append((i*.01,j*.01))
        i=max(j,i+1)
    w=np.array([len(x.strip(',:.?'))+1.3 for x in t]);seg=[];p=0;st=0
    s=sorted(sorted(s,key=lambda x:x[0]-x[1])[:len(br)])
    if len(s)==len(br):
        for k,y in zip(br,s):seg.append((p,k+1,st,y[0]));p=k+1;st=y[1]
    seg.append((p,len(t),st,d));W=[]
    for x,y,t0,t1 in seg:
        c=np.concatenate([[0],np.cumsum(w[x:y])])/w[x:y].sum()*(t1-t0)+t0;W+=list(c[:-1])
    L.append(dict(id=q['id'],cut=q['cut'],t=q['on'],d=round(d,3),w=[round(q['on']+float(x),3) for x in W],txt=q['txt']));print(q['id'],len(s),len(br),L[-1]['w'])
J=dict(dur=dur+ID,end=dur,bpm={'2':112,'3':100}[sys.argv[1]],lines=L);json.dump(J,open('/tmp/m/k'+sys.argv[1]+'.json','w'));open('/tmp/m/k'+sys.argv[1]+'_t.js','w').write('const FPS=%r;const TM='%E['fps']+json.dumps(J,ensure_ascii=False))
sf.write('/tmp/m/k'+sys.argv[1]+'_vo.wav',np.concatenate([v,np.zeros(int(ID*sr))]),sr)
