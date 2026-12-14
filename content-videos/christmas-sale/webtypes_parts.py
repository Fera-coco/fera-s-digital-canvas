from design_ns import *
import cv2, subprocess, json
FPS=30
RED=(214,26,38); CREAM=(250,243,232); GOLD=(255,214,102); GREEN=(37,170,95); DARK=(40,24,20)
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
