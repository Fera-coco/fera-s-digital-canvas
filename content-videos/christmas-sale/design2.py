exec(open('design.py').read().split("if __name__=='__main__':")[0])
from PIL import ImageFilter
CARD=(90,330,W-90,H-230)
BF=F('Inter-Regular.otf',33); TF=F('Inter-Regular.otf',21)
def layout2():
    y=0;out=[];maxw=560
    for who,t in CHAT:
        lines=wrap(t,BF,maxw-110)
        lw=max(measure(l,BF) for l in lines)
        w=lw+48+ (100 if len(lines)==1 else 0); w=max(w,200); w=min(w,maxw)
        h=len(lines)*44+30+(0 if len(lines)==1 else 26)
        out.append((who,lines,w,h,y)); y+=h+24
    return out,y
def bubble(img,x,y,w,h,who):
    lay=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(lay)
    fill=(255,255,255,255) if who=='a' else (217,253,211,255)
    d.rounded_rectangle((x+3,y+4,x+w+3,y+h+4),radius=22,fill=(0,0,0,28))
    d.rounded_rectangle((x,y,x+w,y+h),radius=22,fill=fill)
    if who=='a': d.polygon([(x+8,y),(x-14,y),(x+8,y+22)],fill=fill)
    else: d.polygon([(x+w-8,y),(x+w+14,y),(x+w-8,y+22)],fill=fill)
    img.paste(lay,(0,0),lay)
def ticks(d,x,y):
    c=(83,189,235)
    for o in (0,9):
        d.line((x+o,y+8,x+o+5,y+13),fill=c,width=3); d.line((x+o+5,y+13,x+o+15,y+2),fill=c,width=3)
def render(shown,yoff=0,typing=False,t=0.0):
    img=BG.copy()
    x0,y0,x1,y1=CARD
    sh=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle((x0+6,y0+20,x1+6,y1+26),radius=46,fill=(40,0,6,120))
    sh=sh.filter(ImageFilter.GaussianBlur(26)); img.paste(sh,(0,0),sh)
    cv=Image.new('RGBA',(x1-x0,y1-y0),(0,0,0,0)); cd=ImageDraw.Draw(cv)
    cd.rounded_rectangle((0,0,x1-x0-1,y1-y0-1),radius=44,fill=(250,243,232,255))
    # subtle pattern dots
    for yy in range(170,y1-y0,46):
        for xx in range(20+(yy//46%2)*23,x1-x0,46): cd.ellipse((xx,yy,xx+3,yy+3),fill=(232,220,200,255))
    cd.rounded_rectangle((0,0,x1-x0-1,150),radius=44,fill=(214,26,38,255)); cd.rectangle((0,100,x1-x0-1,150),fill=(214,26,38,255))
    mask=Image.new('L',cv.size,0); ImageDraw.Draw(mask).rounded_rectangle((0,0,cv.width-1,cv.height-1),radius=44,fill=255)
    img.paste(cv,(x0,y0),mask)
    d=ImageDraw.Draw(img)
    d.line((x0+36,y0+78,x0+52,y0+62),fill='white',width=4); d.line((x0+36,y0+78,x0+52,y0+94),fill='white',width=4)
    a=avatar_ada(84); img.paste(a,(x0+72,y0+34),a)
    d.text((x0+176,y0+52),'Ada',font=F('Inter-SemiBold.otf',38),fill='white')
    d.text((x0+176,y0+98),'typing…' if typing else 'online',font=F('Inter-Regular.otf',26),fill=(255,214,214))
    hat=HAT.resize((240,int(240*HAT.height/HAT.width)),Image.LANCZOS).rotate(-8,expand=True,resample=Image.BICUBIC)
    # chat area
    clip=(x0,y0+150,x1,y1)
    lay=Image.new('RGBA',(W,H),(0,0,0,0))
    items,_=LAY
    base=y0+190
    area=Image.new('RGBA',(W,H),(0,0,0,0))
    for i,(who,lines,w,h,y) in enumerate(items[:shown]):
        yy=base+y-yoff
        if yy+h<clip[1] or yy>clip[3]: continue
        x=x0+40 if who=='a' else x1-40-w
        bubble(area,x,yy,w,h,who)
        for k,l in enumerate(lines): draw_rich(area,x+24,yy+14+k*44,l,BF,(28,28,28))
        dd=ImageDraw.Draw(area); tm='9:4%d PM'%min(9,1+i//2)
        tx=x+w-(140 if who=='f' else 104); ty=yy+h-30
        dd.text((tx,ty),tm,font=TF,fill=(120,120,120))
        if who=='f': ticks(dd,x+w-38,ty+4)
    if typing:
        dd=ImageDraw.Draw(area); yy=base+(items[shown][4] if shown<len(items) else 0)-yoff; x=x0+40
        bubble(area,x,yy,120,64,'a')
        for k in range(3):
            ph=(math.sin(t*8-k*0.9)+1)/2
            dd.ellipse((x+28+k*24-7,yy+32-7-ph*5,x+28+k*24+7,yy+32+7-ph*5),fill=(150,150,150))
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rectangle(clip,fill=255)
    area.putalpha(Image.fromarray(np.minimum(np.array(area.split()[3]),np.array(m))))
    img.paste(area,(0,0),area)
    img.paste(hat,(x0-62,y0-122),hat)
    pl=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(pl).rounded_rectangle((W/2-215,H-185,W/2+215,H-95),radius=45,fill=(110,6,16,225)); img.paste(pl,(0,0),pl); d=ImageDraw.Draw(img)
    d.text((W/2,H-140),"Fera’s Studio",font=ImageFont.truetype('IS-normal.ttf',58),fill=(255,236,210),anchor='mm')
    return img
def bg2():
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    d=np.sqrt(((xx-W*0.5)/W)**2+((yy-H*0.5)/H)**2); t=np.clip(d/0.8,0,1)[...,None]
    bg=Image.fromarray((np.array([238,36,44])*(1-t)+np.array([178,14,26])*t).astype(np.uint8))
    bk=Image.new('RGBA',(W,H),(0,0,0,0)); bd=ImageDraw.Draw(bk)
    for _ in range(34):
        x,y,r=random.randint(0,W),random.randint(0,H),random.randint(20,80)
        bd.ellipse((x-r,y-r,x+r,y+r),fill=random.choice([(255,214,140),(255,236,200),(255,190,120)])+(random.randint(20,55),))
    bk=bk.filter(ImageFilter.GaussianBlur(16)); bg.paste(bk,(0,0),bk)
    pine=Image.open('pine.png')
    tr=pine.crop((260,0,740,480)).resize((620,620),Image.LANCZOS); bg.paste(tr,(W-560,-110),tr)
    bl=pine.crop((0,420,300,740)).resize((380,405),Image.LANCZOS); bg.paste(bl,(-50,H-385),bl)
    return bg
BG=bg2(); LAY=layout2()
if __name__=='__main__':
    items,tot=LAY
    vis=(CARD[3]-CARD[1]-190)
    render(len(items),yoff=max(0,tot-vis+20)).save('preview2.png')
