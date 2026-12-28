import sys,json,numpy as np,soundfile as sf
from scipy.signal import stft
from PIL import Image,ImageDraw
rows=[]
for a in sys.argv[2:]:
    d,ids=a.split(':');x,sr=sf.read(d+'/cut16.wav');E={q['id']:q for q in json.load(open(d+'/edl.json'))['seg']}
    for i in ids:
        q=E[i];y=x[int(q['cut']*sr):int((q['cut']+q['len'])*sr)];f,t,Z=stft(y,sr,nperseg=400,noverlap=320);S=20*np.log10(abs(Z[:140])+1e-6);S=np.clip((S+95)/60,0,1);W=int(q['len']*400)
        im=Image.fromarray((255-S[::-1]*255).astype('uint8')).resize((W,210)).convert('RGB');c=Image.new('RGB',(1960,290),'white');c.paste(im,(0,20));g=ImageDraw.Draw(c)
        e=np.array([np.sqrt((y[k:k+320]**2).mean()) for k in range(0,len(y)-320,80)]);e=20*np.log10(e+1e-5);e=np.clip((e+60)/45,0,1);g.line([(k*2,288-v*55) for k,v in enumerate(e)],fill='red',width=2)
        for k in range(0,int(q['len']*10)+1):g.line([(k*40,18),(k*40,24)],fill='blue');g.text((k*40,6),f'{k/10:.1f}',fill='blue')
        g.text((1500,120),f"{d} {i} {q['txt']}"[:58],fill='black');rows.append(c)
o=Image.new('RGB',(1960,290*len(rows)),'white')
for k,c in enumerate(rows):o.paste(c,(0,290*k))
o.save(sys.argv[1])
