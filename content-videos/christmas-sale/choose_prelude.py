# Overrides for the "which website should I choose" chat
CHAT=[('a','Wait, but how do I know which website to choose for my business? 🤔'),
('f','It depends on what you sell and how your customers buy from you 😊 Let me show you'),
('f','#1'),('f','#2'),('f','#3'),('f','#4'),
('a','Okay, I know which one I need now 😊'),
('f','Yay 🎉 Tell me which one and I\'ll send you the details. Remember, the 25% off ends Sunday 🎄')]
TYPES={i:c[1:] for i,c in [(c[0],c) for c in __import__('ast').literal_eval(open('webtypes.py').read().split('CARDS=')[1].split('\ndef card_layers')[0].strip())]}
IMGW=600
def wire_thumb(n):
    import webtypes_parts as wp
    c=Image.new('RGBA',(900,1180),(0,0,0,0)); c.alpha_composite(wp.browser())
    for e in wp.wire(n): c.alpha_composite(e)
    return c.crop((70,330,830,880))
def type_sprite(n,i):
    name,desc,who,old,new=TYPES[n]
    w=IMGW; pad=14
    th=wire_thumb(n); tw=w-2*pad; th=th.resize((tw,int(tw*th.height/th.width)),Image.LANCZOS)
    NF=F('Inter-Bold.otf',34); DF=F('Inter-Regular.otf',28); WF=F('Inter-SemiBold.otf',24)
    dl=wrap(desc,DF,w-48)
    h=pad+th.height+20+46+len(dl)*38+12+34+62+30
    im=Image.new('RGBA',(w+40,h+16),(0,0,0,0)); d=ImageDraw.Draw(im); bx=20; fill=(217,253,211,255)
    d.rounded_rectangle((bx+3,8,bx+w+3,4+h+4),radius=22,fill=(0,0,0,28))
    d.rounded_rectangle((bx,4,bx+w,4+h),radius=22,fill=fill)
    d.polygon([(bx+w-8,4),(bx+w+14,4),(bx+w-8,26)],fill=fill)
    m=Image.new('L',th.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,th.width-1,th.height-1),radius=16,fill=255)
    im.paste(th,(bx+pad,4+pad),m)
    y=4+pad+th.height+20
    d.ellipse((bx+24,y+2,bx+64,y+42),fill=(214,26,38)); d.text((bx+44,y+22),str(n),font=F('Inter-Bold.otf',26),fill='white',anchor='mm')
    d.text((bx+78,y+22),name,font=NF,fill=(28,28,28),anchor='lm'); y+=56
    for l in dl: d.text((bx+24,y),l,font=DF,fill=(50,50,50)); y+=38
    y+=6; d.text((bx+24,y),who,font=WF,fill=(70,120,80)); y+=42
    of=F('Inter-Medium.otf',30); d.text((bx+24,y+26),old,font=of,fill=(130,130,130),anchor='lm')
    ow=d.textlength(old,font=of); d.line((bx+20,y+27,bx+28+ow,y+27),fill=(214,26,38),width=4)
    d.text((bx+44+ow,y+26),new,font=F('Inter-Bold.otf',46),fill=(214,26,38),anchor='lm')
    tm='9:4%d PM'%min(9,1+i//2); ty=4+h-30; d.text((bx+w-140,ty),tm,font=TF,fill=(120,120,120)); ticks(d,bx+w-38,ty+4)
    return im,w,h
CUSTOM={}
def layout2():
    y=0;out=[];maxw=560
    for i,(who,t) in enumerate(CHAT):
        if t.startswith('#'):
            sp,w,h=type_sprite(int(t[1:]),i); CUSTOM[i]=sp
            out.append((who,['x'*60],w,h,y)); y+=h+24; continue
        lines=wrap(t,BF,maxw-110)
        lw=max(measure(l,BF) for l in lines)
        w=lw+48+(100 if len(lines)==1 else 0); w=max(w,200); w=min(w,maxw)
        h=len(lines)*44+30+(0 if len(lines)==1 else 26)
        out.append((who,lines,w,h,y)); y+=h+24
    return out,y
LAY=layout2()
EXTRA={i:3.2 for i in CUSTOM}
