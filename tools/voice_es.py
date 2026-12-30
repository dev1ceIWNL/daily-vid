"""Spanish narrator (Supertonic 3, free). python3 tools/voice_es.py <episode dir> [voice=5] [speed=1.15] [pace=1.0]
Reads script.es.txt in small groups of lines so the speech flows, then shortens pauses. Writes voice.es.wav.
Voice 5 matches the pitch and liveliness of the owner's reference narrator (about 186 words per minute)."""
import sherpa_onnx as s,soundfile as sf,numpy as np,sys,os,subprocess
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");k=R+"/.models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/"
ep=sys.argv[1];a=sys.argv[2:]+["5","1.15","1.0"][len(sys.argv)-2:]
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=4,supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=k+'duration_predictor.int8.onnx',text_encoder=k+'text_encoder.int8.onnx',vector_estimator=k+'vector_estimator.int8.onnx',vocoder=k+'vocoder.int8.onnx',tts_json=k+'tts.json',unicode_indexer=k+'unicode_indexer.bin',voice_style=k+'voice.bin'))))
L=[l.strip() for l in open(ep+"/script.es.txt",encoding="utf8") if l.strip()];out=[]
for i in range(0,len(L),2):
    g=s.GenerationConfig();g.sid=int(a[0]);g.num_steps=16;g.speed=float(a[1]);g.extra['lang']='es';r=t.generate(" ".join(L[i:i+2]),g);x=np.array(r.samples);j=np.where(abs(x)>.01)[0];out+=[x[max(0,j[0]-300):j[-1]+1500],np.zeros(int(.3*r.sample_rate))]
sf.write(ep+"/raw.wav",np.concatenate(out),r.sample_rate);subprocess.run([sys.executable,R+"/tools/tighten.py",ep+"/raw.wav",ep+"/voice.es.wav",a[2]],check=True);os.remove(ep+"/raw.wav")
