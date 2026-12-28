// node rec.js page still prefix t1,t2 | page vid out f0 f1 rate(120|15)
const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [,,pg,mode,out,a,b,rt]=process.argv;const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///tmp/m/'+pg+'.html');await p.evaluate(()=>typeof _R!="undefined"?_R:READY);
if(mode=='still'){let i=0;for(const t of a.split(',')){await p.evaluate(async t=>{await PRE(t);render(t);await Promise.all([...document.querySelectorAll('image')].map(i=>i.decode?i.decode().catch(()=>0):0))},+t);await p.screenshot({path:`${out}_${String(i++).padStart(2,'0')}.jpg`,type:'jpeg',quality:80})}await br.close();return}
const F=+(rt||120);const vf=F==120?'tmix=frames=4:weights=1 1 1 1,fps=30':(F>90?"tmix=frames=4:weights=1 1 1 1,select='eq(mod(n,4),3)',setpts=N/(24000/1001)/TB":'fps=30');
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',''+F,'-i','-','-vf',vf,...(F==120?[]:['-r','24000/1001']),'-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p',out]);
for(let i=+a;i<+b;i++){await p.evaluate(async t=>{await PRE(t);render(t);await Promise.all([...document.querySelectorAll('image')].map(i=>i.decode?i.decode().catch(()=>0):0))},i/F);const s=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(s))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close()})();
