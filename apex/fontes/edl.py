import json,numpy as np,soundfile as sf,subprocess
from scipy.signal import resample_poly
S=[('a',28.67,32.17,"Seu escritório ainda controla tudo por planilhas e mensagens?"),('b',37.99,40.40,"Imagine visualizar tudo em um único lugar:"),('c',42.95,43.70,"os clientes,"),('d',46.06,48.12,"as tarefas, e os responsáveis,"),('e',51.29,52.92,"e as etapas de cada demanda."),('f',61.09,63.68,"Um CRM estruturado para a operação jurídica"),('g',68.65,70.82,"permite centralizar informações,"),('h',77.52,78.68,"acompanhar atividades,"),('i',87.93,90.35,"e ter uma visão muito mais organizada do seu escritório."),('j',93.10,95.12,"E, com inteligência artificial,"),('k',98.92,102.10,"é possível automatizar parte dessas tarefas."),('l',111.45,113.92,"Se você gostaria de ver um sistema desses na prática,"),('m',114.48,117.60,"me chama aqui no direct, comenta aqui embaixo CRM,"),('n',118.18,119.86,"que a gente vai fazer um diagnóstico pra você.")]
FPS=24000/1001;x,sr=sf.read('A16.wav');o=[];n=0;T=[]
for id,a,b,t in S:
    a-=.07;b+=.07;f0=round((a-9.991)*FPS);nf=round((b-a)*FPS);A=f0/FPS+9.991
    y=x[int(A*sr):int((A+nf/FPS)*sr)+0].copy();k=int(.012*sr);y[:k]*=np.linspace(0,1,k);y[-k*2:]*=np.linspace(1,0,k*2)
    T.append(dict(id=id,f0=f0,nf=nf,cut=round(n/FPS,4),len=nf/FPS,on=round(n/FPS+.07,3),d=round(b-a-.16,3),txt=t));o.append((n,y));n+=nf
N=int(n/FPS*sr);Y=np.zeros(N+sr)
for m,y in o:i=int(m/FPS*sr);Y[i:i+len(y)]+=y
Y=Y[:N];sf.write('cut48.wav',Y,sr);sf.write('cut16.wav',resample_poly(Y,1,3),16000);json.dump(dict(fps=FPS,n=n,seg=T),open('edl.json','w'));print(n,n/FPS)
for q in T:print(q['id'],q['cut'],round(q['len'],2),q['f0'])
