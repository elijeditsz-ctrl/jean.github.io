# « 20 monuments géants » : les plans vN_monu enchaînés sur la musique, en large et en vertical (Short).  python3 monuments_film.py [essai t1,t2…]
import os,sys,subprocess,numpy as np,cv2
E='/home/claude/atelier/film/ep/';B='/home/claude/atelier/film/';sys.path[:0]=[E]
from episode import source,plein,cal,pose,F,ez,W,H,FPS
import villes_film as V
from PIL import Image,ImageDraw
MES=4*60/104.   # une mesure de la musique « tropique »
ORD=[1,4,8,7,3,2,6,9,12,11,13,14,15,16,19,20,5,10,17,18];T0=MES;TOT=T0+20*MES+1.5*MES;VW,VH=1080,1920
NAV=(9,13,24);S={}
def src(c):
    if c not in S:
        if len(S)>2: S.pop(next(iter(S)))
        S[c]=source('L:v%d_monu'%c)
    return S[c]
def txt(d,x,y,t,s,c,an='mm',b=6): d.text((x,y),t,font=F(s),fill=c+(255,),anchor=an,stroke_width=b,stroke_fill=NAV+(235,))
def taille(t,s,l):
    while F(s).getlength(t)>l and s>30: s-=2
    return s
def calques(vw,vh,vert):
    L={}
    im=Image.new('RGBA',(vw,620),(0,0,0,0));d=ImageDraw.Draw(im);k=1.0 if vert else 1.05
    txt(d,vw/2,150,'20',int(250*k),(255,209,102),b=12);txt(d,vw/2,330,'monuments géants',taille('monuments géants',int(120*k),vw-90),(255,255,255),b=9);txt(d,vw/2,450,'dans mon jeu TGV M — Le Monde',taille('dans mon jeu TGV M — Le Monde',58,vw-120),(79,227,255),b=6);L['t']=cal(im,0,vh*(.30 if vert else .26))
    for i,c in enumerate(ORD):
        im=Image.new('RGBA',(vw,330),(0,0,0,0));d=ImageDraw.Draw(im)
        if vert: n=taille(V.MONU[c],92,vw-80);txt(d,vw/2,90,V.MONU[c],n,(255,255,255),b=8);txt(d,vw/2,190,V.NOMS[c],56,(79,227,255),b=6);L[c]=cal(im,0,vh-560)
        else: n=taille(V.MONU[c],84,vw-400);txt(d,90,120,V.MONU[c],n,(255,255,255),'lm',8);txt(d,92,208,V.NOMS[c],50,(79,227,255),'lm',6);L[c]=cal(im,0,vh-330)
        im=Image.new('RGBA',(260,150),(0,0,0,0));d=ImageDraw.Draw(im);txt(d,130,75,'%d/20'%(i+1),66,(255,209,102),b=7);L['n%d'%c]=cal(im,vw-(300 if not vert else 290),40 if not vert else 210)
    im=Image.new('RGBA',(vw,420),(0,0,0,0));d=ImageDraw.Draw(im);q='Lequel préfères-tu ?';txt(d,vw/2,130,q,taille(q,104,vw-90),(255,255,255),b=9);txt(d,vw/2,250,'Dis-le en commentaire',taille('Dis-le en commentaire',58,vw-120),(255,209,102),b=6);txt(d,vw/2,340,'TGV M — Le Monde',46,(79,227,255),b=5);L['f']=cal(im,0,vh*(.60 if vert else .56));return L
def vertical(a):   # colonne centrale 9/16 : le monument est au milieu du plan
    w=int(H*9/16);x=(W-w)//2;return cv2.resize(a[:,x:x+w],(VW,VH),interpolation=cv2.INTER_CUBIC)
LH=calques(W,H,False);LV=calques(VW,VH,True)
def image(t):
    if t<T0: c=20;b=src(20).get(min(src(20).dur,3.4+t*.9));i=-1;u=t
    else:
        i=min(19,int((t-T0)/MES));c=ORD[i];u=t-T0-i*MES;s=src(c);b=s.get(min(s.dur,1.0+u*(1.45 if i<19 else 1.05)))
    b=plein(b).copy()
    if c==18: b=cv2.LUT(b,CL)
    if i>=0 and u<.10: b=cv2.convertScaleAbs(b,alpha=1+.9*(1-u/.10),beta=26*(1-u/.10))   # léger éclat à chaque coupe
    r=[]
    for vert,L in((False,LH),(True,LV)):
        fr=vertical(b) if vert else b.copy() if False else b.copy()
        if i<0: q=min(ez(t/.25),ez((T0-t)/.18));pose(fr,L['t'],q,0,(1-ez(t/.4))*40)
        else:
            fin=T0+20*MES+.25
            if t<fin: q=min(ez((u-.02)/.18),1 if i==19 else ez((MES-u)/.10));pose(fr,L[c],q,(1-ez(u/.25))*(-60 if not vert else 0),(1-ez(u/.25))*(40 if vert else 0));pose(fr,L['n%d'%c],min(1,ez(u/.12)))
            else: pose(fr,L['f'],ez((t-fin)/.3),0,(1-ez((t-fin)/.45))*50)
        q=min(1,(TOT-t)/.5);r.append(cv2.convertScaleAbs(fr,alpha=max(0,q)) if q<1 else fr)
    return r
CL=np.array([min(255,int(255*(x/255.)**(1/1.30)*1.04)) for x in range(256)],np.uint8)
if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='essai':
        A=[];Z=[]
        for t in sys.argv[2].split(','):
            h,v=image(float(t));A.append(cv2.resize(h,(640,360),interpolation=cv2.INTER_AREA));Z.append(cv2.resize(v,(270,480),interpolation=cv2.INTER_AREA))
        cv2.imwrite('/tmp/mf_h.jpg',np.vstack([np.hstack(A[k:k+3]) for k in range(0,len(A)//3*3,3)]));cv2.imwrite('/tmp/mf_v.jpg',np.hstack(Z));sys.exit()
    o=E+'out/monuments/';os.makedirs(o,exist_ok=True);wv=o+'m.wav';subprocess.run([sys.executable,B+'son2.py','%.2f'%TOT,'tropique',wv],check=True,cwd=B,stdout=subprocess.DEVNULL)
    P=[]
    for nom,w,h in(('Vingt-monuments-geants-TGVM-3.8.mp4',W,H),('Short-Vingt-monuments-geants-TGVM-3.8.mp4',VW,VH)):
        P.append(subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(w,h),'-r',str(FPS),'-i','-','-i',wv,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-g','60','-c:a','aac','-b:a','160k','-ar','48000','-ac','2','-movflags','+faststart','-t','%.3f'%TOT,o+nom],stdin=subprocess.PIPE))
    for k in range(int(TOT*FPS)):
        for p,fr in zip(P,image(k/FPS)): p.stdin.write(np.ascontiguousarray(fr).tobytes())
    for p in P: p.stdin.close();p.wait()
    os.remove(wv);print('fini',round(TOT,1),'s',[os.path.getsize(o+f)//1048576 for f in os.listdir(o)],'Mo')
