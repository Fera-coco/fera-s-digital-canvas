import numpy as np, math, re, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1080,1920
INTER='/usr/share/fonts/opentype/inter/'
F=lambda n,s: ImageFont.truetype(INTER+n,s)
EMO=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109)
random.seed(4)
def background():
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    d=np.sqrt(((xx-W*0.5)/W)**2+((yy-H*0.5)/H)**2)
    t=np.clip(d/0.8,0,1)[...,None]
    c1=np.array([214,30,42]);c2=np.array([110,6,16])
    bg=Image.fromarray((c1*(1-t)+c2*t).astype(np.uint8))
    bk=Image.new('RGBA',(W,H),(0,0,0,0)); bd=ImageDraw.Draw(bk)
    for _ in range(30):
        x,y,r=random.randint(0,W),random.randint(0,H),random.randint(20,80)
        col=random.choice([(255,214,140),(255,236,200),(255,190,120)])
        bd.ellipse((x-r,y-r,x+r,y+r),fill=col+(random.randint(20,55),))
    bk=bk.filter(ImageFilter.GaussianBlur(16)); bg.paste(bk,(0,0),bk)
    pine=Image.open('pine.png')
    tr=pine.crop((260,0,740,480)).resize((780,780),Image.LANCZOS); bg.paste(tr,(W-780+30,-40),tr)
    bl=pine.crop((0,420,300,740)).resize((560,597),Image.LANCZOS); bg.paste(bl,(-30,H-560),bl)
    return bg
def emoji_img(ch,size):
    im=Image.new('RGBA',(140,140),(0,0,0,0)); ImageDraw.Draw(im).text((4,4),ch,font=EMO,embedded_color=True)
    bb=im.getbbox(); im=im.crop(bb) if bb else im
    return im.resize((size,int(size*im.height/im.width)),Image.LANCZOS)
EMRE=re.compile('([\U0001F300-\U0001FAFF☀-➿][\U0001F3FB-\U0001F3FF️]?)')
def runs(text): return [p for p in EMRE.split(text) if p]
def measure(text,font):
    w=0
    for r in runs(text): w+= font.size*1.15 if EMRE.fullmatch(r) else ImageDraw.Draw(Image.new('L',(1,1))).textlength(r,font=font)
    return w
def wrap(text,font,maxw):
    words=text.split(' '); lines=[];cur=''
    for w_ in words:
        t=(cur+' '+w_).strip()
        if measure(t,font)<=maxw: cur=t
        else: lines.append(cur); cur=w_
    lines.append(cur); return lines
def draw_rich(img,x,y,text,font,fill):
    d=ImageDraw.Draw(img)
    for r in runs(text):
        if EMRE.fullmatch(r):
            e=emoji_img(r[0],int(font.size*1.05)); img.paste(e,(int(x),int(y+font.size*0.08)),e); x+=font.size*1.15
        else:
            d.text((x,y),r,font=font,fill=fill); x+=d.textlength(r,font=font)
def avatar_ada(sz):
    im=Image.new('RGBA',(sz,sz),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.ellipse((0,0,sz-1,sz-1),fill=(242,155,211)); d.text((sz/2,sz/2),'A',font=F('Inter-Bold.otf',int(sz*0.48)),fill=(90,20,60),anchor='mm'); return im
HAT=Image.open('hat.png')
def avatar_fera(sz):
    im=Image.new('RGBA',(int(sz*1.25),int(sz*1.4)),(0,0,0,0)); d=ImageDraw.Draw(im); o=int(sz*0.4)
    d.ellipse((0,o,sz-1,o+sz-1),fill=(246,241,233))
    d.text((sz*0.47,o+sz*0.55),'F',font=ImageFont.truetype('IS-italic.ttf',int(sz*0.8)),fill=(26,26,26),anchor='mm')
    d.ellipse((sz*0.66,o+sz*0.26,sz*0.78,o+sz*0.38),fill=(232,120,106))
    h=HAT.resize((int(sz*1.0),int(sz*1.0*HAT.height/HAT.width)),Image.LANCZOS)
    im.paste(h,(int(sz*0.05),int(o-sz*0.42)),h)
    return im
CHAT=[('a','Fera, I\'m so tired 😩'),
('a','47 DMs on my new bags, and they\'re all "how much?" 😭'),
('a','I\'ve been replying back to back since morning and I haven\'t even reached 15 😓'),
('f','Aww, I\'m so sorry 😔 And you\'re doing everything right, the price is even in your caption'),
('a','Abi! I don\'t know what else to do'),
('f','What if your customers could see everything without asking you? Like on your own website'),
('a','A website? 😅 For my small business?'),
('f','Your customers see every bag and its price, pick what they want and pay, without waiting for you to reply'),
('a','That\'s actually nice o. It\'ll save me so much time 🙌🏾'),
('f','And this week, you can get a business website for as low as ₦225,000 🎄'),
('f','Fera\'s Studio is running 25% off every website till Sunday'),
('a','Wait WHAT 😳 Send me the details!!')]
BF=F('Inter-Medium.otf',32)
CX0,CX1=70,W-70
def layout():
    y=0; out=[]; maxw=560
    for who,t in CHAT:
        lines=wrap(t,BF,maxw); w=max(measure(l,BF) for l in lines)+50; h=len(lines)*42+30
        out.append((who,lines,w,h,y)); y+=h+13
    return out,y
def card(img,items,shown,yoff=0,alpha_last=1.0,typing=None):
    top=360
    lay=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(lay)
    d.rounded_rectangle((CX0,top,CX1,H-250),radius=44,fill=(255,250,245,46),outline=(255,226,160,150),width=3)
    d.line((CX0,top+150,CX1,top+150),fill=(255,255,255,70),width=2)
    img.paste(lay,(0,0),lay)
    a=avatar_ada(96); img.paste(a,(CX0+40,top+28),a)
    d=ImageDraw.Draw(img)
    d.text((CX0+160,top+48),'Ada',font=F('Inter-Bold.otf',42),fill='white')
    d.text((CX0+160,top+102),"Ada's Bags · online",font=F('Inter-Medium.otf',28),fill=(255,220,200))
    fa=avatar_fera(74)
    base=top+180
    for i,(who,lines,w,h,y) in enumerate(items[:shown]):
        yy=base+y-yoff
        if yy<top+160 or yy+h>H-270: continue
        if who=='a': x=CX0+36; fill=(255,255,255); tc=(30,30,30)
        else: x=CX1-118-w; fill=(255,214,102); tc=(40,24,0)
        b=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(b).rounded_rectangle((x,yy,x+w,yy+h),radius=30,fill=fill+(255,))
        img.paste(b,(0,0),b)
        for k,l in enumerate(lines): draw_rich(img,x+25,yy+15+k*42,l,BF,tc)
        if who=='f' and (i+1==len(items[:shown]) or items[i+1][0]!='f'):
            img.paste(fa,(CX1-14-fa.width,yy+h-fa.height+6),fa)
    return img
if __name__=='__main__':
    bg=background()
    items,tot=layout()
    im=card(bg.copy(),items,len(items))
    d=ImageDraw.Draw(im)
    pl=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(pl).rounded_rectangle((W/2-230,H-205,W/2+230,H-105),radius=50,fill=(110,6,16,215)); im.paste(pl,(0,0),pl); d=ImageDraw.Draw(im)
    d.text((W/2,H-152),"Fera’s Studio",font=ImageFont.truetype('IS-normal.ttf',62),fill=(255,236,210),anchor='mm')
    im.save('preview.png')
    print(tot)
