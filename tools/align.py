"""Word timings from any narration (EN or ES). python3 tools/align.py <episode dir> <lang>  -> timing.<lang>.json
Optional third argument: scene cut times on the English clock, one per script line after the first (3.0,5.05,...), to stretch the scene to this voice."""
import numpy as np,sys,os,json,sherpa_onnx as s,soundfile as sf
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");ep,l=sys.argv[1:3];cuts=[float(q) for q in sys.argv[3].split(",")] if len(sys.argv)>3 else None;d=R+"/.models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/"
a,sr=sf.read(f"{ep}/voice.{l}.wav",dtype="float32")
if a.ndim>1:a=a.mean(1)
r=s.OfflineRecognizer.from_transducer(d+"encoder.int8.onnx",d+"decoder.int8.onnx",d+"joiner.int8.onnx",d+"tokens.txt",num_threads=4,model_type="nemo_transducer")
st=r.create_stream();st.accept_waveform(sr,a);r.decode_stream(st);w=[]
for t,ts in zip(st.result.tokens,st.result.timestamps):
    if t.startswith(" ") or not w:w.append([round(ts,2),t.strip()])
    else:w[-1][1]+=t
# captions always use the script's spelling: match heard words to script words, fill the gaps evenly
import re,unicodedata,difflib
norm=lambda q:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",q.lower()))
real=open(f"{ep}/script.{l}.txt",encoding="utf8").read().split();T=[None]*len(real)
for i,j,n in difflib.SequenceMatcher(None,[norm(q) for q in real],[norm(q[1]) for q in w],autojunk=False).get_matching_blocks():
    for k in range(n):T[i+k]=w[j+k][0]
miss=[r for r,t in zip(real,T) if t is None]
if T[0] is None:T[0]=0.0
i=0
while i<len(T):
    if T[i] is None:
        j=i
        while j<len(T) and T[j] is None:j+=1
        e=T[j] if j<len(T) else len(a)/sr-.5
        for k in range(i,j):T[k]=round(T[i-1]+(e-T[i-1])*(k-i+1)/(j-i+1),2)
        i=j
    i+=1
w=[[t,r] for t,r in zip(T,real)]
if miss:print("estimated times for:",*miss)
if os.path.exists(f"{ep}/captions.{l}.json"): # e.g. spoken "ene pe trescientos," shown as "NP300,"
    for said,shown in json.load(open(f"{ep}/captions.{l}.json",encoding="utf8")):
        q=said.split();i=0
        while i<=len(w)-len(q):
            if [z[1] for z in w[i:i+len(q)]]==q:w[i:i+len(q)]=[[w[i][0],shown]]
            i+=1
# mouth opening 12 times per second, from the loudness of the voice
mf=int(sr/12);lo=[float(np.sqrt((a[i:i+mf]**2).mean())) for i in range(0,len(a),mf)];top=float(np.percentile(lo,92));mouth=[round(min(1,max(0,q/top-.12)),2) for q in lo]
o=dict(mouth=mouth,dur=len(a)/sr,words=w)
if cuts:
    b=json.load(open(f"{ep}/starts.{l}.json"));e=json.load(open(f"{ep}/timing.en.json"))["dur"]
    assert len(b)==len(cuts)+1,"need one cut per line after the first"
    o["anchors"]=[[0,0]]+[[round(q-.04,3),c] for q,c in zip(b[1:],cuts)]+[[o["dur"],e]]
json.dump(o,open(f"{ep}/timing.{l}.json","w"),ensure_ascii=False);print(*[f"{q[0]}:{q[1]}" for q in w])
