import json,sys,numpy as np,soundfile as sf,subprocess,os
from scipy.signal import fftconvolve,butter,sosfiltfilt,resample_poly
V=sys.argv[1];C={'2':('17','6369',-5.538,[
('a',19.41,22.03,"Você sabe exatamente o que está parado no seu escritório hoje?"),('b',26.92,28.29,"Com a plataforma de gestão,"),('c',31.88,35.07,"é possível visualizar as etapas de demanda,"),('d',38.83,40.56,"identificar tarefas pendentes,"),('e',46.24,48.13,"acompanhar responsáveis, e entender"),('f',48.44,49.74,"o que precisa de atenção."),('g',57.56,61.22,"Assim, a equipe deixa de depender apenas de mensagens"),('h',68.46,71.29,"e informações espalhadas para acompanhar a operação."),('i',83.73,85.15,"Se você se identificou com esse vídeo,"),('j',85.45,88.38,"salva, manda para um amigo que precisa de um CRM"),('k',88.79,90.30,"para melhorar a operação dele.")]),
'3':('18','6370',9.588,[
('a',31.52,34.42,"Você ainda acha que a IA só serve para responder perguntas?"),('b',38.36,40.78,"Dentro de um escritório, a inteligência artificial"),('c',44.37,46.86,"pode auxiliar na classificação de informações,"),('d',49.08,50.55,"organizações de demandas,"),('e',54.51,57.24,"automações de tarefas administrativas"),('f',60.32,61.93,"e elaboração de relatórios."),('g',66.12,68.30,"Quando integrada aos processos certos,"),('h',74.82,78.13,"ela ajuda a reduzir atividades repetitivas"),('i',83.87,88.34,"e libera mais tempo para as tarefas que exigem uma análise profissional."),('j',122.75,123.82,"Siga a APEX,"),('k',125.85,129.75,"vamos mostrar como a inteligência artificial pode transformar a rotina dos escritórios.")])}
A_,M,OF,S=C[V];so=butter(4,[300,3400],'band',fs=16000,output='sos')
v=sosfiltfilt(so,sf.read(f'v{M}.wav')[0]);a=sosfiltfilt(so,sf.read(f'a{A_}.wav')[0]);R=[]
for s in [S[0][1],S[4][1],S[7][1],S[-1][1]]:
    y=a[int(s*16000):int((s+3)*16000)];o=int((s-OF)*16000);x=v[o-3200:o+len(y)+3200];c=abs(fftconvolve(x,y[::-1],'valid'));R.append(-(o-3200+c.argmax())/16000+int(s*16000)/16000);print('off',s,round(R[-1],4),round(c.max()/np.median(c),1))
OF=float(np.median(R));FPS=24000/1001;x,sr=sf.read(f'A{A_}.wav');o=[];n=0;T=[]
a16=sf.read(f'a{A_}.wav')[0];e=20*np.log10(1e-6+np.array([np.sqrt((a16[i:i+320]**2).mean()) for i in range(0,len(a16),160)]));
for id,a,b,t in S:
    i=int(a*100);j=int(b*100);print(id,''.join('#' if z>-45 else '+' if z>-52 else '.' for z in e[i-20:j+25]))
    a-=.07;b+=.07;f0=round((a-OF)*FPS);nf=round((b-a)*FPS);A=f0/FPS+OF
    y=x[int(A*sr):int((A+nf/FPS)*sr)].copy();k=int(.012*sr);y[:k]*=np.linspace(0,1,k);y[-k*2:]*=np.linspace(1,0,k*2)
    T.append(dict(id=id,f0=f0,nf=nf,cut=round(n/FPS,4),len=nf/FPS,on=round(n/FPS+.07,3),d=round(b-a-.16,3),txt=t));o.append((n,y));n+=nf
N=int(n/FPS*sr);Y=np.zeros(N+sr)
for m,y in o:i=int(m/FPS*sr);Y[i:i+len(y)]+=y
Y=Y[:N];os.chdir('k'+V);sf.write('cut48.wav',Y,sr);sf.write('cut16.wav',resample_poly(Y,1,3),16000);json.dump(dict(fps=FPS,n=n,seg=T,src=M),open('edl.json','w'));print(n,n/FPS)
