exec(open("design2.py").read().rsplit("if __name__=='__main__':",1)[0])
import cv2, subprocess, json
FPS=30
RED=(214,26,38); CREAM=(250,243,232); GOLD=(255,214,102); GREEN=(37,170,95); DARK=(40,24,20)
BGA=np.array(bg2()).astype(np.float32)
ss=lambda u:(lambda x:x*x*(3-2*x))(max(0,min(1,u)))
def L(): return Image.new('RGBA',(900,1180),(0,0,0,0))
def browser():
    im=L(); d=ImageDraw.Draw(im)
    d.rounded_rectangle((70,330,830,880),radius=26,fill=(255,255,255,255),outline=(230,220,205,255),width=3)
    d.rounded_rectangle((70,330,830,380),radius=26,fill=(242,236,226,255)); d.rectangle((70,355,830,380),fill=(242,236,226,255))
    for k,c in enumerate([(237,106,94),(245,191,79),(98,197,84)]): d.ellipse((96+k*24,347,110+k*24,361),fill=c)
    return im
def blk(box,fill,r=10):
    im=L(); ImageDraw.Draw(im).rounded_rectangle(box,radius=r,fill=fill); return im
def lines(x,y,ws,col=(225,215,200),h=12,gap=24):
    im=L(); d=ImageDraw.Draw(im)
    for k,w in enumerate(ws): d.rounded_rectangle((x,y+k*gap,x+w,y+k*gap+h),radius=6,fill=col)
    return im
def text(x,y,t,font,fill,anchor='la'):
    im=L(); ImageDraw.Draw(im).text((x,y),t,font=font,fill=fill,anchor=anchor); return im
SF=F('Inter-SemiBold.otf',20)
def nav(tabs):
    im=L(); d=ImageDraw.Draw(im); d.rectangle((70,380,830,430),fill=(255,248,240,255)); d.line((70,430,830,430),fill=(235,225,210),width=2)
    d.rounded_rectangle((96,396,150,414),radius=9,fill=RED)
    x=330
    for t in tabs: d.text((x,405),t,font=SF,fill=DARK,anchor='lm'); x+=d.textlength(t,font=SF)+34
    return im
