# assemble un épisode de 59 s : python3 episode.py 7 [brouillon]
import sys,os,json,glob,subprocess,math,wave,re
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
E='/home/claude/atelier/film/ep/';B='/home/claude/atelier/film/';sys.path.insert(0,E);cv2.setNumThreads(2)
from textes import T
from plans import P,LIB
W,H,FPS,TOT=1920,1080,30,59.0
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
if not os.path.exists(FB): FB=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold.ttf' in p][0]
for q in ('Poppins-Bold','Montserrat-Bold','OpenSans-Bold','Lato-Bold','Roboto-Bold','LiberationSans-Bold'):
    r=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if q in p]
    if r: FB=r[0];break
_f={}
def F(s,f=None): return _f.setdefault((s,f),ImageFont.truetype(f or FB,s))
FS=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'DejaVuSans-Bold.ttf' in p];FS=FS[0] if FS else FB
ez=lambda u:0 if u<=0 else 1 if u>=1 else u*u*(3-2*u)
# ---------- calques transparents : (image prémultipliée BGR, alpha 0..255, x, y)
def cal(im,x,y):
    a=np.asarray(im.convert('RGBA')).astype(np.uint16);al=a[...,3:4];c=(a[...,:3]*al//255)[...,::-1].astype(np.uint8);return [np.ascontiguousarray(c),np.ascontiguousarray(al.astype(np.uint8)[...,0]),int(x),int(y)]
def pose(fr,c,op=1.,dx=0,dy=0):
    if op<=.004: return
    s,a,x,y=c;x+=int(dx);y+=int(dy);h,w=a.shape;fh,fw=fr.shape[:2];x0,y0,x1,y1=max(0,x),max(0,y),min(fw,x+w),min(fh,y+h)
    if x0>=x1 or y0>=y1: return
    s=s[y0-y:y1-y,x0-x:x1-x];a=a[y0-y:y1-y,x0-x:x1-x]
    if op<.996: s=cv2.convertScaleAbs(s,alpha=op);a=cv2.convertScaleAbs(a,alpha=op)
    R=fr[y0:y1,x0:x1];ia=cv2.cvtColor(cv2.bitwise_not(a),cv2.COLOR_GRAY2BGR);cv2.multiply(R,ia,R,scale=1/255.);cv2.add(R,s,R)
# ---------- sources d'images
def lire(f): return cv2.imread(f,cv2.IMREAD_COLOR)
DIS=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_FAST)
class Suite:
    def __init__(s,d,n,ips,nom='f%05d.jpg',i0=0): s.d,s.n,s.ips,s.nom,s.i0=d,n,ips,nom,i0;s.dur=(n-1)/ips;s.c={};s.fl=None;s.k=None
    def im(s,i):
        i=max(0,min(s.n-1,i))
        if i not in s.c:
            if len(s.c)>3: s.c.pop(min(s.c))
            a=lire(os.path.join(s.d,s.nom%(i+s.i0)));s.c[i]=a if a is not None else np.zeros((900,1600,3),np.uint8)
        return s.c[i]
    def get(s,t):
        f=max(0,min(s.n-1.001,t*s.ips));a=int(f);u=f-a
        if u<.04: return s.im(a)
        if u>.96: return s.im(a+1)
        A,Bb=s.im(a),s.im(a+1);h,w=A.shape[:2]
        if s.k!=a:
            sw,sh=w*2//5//8*8,h*2//5//8*8;ga,gb=[cv2.cvtColor(cv2.resize(q,(sw,sh),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2GRAY) for q in(A,Bb)]
            f1=DIS.calc(ga,gb,None);f2=DIS.calc(gb,ga,None);s.fl=[cv2.resize(cv2.GaussianBlur(q,(5,5),0),(w,h),interpolation=cv2.INTER_LINEAR)*np.float32([w/sw,h/sh]) for q in(f1,f2)];s.k=a
            if not hasattr(s,'g') or s.g[0].shape!=(h,w): s.g=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
        gx,gy=s.g;f1,f2=s.fl
        a1=cv2.remap(A,cv2.scaleAdd(f1[...,0],-u,gx),cv2.scaleAdd(f1[...,1],-u,gy),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);b1=cv2.remap(Bb,cv2.scaleAdd(f2[...,0],-(1-u),gx),cv2.scaleAdd(f2[...,1],-(1-u),gy),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        return cv2.addWeighted(a1,1-u,b1,u,0)
class Video:
    def __init__(s,f): s.v=cv2.VideoCapture(f);s.f=f;s.ips=s.v.get(5) or 30;s.n=int(s.v.get(7));s.dur=(s.n-1)/s.ips;s.i=-1;s.a=None
    def get(s,t):
        i=max(0,min(s.n-1,int(round(t*s.ips))))
        if i<s.i: s.v.set(1,i);s.i=i-1
        while s.i<i:
            ok,a=s.v.read();s.i+=1
            if ok: s.a=a
            else: break
        return s.a
def source(q):
    if q.startswith('L:'):
        d=E+'plans/F_'+q[2:]
        if os.environ.get('FAUX') and not os.path.exists(d+'/g.mp4') and not os.path.exists(d+'/meta.json'): d=E+'plans/F_soir'
        if os.path.exists(d+'/g.mp4'): return Video(d+'/g.mp4')
        m=json.load(open(d+'/meta.json'));return Suite(d,m['n'],m['ips'])
    if q.startswith('esp:'): e=q[4:].split('-');i0=int(e[0]);return Suite(B+'espace',(int(e[1]) if len(e)>1 else 831)-i0,24,i0=i0)
    return Video(B+'kf/'+q+'.mp4')
def plein(a): return a if a.shape[1]==W and a.shape[0]==H else cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC)
# ---------- textes
def coupe(t,f,larg):
    L=[];c=''
    for m in t.split(' '):
        if f.getlength((c+' '+m).strip())<=larg: c=(c+' '+m).strip()
        else: L.append(c);c=m
    return L+[c]
