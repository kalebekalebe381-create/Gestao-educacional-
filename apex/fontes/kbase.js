const SG='#e9e4d2',NF=Math.round(D*FPS);let F=null,H=null,cur=-1;
// quadro do vídeo e cabelo, carregados antes de cada captura
async function PRE(t){const i=Math.max(0,Math.min(NF-1,Math.floor(Math.min(t,D-.001)*FPS+1e-4)));if(i==cur)return;cur=i;const n=String(i).padStart(5,'0');const ld=s=>new Promise(r=>{const m=new Image();m.onload=()=>r(m.src);m.onerror=()=>r('');m.src=s});[F,H]=await Promise.all([ld(`fr${VN}/${n}.jpg`),ld(`hr${VN}/${n}.png`)])}
// enquadramento: retângulo na tela e janela do vídeo (centro fx,fy e zoom)
const full=(z,fx=560,fy=900)=>[0,0,1080,1920,0,z,fx,fy],card=[60,880,960,700,56,1.22,565,905];
const up=(t,a,s,dy=70,d=.4)=>t<a?'':`<g opacity="${P(t,a,a+.1)}" transform="translate(0,${(1-X(t,a,d))*dy})">${s}</g>`;
const pop=(t,a,x,y,s)=>t<a?'':`<g transform="translate(${x},${y}) scale(${spr(P(t,a,a+.55))})">${s}</g>`;
const box=(x,y,w0,h,f='#fff',r=30,o='')=>`<rect x="${x}" y="${y}" width="${w0}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const mt=(s,x,y,sz,f,wt=700,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="M" font-weight="${wt}" font-size="${sz}" letter-spacing="${-sz*.02}" fill="${f}">${s}</text>`;
const ck=(x,y,r,on,f=GRN)=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="${on>0?f:'none'}" stroke="${on>0?f:'#b9bfae'}" stroke-width="5"/><path d="M${-r*.45} 0L${-r*.1} ${r*.36}L${r*.48} ${-r*.36}" fill="none" stroke="#fff" stroke-width="${r*.24}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${on} 2" opacity="${on>0?1:0}"/></g>`;
// legenda minimalista: 2 a 4 palavras, branca, sem ponto final
const CH=[];TM.lines.forEach(l=>{const q=l.txt.split(' ');const cut=(CUT[l.id]||[]).slice();let s=0;[...cut,q.length].forEach(e=>{if(e>s){CH.push({a:l.w[s]-.05,k:l.id,s:q.slice(s,e).join(' ').replace(/[.,:]$/,'')});s=e}})});CH.forEach((h,i)=>h.b=i+1<CH.length?Math.min(CH[i+1].a,h.a+1.9):D);
function cap(t){const h=CH.filter(h=>h.a<=t&&t<h.b).pop();if(!h||t>D-.1)return '';const p=E.o(P(t,h.a,h.a+.12)),inC=CD.includes(h.k),y=inC?1665:1430,dk=LT_.includes(h.k)?INK:'#fff';return `<text x="540" y="${y+(1-p)*12}" text-anchor="middle" font-family="M" font-weight="600" font-size="58" letter-spacing="-1.2" fill="${dk}" opacity="${p*(FST.includes(h.k)?P(t,c(h.k)+.2,c(h.k)+.3):1)}" ${dk=='#fff'?'style="filter:drop-shadow(0 3px 10px #000a)"':''}>${h.s}</text>`}
var ORD;
function render(t){const tt=Math.min(t,D-.001);let i=0;ORD.forEach((k,j)=>{if(c(k)<=tt+1e-6)i=j});const k=ORD[i],B=SC[k](tt),pk=ORD[Math.max(0,i-1)],A=i?SC[pk](c(k)):B,morph=i&&(CD.includes(k)!=CD.includes(pk)),u=morph?E.io(P(tt,c(k)-.0,c(k)+.36)):1,R=A.map((a,j)=>lerp(a,B[j],u));
 const [x,y,W0,H0,r,z,fx,fy]=R,S=Math.max(1,W0/1080)*z*(W0/1080<1?W0/1080:1);const ox=x+W0/2-fx*S,oy=y+H0/2-fy*S;const cx=Math.min(x,Math.max(ox,x+W0-1080*S)),cy=Math.min(y,Math.max(oy,y+H0-1920*S));
 const ck0=CD.includes(k)?k:pk,bgc=col[ck0]||INK;const T_=`translate(${cx},${cy}) scale(${S})`;const sh=CD.includes(k)&&!(morph&&u<.15);
 const wk=WALL[k]&&!CD.includes(k)?WALL[k](tt):'';const dim=DIM[k]||0;const gk=k;let g='';if(TOP[gk]){g=TOP[gk](tt)}
 const flash='';
 st.innerHTML=`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${bgc}"/>${sh?`<g>${g}</g>`:''}<clipPath id="vc"><rect x="${x}" y="${y}" width="${W0}" height="${H0}" rx="${r}"/></clipPath>${W0<1070?`<rect x="${x+6}" y="${y+16}" width="${W0}" height="${H0}" rx="${r}" fill="#000" opacity=".22"/>`:''}<g clip-path="url(#vc)"><g transform="${T_}"><image href="${F}" width="1080" height="1920"/><linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#06110b"/><stop offset=".47" stop-color="#06110b" stop-opacity="0"/></linearGradient><rect width="1080" height="1920" fill="url(#dw)" opacity="${dim*1.25}"/>${wk?`<g>${wk}</g><image href="${H}" x="330" y="540" width="520" height="340"/>`:''}</g><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><rect x="${x}" y="${y}" width="${W0}" height="${H0}" fill="url(#gd)"/></g>${OVER(tt,k)}${cap(tt)}</svg>`;
 if(t>D-.12)st.insertAdjacentHTML('beforeend',IDENT(t-D+.12))}
const _R=(async()=>{await READY;await document.fonts.load('600 40px M','çã');await PRE(0)})();
