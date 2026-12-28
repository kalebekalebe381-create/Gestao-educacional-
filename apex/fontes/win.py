import glob,sys,json,numpy as np,soundfile as sf,sherpa_onnx as s
w='/tmp/tts/x/sherpa-onnx-whisper-small/'
r=s.OfflineRecognizer.from_whisper(encoder=glob.glob(w+'*encoder.int8.onnx')[0],decoder=glob.glob(w+'*decoder.int8.onnx')[0],tokens=glob.glob(w+'*tokens.txt')[0],language='pt',num_threads=1)
d=sys.argv[1];x,sr=sf.read(d+'cut16.wav');E=json.load(open(d+'edl.json'));part=int(sys.argv[2]);n=int(sys.argv[3])
def tr(y):
    y=y/abs(y).max()*.8;y=np.concatenate([np.zeros(3000),y,np.zeros(7000)]).astype('float32');t=r.create_stream();t.accept_waveform(sr,y);r.decode_stream(t);return t.result.text.strip()
for i,q in enumerate(E['seg']):
    if i%n!=part:continue
    a,l=q['cut'],q['len'];out=[f"== {q['id']} {a:.2f}+{l:.2f} [{q['txt']}] => {tr(x[int(a*sr):int((a+l)*sr)])}"]
    W=1.1;t=0
    while t<l-.5:
        out.append(f"   {t:.2f}-{min(t+W,l):.2f} {tr(x[int((a+t)*sr):int((a+min(t+W,l))*sr)])}");t+=.55
    print('\n'.join(out),flush=True)
