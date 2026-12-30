"""Beat + sound effects library. In an episode's mix.py:
   from sound import Mix;  M=Mix(voice,out);  M.fx(t,M.pop(),.3) ... ;  M.done()"""
import json,numpy as np,soundfile as sf
pi=np.pi
class Mix:
    def __init__(s,voice,out,bpm=94,beat_out=(),drop=()):
        # times are on the scene clock; anchors (if any) move them to the voice. drop = music fully silent, for suspense before a reveal
        try:A=json.load(open(voice.replace("voice.","timing.").replace(".wav",".json"))).get("anchors")
        except FileNotFoundError:A=None
        s.at=(lambda t:float(np.interp(t,[q[1] for q in A],[q[0] for q in A]))) if A else (lambda t:t);beat_out=[(s.at(a),s.at(b)) for a,b in beat_out];s.drop=[(s.at(a),s.at(b)) for a,b in drop]
        s.sr=44100;s.out=out;v,r=sf.read(voice);v=v.mean(1) if v.ndim>1 else v;s.n=int(len(v)*s.sr/r);v=np.interp(np.arange(s.n)/s.sr,np.arange(len(v))/r,v);s.v=v/abs(v).max()
        s.rng=np.random.default_rng(1);s.m=np.zeros(s.n+s.sr*4);s.f=np.zeros(s.n+s.sr*4);s.beat(bpm,beat_out)
    def add(s,b,t,x,g):
        i=max(0,int(t*s.sr))
        if i<len(b):b[i:i+len(x)]+=g*x[:len(b)-i]
    def fx(s,t,x,g=.3):s.add(s.f,s.at(t),x,g)
    def T(s,d):return np.arange(int(d*s.sr))/s.sr
    def w(s,t):return s.rng.standard_normal(len(t))
    def lp(s,x,k):return np.convolve(x,np.ones(k)/k,"same")
    def hp(s,x):return np.diff(x,prepend=0)
    def beat(s,bpm,off): # off = [(start,end)] seconds where the drums drop out, for tension
        b=60/bpm;hz=lambda k:440*2**((k-69)/12);T,m=s.T,s.m;sw=b*.62
        def pl(f,d=.3):t=T(d);return (np.sin(2*pi*f*t)+.5*np.sin(4*pi*f*t)+.25*np.sin(6*pi*f*t))*np.exp(-t*11)*np.minimum(1,t*400)
        def ba(f):t=T(.4);return np.tanh(2*np.sin(2*pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
        def ki():t=T(.22);return np.sin(2*pi*(48*t+70*(1-np.exp(-t*30))/30))*np.exp(-t*14)
        def ha(d=.05):t=T(d);return s.hp(s.w(t))*np.exp(-t*90)
        def ke(c,d=1.1):t=T(d);return sum(np.sin(2*pi*hz(k)*t+1.2*np.sin(2*pi*hz(k)*t)*np.exp(-t*5)) for k in c)/len(c)*np.exp(-t*2.6)*np.minimum(1,t*150)*(1+.12*np.sin(2*pi*5*t))
        def sn():t=T(.2);return s.lp(s.w(t),3)*1.5*np.exp(-t*20)+.6*np.sin(2*pi*190*t)*np.exp(-t*28)
        A=[(38,[60,65,69,72]),(43,[59,65,69,74]),(36,[59,64,67,71]),(45,[61,64,67,70])];B=[(41,[60,64,69,72]),(40,[59,62,67,74]),(38,[60,65,69,72]),(43,[59,65,69,74])]
        for i in range(int(s.n/s.sr/b)+1):
            t=i*b;q=i//4;r,c=(B if q//4%2 else A)[q%4];k=i%4;dr=not any(a<=t<z for a,z in off)
            if k==0:s.add(m,t,ke(c),.42);s.add(m,t+b+sw,ke(c,.5),.26)
            s.add(m,t,ba(hz([r,r+7,r+12,r+10][k])),.30 if dr else .14)
            if dr:
                if k in(0,2):s.add(m,t,ki(),.75)
                if k==1:s.add(m,t+sw,ki(),.5)
                if k in(1,3):s.add(m,t,sn(),.42)
                s.add(m,t,ha(),.14);s.add(m,t+sw,ha(.04),.09)
            if k==3:s.add(m,t+sw,pl(hz(c[q%4]+12)),.16);s.add(m,t,pl(hz(c[2]+12)),.14)
        s.m[:]=np.tanh(s.lp(m,4)*1.3)
        for q in s.rng.integers(0,s.n,s.n//2000):s.add(s.m,q/s.sr,ha(.004),float(s.rng.uniform(.05,.25)))
    # --- effects
    def pop(s):t=s.T(.12);return np.sin(2*pi*(350*t+2600*t*t))*np.exp(-t*28)
    def ding(s):t=s.T(.8);return (np.sin(2*pi*1760*t)+.6*np.sin(2*pi*2637*t))*np.exp(-t*7)
    def tick(s,i=0):t=s.T(.07);f=500*1.045**i;return np.sin(2*pi*f*t)*np.exp(-t*50)
    def whoosh(s,d=.28,k=6):t=s.T(d);x=s.lp(s.w(t),k);return x/abs(x).max()*np.sin(pi*t/d)**2
    def thud(s,big=1):t=s.T(.35*big);return np.sin(2*pi*(55*t+60*(1-np.exp(-t*25))/25))*np.exp(-t*9/big)+s.lp(s.w(t),12)*2*np.exp(-t*28)
    def crash(s):t=s.T(1.4);x=s.w(t)*np.exp(-t*5)*.6+s.lp(s.w(t),30)*3*np.exp(-t*3);return np.tanh(x+1.3*np.sin(2*pi*(45*t+90*(1-np.exp(-t*18))/18))*np.exp(-t*4))
    def clang(s):t=s.T(1.1);return sum(np.sin(2*pi*f*t)*np.exp(-t*d) for f,d in((523,4),(1187,5),(1873,7),(2741,9)))/3
    def boing(s):t=s.T(.6);return np.sin(2*pi*(180*t+14*np.sin(2*pi*9*t)*np.exp(-t*4)))*np.exp(-t*5)
    def creak(s,d=.6):t=s.T(d);f=170+120*t/d+25*np.sin(2*pi*13*t);return np.tanh(4*np.sin(2*pi*np.cumsum(f)/s.sr))*s.lp(abs(s.w(t)),200)*np.sin(pi*t/d)
    def horn(s,f=(370,466),d=.22):t=s.T(d);return np.tanh(2*sum(np.sin(2*pi*q*t)+.4*np.sin(4*pi*q*t) for q in f))*.5*np.minimum(1,t*80)*np.minimum(1,(d-t)*40)
    def engine(s,d,f=48):t=s.T(d);p=2*pi*np.cumsum(f*(1+.12*np.sin(2*pi*1.3*t)))/s.sr;return np.tanh(2*np.sin(p)+np.sin(2*p+.6)+.5*s.lp(s.w(t),20))*np.minimum(1,t*6)*np.minimum(1,(d-t)*6)
    def ha(s,f=300):
        def one(f):t=s.T(.13);return np.tanh(3*np.sin(2*pi*(f*t-f*.9*t*t)))*np.sin(pi*t/.13)
        x=np.zeros(int(.75*s.sr))
        for i in range(4):y=one(f*(1-.05*i));a=int(i*.17*s.sr);x[a:a+len(y)]+=y
        return s.lp(x,5)
    def bark(s,f=260):t=s.T(.16);return np.tanh(3*np.sin(2*pi*(f*t-500*t*t)))*np.sin(pi*t/.16)*.6
    def fail(s):
        x=[]
        for f,d in((233,.22),(220,.22),(208,.22),(196,.6)):t=s.T(d);x.append(np.tanh(2*np.sin(2*pi*f*t+.8*np.sin(2*pi*6*t)*(d>.5)))*np.minimum(1,t*60)*np.minimum(1,(d-t)*12))
        return np.concatenate(x)*.6
    def sweep(s,up=1):t=s.T(.32);return np.sin(2*pi*(260*t+up*900*t*t))*np.sin(pi*t/.32)
    def broom(s):t=s.T(.3);return s.hp(s.w(t))*np.sin(pi*t/.3)**2*.5
    def done(s):
        n=s.n
        for a,b in s.drop:s.m[int(a*s.sr):int(b*s.sr)]*=.0
        e=np.convolve(abs(s.v),np.ones(4000)/4000,"same");d=1-.5*np.clip(e/.12,0,1);y=s.v*.85+s.m[:n]*.28*d+s.f[:n]*.7*(1-.25*np.clip(e/.12,0,1));k=int(.25*s.sr);y[-k:]*=np.linspace(1,0,k)
        sf.write(s.out,np.tanh(y*1.1).astype("float32"),s.sr)
