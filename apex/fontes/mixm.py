import sys,re,json,numpy as np,soundfile as sf,glob
V_=sys.argv[1]
src=open('/tmp/vid/mix.py').read()
head=src[:src.index("clap=load(")].replace("/tmp/vid/timing.json",f"/tmp/m/{V_}.json")
exec(head)
clap=load(K+SX['click-snap-firm']['file']);clap/=abs(clap).max();hcl=load(K+SX['click-clap-firm']['file']);hcl/=abs(hcl).max()
B=60/TM['bpm'];s=B/4;bars=int(np.ceil(D/(4*B)))
z=lambda:np.zeros((N+SR*3,2));pn,bs,dr,st=z(),z(),z(),z()
n=int(1.6*SR);ir=rng.normal(size=(n,2))*np.exp(-np.arange(n)/SR*4)[:,None];ir=flt(flt(ir,5200,'low'),300,'high');ir/=np.sqrt((ir**2).sum(0))
rev=lambda x:np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
def saw(ms,d,f0=2600,dec=9):
    t=np.arange(int(d*SR))/SR;o=np.zeros((len(t),2))
    for m in ms:
        f=440*2**((m-69)/12)
        for k,(dt,p) in enumerate(((.996,0),(1,1),(1.004,0),(1.007,1))): o[:,p]+=2*((t*f*dt+k*.23)%1)-1
    o*=(np.exp(-t*dec)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02))[:,None];return flt(o,f0,'low')/len(ms)/3