def wire(kind):
    E=[]
    if kind==1:
        E+=[blk((100,405,800,600),(255,228,170,255),16),text(130,440,'New collection',F('Inter-Bold.otf',38),DARK),lines(130,500,[320,240])]
        b=blk((130,540,330,585),RED+(255,),22); ImageDraw.Draw(b).text((230,562),'Get it now',font=F('Inter-Bold.otf',20),fill='white',anchor='mm'); E.append(b)
        E+=[lines(100,630,[600,540,420])]
        for k in range(3): E.append(blk((100+k*240,720,320+k*240,850),(250,236,222,255),14))
    if kind==2:
        E+=[nav(['Home','Services','Work','Book'])]
        rows=[('Bridal makeup','from ₦80,000'),('Party glam','from ₦35,000'),('Lessons','from ₦50,000')]
        for k,(n_,p_) in enumerate(rows):
            r=L(); d=ImageDraw.Draw(r); y=460+k*135
            d.rounded_rectangle((100,y,800,y+115),radius=14,fill=(250,240,228,255))
            d.rounded_rectangle((120,y+18,200,y+98),radius=10,fill=[(255,200,170),(240,205,230),(255,230,160)][k])
            d.text((225,y+38),n_,font=F('Inter-Bold.otf',26),fill=DARK,anchor='lm'); d.text((225,y+78),p_,font=F('Inter-SemiBold.otf',22),fill=RED,anchor='lm')
            d.rounded_rectangle((660,y+35,780,y+80),radius=22,fill=RED); d.text((720,y+57),'Book',font=F('Inter-Bold.otf',20),fill='white',anchor='mm')
            E.append(r)
    if kind==3:
        n=nav(['Home','Shop','Contact']); d=ImageDraw.Draw(n)
        d.rounded_rectangle((760,393,800,420),radius=6,outline=DARK,width=3); d.ellipse((786,386,806,406),fill=RED); d.text((796,396),'2',font=F('Inter-Bold.otf',14),fill='white',anchor='mm'); E.append(n)
        cols=[(255,210,190),(205,225,250),(215,240,215),(255,232,170),(240,205,230),(225,220,255)]
        prices=['₦12,500','₦18,000','₦9,500','₦25,000','₦15,000','₦7,000']
        for k in range(6):
            x=100+(k%3)*235; y=455+(k//3)*210; c=L(); dc=ImageDraw.Draw(c)
            dc.rounded_rectangle((x,y,x+210,y+120),radius=12,fill=cols[k])
            dc.text((x,y+132),prices[k],font=F('Inter-Bold.otf',22),fill=DARK)
            dc.rounded_rectangle((x+120,y+128,x+210,y+160),radius=16,fill=RED); dc.text((x+165,y+144),'Add',font=F('Inter-Bold.otf',16),fill='white',anchor='mm')
            E.append(c)
    if kind==4:
        sb=L(); d=ImageDraw.Draw(sb); d.rectangle((70,380,260,880),fill=(40,24,20,255))
        for k,t in enumerate(['Orders','Products','Customers','Settings']):
            if k==0: d.rounded_rectangle((85,410,245,452),radius=10,fill=RED)
            d.text((105,431+k*60),t,font=F('Inter-SemiBold.otf',20),fill='white',anchor='lm')
        E.append(sb)
        E.append(text(290,400,'Orders',F('Inter-Bold.otf',32),DARK))
        ab=blk((620,398,800,442),RED+(255,),22); ImageDraw.Draw(ab).text((710,420),'+ Add product',font=F('Inter-Bold.otf',18),fill='white',anchor='mm'); E.append(ab)
        st=[('Paid',(255,214,102)),('Shipped',(160,200,255)),('Delivered',(150,220,160)),('Paid',(255,214,102)),('Delivered',(150,220,160))]
        for k,(t,c) in enumerate(st):
            r=L(); d=ImageDraw.Draw(r); y=470+k*78
            d.rounded_rectangle((290,y,800,y+64),radius=12,fill=(250,242,232,255))
            d.rounded_rectangle((310,y+18,450,y+30),radius=6,fill=(215,200,185)); d.rounded_rectangle((310,y+38,400,y+48),radius=5,fill=(230,218,205))
            d.text((560,y+32),['₦25,000','₦18,000','₦42,500','₦9,500','₦31,000'][k],font=F('Inter-Bold.otf',20),fill=DARK,anchor='lm')
            d.rounded_rectangle((680,y+15,785,y+49),radius=17,fill=c); d.text((732,y+32),t,font=F('Inter-Bold.otf',16),fill=DARK,anchor='mm')
            E.append(r)
    return E
CARDS=[(1,'Landing page','You get one page for one thing: a product launch, an event, a sale or your personal brand.','For one offer or one moment','₦150,000','₦112,500'),
(2,'Business website','Customers see your services and prices, then book you or request a quote. Every booking comes to your email.','Free: Google Business Profile setup','₦300,000','₦225,000'),
(3,'Online store','Customers add to cart and pay on the site. Every order comes to your email, and we add your new products.','Free: your .com.ng name for a year','₦450,000','₦337,500'),
(4,'Full store','Everything in the online store, plus your own admin panel: add products, mark sold out, and customers track orders.','Free: your own domain + Google profile','₦650,000','₦487,500')]
def card_layers(c):
    n,name,desc,who,old,new=c
    base=L(); d=ImageDraw.Draw(base)
    d.rounded_rectangle((20,40,880,1160),radius=48,fill=CREAM+(255,))
    d.ellipse((60,80,150,170),fill=RED+(255,)); d.text((105,125),str(n),font=F('Inter-Bold.otf',50),fill='white',anchor='mm')
    d.text((175,125),name,font=F('Inter-Bold.otf',50 if len(name)<22 else 44),fill=DARK,anchor='lm')
    dsc=wrap(desc,F('Inter-Regular.otf',32),780)
    for k,l in enumerate(dsc): d.text((60,205+k*44),l,font=F('Inter-Regular.otf',32),fill=(80,60,55))
    br=browser()
    wl=wire(n)
    foot=L(); fd=ImageDraw.Draw(foot)
    fd.text((60,935),who,font=F('Inter-SemiBold.otf',30),fill=(120,95,85))
    oldf=F('Inter-Medium.otf',38); fd.text((60,1035),old,font=oldf,fill=(150,130,125),anchor='lm')
    ow=fd.textlength(old,font=oldf)
    newl=L(); ImageDraw.Draw(newl).text((840,1035),new,font=F('Inter-Bold.otf',72),fill=RED,anchor='rm')
    return base,br,wl,foot,newl,ow
CL=[card_layers(c) for c in CARDS]
def strike(ow,u):
    im=L(); ImageDraw.Draw(im).line((56,1037,56+(ow+8)*u,1037),fill=RED,width=5); return im
def alpha(im,a):
    if a>=1: return im
    x=np.array(im); x[...,3]=(x[...,3]*max(0,a)).astype(np.uint8); return Image.fromarray(x)
CD=5.6
def card_frame(i,t):
    base,br,wl,foot,newl,ow=CL[i]
    c=Image.new('RGBA',(900,1180),(0,0,0,0))
    c.alpha_composite(base); c.alpha_composite(br)
    for k,e in enumerate(wl):
        u=ss((t-0.55-k*0.16)/0.3)
        if u>0: c.alpha_composite(alpha(e,u))
    tf=0.55+len(wl)*0.16+0.3
    c.alpha_composite(alpha(foot,ss((t-tf)/0.3)))
    su=ss((t-tf-0.35)/0.35)
    if su>0: c.alpha_composite(strike(ow,su))
    nu=ss((t-tf-0.7)/0.3)
    if nu>0:
        s=1+0.25*(1-nu); nl=newl
        c.alpha_composite(alpha(nl,nu))
    return c,tf
# intro
def intro(t):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    for k,(txt_,f,y) in enumerate([('Which website',ImageFont.truetype('IS-normal.ttf',120),760),('does your business',ImageFont.truetype('IS-normal.ttf',120),890),('need?',ImageFont.truetype('IS-italic.ttf',140),1030)]):
        u=ss((t-0.15-k*0.2)/0.4)
        if u>0: 
            l=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(l).text((W/2,y+40*(1-u)),txt_,font=f,fill=(255,236,210),anchor='mm'); im.alpha_composite(alpha(l,u))
    u=ss((t-0.9)/0.4)
    if u>0:
        l=Image.new('RGBA',(W,H),(0,0,0,0)); dd=ImageDraw.Draw(l); dd.rounded_rectangle((W/2-300,1170,W/2+300,1260),radius=45,fill=GOLD); dd.text((W/2,1215),'4 types, explained 🎄'.replace(' 🎄',''),font=F('Inter-Bold.otf',40),fill=(60,20,10),anchor='mm')
        im.alpha_composite(alpha(l,u))
    return im
INTRO=2.8
# end card from anim.py pieces
src=open('anim.py').read()
seg=src[src.index("banner=Image.open('banner.png')"):src.index("def end_frame(t):")]
exec(seg)
EL=[e for e in EL if e[1]!=1010]   # drop price card (already shown)
EL=[(im,y-330 if y>=1400 else y,dl) for im,y,dl in EL]
def end_img(t):
    pil=Image.new('RGBA',(W,H),(0,0,0,0))
    for im,y,dl in EL:
        u=ss((t-dl)/0.45)
        if u>0: pil.alpha_composite(alpha(im,u),(int((W-im.width)/2),int(y+40*(1-u)+120)))
    return pil
END=4.0
segs=[('intro',INTRO)]+[('card%d'%i,CD) for i in range(4)]+[('end',END)]
TOTAL=sum(d for _,d in segs)
starts={}; acc=0
for n_,d_ in segs: starts[n_]=acc; acc+=d_
# twinkle
arr=BGA; bright=(arr[...,0]>235)&(arr[...,1]>205)&(arr[...,2]<200); ys,xs=np.nonzero(bright); random.seed(3); pts=[]
for _ in range(400):
    if not len(xs): break
    k=random.randrange(len(xs)); x,y=xs[k],ys[k]
    if all((x-px)**2+(y-py)**2>1600 for px,py in pts): pts.append((x,y))
    if len(pts)>=24: break
glow=[np.zeros((H,W,3),np.float32) for _ in range(3)]
for j,(x,y) in enumerate(pts): cv2.circle(glow[j%3],(int(x),int(y)),22,(255,210,140),-1)
glow=[cv2.GaussianBlur(g,(0,0),14)*0.55 for g in glow]
def frame(t):
    f=BGA.copy()
    for j in range(3): f+=glow[j]*(0.5+0.5*math.sin(t*2.2+j*2.1))
    pil=Image.fromarray(np.clip(f,0,255).astype(np.uint8)).convert('RGBA')
    for n_,d_ in segs:
        s=starts[n_]; lt=t-s
        if not (-0.5<lt<d_+0.5): continue
        if n_=='intro':
            if lt<d_: 
                im=intro(lt)
                if lt>d_-0.4: im=alpha(im,1-ss((lt-(d_-0.4))/0.4))
                pil.alpha_composite(im)
        elif n_.startswith('card'):
            if lt<0 or lt>d_: continue
            i=int(n_[4]); c,_=card_frame(i,lt)
            ui=ss(lt/0.45); uo=ss((lt-(d_-0.4))/0.4)
            x=int(90+700*(1-ui)-900*uo); pil.alpha_composite(alpha(c,min(ui,1-uo*0.0)),(x,370))
            # progress dots
            dd=ImageDraw.Draw(pil)
            for k in range(4): dd.ellipse((W/2-70+k*40,1600,W/2-50+k*40,1620),fill=(255,236,210) if k==i else (255,236,210,90) if False else ((255,236,210) if k==i else (150,20,30)))
        elif n_=='end' and lt>=0:
            pil.alpha_composite(end_img(lt))
    return np.array(pil.convert('RGB'))
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','ty_tmp.mp4'],stdin=subprocess.PIPE)
for k in range(int(TOTAL*FPS)): ff.stdin.write(frame(k/FPS).tobytes())
ff.stdin.close(); ff.wait()
tf=[card_frame(i,0)[1] for i in range(4)]
json.dump({'starts':starts,'TOTAL':TOTAL,'tf':tf,'nel':[len(CL[i][2]) for i in range(4)]},open('types_tl.json','w'))
print(TOTAL)
