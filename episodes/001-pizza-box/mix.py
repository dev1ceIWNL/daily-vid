import sys,json,numpy as np,soundfile as sf
sr=44100;v,s0=sf.read(sys.argv[1]);n=int(len(v)*sr/s0);v=np.interp(np.arange(n)/sr,np.arange(len(v))/s0,v);v/=abs(v).max()
rng=np.random.default_rng(1);m=np.zeros(n+sr*2);fx=np.zeros(n+sr*2)
AN=json.load(open(sys.argv[1].replace('voice.','timing.').replace('.wav','.json'))).get('anchors',[[0,0],[1000,1000]])
def add(b,t,x,g):
    if b is fx:t=float(np.interp(t,[a[1] for a in AN],[a[0] for a in AN]))  # effects follow the scene clock
    i=int(t*sr)
    if i<len(b):b[i:i+len(x)]+=g*x[:len(b)-i]
T=lambda d:np.arange(int(d*sr))/sr
def pluck(f,d=.35):t=T(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*11)*np.minimum(1,t*400)
def bass(f):t=T(.4);return np.tanh(2*np.sin(2*np.pi*f*t))*np.exp(-t*6)*np.minimum(1,t*200)
def kick():t=T(.22);return np.sin(2*np.pi*(48*t+70*(1-np.exp(-t*30))/30))*np.exp(-t*14)
def hp(x):return np.diff(x,prepend=0)
def hat(d=.05):t=T(d);return hp(rng.standard_normal(len(t)))*np.exp(-t*90)
def snap():t=T(.12);return hp(rng.standard_normal(len(t)))*np.exp(-t*35)
b=60/94;hz=lambda k:440*2**((k-69)/12)
def lp(x,k):return np.convolve(x,np.ones(k)/k,"same")
def keys(c,d=1.1):t=T(d);return sum((np.sin(2*np.pi*hz(k)*t+1.2*np.sin(2*np.pi*hz(k)*t)*np.exp(-t*5))) for k in c)/len(c)*np.exp(-t*2.6)*np.minimum(1,t*150)*(1+.12*np.sin(2*np.pi*5*t))
def sn():t=T(.2);return lp(rng.standard_normal(len(t)),3)*1.5*np.exp(-t*20)+.6*np.sin(2*np.pi*190*t)*np.exp(-t*28)
ch=[(38,[60,65,69,72]),(43,[59,65,69,74]),(36,[59,64,67,71]),(45,[61,64,67,70])]
sw=b*.62
for i in range(int(n/sr/b)+1):
    t=i*b;r,c=ch[(i//4)%4];k=i%4
    if k==0:add(m,t,keys(c),.42);add(m,t+b+sw,keys(c,.5),.26)
    add(m,t,bass(hz([r,r+7,r+12,r+10][k])),.30);
    if k in(0,2):add(m,t,kick(),.75)
    if k==1:add(m,t+sw,kick(),.5)
    if k in(1,3):add(m,t,sn(),.42)
    add(m,t,hat(),.14);add(m,t+sw,hat(.04),.09)
    if k==3:add(m,t+sw,pluck(hz(c[(i//4)%4]+12),.3),.16);add(m,t,pluck(hz(c[2]+12),.3),.14)
m=np.tanh(lp(m,4)*1.3)
for q in rng.integers(0,n,260):add(m,q/sr,hat(.004),float(rng.uniform(.05,.25)))
m+=.006*rng.standard_normal(len(m))
def iris():t=T(.32);return np.sin(2*np.pi*(260*t+900*t*t))*np.sin(np.pi*t/.32)
def bark():t=T(.16);return np.tanh(3*np.sin(2*np.pi*(260*t-500*t*t)))*np.sin(np.pi*t/.16)*.6
def stab():t=T(.1);return (rng.standard_normal(len(t))*np.exp(-t*70)+np.sin(2*np.pi*160*t)*np.exp(-t*40))
def popf():t=T(.12);return np.sin(2*np.pi*(350*t+2600*t*t))*np.exp(-t*28)
def ding():t=T(.8);return (np.sin(2*np.pi*1760*t)+.6*np.sin(2*np.pi*2637*t))*np.exp(-t*7)
def noise(d,k):t=T(d);x=np.convolve(rng.standard_normal(len(t)),np.ones(k)/k,"same");return x/abs(x).max()*np.sin(np.pi*t/d)**2
def splat():t=T(.4);x=np.convolve(rng.standard_normal(len(t)),np.ones(25)/25,"same");return x*4*np.exp(-t*13)+np.sin(2*np.pi*(200*t-180*t*t))*np.exp(-t*12)
def buzz():t=T(.45);return np.sign(np.sin(2*np.pi*150*t))*.5*np.exp(-t*5)
for t in[.36,.74,1.12,1.45,1.78,2.1,2.45]:add(fx,t,stab(),.3)
for t in[3.0,5.05,7.55,8.45,11.1]:add(fx,t-.05,noise(.28,6),.28)
for t in[1.14,4.24,5.2,9.12,10.64,11.68]:add(fx,t,popf(),.3)
for t in[3.35,4.0]:x=hp(noise(.45,2));add(fx,t,x/abs(x).max(),.18)
for t in[7.12,12.28]:add(fx,t,ding(),.16)
add(fx,7.98,splat(),.55);add(fx,8.05,buzz(),.12);add(fx,8.7,noise(2.4,3),.05);add(fx,11.25,noise(1.9,3),.06)

for t in[5.05,11.15]:add(fx,t,iris(),.16)
for t in[7.66,7.86]:add(fx,t,bark(),.2)
for t in[4.5,4.74,4.98]:add(fx,t,stab(),.14)
e=np.convolve(abs(v),np.ones(4000)/4000,"same");duck=1-.45*np.clip(e/.12,0,1)
y=v*.8+m[:n]*.30*duck+fx[:n]*.8;f=int(.25*sr);y[-f:]*=np.linspace(1,0,f)
sf.write(sys.argv[2],np.tanh(y*1.1).astype("float32"),sr)