cut=lambda k:L[k]['cut'];wd=lambda k,i:L[k]['w'][i]
T=np.arange(N+SR*3)/SR;stops=[]
if V_=='v2': # house/funk: baixo real, palmas, acorde de sintetizador
    CH=[(33,[57,60,64,67]),(29,[57,60,65,69]),(36,[55,60,64,67]),(31,[55,59,62,67])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4];lift=t0>=cut('h')-.01
        for q,m,d in [(0,r,.2),(3,r,.1),(4,r+12,.08),(6,r,.12),(7,r+10,.08),(10,r+12,.1),(11,r,.1),(14,r+7,.1),(15,r+12,.07)]: put(bs,nt(bass,m if m>=28 else m+12,d,.04),t0+q*s,.6 if q in(0,6) else .45)
        for q in (0,4,8,12): put(dr,kick(),t0+q*s,.75)
        for q in (4,12): put(dr,hcl,t0+q*s,.5);put(dr,rim(),t0+q*s,.2)
        for q in range(16): put(dr,hat(24 if q%4==2 else 75),t0+q*s,(.15 if q%4==2 else .045),(-.3,.3)[q%2])
        for q in ((0,3,6,11) if b%2==0 else (0,3,6,10,14)): put(st,saw(c,.24,3200 if lift else 1900),t0+q*s,.42)
        if lift:
            for q in range(0,16,2): put(pn,nt(piano,c[(q//2)%4]+12,.2),t0+q*s,.13,(-.5,.5)[q//2%2])
    mu=flt(bs,2600,'low')*1.1+dr+.06*rev(dr)+st+.25*rev(st)+pn+.4*rev(pn);stops=[(wd('b',6)-.06,cut('c')-.02),(wd('g',3)-.1,cut('h')-.02)]
    mul=-19.5
elif V_=='v3': # lo-fi noturno
    CH=[(33,[57,60,64,67,71]),(38,[53,57,60,64,69]),(31,[55,59,62,65,69]),(36,[55,59,62,64,71])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4]
        for j,m in enumerate(c): put(pn,nt(piano,m,2.4,.5),t0+j*.028,.2*(1-.06*j),(j-2)*.22);put(pn,nt(piano,m,.7,.3),t0+10*s+j*.02,.11,(j-2)*.2)
        mel=[[(6,76),(8,74),(11,71)],[(5,72),(8,69),(14,71)],[(6,74),(7,76),(11,79)],[(4,76),(8,71),(12,67)]][b%4]
        for q,m in mel: put(pn,nt(piano,m,.9,.4),t0+q*s+.02,.17,.3)
        if t0>=cut('b')-1.2:
            for q,d in((0,.5),(7,.18),(10,.3)): put(bs,nt(bass,r if r>=28 else r+12,d),t0+q*s,.6)
            for q in((0,7,10) if b%2 else (0,10)): put(dr,flt(kick(),900,'low'),t0+q*s,.75)
            for q in(4,12): put(dr,flt(rim(),4500,'low'),t0+q*s+.012,.34);put(dr,clap,t0+q*s+.014,.22)
            for q in range(0,16,2): put(dr,hat(55),t0+q*s+(.035 if q%4==2 else 0),.07 if q%4==2 else .05,.25)
        if t0>=cut('f')-.5:
            for j,m in enumerate(c[1:4]): x=nt(vio,m+12,2.6,.5);x=x*np.minimum(1,np.arange(len(x))/SR/.7)[:,None];put(st,x,t0,.08,(j-1)*.6)
    wob=np.arange(len(pn))+34*np.sin(2*np.pi*.55*np.arange(len(pn))/SR);pn=np.stack([np.interp(wob,np.arange(len(pn)),pn[:,c]) for c in(0,1)],1)
    crk=np.zeros_like(pn);ix=rng.integers(0,len(crk),int(D*22));crk[ix]=rng.normal(size=(len(ix),2))*.5;crk=flt(crk,1400,'high')+flt(rng.normal(size=crk.shape),2500,'high')*.0035
    mu=flt(pn,3400,'low')+.45*rev(pn)+flt(bs,900,'low')+dr+.12*rev(dr)+st+.6*rev(st)+crk*.35;stops=[(cut('g')-.55,cut('g')-.05)];mul=-20.5
elif V_=='v5': # telejornal: cordas em ostinato, tambores, baixo pulsando
    CH=[(38,[62,65,69,74]),(34,[62,65,70,74]),(41,[60,65,69,72]),(36,[60,64,67,72])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4]
        for q in range(16):
            m=c[[0,2,1,3,2,1,3,2][q%8]];x=nt(vio,m,.13,.05);put(st,x,t0+q*s,.20*(1.35 if q%4==0 else .8),(-.4,.4)[q%2])
        for q in range(8): put(bs,nt(bass,r if q%4 else r+(0 if r>=33 else 12),.2),t0+q*2*s,.52 if q%2==0 else .36)
        for q in (0,3,8,11): put(dr,kick(),t0+q*s,.62)
        for q in (4,12): put(dr,hcl,t0+q*s,.34);put(dr,rim(),t0+q*s,.22)
        for q in range(0,16,2): put(dr,hat(60),t0+q*s,.05,.3)
        for j,m in enumerate(c[:3]): put(pn,nt(piano,m-12,.5,.3),t0,.2,(j-1)*.3)
        if b%4==3:
            for q in range(12,16): put(dr,rim(),t0+q*s,.12+.05*(q-12))
    mu=flt(st,220,'high')+.35*rev(st)+flt(bs,1500,'low')+dr+.15*rev(dr)+pn+.3*rev(pn);stops=[(wd('d',0)-.3,wd('d',1)-.1),(wd('f',3)-.35,wd('f',3)-.12)];mul=-20.5
elif V_=='v6': # conto mágico: caixinha de música, cordas e contrabaixo leve
    CH=[(33,[57,60,64,71]),(41,[57,60,65,69]),(38,[57,62,65,69]),(40,[56,59,64,68])];CH2=[(36,[60,64,67,71]),(43,[59,62,67,71]),(33,[60,64,69,72]),(41,[60,65,69,72])]
    for b in range(bars):
        t0=b*4*B;hi=t0>=cut('f')-.01;r,c=(CH2 if hi else CH)[b%4];pat=[0,2,3,1,2,3,1,2]
        for q in range(8): put(pn,nt(piano,c[pat[q]]+24,.7,.6),t0+q*B/2+.006*(q%3),.15 if q%2 else .21,(-.45,.45)[q%2])
        for j,m in enumerate(c): x=nt(vio,m if m>=55 else m+12,4*B,.5);x=x*np.minimum(1,np.arange(len(x))/SR/.8)[:,None];put(st,x,t0,.085,(j-1.5)*.4)
        for q,m in((0,r),(2,r+7),(3,r+12)): put(bs,nt(bass,m if m>=33 else m+12,.4,.15),t0+q*B,.5)
        if hi:
            for q in(0,10): put(dr,flt(kick(),800,'low'),t0+q*s,.6)
            for q in(4,12): put(dr,clap,t0+q*s,.45)
            for q in range(16): put(dr,hat(70),t0+q*s,.05 if q%2 else .075,.3)
    mu=flt(pn,500,'high')+.8*rev(pn)+st+.7*rev(st)+flt(bs,1200,'low')+dr+.15*rev(dr);stops=[(cut('d')-.1,cut('e')-.02)];mul=-20.5
elif V_=='v7': # festa brasileira: violão no contratempo, surdo, ganzá, baixo cantado
    CH=[(36,[60,64,67,71]),(33,[57,60,64,67]),(38,[57,60,65,69]),(43,[59,62,65,69])]
    for b in range(bars):
        t0=b*4*B;lo=cut('e')-.01<=t0<cut('g')-.01;r,c=CH[b%4]
        for q in (0,3,6,10,12,15): 
            for j,m in enumerate(c): put(pn,nt(piano,m,.32,.12),t0+q*s+.008*j,.15 if q%4 else .19,(j-1.5)*.3)
        for q,m in((0,r),(3,r+7),(6,r+12),(8,r),(11,r+7),(14,r+9)): put(bs,nt(bass,m if m>=33 else m+12,.3,.08),t0+q*s,.55)
        for q in(4,12): put(dr,kick(),t0+q*s,.72)
        for q in(0,8): put(dr,flt(kick(),500,'low'),t0+q*s,.34)
        for q in range(16): put(dr,hat(75),t0+q*s+(.012 if q%2 else 0),.085 if q%4==0 else .05,.35)
        if not lo:
            for q in(2,5,9,12,15): put(dr,rim(),t0+q*s,.2,-.3)
            for q in(4,12): put(dr,clap,t0+q*s,.35)
            M_=[c[3]+12,c[2]+12,c[1]+12,c[2]+12,c[0]+24]
            for q,m in zip((0,2,5,8,11),M_): put(st,nt(piano,m,.3,.1),t0+q*s,.13,.35)
        if b%4==3:
            for q in range(12,16): put(dr,rim(),t0+q*s,.14+.05*(q-12))
    mu=flt(pn,180,'high')+.25*rev(pn)+st+.4*rev(st)+flt(bs,1300,'low')+dr+.12*rev(dr);stops=[(wd('g',6)-.35,wd('g',6)-.08)];mul=-21
elif V_=='v8': # pop eletrônico leve: arpejo de sintetizador, palmas, baixo no contratempo
    CH=[(29,[57,60,64,69]),(31,[59,62,67,71]),(33,[60,64,69,72]),(36,[60,64,67,72])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4];br=cut('h')-.01<=t0<cut('i')-.01;pt=[0,1,2,3,2,1,3,2]
        for q in range(16): put(st,saw([c[pt[q%8]]+12],.13,2400+1100*np.sin(b*.7),16),t0+q*s,.26 if q%4==0 else .17,(-.5,.5)[q%2])
        for q in (2,6,10,14): put(bs,nt(bass,r+12 if r<33 else r,.16,.04),t0+q*s,.6)
        for j,m in enumerate(c): put(pn,nt(piano,m,1.5,.4),t0,.13,(j-1.5)*.3);put(pn,nt(piano,m,.3,.15),t0+7*s,.1,(j-1.5)*.3)
        for q in range(8): put(dr,hat(24 if q%2 else 80),t0+q*2*s,.1 if q%2 else .045,.25)
        if not br:
            for q in (0,4,8,12): put(dr,kick(),t0+q*s,.66)
        for q in (4,12): put(dr,hcl,t0+q*s,.36);put(dr,clap,t0+q*s+.008,.25)
        if b%4==3:
            for q in range(12,16): put(dr,rim(),t0+q*s,.1+.05*(q-12))
    mu=st+.35*rev(st)+flt(bs,1500,'low')*1.05+dr+.12*rev(dr)+pn+.45*rev(pn);stops=[(cut('d')-.2,wd('d',3)-.12),(wd('k',3)-.25,wd('k',4)-.1)];mul=-21
elif V_=='v9': # boogie de caixa registradora: piano em staccato, baixo em oitavas, palmas com balanço
    CH=[(38,[60,65,69,72]),(43,[59,62,65,69]),(36,[59,64,67,71]),(33,[61,64,67,70])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4];sw=lambda q:q*s+(.018 if q%2 else 0)
        for q in ((0,3,6,11,14) if b%2==0 else (2,5,8,11,13)):
            for j,m in enumerate(c): put(pn,nt(piano,m,.15,.05),t0+sw(q)+.004*j,.2,(j-1.5)*.3)
        for q,m in((0,r),(2,r+12),(3,r),(6,r+12),(7,r+10),(8,r),(10,r+12),(13,r+7),(14,r+12)): put(bs,nt(bass,m if m>=33 else m+12,.15,.04),t0+sw(q),.56)
        for q in(0,4,8,12): put(dr,kick(),t0+q*s,.62)
        for q in(4,12): put(dr,clap,t0+q*s,.5);put(dr,hcl,t0+q*s,.28)
        for q in range(16): put(dr,hat(26 if q%4==2 else 80),t0+sw(q),.1 if q%4==2 else .05,.3)
        if t0>=cut('c')-.5:
            for q,m in zip((1,4,7,9,12),(c[3]+12,c[2]+12,c[3]+12,c[1]+12,c[2]+12)): put(st,nt(piano,m,.14,.05),t0+sw(q),.13,.4)
        if b%4==3:
            for q in range(12,16): put(dr,rim(),t0+q*s,.12+.05*(q-12))
    mu=flt(pn,200,'high')+.18*rev(pn)+st+.35*rev(st)+flt(bs,1700,'low')+dr+.1*rev(dr);stops=[(wd('c',7)-.3,wd('c',7)-.1),(wd('f',9)-.25,wd('f',12)-.12)];mul=-21
elif V_=='k1': # base discreta para fala real: acordes suaves, baixo redondo, bateria leve
    CH=[(33,[57,60,64,67]),(41,[57,60,64,65]),(36,[55,60,64,67]),(43,[55,59,62,67])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4];br=cut('l')-.01<=t0<cut('m')
        for j,m in enumerate(c): put(pn,nt(piano,m,1.9,.5),t0+j*.012,.16,(j-1.5)*.3);put(pn,nt(piano,m,.3,.15),t0+(10 if b%2 else 7)*s,.1,(j-1.5)*.3)
        for q,p in zip((0,3,6,8,11,14),(0,2,1,3,2,1)): put(st,saw([c[p]+12],.16,1700,14),t0+q*s,.13,(-.5,.5)[q%2])
        for q,d in((0,.4),(6,.15),(10,.25)): put(bs,nt(bass,r if r>=33 else r+12,d,.08),t0+q*s,.58)
        if not br:
            for q in(0,7,10): put(dr,flt(kick(),1200,'low'),t0+q*s,.6 if q==0 else .4)
        for q in(4,12): put(dr,clap,t0+q*s,.3);put(dr,rim(),t0+q*s,.14)
        for q in range(0,16,2): put(dr,hat(65),t0+q*s,.05 if q%4 else .035,.3)
    mu=flt(pn,3800,'low')+.45*rev(pn)+st+.5*rev(st)+flt(bs,1000,'low')+dr+.12*rev(dr);stops=[(wd('f',1)-.3,wd('f',1)-.08),(wd('j',2)-.3,wd('j',2)-.1)];mul=-24
elif V_=='k2': # house leve: baixo saltado, acorde curto de teclado
    CH=[(38,[60,62,65,69]),(43,[59,62,65,69]),(36,[59,60,64,67]),(33,[60,64,67,69])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4]
        for q in((0,3,6,10,13) if b%2==0 else (0,3,7,10)):
            for j,m in enumerate(c): put(pn,nt(piano,m,.24,.1),t0+q*s,.12,(j-1.5)*.3)
        for q,d,o in((0,.25,0),(3,.12,12),(6,.2,0),(8,.12,0),(11,.12,7),(14,.15,12)): put(bs,nt(bass,r+o if r+o>=33 else r+o+12,d,.06),t0+q*s,.5)
        for q in(0,4,8,12): put(dr,flt(kick(),1300,'low'),t0+q*s,.5)
        for q in(4,12): put(dr,hcl,t0+q*s,.24)
        for q in range(16): put(dr,hat(30 if q%4==2 else 80),t0+q*s,.07 if q%4==2 else .025,(-.3,.3)[q%2])
        for q,p in((2,3),(9,1),(12,2)): put(st,saw([c[p]+12],.14,1900,16),t0+q*s,.12,.5)
    mu=flt(pn,4200,'low')+.35*rev(pn)+st+.6*rev(st)+flt(bs,1100,'low')+dr+.1*rev(dr);stops=[(wd('a',6)-.05,wd('a',9)-.05),(wd('f',4)-.3,wd('f',4)-.1)];mul=-24
elif V_=='k3': # meio tempo eletrônico: arpejo que respira, bateria aberta
    CH=[(36,[60,63,67,70]),(32,[60,63,67,68]),(39,[58,63,67,70]),(34,[58,62,65,70])]
    for b in range(bars):
        t0=b*4*B;r,c=CH[b%4];rs=t0>=cut('g')-.01
        for j,m in enumerate(c): put(pn,nt(piano,m,2.3,.6),t0+j*.02,.13,(j-1.5)*.35)
        for q in range(16):
            if q in(0,3,5,8,11,14) or(rs and q%2==0): put(st,saw([c[(q*3+b)%4]+12],.2,1300+90*q,12),t0+q*s,.12,(-.6,.6)[q%2])
        for q,d in((0,.8),(10,.3)): put(bs,nt(bass,r if r>=33 else r+12,d,.1),t0+q*s,.6)
        for q in((0,10) if b%2 else (0,7)): put(dr,flt(kick(),1200,'low'),t0+q*s,.62)
        put(dr,clap,t0+8*s,.34);put(dr,rim(),t0+8*s,.16)
        for q in range(0,16,2): put(dr,hat(60),t0+q*s,.045 if q%4 else .03,.3)
    mu=flt(pn,3400,'low')+.5*rev(pn)+st+.7*rev(st)+flt(bs,900,'low')+dr+.15*rev(dr);stops=[(wd('g',4)-.25,wd('g',4)-.02),(wd('k',7)-.35,wd('k',7)-.12)];mul=-24
else: # noir de investigação: baixo andante, estalo de dedos, violino
    WK=[[38,41,45,44],[43,46,50,49],[38,41,45,48],[45,43,40,37]];CH=[[53,57,60,64],[53,58,62,64],[53,57,60,64],[55,58,61,64]]
    for b in range(bars):
        t0=b*4*B;c=CH[b%4]
        for q,m in enumerate(WK[b%4]): put(bs,nt(bass,m,.34,.1),t0+q*B,.62);
        put(bs,nt(bass,WK[b%4][3]+1,.12),t0+3*B+B*.67,.4)
        for q in(1,3): put(dr,clap,t0+q*B,.95,.15)
        if t0>=cut('b')-1:
            for q in range(4): put(dr,hat(16),t0+q*B,.075,-.35);q%2 and put(dr,hat(40),t0+q*B+B*.67,.06,-.35)
            put(dr,flt(kick(),700,'low'),t0,.4);put(dr,flt(kick(),700,'low'),t0+2.67*B,.3)
        for q in((1.67,) if b%2 else (.67,3.67)):
            for j,m in enumerate(c): put(pn,nt(piano,m,.16),t0+q*B+j*.004,.2,(j-1.5)*.2)
        if b%2: 
            for j,(q,m) in enumerate([(2,77),(2.67,76),(3,74),(3.67,69)]): put(pn,nt(piano,m,.3,.3),t0+q*B,.2,.35)
        if t0>=cut('d')-1:
            m=[74,77,76,73][b%4];x=nt(vio,m,4*B,.3);tr=.75+.25*np.sin(2*np.pi*6.5*np.arange(len(x))/SR);x=x*(np.minimum(1,np.arange(len(x))/SR/.6)*tr)[:,None];put(st,x,t0,.13,-.4)
    mu=flt(pn,160,'high')+.4*rev(pn)+flt(bs,2000,'low')*1.05+dr+.2*rev(dr)+st+.7*rev(st);stops=[(cut('i')-.35,wd('i',0)+.45)];mul=-20
g=np.ones(len(mu))
for a,b in stops: g*=1-np.clip((T-a)/.04,0,1)*np.clip((b-T)/.02,0,1)
if V_=='v2': w=np.clip((T-.0)/.02,0,1)
mu=(mu*g[:,None])[:N]
v,_=sf.read(f'/tmp/m/{V_}_vo.wav');v=v[:N];v=np.pad(v,(0,N-len(v)))
v=flt(v,120 if V_=='v3' else 85,'high');v=v+.35*flt(flt(v,2500,'high'),6500,'low')+.18*flt(v,8000,'high')+.18*flt(flt(v,130,'high'),260,'low')
exec(src[src.index("def fol("):src.index("V=np.stack")]);V=np.stack([v,v],1);V=V+(.07 if V_=='v4' else .045)*rev(V)
fx=z()
def F(id,at,g=0,pan=0):
    q=SX[id];put(fx,load(K+q['file']),at-(q.get('sync')or{}).get('at',0),db(g),pan)
c=cut
if V_=='v2':
    [F('impact-light-firm',.05+i*.045,-9+i*.5,(-1)**i*.3) for i in range(9)];F('impact-heavy-firm',wd('a',2)-.08,-3);F('whoosh-fast-hard',c('b')-.02,-2);F('whoosh-slow-medium',c('b')+.6,-6)
    k=wd('b',6)-.06;F('digital-power-down',k,-8);F('cinematic-slam-big',k,-2)
    F('swipe-fast-firm',c('c')+.02,-2);[F('data-tick',c('c')+i*.125,-7,(-1)**i*.5) for i in range(15)];F('impact-medium-firm',wd('c',3)-.08,-5)
    [F('swish-hard',wd('d',1)-.1+i*.07,-7,(-1)**i*.6) for i in range(4)];F('impact-deep-firm',wd('d',1)+.25,-3)
    F('whoosh-medium-soft',c('e')+.95,-1);F('foley-glass-touch',c('e')+1.35,-5);F('move-zoom-in',wd('e',5)+.35,-3)
    F('pop-large-in',c('f')+.05,-3);[F(('keyboard-letter-firm','keyboard-letter-medium')[i%2],c('f')+.35+i*.085,-1) for i in range(8)]
    F('data-decrease-short',c('g')+.1,-6);F('digital-signal-drop',wd('g',3)-.06,-5);F('time-clock',wd('g',3)+.4,-12)
    F('impact-deep-hard',c('h'),-2);F('mechanical-latch-heavy',wd('h',1)-.12,-1);F('foley-wood-slide',wd('h',1)+.1,0);F('shimmer-medium-soft',wd('h',3),-5)
    F('riser-1s-strong',c('i'),-5);F('impact-heavy-hard',wd('i',4)-.07,-2);F('whoosh-fast-hard',c('j')+.05,-2);F('impact-medium-soft',c('j')+.32,-9);F('swipe-fast-soft',wd('j',0),-12)
    [(F('whoosh-fast-hard',wd('k',j)-.12,-4),F('impact-heavy-hard',wd('k',j)+.05,-4)) for j in(5,8,12)];F('swipe-fast-soft',c('k'),-8)
elif V_=='v3':
    F('phone-vibrate-table',.05,-4);F('mechanical-switch-light',.95,-1);F('whoosh-medium-soft',c('b')+.2,0)
    [F('keyboard-letter-soft',c('b')+.3+i*.09,-2,(-1)**i*.2) for i in range(12)]
    F('notification-message-out-clear',c('c')+.05,-3);[(F('swish-medium',c('c')+x-.2,-4,p),F('notification-message-in-soft',c('c')+x,-6,p)) for x,p in((.55,-.5),(.78,0),(1.0,.5))]
    F('whoosh-medium-medium',c('d'),-2);[F('data-tick',c('d')+.15+i*.24,-3) for i in range(5)];F('notification-failure-low',c('d')+1.3,-7)
    F('whoosh-medium-medium',c('e')+.1,-2);F('pop-medium-in',wd('e',2)+.1,-2);F('digital-radio',wd('e',4),-18);F('impact-medium-firm',wd('e',6)-.02,-4);F('time-clock',wd('e',6)+.1,-10)
    F('whoosh-medium-medium',c('f')+.15,-2);F('shimmer-medium-soft',c('f')+.3,-6);[F('pop-small-bubble',c('f')+.5+i*.23,-9) for i in range(4)]
    F('notification-message-in-clear',c('g'),-3);F('writing-highlighter',wd('g',2),-4)
    F('whoosh-slow-medium',c('h')+.3,-2);F('faller-1s-soft',c('h')+.3,-10);F('impact-deep-soft',c('h')+1.0,-2)
    F('whoosh-fast-medium',c('i')+.2,0);F('impact-deep-firm',wd('i',4)-.05,-3);F('pop-large-in',wd('i',5)-.05,-3)
    F('whoosh-medium-medium',c('j')+.15,-2);[F('keyboard-letter-soft',wd('j',1)-.05+i*.06,-1) for i in range(11)];F('notification-message-out-clear',wd('j',1)+.95,-4);F('notification-message-in-soft',wd('j',3)+.05,-4);F('sting-warm-short',wd('j',6),-9)
elif V_=='v5':
    for k_ in 'bcxdefghi': F('whoosh-fast-hard',c(k_)-.02,-4);F('swipe-fast-firm',c(k_)+.12,-7)
    F('impact-heavy-hard',.08,-3);F('impact-medium-firm',wd('a',1)-.03,-4);F('impact-medium-firm',wd('a',2)-.03,-4);F('sting-tech-short',.1,-9)
    F('mechanical-ratchet-light',c('b')+.1,-4);F('mechanical-latch-heavy',wd('b',7)+.35,-2);F('impact-light-firm',wd('b',9)+.1,-5);F('notification-success-soft',wd('x',2)+.1,-6);F('foley-card-slide',wd('x',4)-.05,-1);F('time-clock',wd('x',6),-11)
    F('digital-scramble',wd('c',9)-.1,-8);F('impact-heavy-firm',wd('c',9)-.08,-3);F('data-number-land',wd('c',9)+.6,-6)
    F('impact-deep-firm',wd('d',0)-.05,-3);F('notification-error-soft',wd('d',1)+.45,-7);F('notification-success-soft',wd('d',5)+.45,-6)
    F('foley-card-slide',wd('e',4)-.05,-1);F('foley-card-slide',wd('e',8)-.05,-1);F('impact-heavy-hard',wd('e',11),-4)
    F('riser-1s-soft',c('f')-.1,-7);F('cinematic-slam-big',wd('f',3)+.02,-3)
    [F('pop-medium-in',c('g')+.4+i*.1,-7,(-1)**i*.5) for i in range(6)];F('impact-medium-hard',wd('g',7)-.1,-4)
    F('notification-message-in-soft',c('h')+.3,-7);F('impact-heavy-firm',wd('h',7)-.05,-3)
    F('pop-large-in',wd('i',0),-4);F('transform-fill',wd('i',0)+.3,-7);F('whoosh-slow-medium',wd('i',4)+.2,-4);F('notification-message-out-clear',wd('i',4)+.5,-6)
elif V_=='v6':
    F('shimmer-long-sparkle',.05,-7);F('whoosh-slow-soft',.2,-4);F('impact-deep-firm',wd('a',2)-.05,-3);F('shimmer-medium-bright',wd('a',2),-6)
    [(F('props-page-turn',wd('b',i)-.1,-1),F('foley-wood-touch',wd('b',i)+.1,-2)) for i in(0,3,6)];F('digital-breach',wd('b',7),-22)
    [F('pop-small-bubble',c('c')+.1+i*.16,-8,(-1)**i*.5) for i in range(9)]
    F('reverse-whoosh-medium-soft',c('d'),-5);F('time-clock',c('d')+.15,-10)
    F('props-book-close',c('e')+.02,-3);F('whoosh-slow-medium',c('e')+.4,-5);F('shimmer-long-bright',wd('e',3)-.05,-6);F('impact-deep-soft',wd('e',3)-.05,-2)
    F('props-page-turn',c('f')+.1,0);F('mechanical-latch-light',wd('f',2),-3)
    [F('click-tap-soft',c('g')+.1+i*.07,-11,(rng.random()-.5)) for i in range(13)];F('whoosh-medium-medium',c('h')+.45,-3);F('pop-large-in',c('h')+.9,-6);F('impact-heavy-firm',wd('h',7)-.08,-3)
    F('foley-paper-slide',c('i')+.05,-2);F('swipe-medium-firm',wd('i',5),-3);F('impact-medium-firm',wd('i',5)+.15,-5)
    F('shimmer-medium-sparkle',wd('j',11)-.05,-3);F('shimmer-long-sparkle',wd('j',11)+.6,-8);F('notification-success-sparkle',wd('j',11)+.85,-9)
elif V_=='v7':
    for k_ in 'cdefghij': F('whoosh-medium-medium',c(k_)-.02,-5);F('pop-large-in',c(k_)+.12,-8)
    F('digital-scramble',.05,-9);F('impact-heavy-hard',.95,-4);F('shimmer-medium-sparkle',1.0,-8);F('impact-medium-firm',wd('b',5)-.05,-4)
    [F('writing-highlighter',c('c')+.35+j*.27,-3,(j-3)*.12) for j in range(6)]
    F('reverse-whoosh-medium-soft',c('d')+.1,-6);F('cinematic-slam-big',wd('d',2)-.05,-4)
    F('impact-medium-firm',wd('e',1)-.08,-4);[F('pop-medium-in',c('e')+.42+i*.3,-6,(i-3)*.2) for i in range(6)]
    F('pop-large-in',c('f')+.15,-3);F('time-clock',wd('f',4),-12)
    F('impact-heavy-hard',wd('g',6)-.05,-2);F('whoosh-fast-hard',wd('g',6)+.22,-4);[F('pop-small-bubble',wd('g',6)+.1+i*.07,-8,(-1)**i*.6) for i in range(7)]
    a0=c('h')+.3;a1=wd('h',7)+.35;[F('click-tap-soft',a0+(a1-a0)*i/26,-9,((i%4)-1.5)*.3) for i in range(26)];F('data-number-land',a1,-5)
    [(F('foley-card-slide',c('i')+.12+i*.32,-2),F('notification-success-soft',c('i')+.62+i*.32,-9)) for i in range(3)];F('impact-medium-firm',wd('i',4)-.05,-6)
    [F('foley-wood-touch',c('j')+.35+i*.13,-2,(i-1.5)*.3) for i in range(4)];F('whoosh-fast-hard',wd('j',7)-.22,-5);F('impact-heavy-firm',wd('j',7)-.05,-2);F('shimmer-long-bright',wd('j',7)+.1,-9)
elif V_=='v8':
    ty=lambda t0,n,d:[F(('keyboard-letter-firm','keyboard-letter-medium')[i%2],t0+d*i/n,-2,(-1)**i*.15) for i in range(n)]
    for k_ in 'bdexghijk': F('whoosh-medium-medium',c(k_)-.2,-3)
    F('swipe-fast-soft',c('c')-.15,-5);F('swipe-fast-soft',c('f')-.15,-5)
    ty(.02,16,1.05);F('pop-large-in',.15,-4);F('shimmer-medium-soft',.3,-9)
    [F('data-tick',c('b')+i*.05,-7,(i-5)*.1) for i in range(10)];F('pop-medium-in',c('b')+.15,-5)
    F('riser-1s-soft',wd('c',3)-.9,-9);F('impact-medium-firm',wd('c',3)-.03,-4);F('transform-fill',wd('c',3),-8)
    ty(c('d')-.05,12,.7);F('impact-heavy-hard',wd('d',3)-.08,-3)
    [F('impact-light-firm',wd('e',i)+.02,-3,p) for i,p in((2,-.4),(5,.4),(8,-.4))];F('foley-wood-slide',wd('e',10)-.1,-2);F('data-number-land',wd('e',10)+.5,-5)
    F('impact-medium-firm',wd('f',2)-.03,-4);F('transform-fill',wd('f',2),-8)
    ty(c('x')-.05,12,.7);F('impact-heavy-hard',wd('x',3)-.08,-3);F('swish-hard',wd('x',4)-.05,-6)
    F('mechanical-latch-heavy',wd('g',3)-.1,-1);F('foley-glass-touch',wd('g',3)-.05,-5)
    F('impact-light-firm',wd('h',0),-4);F('notification-success-soft',wd('h',4)+.15,-7,-.3);F('notification-success-soft',wd('h',4)+.37,-7,.3);F('impact-medium-firm',wd('h',7)-.05,-4)
    [ty(c('i')+.25+j*.32,6,.45) for j in range(4)];F('impact-heavy-firm',wd('i',6)-.06,-2)
    F('writing-highlighter',wd('j',3),-4);F('pop-large-in',wd('j',9),-5);a0=wd('j',9)-.1;a1=wd('j',11)+.7;[F('data-tick',a0+(a1-a0)*i/15,-6) for i in range(15)];F('data-number-land',a1,-4)
    [F('swish-medium',c('k')-.3+i*.06,-9,(-1)**i*.5) for i in range(4)];F('cinematic-slam-big',wd('k',4)-.08,-3);F('shimmer-medium-bright',wd('k',4)+.1,-7)
elif V_=='v9':
    pr=lambda t0,h=1:[F('mechanical-ratchet-light',t0-.02,-6+h),F('foley-paper-slide',t0,-6+h)]
    for t0 in (.02,.14,wd('a',6)-.1,c('b')-.1,wd('b',2)-.1,wd('c',1)-.1,wd('c',11)-.1,wd('d',1)-.1,wd('e',0)-.1,wd('e',2)-.1,wd('e',3),wd('f',1)-.1,wd('f',9)-.1,wd('g',1)-.1,wd('g',3)-.1,wd('g',8)-.1,wd('h',1)-.1,wd('h',3)-.1,wd('h',10)-.1,wd('h',12)-.1,wd('j',0)-.1,wd('j',4)-.1,wd('j',7)-.1): pr(t0)
    [pr(t0,3) for t0 in (wd('a',8)-.1,wd('b',5)-.1,wd('c',7)-.1,wd('d',3)-.1,wd('e',4)-.1,wd('f',12)-.1,wd('g',6)-.1,wd('j',3)-.1)]
    F('impact-heavy-firm',.2,-4);F('impact-medium-firm',wd('a',9)-.05,-4);F('impact-medium-firm',wd('b',5)+.05,-6)
    for k_ in 'bcefghj': F('whoosh-medium-medium',c(k_)-.15,-6)
    F('cinematic-slam-big',wd('c',7)-.05,-4);F('data-number-land',wd('d',3)+.1,-5);F('impact-medium-firm',wd('d',3)+.05,-5)
    F('digital-scramble',wd('e',3)-.1,-10);F('impact-heavy-hard',wd('e',4)+.02,-3);F('shimmer-medium-bright',wd('e',4)+.1,-9)
    F('impact-heavy-hard',wd('f',4)-.02,-2);F('foley-wood-touch',wd('f',4),0);F('impact-heavy-firm',wd('f',12)+.02,-3)
    F('impact-heavy-hard',wd('g',6)+.02,-3)
    [(F('writing-highlighter',x,-3),F('notification-success-soft',x+.1,-9)) for x in (wd('h',5)-.1,wd('h',10)+.15,wd('h',13)+.1)]
    F('impact-heavy-firm',wd('j',3)+.02,-3);F('mechanical-latch-heavy',wd('j',7)+.35,-3)
elif V_=='k2':
    [F('foley-card-slide',.05+i*.32,-7,(-.4,.4)[i%2]) for i in range(5)];F('mechanical-latch-heavy',wd('a',6)-.08,-1);F('impact-heavy-firm',wd('a',6)-.05,-4);F('digital-power-down',wd('a',6),-10);[F('time-clock',wd('a',8)+i*.25,-6) for i in range(2)]
    F('whoosh-medium-medium',c('b')-.05,-4);F('digital-breach',c('b')+.05,-14);[F('pop-medium-in',wd('b',1)+.05+i*.09,-7,(i-1)*.4) for i in range(3)];F('data-number-land',wd('b',1)+.45,-7)
    F('swipe-fast-soft',c('c')-.02,-6);[F('notification-success-soft' if i==3 else 'click-tap-soft',wd('c',1)-.05+x,-8 if i==3 else -4,.2) for i,x in enumerate((0,.72,1.07,1.6))]
    F('whoosh-fast-medium',c('d')-.03,-6);F('foley-glass-slide',c('d')+.3,-6);[F('notification-error-soft',wd('d',2)-.08+i*.06,-9,(-.2,.2)[i]) for i in range(1)];F('pop-large-in',wd('d',2)-.05,-6)
    F('whoosh-fast-medium',c('e')-.03,-7);[F('transform-fill',wd('e',1)-.1+i*.12,-9,(i-1)*.3) for i in range(3)];F('pop-large-in',wd('e',3)-.08,-5)
    F('whoosh-fast-hard',c('f')-.03,-6);F('cinematic-slam-big',wd('f',4)-.1,-5);F('notification-failure-low',wd('f',4)+.05,-9)
    F('whoosh-medium-medium',c('g')-.03,-6);[F('notification-message-in-soft',c('g')+.03+i*.13,-10,(-.4,.4)[i%2]) for i in range(6)];F('faller-1s-soft',wd('g',4),-9);F('pop-large-in',wd('g',5)+.08,-5);[F('click-tap-soft',wd('g',6)+i*.22,-5) for i in range(3)]
    F('whoosh-fast-medium',c('h')-.03,-6);[F('foley-paper-slide',wd('h',2)-.55+i*.09,-7,(i%3-1)*.5) for i in range(6)];[F('foley-card-slide',wd('h',4)-.1+i*.07,-4,(i-1)*.4) for i in range(3)];F('mechanical-latch-light',wd('h',4)+.35,-3)
    F('whoosh-fast-medium',c('i')-.03,-8);[F('pop-medium-in',c('j')+.03+i*.05,-6,(-.2,.2)[i]) for i in range(2)];F('click-tap-soft',wd('j',0)+.12,-2,-.2);F('shimmer-medium-soft',wd('j',0)+.14,-12);F('swish-medium',wd('j',1)+.3,-4,.4);F('notification-message-out-clear',wd('j',1)+.32,-7);F('notification-success-soft',wd('j',1)+.9,-10)
    F('whoosh-fast-medium',c('k')-.03,-9)
elif V_=='k3':
    F('pop-large-in',.05,-6);[F('keyboard-letter-soft',.25+i*.075,-6,(-1)**i*.2) for i in range(15)];F('notification-message-out-clear',1.45,-9);F('impact-heavy-firm',wd('a',8)-.08,-6)
    F('whoosh-medium-medium',c('b')-.04,-5);[F('writing-marker-draw',c('b')+.05+i*.25,-10,(-.3,.3)[i%2]) for i in range(3)];F('digital-signal-drop',wd('b',5)-.1,-12);F('impact-deep-soft',wd('b',5)-.1,-4);F('shimmer-medium-bright',wd('b',5),-11)
    F('swipe-fast-soft',c('c')-.03,-6);[F('foley-card-slide',c('c')+.6+i*.27,-3,((0,-.5,.5,0,.5,-.5)[i])) for i in range(6)]
    F('whoosh-fast-medium',c('d')-.03,-7);[F('foley-wood-slide',wd('d',1)-.2+i*.07,-6,(i-1)*.3) for i in range(3)];F('mechanical-latch-light',wd('d',1)+.25,-3)
    F('whoosh-fast-medium',c('e')-.03,-7);[F(('click-tap-soft','digital-scramble','notification-success-soft')[i],wd('e',1)-.15+i*.72,(-4,-12,-8)[i]) for i in range(3)]
    F('props-page-turn',c('f'),-3);F('writing-marker-write',c('f')+.25,-7);F('data-number-land',c('f')+.55,-7);F('pop-medium-in',c('f')+.52,-6,.4)
    F('whoosh-fast-hard',c('g')-.03,-8);F('foley-wood-slide',wd('g',3)-.12,-4);F('mechanical-latch-heavy',wd('g',4)+.12,0);F('impact-medium-firm',wd('g',4)+.12,-5)
    F('whoosh-medium-medium',c('h')-.03,-6);[F('data-tick',c('h')+i*.07,-7) for i in range(6)];[F('swipe-fast-soft',wd('h',2)+.05+i*.17,-6,.4) for i in range(5)];F('impact-medium-firm',wd('h',4),-5);F('shimmer-medium-soft',wd('h',4)+.05,-11)
    F('whoosh-fast-medium',c('i')-.03,-7);F('impact-light-firm',wd('i',2)-.08,-4);[F('time-clock',wd('i',2)+.1+i*.22,-6,.3) for i in range(5)];F('impact-heavy-firm',wd('i',10)-.08,-6)
    F('pop-large-in',c('j')+.02,-6);F('click-mouse-soft',wd('j',2)-.02,0);F('notification-success-soft',wd('j',2)+.04,-9)
    F('whoosh-fast-medium',c('k')-.03,-9);[F('foley-wood-touch',wd('k',7)-.1+i*.03,-9,(i-5)*.1) for i in range(0,11,2)];F('cinematic-slam-big',wd('k',7)+.2,-7)
elif V_=='k1':
    [F('data-tick',.06+i*.05,-9,(i%5-2)*.2) for i in range(10)];[F('keyboard-letter-soft',.35+i*.1,-7,(-1)**i*.4) for i in range(14)]
    F('impact-medium-firm',wd('a',6)-.1,-5);[F('notification-message-in-soft',wd('a',8)-.1+i*.11,-9,(-.4,.4,0)[i]) for i in range(3)]
    F('whoosh-fast-medium',c('b')-.1,-5);F('whoosh-medium-medium',c('c')-.05,-4)
    [F('pop-medium-in',x,-5,p) for x,p in((c('c')+.03,-.3),(c('d')+.03,.3),(wd('d',4)-.08,-.3),(wd('e',2)-.08,.3))];[F('click-tap-soft',c('d')+.32+i*.16,-7,.3) for i in range(3)];[F('data-tick',wd('e',2)+.1+i*.26,-6,.3) for i in range(4)]
    F('whoosh-fast-hard',c('f')-.03,-6);F('cinematic-slam-big',wd('f',1)-.08,-5)
    F('whoosh-medium-medium',c('g')-.03,-5);[F('pop-small-bubble',c('g')+i*.05,-8,(i-2)*.25) for i in range(5)];F('move-zoom-in',wd('g',1),-5);F('pop-large-in',wd('g',1)+.55,-5)
    F('whoosh-medium-medium',c('h')-.03,-6);[F('foley-card-slide',wd('h',1)+x,-3,p) for x,p in((-.2,-.3),(0,.2),(.2,.3))];F('notification-success-soft',wd('h',1)+.6,-10)
    F('whoosh-fast-medium',c('i')-.03,-6);F('foley-wood-slide',wd('i',6)-.12,-3);F('mechanical-latch-heavy',wd('i',6)+.3,-5)
    F('riser-1s-soft',c('j')-.1,-10);F('impact-deep-firm',wd('j',2)-.1,-3);F('shimmer-medium-soft',wd('j',2),-9)
    F('whoosh-medium-medium',c('k')-.03,-6);[F('mechanical-switch-light',wd('k',2)+i*.42,-2,.3) for i in range(3)]
    F('whoosh-fast-medium',c('l')-.03,-7);F('pop-large-in',wd('m',4)-.12,-5);[F('keyboard-letter-firm',wd('m',7)-.3+i*.13,-2) for i in range(3)];F('notification-message-out-clear',wd('m',8)+.08,-5)
else:
    F('foley-paper-slide',.05,2);F('foley-wood-touch',.3,0);[F('keyboard-letter-firm',wd('a',0)+i*.09,-3) for i in range(6)];[F('impact-medium-firm',wd('a',3)-.07+x,-6) for x in(0,.2)]
    F('digital-glitch-subtle',wd('a',4),-7);F('impact-heavy-soft',2.05,-1);F('foley-wood-touch',2.05,1)
    F('foley-paper-slide',c('b')+.1,2);[F(('keyboard-letter-firm','keyboard-letter-medium')[i%2],wd('b',0)-.05+i*.075,-3) for i in range(20)];F('writing-highlighter',wd('b',3)+.2,0)
    k=wd('c',0)+.28;[F('mechanical-shutter-light',k+x,-3) for x in(0,.13,.27,.4)];F('reverse-whoosh-short-soft',k+.5,-2);F('impact-deep-soft',k+.55,-2);[F('keyboard-letter-medium',wd('c',2)-.05+i*.07,-3) for i in range(9)]
    for q in 'def': F('props-tape' if q=='d' else 'foley-card-touch',c(q)+.05,0);F('impact-light-firm',c(q)+.12,-3);F('foley-card-slide',c(q)+.3,-1)
    F('foley-glass-slide',wd('d',5),-1);F('writing-marker-write',wd('d',7),-1);F('writing-marker-draw',wd('d',7)+.4,-2)
    [F('props-page-turn',c('e')+.22+i*.15,-6,(-1)**i*.3) for i in range(9)];F('writing-marker-draw',wd('e',7),0)
    F('click-mouse-soft',wd('f',5)+.05,-7);F('notification-error-soft',wd('f',7)-.03,-4);F('impact-heavy-firm',wd('f',7)+.42,-5)
    F('whoosh-medium-medium',c('g')+.2,0);[F('move-spring',c('g')+.35+i*.16,-9) for i in range(3)];[F('foley-wood-touch',c('g')+.5+i*.16,-1) for i in range(3)];F('swish-medium',wd('g',2),-2)
    F('foley-paper-slide',c('h')-.12,-7);[(F('writing-marker-tick',wd('h',i)+.33,2),F('writing-highlighter',wd('h',i)+.45,-5)) for i in(0,2,4)];F('pop-large-in',wd('h',4)+.15,-6)
    k=wd('i',0)+.1;F('cinematic-drum-massive',k,-4);F('impact-heavy-hard',k,-2);F('foley-wood-touch',k,3)
    F('foley-paper-slide',c('j')+.1,2);F('props-tape',c('j')+.3,-3);[F('keyboard-letter-firm',wd('j',1)-.05+i*.07,-1) for i in range(11)];F('writing-highlighter',wd('j',1)+.95,0);F('sting-minimal-short',wd('j',7),-7)
E0=TM.get('end',D)-.12
if 'end' in TM: # assinatura sonora da APEX
    F('whoosh-medium-medium',E0+.16,-3);F('writing-marker-draw',E0+.3,-7);F('reverse-whoosh-short-soft',E0+.86,-5);F('impact-deep-firm',E0+.9,-1);F('shimmer-medium-soft',E0+.92,-6);F('swish-medium',E0+1.15,-6)
    [F('click-tap-soft',E0+1.2+i*.07,-5,(i-1.5)*.3) for i in range(4)];sl=z()
    for d_,m_,g_ in((.9,48,.5),(.9,60,.34),(1.16,67,.34),(1.32,72,.36),(1.52,76,.42),(1.52,64,.2)): put(sl,nt(piano,m_,1.3,.7),E0+d_,g_)
    sl=sl+.6*rev(sl)
fx=fx[:N]
ev=np.clip(fol(v,.02,.28)/.07,0,1)[:,None];lv=lambda x,q:x*db(q)/np.sqrt((x**2).mean())
mu=lv(mu,mul)*(1-.5*ev)*(1-np.clip((T[:N]-E0-.05)/.25,0,1))[:,None];print('fxpk',abs(fx).max());fx=np.tanh(fx*dict(v2=3,v3=3.6,v4=2.8,v5=3,v6=3.4,v7=3.2,v8=3.2,v9=3.2,k1=3.4,k2=2.6,k3=2.6)[V_])/1.6*(1-.28*ev);m=V+mu+fx
if 'end' in TM: m+=sl[:N]*.36
f=np.ones(N);q=int(.6*SR);f[-q:]=np.linspace(1,0,q)**1.4;m*=f[:,None]
rms=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1);print(V_,'voz',rms(V),'musica',rms(mu),'fx',rms(fx),'pico',abs(m).max())
sf.write(f'/tmp/m/{V_}_mix.wav',np.tanh(m*1.1),SR)
