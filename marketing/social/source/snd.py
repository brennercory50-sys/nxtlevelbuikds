# 7 s original music bed, made from scratch (no samples, no licence needed): python snd.py out.wav seed root
import numpy as np, soundfile as sf, sys
from scipy.signal import butter,sosfilt
sr=48000;N=7*sr;rng=np.random.default_rng(int(sys.argv[2]));R=int(sys.argv[3])
t=lambda d:np.arange(int(sr*d))/sr
def flt(x,f,k='low'):return sosfilt(butter(2,np.array(f)/(sr/2),k,output='sos'),x,axis=0)
B=np.zeros((N,2));side=np.ones(N)
def add(x,at,g=1,pan=0):
    i=int(at*sr);x=x if x.ndim==2 else np.stack([x*(1-max(0,pan)),x*(1+min(0,pan))],1);n=min(len(x),N-i)
    if n>0:B[i:i+n]+=x[:n]*g
hz=lambda m:440*2**((m-69)/12)
def saw(f,d):return sum(2*((f*2**(k/12)*d+rng.random())%1)-1 for k in(-.09,-.04,0,.05,.1))/5
def impact():
    d=t(1.8);return np.tanh(2*np.sin(2*np.pi*(40*d+5*(1-np.exp(-d/.09))))*np.exp(-d/.45))+flt(rng.normal(size=len(d)),900)*np.exp(-d/.2)
d=t(.4);kick=np.tanh(1.8*np.sin(2*np.pi*(48*d+3.6*(1-np.exp(-d/.035))))*np.exp(-d/.15))
d=t(.3);clap=flt(rng.normal(size=len(d)),[900,6500],'band')*np.exp(-d/.08)
d=t(.07);hat=flt(rng.normal(size=len(d)),8000,'high')*np.exp(-d/.018)
bpm=.5;sw=80/24
for b in range(14):
    a=b*bpm
    i=int(a*sr);n=int(.3*sr);e=.35+.65*np.linspace(0,1,n)**.8
    if a>=sw-.1 or b%2==0:side[i:i+n]=np.minimum(side[i:i+n],e[:len(side[i:i+n])])
chords=[[0,3,7,12],[-4,0,3,8],[3,7,10,15],[-2,2,5,10]]
for j,c in enumerate(chords):
    at=j*1.75;d=t(1.8);env=np.minimum(1,np.minimum(d/.03,(1.8-d)/.08));f=900 if at<sw-.2 else 3200
    add(np.stack([flt(sum(saw(hz(R+12+m),d) for m in c)*env,f) for _ in(0,1)],1),at,.06)
    for s in range(7):q=t(.24);f0=hz(R-12+c[0]);add(np.tanh(2*np.sin(2*np.pi*f0*q))*np.minimum(1,(.24-q)/.03)*np.minimum(1,q/.004),at+s*.25,.16)
B*=side[:,None]
for b in range(14):
    a=b*bpm
    if a>=sw-.1 or b%2==0:add(kick,a,.5)
    if a>=sw-.1 and b%2:add(clap,a,.3)
    if a>=1.5:add(hat,a+.25,.16,.3)
add(impact(),0,.5);add(impact(),sw,.6)
d=t(.8);add(flt(rng.normal(size=len(d)),[1500,9000],'band')*(d/.8)**2.5,sw-.8,.22)
f=int(.5*sr);B[-f:]*=np.linspace(1,0,f)[:,None]**1.5
B=np.tanh(B*1.5/np.abs(B).max()*1.1);sf.write(sys.argv[1],B*.8,sr)
