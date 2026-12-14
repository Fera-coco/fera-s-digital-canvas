import numpy as np, wave, json
from scipy.signal import butter, sosfilt
tl=json.load(open('ch_timeline.json')); T=tl['TOTAL']; SR=44100; N=int(T*SR)
rng=np.random.default_rng(5)
src=open('bd_sound.py').read().split('# --- sfx ---')[0]
src=src.replace("starts=np.cumsum([0]+durs[:-1]); T=sum(durs)","T=%f"%T)
g={}; exec(src,g); music=g['music'][:N]
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
sfx=np.zeros(N)
def add(sig,t,gain=1.0):
    i=int(t*SR); j=min(N,i+len(sig)); 
    if i<N: sfx[i:j]+=gain*sig[:j-i]
def tone(f,d,dec):
    t=np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t)*np.exp(-t*dec)
def receive():
    a=tone(740,0.12,30); b=tone(1110,0.16,26); out=np.zeros(int(0.22*SR)); out[:len(a)]+=a; out[int(0.06*SR):int(0.06*SR)+len(b)]+=b; return 0.35*out
def send():
    n=int(0.22*SR); x=bp(rng.standard_normal(n),1500,6000)*np.sin(np.pi*np.linspace(0,1,n))**2*0.18
    p=tone(1320,0.1,40)*0.25; x[int(0.12*SR):int(0.12*SR)+len(p)]+=p[:n-int(0.12*SR)]; return x
def whoosh(d=0.5):
    n=int(d*SR); x=rng.standard_normal(n); out=np.zeros(n); seg=512
    for i in range(0,n,seg):
        u=i/n; fc=500+3000*u
        out[i:i+seg]=bp(x[max(0,i-2048):i+seg],fc*0.6,min(15000,fc*1.5))[-len(out[i:i+seg]):]
    return 0.3*out*np.sin(np.pi*np.linspace(0,1,n))**1.5/(np.abs(out).max()+1e-9)
def bells():
    out=np.zeros(int(2.2*SR))
    for k,f in enumerate([1568,1976,2349,2637,3136]):
        tn=tone(f,1.6,3.2); t2=tone(f*2.01,1.0,5); tn[:len(t2)]+=0.3*t2; i=int(k*0.07*SR); out[i:i+len(tn)]+=tn*0.07
    return out
def tick():
    t=np.arange(int(0.03*SR))/SR; return 0.05*bp(rng.standard_normal(len(t)),2500,7000)*np.exp(-t*150)
add(whoosh(0.6),0.0,0.8)
for kind,t,i in tl['events']:
    if kind=='pop': add(receive() if True else None, t) if None else None
for kind,t,i in tl['events']:
    if kind=='typing':
        for k in range(4): add(tick(),t+0.12+k*0.15)
WHO=json.load(open('ch_who.json'))
for kind,t,i in tl['events']:
    if kind=='pop': add(receive() if WHO[i]=='a' else send(),t)
ce=tl['CHAT_END']
add(whoosh(0.7),ce-0.1,0.9); add(bells(),ce+0.25,1.0)
for dl in [0.0,0.12,0.3,0.5,0.7,0.85,1.0]:
    add(tone(880+dl*400,0.12,30)*0.12,ce+tl['XF']*0+dl+0.2)
n_=min(len(music),len(sfx)); MV=0 if __import__('os').environ.get('NOMUSIC') else 0.5; out=MV*music[:n_]+sfx[:n_]; N=n_
fade=np.ones(N); fo=int(1.5*SR); fade[-fo:]=np.linspace(1,0,fo); out*=fade
out=out/np.abs(out).max()*0.89
st=np.stack([out,out],1)
with wave.open('ch_audio.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype(np.int16).tobytes())
