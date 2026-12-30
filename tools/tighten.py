"""Shorten the pauses of a narration and set its pace.
python3 tools/tighten.py in.wav out.wav [speed=1.0] [short=0.08] [long=0.15]   (pauses over .25 s become `long`, the rest `short`)"""
import sys,subprocess,numpy as np,soundfile as sf
i,o=sys.argv[1:3];sp,sh,lo=[float(q) for q in (sys.argv[3:]+["1.0","0.08","0.15"][len(sys.argv)-3:])]
x,sr=sf.read(i);x=x if x.ndim==1 else x.mean(1);x=x/abs(x).max();h=int(.01*sr);e=np.array([np.sqrt((x[k:k+h]**2).mean()) for k in range(0,len(x),h)]);q=np.convolve(e<.012,np.ones(1),"same")>0
seg=[];s=0
for k in range(1,len(q)+1):
    if k==len(q) or q[k]!=q[s]:seg.append((s,k,q[s]));s=k
out=[];F=int(.006*sr)
for n,(a,b,z) in enumerate(seg):
    y=x[a*h:b*h];d=(b-a)*.01
    if z and n in(0,len(seg)-1):y=y[-int(.05*sr):] if n==0 else y[:int(.2*sr)]
    elif z and d>sh+.02:
        t=int((lo if d>.25 else sh)*sr);p=t//2
        if len(y)>t:l,r=y[:p].copy(),y[len(y)-(t-p):].copy();l[-F:]*=np.linspace(1,0,F);r[:F]*=np.linspace(0,1,F);y=np.concatenate([l,r])
    out.append(y)
sf.write(o+".tmp.wav",np.concatenate(out),sr);subprocess.run(["ffmpeg","-v","error","-y","-i",o+".tmp.wav","-af",f"atempo={sp},loudnorm=I=-16:TP=-1.5","-ar","44100","-ac","1",o],check=True)
import os;os.remove(o+".tmp.wav");print(o,round(sf.info(i).duration,1),"->",round(sf.info(o).duration,1),"s")
