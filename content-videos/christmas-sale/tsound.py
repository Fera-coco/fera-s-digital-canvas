import numpy as np, wave, json
from scipy.signal import butter, sosfilt
tl=json.load(open('types_tl.json')); T=tl['TOTAL']; SR=44100; N=int(T*SR); st=tl['starts']
rng=np.random.default_rng(9)
src=open('bd_sound.py').read().split('# --- sfx ---')[0].replace("starts=np.cumsum([0]+durs[:-1]); T=sum(durs)","T=%f"%T)
g={}; exec(src,g); music=g['music'][:N]
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
sfx=np.zeros(N)
def add(sig,t,gain=1.0):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N: sfx[i:j]+=gain*sig[:j-i]
def tone(f,d,dec):
    t=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t)*np.exp(-t*dec)
def whoosh(d=0.45):
    n=int(d*SR); x=rng.standard_normal(n); out=np.zeros(n); seg=512
    for i in range(0,n,seg):
        fc=500+3000*i/n; out[i:i+seg]=bp(x[max(0,i-2048):i+seg],fc*0.6,min(15000,fc*1.5))[-len(out[i:i+seg]):]
    return 0.3*out*np.sin(np.pi*np.linspace(0,1,n))**1.5/(np.abs(out).max()+1e-9)
def pop(f): return 0.13*tone(f,0.09,45)
def scratch():
    n=int(0.3*SR); return 0.08*bp(rng.standard_normal(n),1500,5000)*np.linspace(1,0.2,n)
def ding():
    a=tone(1318,0.6,6)*0.16; b=tone(1976,0.5,8)*0.08; a[:len(b)]+=b; return a
def bells():
    out=np.zeros(int(2.2*SR))
    for k,f in enumerate([1568,1976,2349,2637,3136]):
        tn=tone(f,1.6,3.2); t2=tone(f*2.01,1.0,5); tn[:len(t2)]+=0.3*t2; i=int(k*0.07*SR); out[i:i+len(tn)]+=tn*0.07
    return out
for k in range(3): add(pop(700+k*120),st['intro']+0.15+k*0.2)
add(pop(1100),st['intro']+0.9)
for i in range(4):
    s=st['card%d'%i]; add(whoosh(),s-0.05,0.8)
    n=tl['nel'][i]
    for k in range(n): add(pop(820+(k%4)*90),s+0.55+k*0.16)
    tf=tl['tf'][i]; add(scratch(),s+tf+0.35); add(ding(),s+tf+0.7)
add(whoosh(0.6),st['end']-0.1,0.9); add(bells(),st['end']+0.2)
MV=0 if __import__('os').environ.get('NOMUSIC') else 0.5; out=MV*music+sfx; fo=int(1.5*SR); out[-fo:]*=np.linspace(1,0,fo)
out=out/np.abs(out).max()*0.89; s2=np.stack([out,out],1)
with wave.open('ty_audio.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s2*32767).astype(np.int16).tobytes())
