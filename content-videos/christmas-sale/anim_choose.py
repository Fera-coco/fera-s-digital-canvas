exec(open("design2.py").read().rsplit("if __name__=='__main__':",1)[0])
exec(open("choose_prelude.py").read())
import cv2, subprocess, wave
FPS=30
x0,y0,x1,y1=CARD
CLIP=(x0,y0+150,x1,y1)
items,TOT=LAY
VIS=CLIP[3]-CLIP[1]
# ---------- static layers ----------
bgimg=BG.copy()
pl=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(pl).rounded_rectangle((W/2-215,H-185,W/2+215,H-95),radius=45,fill=(150,10,22,230))
ImageDraw.Draw(pl).text((W/2,H-140),"Fera’s Studio",font=ImageFont.truetype('IS-normal.ttf',58),fill=(255,236,210,255),anchor='mm')
card=Image.new('RGBA',(W,H),(0,0,0,0))
sh=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((x0+6,y0+20,x1+6,y1+26),radius=46,fill=(40,0,6,120))
card=Image.alpha_composite(card,sh.filter(ImageFilter.GaussianBlur(26)))
cv=Image.new('RGBA',(x1-x0,y1-y0),(0,0,0,0)); cd=ImageDraw.Draw(cv)
cd.rounded_rectangle((0,0,x1-x0-1,y1-y0-1),radius=44,fill=(250,243,232,255))
for yy in range(170,y1-y0,46):
    for xx in range(20+(yy//46%2)*23,x1-x0,46): cd.ellipse((xx,yy,xx+3,yy+3),fill=(232,220,200,255))
cd.rounded_rectangle((0,0,x1-x0-1,150),radius=44,fill=(214,26,38,255)); cd.rectangle((0,100,x1-x0-1,150),fill=(214,26,38,255))
mask=Image.new('L',cv.size,0); ImageDraw.Draw(mask).rounded_rectangle((0,0,cv.width-1,cv.height-1),radius=44,fill=255)
cvm=Image.new('RGBA',cv.size,(0,0,0,0)); cvm.paste(cv,(0,0),mask); card.alpha_composite(cvm,(x0,y0))
d=ImageDraw.Draw(card)
d.line((x0+36,y0+78,x0+52,y0+62),fill='white',width=4); d.line((x0+36,y0+78,x0+52,y0+94),fill='white',width=4)
a_=avatar_ada(84); card.alpha_composite(a_,(x0+72,y0+34))
d.text((x0+176,y0+52),'Ada',font=F('Inter-SemiBold.otf',38),fill='white')
hat=HAT.resize((240,int(240*HAT.height/HAT.width)),Image.LANCZOS).rotate(-8,expand=True,resample=Image.BICUBIC)
card.alpha_composite(hat,(x0-62,y0-122))
chatbg=np.array(card.crop(CLIP))[...,:3].copy()
def stat(text):
    im=Image.new('RGBA',(400,40),(0,0,0,0)); ImageDraw.Draw(im).text((0,0),text,font=F('Inter-Regular.otf',26),fill=(255,214,214,255)); return im
ST={'online':stat('online'),'typing':stat('typing…')}
# bubble sprites
def sprite(who,lines,w,h,i):
    w=int(w); im=Image.new('RGBA',(w+40,int(h)+16),(0,0,0,0)); bubble_x=20
    bubble(im,bubble_x,4,w,h,who) if False else None
    lay=im; dd=ImageDraw.Draw(lay)
    fill=(255,255,255,255) if who=='a' else (217,253,211,255)
    dd.rounded_rectangle((bubble_x+3,8,bubble_x+w+3,4+h+4),radius=22,fill=(0,0,0,28))
    dd.rounded_rectangle((bubble_x,4,bubble_x+w,4+h),radius=22,fill=fill)
    if who=='a': dd.polygon([(bubble_x+8,4),(bubble_x-14,4),(bubble_x+8,26)],fill=fill)
    else: dd.polygon([(bubble_x+w-8,4),(bubble_x+w+14,4),(bubble_x+w-8,26)],fill=fill)
    for k,l in enumerate(lines): draw_rich(lay,bubble_x+24,4+14+k*44,l,BF,(28,28,28))
    tm='9:4%d PM'%min(9,1+i//2); tx=bubble_x+w-(140 if who=='f' else 104); ty=4+h-30
    dd.text((tx,ty),tm,font=TF,fill=(120,120,120))
    if who=='f': ticks(dd,bubble_x+w-38,ty+4)
    return lay
SPR=[CUSTOM[i] if i in CUSTOM else sprite(who,lines,w,h,i) for i,(who,lines,w,h,y) in enumerate(items)]
TYP=Image.new('RGBA',(160,90),(0,0,0,0)); td=ImageDraw.Draw(TYP)
td.rounded_rectangle((23,8,143,72),radius=22,fill=(0,0,0,28)); td.rounded_rectangle((20,4,140,68),radius=22,fill=(255,255,255,255)); td.polygon([(28,4),(6,4),(28,26)],fill=(255,255,255,255))
# twinkle layer: glow spots on bright pine lights + bokeh
arr=np.array(bgimg).astype(np.float32)
bright=(arr[...,0]>235)&(arr[...,1]>205)&(arr[...,2]<200)
ys,xs=np.nonzero(bright)
random.seed(3); pts=[]
for _ in range(400):
    if len(xs)==0: break
    k=random.randrange(len(xs)); x,y=xs[k],ys[k]
    if all((x-px)**2+(y-py)**2>40**2 for px,py,_ in pts): pts.append((x,y,random.random()*6.28))
    if len(pts)>=28: break
glow=[np.zeros((H,W,3),np.float32) for _ in range(3)]
for j,(x,y,ph) in enumerate(pts):
    g=glow[j%3]; cv2.circle(g,(int(x),int(y)),22,(255,210,140),-1)
for j in range(3): glow[j]=cv2.GaussianBlur(glow[j],(0,0),14)*0.55
BASE=arr
def bg_frame(t):
    f=BASE.copy()
    for j in range(3): f+=glow[j]*(0.5+0.5*math.sin(t*2.2+j*2.1))
    return np.clip(f,0,255)
cardA=np.array(card).astype(np.float32); plA=np.array(pl).astype(np.float32)
def comp(dst,lay,dy=0,alpha=1.0):
    src=np.roll(lay,dy,axis=0) if dy else lay
    a=src[...,3:4]/255*alpha; dst[:]=dst*(1-a)+src[...,:3]*a

HK=Image.new('RGBA',(W,H),(0,0,0,0)); hd=ImageDraw.Draw(HK)
_hf=F('Inter-Bold.otf',52); _ht="Which website do I need?"
_tw=hd.textlength(_ht,font=_hf)+80
hd.rounded_rectangle(((W-_tw)/2-30,62,(W+_tw)/2+30,162),radius=50,fill=(255,255,255,245))
hd.text((W/2-30,112),_ht,font=_hf,fill=(150,10,22,255),anchor='mm')
_e=emoji_img('\U0001F914',56); HK.alpha_composite(_e,(int(W/2-30+hd.textlength(_ht,font=_hf)/2+14),84))
HKA=np.array(HK).astype(np.float32)
# ---------- timeline ----------
events=[]; t=0.75
for i,(who,lines,w,h,y) in enumerate(items):
    L=sum(len(l) for l in lines)
    if who=='a':
        events.append(('typing',t,i)); t+=0.55
    else: t+=0.25
    events.append(('pop',t,i)); t+=0.4+(EXTRA.get(i) or min(1.5,L/42))
CHAT_END=t+0.7; XF=0.5; END_HOLD=3.9; TOTAL=CHAT_END+XF+END_HOLD
pops={i:tt for k,tt,i in events if k=='pop'}; typs={i:tt for k,tt,i in events if k=='typing'}
def target_y(t):
    shown=[i for i in pops if pops[i]<=t]; n=max(shown)+1 if shown else 0
    bottom=items[n-1][4]+items[n-1][3] if n else 0
    typing=[i for i in typs if typs[i]<=t<pops[i]]
    if typing: bottom=items[typing[0]][4]+70
    return max(0,bottom+40-VIS+40)
changes=sorted(set([tt for _,tt,_ in events]))
def yoff_at(t):
    prev=0
    for c in changes:
        if c>t: break
        tgt=target_y(c); u=min(1,(t-c)/0.35); u=u*u*(3-2*u)
        prev=prev+(tgt-prev)*u if u<1 else tgt
    return prev
ss=lambda u:(lambda x:x*x*(3-2*x))(max(0,min(1,u)))
def chat_frame(t):
    reg=chatbg.astype(np.float32).copy(); rh,rw=reg.shape[:2]
    yo=yoff_at(t); base=40
    pil=Image.fromarray(reg.astype(np.uint8)).convert('RGBA')
    for i,(who,lines,w,h,y) in enumerate(items):
        if i not in pops or t<pops[i]: continue
        u=ss((t-pops[i])/0.22); s=0.86+0.14*u
        sp=SPR[i]
        if u<1:
            sp=sp.resize((max(1,int(sp.width*s)),max(1,int(sp.height*s))),Image.BILINEAR)
            a=np.array(sp); a[...,3]=(a[...,3]*u).astype(np.uint8); sp=Image.fromarray(a)
        yy=int(base+y-yo+(SPR[i].height-sp.height))
        xx=(40-20) if who=='a' else (rw-40-w-20)+(SPR[i].width-sp.width)
        if yy>rh or yy+sp.height<0: continue
        pil.alpha_composite(sp,(int(xx),yy)) if 0<=yy and yy+sp.height<=rh else pil.paste(sp,(int(xx),yy),sp)
    for i in typs:
        if typs[i]<=t<pops[i]:
            yy=int(base+items[i][4]-yo); tp=TYP.copy(); dd=ImageDraw.Draw(tp)
            for k in range(3):
                ph=(math.sin((t-typs[i])*9-k*0.9)+1)/2
                cx=20+30+k*26; cy=36-ph*6; dd.ellipse((cx-7,cy-7,cx+7,cy+7),fill=(150,150,150,255))
            pil.paste(tp,(20,yy),tp)
    return np.array(pil.convert('RGB')).astype(np.float32), any(typs[i]<=t<pops[i] for i in typs)
# ---------- end card ----------
def endcard():
    im=bg2().convert('RGBA'); d=ImageDraw.Draw(im)
    IS=ImageFont.truetype('IS-italic.ttf',96); ISn=ImageFont.truetype('IS-normal.ttf',96)
    return im
END_BG=np.array(bg2()).astype(np.float32)
banner=Image.open('banner.png'); _b=np.array(banner).astype(int); _r,_g,_bb=_b[...,0],_b[...,1],_b[...,2]
_grey=(abs(_r-_g)<16)&(abs(_g-_bb)<16)&(_r>150)&(_r<245)
_b[...,:3]=np.where(_grey[...,None],255,_b[...,:3]); banner=Image.fromarray(_b.astype(np.uint8),'RGBA'); banner=banner.resize((900,int(900*banner.height/banner.width)),Image.LANCZOS)
bd=ImageDraw.Draw(banner); bb=(int(900*0.17),int(banner.height*0.33),int(900*0.97),int(banner.height*0.92))
bd.text(((bb[0]+bb[2])/2,(bb[1]+bb[3])/2),'25% OFF',font=F('Inter-Black.otf',118) if __import__('os').path.exists(INTER+'Inter-Black.otf') else F('Inter-Bold.otf',118),fill=(255,236,210),anchor='mm')
def txt(text,font,fill):
    d0=ImageDraw.Draw(Image.new('L',(1,1))); b=d0.textbbox((0,0),text,font=font)
    im=Image.new('RGBA',(b[2]-b[0]+20,b[3]-b[1]+30),(0,0,0,0)); ImageDraw.Draw(im).text((10-b[0],10-b[1]),text,font=font,fill=fill); return im
EL=[]
EL.append((txt('Christmas',ImageFont.truetype('IS-italic.ttf',110),(255,236,210,255)),330,0.0))
EL.append((txt('website sale',ImageFont.truetype('IS-normal.ttf',110),(255,236,210,255)),450,0.12))
EL.append((banner,585,0.3))
# price card
pc=Image.new('RGBA',(880,430),(0,0,0,0)); p=ImageDraw.Draw(pc)
p.rounded_rectangle((0,0,879,429),radius=36,fill=(250,243,232,245))
rows=[('Landing page','₦150,000','₦112,500'),('Business website','₦300,000','₦225,000'),('Online store','₦450,000','₦337,500'),('Full store','₦650,000','₦487,500')]
for k,(n_,o_,s_) in enumerate(rows):
    yy=50+k*92; p.text((44,yy+2),n_,font=F('Inter-SemiBold.otf',32),fill=(40,24,20))
    p.text((600,yy+4),o_,font=F('Inter-Regular.otf',28),fill=(150,130,125),anchor='ra')
    ow=p.textlength(o_,font=F('Inter-Regular.otf',28)); p.line((600-ow,yy+22,600,yy+22),fill=(176,18,32),width=3)
    p.text((836,yy),s_,font=F('Inter-Bold.otf',38),fill=(176,18,32),anchor='ra')
    if k<3: p.line((44,yy+70,836,yy+70),fill=(230,218,200),width=2)
EL.append((pc,1010,0.5))
EL.append((txt('Mon 14 – Sun 20 Dec  ·  Pay 50% to start',F('Inter-SemiBold.otf',38),(255,236,210,255)),1470,0.7))
pill=Image.new('RGBA',(820,230),(0,0,0,0)); _pd=ImageDraw.Draw(pill); _pd.rounded_rectangle((0,0,819,229),radius=40,fill=(255,214,102,255))
for _k,(_l,_v) in enumerate([('TikTok','@feras.studiowebdesign'),('Instagram','@ferasstudiohq'),('WhatsApp','0810 035 0910')]):
    _y=45+_k*70; _pd.text((60,_y),_l,font=F('Inter-SemiBold.otf',32),fill=(120,50,20),anchor='lm'); _pd.text((770,_y),_v,font=F('Inter-Bold.otf',38),fill=(60,20,10),anchor='rm')
EL.append((pill,1540,0.85))
EL.append((txt("Fera’s Studio",ImageFont.truetype('IS-normal.ttf',58),(255,236,210,255)),1790,1.0))
def end_frame(t):
    f=END_BG.copy()
    for j in range(3): f+=glow[j]*(0.5+0.5*math.sin(t*2.2+j*2.1))*0.6
    pil=Image.fromarray(np.clip(f,0,255).astype(np.uint8)).convert('RGBA')
    for im,y,dl in EL:
        u=ss((t-dl)/0.45)
        if u<=0: continue
        a=np.array(im); a[...,3]=(a[...,3]*u).astype(np.uint8)
        pil.alpha_composite(Image.fromarray(a),(int((W-im.width)/2),int(y+40*(1-u))))
    return np.array(pil.convert('RGB')).astype(np.float32)
# ---------- render ----------
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','ch_tmp.mp4'],stdin=subprocess.PIPE)
N=int(TOTAL*FPS)
for k in range(N):
    t=k/FPS
    if t<CHAT_END+XF:
        f=bg_frame(t)
        u=ss(t/0.55); dy=int(140*(1-u))
        comp(f,cardA,dy,u)
        ch,typing=chat_frame(t)
        a=u*cardA[CLIP[1]:CLIP[3],CLIP[0]:CLIP[2],3:4]/255
        f[CLIP[1]+dy:CLIP[3]+dy,CLIP[0]:CLIP[2]]=f[CLIP[1]+dy:CLIP[3]+dy,CLIP[0]:CLIP[2]]*(1-a)+ch*a if dy==0 or True else f
        stt=ST['typing' if typing else 'online']; sa=np.array(stt).astype(np.float32)
        yy=y0+98+dy; reg=f[yy:yy+40,x0+176:x0+576]; al=sa[...,3:4]/255*u; reg[:]=reg*(1-al)+sa[...,:3]*al
        comp(f,plA,0,u)
        comp(f,HKA,0,1.0)
        if t>CHAT_END:
            v=ss((t-CHAT_END)/XF); f=f*(1-v)+end_frame(t-CHAT_END)*v
    else: f=end_frame(t-CHAT_END)
    ff.stdin.write(np.clip(f,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait()
import json; json.dump({'events':events,'CHAT_END':CHAT_END,'XF':XF,'TOTAL':TOTAL},open('ch_timeline.json','w'))
print(TOTAL)
