"""Free narrator for drafts. python3 tools/voice_free.py <episode dir> <en|es>
Reads script.<lang>.txt (one sentence per line), writes voice.<lang>.wav and starts.<lang>.json (start time of each line)."""
import sys,os,json,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");sys.path.insert(0,R+"/.models/pylib-tts")
import sherpa_onnx as s,numpy as np,soundfile as sf
ep,l=sys.argv[1:3]
if l=="es":
    k=R+"/.models/vits-piper-es_MX-claude-high/";m=s.OfflineTtsModelConfig(vits=s.OfflineTtsVitsModelConfig(model=glob.glob(k+"*.onnx")[0],lexicon="",tokens=k+"tokens.txt",data_dir=k+"espeak-ng-data"),num_threads=4);sid,sp=0,1.12
else:
    k=R+"/.models/kokoro-en-v0_19/";m=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=k+"model.onnx",voices=k+"voices.bin",tokens=k+"tokens.txt",data_dir=k+"espeak-ng-data"),num_threads=4);sid,sp=6,1.12
tts=s.OfflineTts(s.OfflineTtsConfig(model=m));out=[];st=[]
for t in filter(str.strip,open(f"{ep}/script.{l}.txt",encoding="utf8")):
    a=tts.generate(t.strip(),sid=sid,speed=sp);sr=a.sample_rate;x=np.array(a.samples);i=np.where(abs(x)>.01)[0]
    if not out:out.append(np.zeros(int(.1*sr)))
    st.append(round(sum(map(len,out))/sr,3));out+=[x[max(0,i[0]-200):i[-1]+1200],np.zeros(int(.14*sr))]
out.append(np.zeros(int(.5*sr)));sf.write(f"{ep}/voice.{l}.wav",np.concatenate(out).astype("float32"),sr);json.dump(st,open(f"{ep}/starts.{l}.json","w"));print(st,sum(map(len,out))/sr)
