"""Word timings from any narration (EN or ES). python3 tools/align.py <episode dir> <lang>  -> timing.<lang>.json
Optional third argument: scene cut times on the English clock, one per script line after the first (3.0,5.05,...), to stretch the scene to this voice."""
import sys,os,json,sherpa_onnx as s,soundfile as sf
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");ep,l=sys.argv[1:3];cuts=[float(q) for q in sys.argv[3].split(",")] if len(sys.argv)>3 else None;d=R+"/.models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/"
a,sr=sf.read(f"{ep}/voice.{l}.wav",dtype="float32")
if a.ndim>1:a=a.mean(1)
r=s.OfflineRecognizer.from_transducer(d+"encoder.int8.onnx",d+"decoder.int8.onnx",d+"joiner.int8.onnx",d+"tokens.txt",num_threads=4,model_type="nemo_transducer")
st=r.create_stream();st.accept_waveform(sr,a);r.decode_stream(st);w=[]
for t,ts in zip(st.result.tokens,st.result.timestamps):
    if t.startswith(" ") or not w:w.append([round(ts,2),t.strip()])
    else:w[-1][1]+=t
real=open(f"{ep}/script.{l}.txt",encoding="utf8").read().split()
if len(real)==len(w):w=[[a[0],b] for a,b in zip(w,real)]  # captions use the script's spelling
else:print(f"CHECK CAPTIONS: script has {len(real)} words, heard {len(w)}")
o=dict(dur=len(a)/sr,words=w)
if cuts:
    b=json.load(open(f"{ep}/starts.{l}.json"));e=json.load(open(f"{ep}/timing.en.json"))["dur"]
    assert len(b)==len(cuts)+1,"need one cut per line after the first"
    o["anchors"]=[[0,0]]+[[round(q-.04,3),c] for q,c in zip(b[1:],cuts)]+[[o["dur"],e]]
json.dump(o,open(f"{ep}/timing.{l}.json","w"),ensure_ascii=False);print(*[f"{q[0]}:{q[1]}" for q in w])
