"""Stretch a finished scene to a new voice. python3 tools/retime.py <episode dir> <lang>   (run after align.py)
clock.json = [[scene time, script line, word], ...]: the word that each scene time must land on. Writes anchors into timing.<lang>.json."""
import json,sys,re,unicodedata
ep,l=sys.argv[1:3];norm=lambda q:re.sub(r"[^a-z0-9]","",unicodedata.normalize("NFD",q.lower()))
p=f"{ep}/timing.{l}.json";o=json.load(open(p));W=o["words"];txt=open(f"{ep}/script.{l}.txt",encoding="utf8").read()
try:
    for a,b in json.load(open(f"{ep}/captions.{l}.json")):txt=txt.replace(a,b)
except FileNotFoundError:pass
i=0;at={}
for n,line in enumerate([q for q in txt.split("\n") if q.strip()],1):
    at[n]=[(norm(w),W[i+k][0]) for k,w in enumerate(line.split())];i+=len(line.split())
assert i==len(W),("words differ",i,len(W))
A=[[0,0]]
for t,n,w in json.load(open(f"{ep}/clock.json")):
    v=next(q[1] for q in at[n] if q[0]==w)-.04
    if v<=A[-1][0]+.03:v=A[-1][0]+.03
    A.append([round(v,3),t])
A.append([o["dur"],A[-1][1]+(o["dur"]-A[-1][0])]);o["anchors"]=A;json.dump(o,open(p,"w"),ensure_ascii=False)
r=[(round((b[1]-a[1])/(b[0]-a[0]),2),a[1]) for a,b in zip(A,A[1:])];print("dur",o["dur"],"fastest/slowest stretches (speed, scene time):",sorted(r)[:5],sorted(r)[-6:])