def lignes(t,f,larg):
    """lignes équilibrées : jamais un mot seul ni un point d'exclamation tout seul sur la dernière ligne"""
    t=re.sub(r' ([:;!?»])','\u00a0\\1',t).replace('« ','«\u00a0');L=coupe(t,f,larg)
    if len(L)<2: return L
    a,b=larg*.35,larg
    for _ in range(12):
        m=(a+b)/2
        if len(coupe(t,f,m))<=len(L): b=m
        else: a=m
    return coupe(t,f,b)
def soustitre(t):
    f=F(40);L=lignes(t,f,1360);w=max(f.getlength(l) for l in L)+64;h=len(L)*52+30;im=Image.new('RGBA',(int(w),h),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((0,0,w-1,h-1),20,fill=(9,13,24,188))
    for i,l in enumerate(L): d.text((w/2,17+i*52+24),l,font=f,fill=(255,255,255,255),anchor='mm')
    return cal(im,(W-w)/2,H-54-h)
VW,VH,BY,BH=1080,1920,452,810   # version verticale (Shorts) : bande vidéo 1080x810 à 452 px du haut
def st_v(t):
    f=F(58);L=lignes(t,f,900);h=len(L)*74+24;im=Image.new('RGBA',(VW,h),(0,0,0,0));d=ImageDraw.Draw(im)
    for i,l in enumerate(L): d.text((VW/2,12+i*74+36),l,font=f,fill=(255,255,255,255),anchor='mm',stroke_width=6,stroke_fill=(9,13,24,235))
    return cal(im,0,BY+BH+34)
def haut_v(n,ti):
    s=78
    while True:
        f=F(s);L=lignes(ti,f,980)
        if len(L)<=2 or s<50: break
        s-=6
    im=Image.new('RGBA',(VW,330),(0,0,0,0));d=ImageDraw.Draw(im);ep='ÉPISODE %d / 25'%n;wp=F(38).getlength(ep)+56;y=48 if len(L)>1 else 86
    d.text((VW/2,y-24),'TGV M — LE MONDE',font=F(32),fill=(79,227,255,255),anchor='mm',stroke_width=3,stroke_fill=(9,13,24,220));d.rounded_rectangle((VW/2-wp/2,y+6,VW/2+wp/2,y+66),18,fill=(212,35,122,255));d.text((VW/2,y+36),ep,font=F(38),fill=(255,255,255,255),anchor='mm')
    for i,l in enumerate(L): d.text((VW/2,y+124+i*(s+10)),l,font=f,fill=(255,255,255,255),anchor='mm',stroke_width=5,stroke_fill=(9,13,24,235))
    return cal(im,0,120)
def fin_v(n):
    nx='Épisode %d : %s'%(n+1,T[n+1][0]) if n<25 else 'Abonne-toi pour la suite !';f=F(54);L=lignes(nx,f,820);h=len(L)*66+44;w=max(f.getlength(l) for l in L)+90;im=Image.new('RGBA',(VW,h+60),(0,0,0,0));d=ImageDraw.Draw(im)
    if n<25: d.text((VW/2,24),'À SUIVRE',font=F(34),fill=(79,227,255,255),anchor='mm',stroke_width=4,stroke_fill=(9,13,24,220))
    d.rounded_rectangle((VW/2-w/2,54,VW/2+w/2,54+h),30,fill=(212,35,122,245))
    for i,l in enumerate(L): d.text((VW/2,54+22+33+i*66),l,font=f,fill=(255,255,255,255),anchor='mm')
    return cal(im,0,BY+BH+40)
def tail(c,k):
    if abs(k-1)<.01: return c
    w,h=max(1,int(c[1].shape[1]*k)),max(1,int(c[1].shape[0]*k));return [cv2.resize(c[0],(w,h),interpolation=cv2.INTER_AREA),cv2.resize(c[1],(w,h),interpolation=cv2.INTER_AREA),c[2],c[3]]
def fond_v(b,x0=240.,cw=1440.):
    p=cv2.resize(b,(96,54),interpolation=cv2.INTER_AREA)[:,33:63];p=cv2.GaussianBlur(cv2.resize(p,(135,240),interpolation=cv2.INTER_CUBIC),(0,0),9);p=cv2.convertScaleAbs(p,alpha=.44);o=cv2.resize(p,(VW,VH),interpolation=cv2.INTER_LINEAR);h=int(round(1080*1080/cw/2))*2;y=BY+(BH-h)//2;x0=int(round(x0));o[y:y+h]=cv2.resize(b[:,x0:x0+int(round(cw))],(VW,h),interpolation=cv2.INTER_AREA);return o
def morceaux(t):
    """coupe une phrase en sous-titres courts"""
    M=[];c=''
    for q in re.findall(r'[^,.!?;:…]+[,.!?;:…]*\s*|[,.!?;:…]+\s*',t):
        if len(c)+len(q)>84 and len(c)>22: M.append(c.strip());c=q
        else: c+=q
    if c.strip(): M.append(c.strip())
    if len(M)>1 and len(M[-1])<16: q=M.pop();M[-1]+=' '+q
    return M
def touche(l):
    f=F(54,FS);w=max(104,int(f.getlength(l))+58);im=Image.new('RGBA',(w+8,122),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((4,14,w+3,117),20,fill=(150,158,172,255));d.rounded_rectangle((4,4,w+3,103),20,fill=(250,251,253,255),outline=(196,203,214,255),width=3);d.text((4+w/2,53),l,font=f,fill=(20,26,40,255),anchor='mm');return im
def bulle(t,coul=(110,240,150)):
    f=F(76);w=int(f.getlength(t))+90;im=Image.new('RGBA',(w,138),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((0,0,w-1,137),34,fill=(9,13,24,205),outline=coul+(255,),width=5);d.text((w/2,68),t,font=f,fill=coul+(255,),anchor='mm');return im
_cp={}
def compteur(v):
    v=int(round(v))
    if v not in _cp:
        im=Image.new('RGBA',(400,176),(0,0,0,0));d=ImageDraw.Draw(im);c=(79,227,255) if v<700 else (196,140,255);d.rounded_rectangle((0,0,399,175),34,fill=(9,13,24,205),outline=c+(255,),width=5);d.text((236,92),str(v),font=F(104),fill=(255,255,255,255),anchor='rm');d.text((252,112),'km/h',font=F(40),fill=c+(255,),anchor='lm');_cp[v]=cal(im,W-460,150)
    return _cp[v]
def codebox(c):
    n=len(c);w=n*128+40;im=Image.new('RGBA',(w,250),(0,0,0,0));d=ImageDraw.Draw(im);d.rounded_rectangle((0,0,w-1,249),40,fill=(9,13,24,215));d.text((w/2,42),'LE CODE DU SALON',font=F(32),fill=(79,227,255,255),anchor='mm')
    for i,q in enumerate(c): x=26+i*128;d.rounded_rectangle((x,78,x+112,222),20,fill=(250,251,253,255));d.text((x+56,150),q,font=F(88),fill=(212,35,122,255),anchor='mm')
    return im
CUR=None
def curseur():
    global CUR
    if CUR is None:
        s=3;im=Image.new('RGBA',(60*s,84*s),(0,0,0,0));d=ImageDraw.Draw(im);p=[(6,4),(6,60),(19,48),(29,72),(39,68),(29,45),(47,45)];d.polygon([(x*s,y*s) for x,y in p],fill=(255,255,255,255));d.line([(x*s,y*s) for x,y in p+p[:2]],fill=(12,16,28,255),width=4*s,joint='curve');CUR=cal(im.resize((60,84),Image.LANCZOS),0,0)
    return CUR
# ---------- interface
class Ecran:
    def __init__(s,k,p,dur):
        d=E+'plans/'+k+'_ui/';s.e=json.load(open(d+'meta.json'))['e'];s.dur=dur;s.im={};s.c={};s.d=d
        for q in s.e: q['T']=q['t']*dur if q['t']<=1.0001 else q['t']
        s.vif=[]
        z=None
        for q in s.e:
            if q.get('z'): z=q['z']
            q['z']=z or [.5,.5,1,.5,.5]
        # la vue suit le doigt : le bouton touché (et le suivant) reste toujours dans l'image
        n=len(s.e);Z=[]
        for j,q in enumerate(s.e):
            z=list(q['z']);C=[c for c in (q,s.e[j+1] if j+1<n else None) if c and c.get('x') is not None]
            for ax,T_,a0,a1,D in ((0,3,90,W-90,W),(1,4,130,H-255,H)):
                f=lambda c:(c['x']/1280 if ax==0 else c['y']/720);B=[(f(c)+(z[T_]*D-a1)/(D*z[2]),f(c)+(z[T_]*D-a0)/(D*z[2])) for c in C]
                if not B: continue
                lo,hi=max(b[0] for b in B),min(b[1] for b in B)
                if lo>hi: lo,hi=B[-1]
                z[ax]=min(hi,max(lo,z[ax]))
            Z.append(z)
        for q,z in zip(s.e,Z): q['z']=z
    def brut(s,f):
        if f not in s.im:
            if len(s.im)>3: s.im.pop(next(iter(s.im)))
            a=cv2.imread(s.d+f,cv2.IMREAD_UNCHANGED);al=a[...,3];c=cv2.multiply(a[...,:3],cv2.cvtColor(al,cv2.COLOR_GRAY2BGR),scale=1/255.);s.im[f]=(c,al)
        return s.im[f]
    def M(s,z,w):
        k=W/w*z[2];return np.float32([[k,0,z[3]*W-z[0]*W*z[2]],[0,k,z[4]*H-z[1]*H*z[2]]])
    def zoom(s,t):
        i=max(0,sum(q['T']<=t for q in s.e)-1);z=s.e[i]['z'];z0=s.e[i-1]['z'] if i else z;u=ez((t-s.e[i]['T'])/.55);return i,[a+(b-a)*u for a,b in zip(z0,z)],0<u<1 and z!=z0
    def bord(s,f):
        if not hasattr(s,'bd'): s.bd={}
        if f not in s.bd:
            a=s.brut(f)[1];c=np.where((a>232).mean(0)>.25)[0];s.bd[f]=(c[0],c[-1],a.shape[1]) if len(c) else (0,a.shape[1]-1,a.shape[1])
        return s.bd[f]
    def cadre(s,t):
        """version verticale : quelle tranche de l'image montrer (début, largeur) pour voir l'écran entier"""
        if t<s.e[0]['T']: return 240.,1440.
        i,z,_=s.zoom(t)
        def c(k,zz):
            a,b,w=s.bord(s.e[k]['f']);m=s.M(zz,w);xa,xb=max(0,m[0,0]*a+m[0,2]),min(W,m[0,0]*b+m[0,2]);cw=min(1920.,max(1440.,xb-xa+48));return min(1920-cw,max(0.,(xa+xb)/2-cw/2)),cw
        v=c(i,z);u=(t-s.e[i]['T'])/.35
        if u<1 and s.e[i]['T']>.05: p=c(i-1,z) if i else (240.,1440.);v=tuple(x+(y-x)*ez(u) for x,y in zip(p,v))
        return v
    def couche(s,f,z):
        k=(f,tuple(round(v,4) for v in z))
        if k not in s.c:
            if len(s.c)>3: s.c.pop(next(iter(s.c)))
            c,a=s.brut(f);m=s.M(z,c.shape[1]);r=cv2.INTER_AREA if m[0,0]<.7 else cv2.INTER_LINEAR;s.c[k]=[cv2.warpAffine(c,m,(W,H),flags=cv2.INTER_LINEAR if m[0,0]>=.7 else cv2.INTER_AREA),cv2.warpAffine(a,m,(W,H),flags=cv2.INTER_LINEAR),0,0]
        return s.c[k]
    def dessine(s,fr,t):
        if t<s.e[0]['T']-.001: return
        i,z,mv=s.zoom(t);q=s.e[i];u=(t-q['T'])/.16
        if i and u<1 and not mv: pose(fr,s.couche(s.e[i-1]['f'],z),1-ez(u));pose(fr,s.couche(q['f'],z),ez(u))
        elif i==0 and q['T']>.05: pose(fr,s.couche(q['f'],z),ez(u))
        else: pose(fr,s.couche(q['f'],z),1)
        L=[a for a in s.e if a.get('x') is not None]
        if not L: return
        # curseur : part du bas, va d'un bouton à l'autre
        def P(a,zz): m=s.M(zz,W);x,y=a['x']*W/1280,a['y']*H/720;return m[0,0]*x+m[0,2],m[1,1]*y+m[1,2]
        nx=[a for a in L if a['T']>t-.12];pv=[a for a in L if a['T']<=t-.12];fin=L[-1]['T']+.9
        if t>fin+.3: return
        if nx:
            b=nx[0];xb,yb=P(b,z);xa,ya=P(pv[-1],z) if pv else (W*.55,H*1.04);t1=b['T']-.10;t0=max((pv[-1]['T']+.35) if pv else 0,t1-.75);u=ez((t-t0)/max(.2,t1-t0));x,y=xa+(xb-xa)*u,ya+(yb-ya)*u-math.sin(u*math.pi)*26
        else: x,y=P(pv[-1],z)
        for a in L:
            r=(t-a['T']+.06)/.45
            if 0<r<1:
                xx,yy=P(a,z);y0,y1,x0,x1=max(0,int(yy)-90),min(H,int(yy)+90),max(0,int(xx)-90),min(W,int(xx)+90)
                if y1-y0<8 or x1-x0<8: continue
                o=fr[y0:y1,x0:x1];l=np.ascontiguousarray(o).copy();cv2.circle(l,(int(xx)-x0,int(yy)-y0),int(14+58*r),(255,227,79),6,cv2.LINE_AA);cv2.addWeighted(l,1-r,o,r,0,o)
        c=curseur();pose(fr,[c[0],c[1],int(x)-6,int(y)-4],ez((fin+.3-t)/.3))
def wav(f):
    w=wave.open(f);s=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return s.reshape(-1,w.getnchannels()),w.getframerate()
def res(s,a,b):
    n=int(len(s)*b/a);x=np.arange(n)*a/b;return np.stack([np.interp(x,np.arange(len(s)),s[:,c]) for c in range(s.shape[1])],1).astype(np.float32)
def horaire(n):
    """début de chaque phrase, et tranches de temps des plans"""
    D=json.load(open(E+'voix/durees.json'));L=T[n][2];d=[D['%02d_%d'%(n,i)][0] for i in range(len(L))];A,Z=2.3,3.0;g=(TOT-A-Z-sum(d))/(len(L)-1)
    if g>1.25: x=(g-1.25)*(len(L)-1);A+=min(.9,x*.3);Z+=x-min(.9,x*.3);g=1.25
    st=[];t=A
    for q in d: st.append(t);t+=q+g
    cu=[0]+[s-min(.35,g*.45) for s in st[1:]]+[TOT];return st,d,cu,g
def slug(t):
    import unicodedata;t=unicodedata.normalize('NFD',t.replace('°','')).encode('ascii','ignore').decode();return re.sub(r'[^A-Za-z0-9]+','-',t).strip('-')
def son(n,st,d,clics,out):
    S=48000;N=int(TOT*S);v=np.zeros(N,np.float32);env=np.zeros(N,np.float32)
    for i,t in enumerate(st):
        s,r=wav(E+'voix/%02d_%d.wav'%(n,i));s=res(s,r,S)[:,0];a=int(t*S);s=s[:N-a];v[a:a+len(s)]+=s;env[max(0,a-int(.18*S)):a+len(s)+int(.12*S)]=1
    v*=.17/max(1e-4,np.sqrt((v[np.abs(v)>.01]**2).mean()));v=np.tanh(v*1.12)/1.05
    f=E+'out/m%02d.wav'%n;subprocess.run([sys.executable,B+'son2.py','%.2f'%TOT,T[n][1],f],check=True,cwd=B,stdout=subprocess.DEVNULL);m,r=wav(f);m=res(m,r,S);m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N];os.remove(f)
    k=int(.16*S);c=np.cumsum(np.pad(env,(k,k)));e=(c[2*k:]-c[:-2*k])/(2*k);e=e[:N] if len(e)>=N else np.pad(e,(0,N-len(e)));m=m*(.34-.235*e)[:,None]
    x=m+v[:,None]
    for t in clics:
        a=int(t*S);q=np.arange(int(.035*S))/S;b=np.sin(2*np.pi*1900*q)*np.exp(-q*160)*.22
        if 0<a<N-len(b): x[a:a+len(b)]+=b[:,None].astype(np.float32)
    x=np.clip(x,-.97,.97);w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(S);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def fais(n,seul=None):
    os.makedirs(E+'out',exist_ok=True);st,d,cu,g=horaire(n);ti,mu,L=T[n];nb=len(L);PLS=[];clics=[]
    for i in range(nb):
        p=P[(n,i)];a,b=cu[i],cu[i+1];k='%02d_%d'%(n,i);sg=p['seg'];m=len(sg);q=dict(a=a,b=b,p=p,s=[],k=k)
        if sg!=['vif']:
            for j,x in enumerate(sg):
                s=source(x);ln=(b-a)/m+.25;sp=1.
                if s.dur<ln: sp=max(.55,s.dur/ln)
                off=p['a'][j] if p.get('a') else 0 if s.dur<=ln*1.02 else (s.dur-ln)*[0,.5,1][(n*7+i*3+j)%3]
                q['s'].append((s,a+(b-a)*j/m,a+(b-a)*(j+1)/m,off,sp))
        q['ui']=Ecran(k,p,b-a) if p.get('ui') else None
        if q['ui']: clics+=[a+e['T'] for e in q['ui'].e if e.get('x') is not None]
        q['st']=[]
        M=morceaux(L[i]);tl=sum(len(x) for x in M);t=st[i]
        for x in M: dd=d[i]*len(x)/tl;q['st'].append((t,t+dd,soustitre(x),st_v(x)));t+=dd
        q['tk']=[(cal(touche(l),0,0),a+u0*(b-a),a+u1*(b-a)) for l,u0,u1 in p.get('touche',[])];q['tx']=[(cal(bulle(l),0,0),a+u0*(b-a),a+u1*(b-a)) for l,u0,u1 in p.get('txt',[])]
        PLS.append(q)
    # étiquettes
    im=Image.new('RGBA',(1200,84),(0,0,0,0));dr=ImageDraw.Draw(im);tx='%d / 25   %s'%(n,ti);w=F(34).getlength(tx);dr.rounded_rectangle((0,0,w+62,70),18,fill=(9,13,24,178));dr.rounded_rectangle((0,14,8,56),4,fill=(212,35,122,255));dr.text((34,35),tx,font=F(34),fill=(255,255,255,255),anchor='lm');ETQ=cal(im,48,44)
    im=Image.new('RGBA',(W,560),(0,0,0,0));dr=ImageDraw.Draw(im);f=F(118);LT=lignes(ti,f,1640);y0=280-len(LT)*66
    dr.text((W/2,y0-66),'TGV M — LE MONDE',font=F(38),fill=(79,227,255,255),anchor='mm',stroke_width=4,stroke_fill=(9,13,24,220));ep='ÉPISODE %d'%n;wp=F(46).getlength(ep)+64;dr.rounded_rectangle((W/2-wp/2,y0-26,W/2+wp/2,y0+44),20,fill=(212,35,122,255));dr.text((W/2,y0+9),ep,font=F(46),fill=(255,255,255,255),anchor='mm')
    for i,l in enumerate(LT): dr.text((W/2,y0+128+i*134),l,font=f,fill=(255,255,255,255),anchor='mm',stroke_width=7,stroke_fill=(9,13,24,235))
    TIT=cal(im,0,240);nx='Épisode %d : %s'%(n+1,T[n+1][0]) if n<25 else 'Abonne-toi pour la suite !';im=Image.new('RGBA',(W,240),(0,0,0,0));dr=ImageDraw.Draw(im);w=F(56).getlength(nx)+150;dr.rounded_rectangle((W/2-w/2,60,W/2+w/2,190),34,fill=(212,35,122,245));dr.text((W/2-24 if n<25 else W/2,125),nx,font=F(56),fill=(255,255,255,255),anchor='mm')
    if n<25: X=W/2+w/2-58;dr.polygon([(X-14,100),(X-14,150),(X+22,125)],fill=(255,255,255,255))
    if n<25: dr.text((W/2,28),'À SUIVRE',font=F(32),fill=(79,227,255,255),anchor='mm',stroke_width=4,stroke_fill=(9,13,24,220))
    FIN=cal(im,0,H/2-120);COD=cal(codebox('KR7M2B'),0,0)
    fin0=st[-1]+d[-1]+.25;noir=np.zeros((H,W,3),np.uint8)
    def seg(q,t):
        """image du plan q à l'instant t, avec fondus courts entre morceaux"""
        if not q['s']:
            e=q['ui'].e;tt=t-q['a'];i=max(0,sum(x['T']<=tt for x in e)-1);k=E+'plans/%s_ui/b%d.jpg'
            def B1(i):
                if i not in q.setdefault('bi',{}): q['bi'][i]=plein(lire(k%(q['k'],i)))
                return q['bi'][i]
            u=(tt-e[i]['T'])/.2;a=B1(i);return cv2.addWeighted(B1(i-1),1-ez(u),a,ez(u),0) if i and u<1 else a.copy()
        r=None
        for s,a,b,off,sp in q['s']:
            if a-.001<=t<b or (s is q['s'][-1][0] and t>=b-.001 and r is None):
                r=plein(s.get(off+(t-a)*sp));X=.22
                j=[x[0] for x in q['s']].index(s)
                if j and t-a<X: s0,a0,b0,o0,p0=q['s'][j-1];r=cv2.addWeighted(plein(s0.get(o0+(t-a0)*p0)),1-ez((t-a)/X),r,ez((t-a)/X),0)
                break
        return r if r is not None else noir.copy()
    HV,FV=haut_v(n,ti),fin_v(n)
    def vert(b,q,p,t,tt):
        def cad(q,t): return q['ui'].cadre(t-q['a']) if q['ui'] else (240.,1440.)
        c=cad(q,t);i=PLS.index(q)
        if i and t-q['a']<.3: d=cad(PLS[i-1],q['a']-.01);u=ez((t-q['a'])/.3);c=tuple(x+(y-x)*u for x,y in zip(d,c))
        o=fond_v(b,*c);pose(o,HV,1)
        if p.get('comp'):
            C=p['comp'];v=np.interp(tt,[c[0] for c in C],[c[1] for c in C]);c=tail(compteur(v),.86);pose(o,[c[0],c[1],VW-c[0].shape[1]-28,BY+26],min(1,(t-q['a'])/.3))
        if p.get('code') and tt>.12: c=tail(COD,1);u=ez((tt-.12)*8);pose(o,[c[0],c[1],(VW-c[0].shape[1])//2,int(BY+BH*.34+(1-u)*30)],u)
        x=34
        for c,a,e in q['tk']:
            u=min(ez((t-a)/.18),ez((e-t)/.18))
            if u>0: m=(a+min(e,a+.9))/2;pr=1-min(1,abs(t-m)/.12);pose(o,[c[0],c[1],x,int(BY+BH-150+(1-u)*30+pr*9)],u);x+=c[0].shape[1]+16
        for c,a,e in q['tx']:
            u=min(ez((t-a)/.22),ez((e-t)/.22))
            if u>0: c=tail(c,min(1,1000/c[0].shape[1]));pose(o,[c[0],c[1],(VW-c[0].shape[1])//2,int(BY+70+(1-u)*36)],u)
        if t<fin0:
            for a,e,_,c in q['st']:
                if a-.02<=t<e+.02: pose(o,c,1);break
        else: u=ez((t-fin0)/.4);pose(o,FV,u,0,(1-u)*40)
        u=min(1,(t+.12)/.3,(TOT-t)/.45);return cv2.convertScaleAbs(o,alpha=u) if u<1 else o
    def image(t,deux=None):
        i=max(0,sum(c<=t+1e-6 for c in cu[:-1])-1);q=PLS[i];fr=seg(q,t);X=.26
        if i and t-q['a']<X:
            o=PLS[i-1];p0=seg(o,min(t,o['b']+X));u=ez((t-q['a'])/X)
            if o['ui']: p0=p0.copy();o['ui'].dessine(p0,o['b']-o['a'])
            f2=fr.copy()
            if q['ui']: q['ui'].dessine(f2,t-q['a'])
            fr=cv2.addWeighted(p0,1-u,f2,u,0)
        else:
            fr=fr if fr.flags.writeable and fr.base is None else fr.copy()
            if q['ui']: q['ui'].dessine(fr,t-q['a'])
        p=q['p'];tt=(t-q['a'])/(q['b']-q['a'])
        if deux is not None: deux.append(vert(fr,q,p,t,tt))
        if p.get('comp'):
            C=p['comp'];v=np.interp(tt,[c[0] for c in C],[c[1] for c in C]);pose(fr,compteur(v),min(1,(t-q['a'])/.3))
        if p.get('code') and tt>.12:
            c=COD;o=ez((tt-.12)*8);pose(fr,[c[0],c[1],W-c[0].shape[1]-120,int(H*.34+(1-o)*30)],o)
        x=70
        for c,a,b in q['tk']:
            o=min(ez((t-a)/.18),ez((b-t)/.18))
            if o>0: m=(a+min(b,a+.9))/2;pr=1-min(1,abs(t-m)/.12);pose(fr,[c[0],c[1],x,int(H-330+(1-o)*30+pr*9)],o);x+=c[0].shape[1]+22
        for c,a,b in q['tx']:
            o=min(ez((t-a)/.22),ez((b-t)/.22))
            if o>0: pose(fr,[c[0],c[1],(W-c[0].shape[1])//2,int(210+(1-o)*36)],o)
        if t<fin0:
            for a,b,c,_ in q['st']:
                if a-.02<=t<b+.02: pose(fr,c,1);break
        if t>2.5: pose(fr,ETQ,min(1,(t-2.5)/.3)*(1 if t<fin0 else max(0,1-(t-fin0)/.3)))
        if t<2.45: 
            o=min(ez(t/.35),ez((2.45-t)/.35))
            fr=cv2.convertScaleAbs(fr,alpha=1-.30*o);pose(fr,TIT,o,0,(1-ez(t/.45))*40)
        if t>fin0: o=ez((t-fin0)/.4);fr=cv2.convertScaleAbs(fr,alpha=1-.34*o);pose(fr,FIN,o,0,(1-o)*50)
        o=min(1,t/.3,(TOT-t)/.45)
        return cv2.convertScaleAbs(fr,alpha=o) if o<1 else fr
    if seul is not None:
        for t in seul:
            D=[];cv2.imwrite('/tmp/ep/%02d_%05.2f.jpg'%(n,t),image(t,D),[1,88]);cv2.imwrite('/tmp/ep/%02d_%05.2f_v.jpg'%(n,t),D[0],[1,88])
        return st,d,cu,g
    out=E+'out/Episode-%02d-%s.mp4'%(n,slug(ti));wv=E+'out/s%02d.wav'%n;son(n,st,d,clics,wv)
    os.makedirs(E+'out/vertical',exist_ok=True);ov=E+'out/vertical/Short-%02d-%s.mp4'%(n,slug(ti))
    def enc(w,h,f): return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(w,h),'-r',str(FPS),'-i','-','-i',wv,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-g','60','-bf','2','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart','-t','%.3f'%TOT,f],stdin=subprocess.PIPE)
    pa,pv=E+'out/p_%02d.mp4'%n,E+'out/vertical/p_%02d.mp4'%n;ff=enc(W,H,pa);fv=enc(VW,VH,pv)
    for i in range(int(TOT*FPS)): D=[];a=image(i/FPS,D);ff.stdin.write(np.ascontiguousarray(a).tobytes());fv.stdin.write(np.ascontiguousarray(D[0]).tobytes())
    fv.stdin.close();ff.stdin.close();fv.wait();ff.wait();os.replace(pv,ov);os.replace(pa,out);os.remove(wv);return out
if __name__=='__main__':
    import time
    for a in sys.argv[1:]:
        if ':' in a:
            os.makedirs('/tmp/ep',exist_ok=True);n,ts=a.split(':');print(fais(int(n),[float(x) for x in ts.split(',')]));continue
        t=time.time();o=fais(int(a));print(o,os.path.getsize(o)//1024,'Ko',round(time.time()-t),'s',flush=True)
