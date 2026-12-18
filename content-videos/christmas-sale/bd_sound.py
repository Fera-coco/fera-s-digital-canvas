import numpy as np, wave
from scipy.signal import butter, sosfilt
SR=44100
durs=[3.4,6.4,1.9,5.8,2.8,4.6,1.4,5.4,6.0,2.6,2.6]
starts=np.cumsum([0]+durs[:-1]); T=sum(durs)
N=int(T*SR); mix=np.zeros(N); sfx=np.zeros(N)
rng=np.random.default_rng(7)
def add(buf,sig,t,g=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); buf[i:j]+=g*sig[:j-i]
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
# --- music: 96 bpm lo-fi bed ---
bpm=96; beat=60/bpm
def note(f,d,amp=0.15):
    t=np.arange(int(d*SR))/SR
    s=np.sin(2*np.pi*f*t)+0.35*np.sin(2*np.pi*2*f*t)+0.15*np.sin(2*np.pi*3*f*t)
    env=np.minimum(1,t/0.08)*np.exp(-t*0.9)
    return amp*s*env
chords=[[261.63,329.63,392.00,493.88],[220.0,261.63,329.63,392.0],[174.61,220.0,261.63,329.63],[196.0,246.94,293.66,349.23]]
bar=4*beat; t=0; k=0
pad=np.zeros(N)
while t<T:
    for f in chords[k%4]: add(pad,note(f,bar*1.1,0.06),t)
    add(pad,note(chords[k%4][0]/2,bar,0.16),t)
    t+=bar; k+=1
pad=lp(pad,2200)
drums=np.zeros(N); t=0; b=0
while t<T:
    tk=np.arange(int(0.25*SR))/SR
    if b%2==0:  # kick
        add(drums,0.55*np.sin(2*np.pi*(50+90*np.exp(-tk*30))*tk)*np.exp(-tk*9),t)
    else:  # soft snare/clap
        add(drums,0.18*bp(rng.standard_normal(len(tk)),1200,5000)*np.exp(-tk*22),t)
    for h in (0,0.5):  # hats
        th=np.arange(int(0.05*SR))/SR
        add(drums,0.05*bp(rng.standard_normal(len(th)),7000,12000)*np.exp(-th*80),t+h*beat)
    t+=beat; b+=1
music=pad+drums
fade=np.ones(N); fi=int(0.8*SR); fo=int(2.0*SR); fade[:fi]=np.linspace(0,1,fi); fade[-fo:]=np.linspace(1,0,fo)
music*=fade
# --- sfx ---
def whoosh(d=0.45,up=True):
    n=int(d*SR); x=rng.standard_normal(n); out=np.zeros(n); seg=256
    for i in range(0,n,seg):
        u=i/n; fc=(400+3600*u) if up else (4000-3600*u)
        out[i:i+seg]=bp(x[max(0,i-1024):i+seg],max(100,fc*0.6),min(16000,fc*1.4))[-len(out[i:i+seg]):]
    env=np.sin(np.pi*np.linspace(0,1,n))**1.5
    return 0.35*out*env/ (np.abs(out).max()+1e-9)
def pop(f=900,d=0.12,a=0.4):
    t=np.arange(int(d*SR))/SR
    return a*np.sin(2*np.pi*(f*(1+1.5*np.exp(-t*40)))*t)*np.exp(-t*35)
def click():
    t=np.arange(int(0.04*SR))/SR; return 0.3*bp(rng.standard_normal(len(t)),2000,8000)*np.exp(-t*120)
S=dict(zip(['intro','hero','k1','scroll','pop','papers','k2','cmp','det','dash','end'],starts))
# intro: soft pops for label, wordmark, highlight
add(sfx,pop(700,0.15,0.25),S['intro']+0.12); add(sfx,pop(520,0.2,0.35),S['intro']+0.45); add(sfx,whoosh(0.4),S['intro']+1.0,0.5); add(sfx,pop(1100,0.1,0.2),S['intro']+1.4)
add(sfx,whoosh(0.5),S['intro']+2.9,0.9)
add(sfx,whoosh(1.4,True),S['hero']+0.7,0.22); add(sfx,whoosh(1.2,False),S['hero']+3.1,0.2); add(sfx,whoosh(1.0,True),S['hero']+4.5,0.2)
for i in range(2): add(sfx,pop(820+i*160,0.12,0.38),S['k1']+0.08+i*0.22)
add(sfx,whoosh(0.35),S['k1']-0.1,0.5)
add(sfx,whoosh(1.2,True),S['scroll']+0.5,0.22); add(sfx,whoosh(1.4,False),S['scroll']+3.0,0.5); add(sfx,whoosh(0.35),S['scroll']-0.1,0.5)
add(sfx,pop(600,0.18,0.45),S['pop']+0.05); add(sfx,click(),S['pop']+2.2)
add(sfx,whoosh(1.2,False),S['papers']+0.4,0.4); add(sfx,whoosh(1.1,True),S['papers']+2.5,0.22); add(sfx,whoosh(0.35),S['k2']-0.1,0.5); add(sfx,pop(900,0.12,0.38),S['k2']+0.08)
add(sfx,whoosh(0.35),S['cmp']-0.1,0.5); add(sfx,whoosh(1.4,False),S['cmp']+0.7,0.25); add(sfx,whoosh(1.2,False),S['cmp']+3.5,0.3)
add(sfx,whoosh(0.35),S['det']-0.1,0.5); add(sfx,whoosh(1.2,False),S['det']+0.9,0.3); add(sfx,click(),S['det']+3.5); add(sfx,whoosh(1.1,False),S['det']+4.3,0.25)
add(sfx,whoosh(0.35),S['dash']-0.1,0.5)
add(sfx,whoosh(0.5),S['end']-0.15,0.6); add(sfx,pop(660,0.25,0.35),S['end']+0.1)
out=0.75*music+sfx
out=out/np.abs(out).max()*0.89
st=np.stack([out,out],1)
with wave.open('motion_audio.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype(np.int16).tobytes())
print(T)
