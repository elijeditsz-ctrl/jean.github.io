# miniatures YouTube 1280x720 des épisodes :  python3 miniature.py [n…]   (planche : /tmp/mini.jpg)
import os,sys,glob
import numpy as np,cv2
from PIL import Image,ImageDraw
E='/home/claude/atelier/film/ep/';sys.path.insert(0,E)
from episode import source,F
O=E+'out/miniatures/';os.makedirs(O,exist_ok=True)
# épisode : plan, instant (0..1), ligne 1, ligne 2, côté du texte (g/d), zoom, centre x, centre y
M={0:('L:boost2',.62,'LE GUIDE COMPLET','25 ÉPISODES EN 1','g',1.05,.5,.5),1:('L:tourC',.5,'UN MONDE','ENTIER EN 3D','g',1,.5,.5),2:('L:looks',.5,'MON PERSO','DE A À Z','g',1.15,.5,.45),3:('L:marche',.45,'PREMIERS PAS','EN VILLE','g',1.75,.47,.62),4:('L:sorttel',.8,'IL TE GUIDE','PARTOUT','g',1.15,.5,.45),5:('L:cafe',.4,'100 € EN POCHE','JE FAIS QUOI ?','g',1.05,.5,.5),
6:('L:resto',.5,'MANGER, DORMIR','RESTER EN VIE','g',1.05,.5,.5),7:('L:quaiM',.6,'LE MÉTRO','SOUS LA VILLE','g',1,.5,.5),8:('L:tgvA',.5,'UN TGV','À DEUX ÉTAGES','g',1.05,.5,.5),9:('L:celeste',.5,'LA PLUS BELLE','VOITURE DU JEU','g',1.1,.5,.5),10:('L:moderne',.5,'MA PREMIÈRE','MAISON','g',1.05,.5,.5),
11:('L:duo',.5,'ILS TE','RÉPONDENT !','g',1.05,.5,.5),12:('L:biz',.5,'MON','ENTREPRISE','g',1.05,.5,.5),13:('L:equipe',.41,'MON ÉQUIPE','DE CHOC','g',1.7,.52,.42),14:('L:kevin',.5,'JE BATS','MES RIVAUX','g',1.45,.36,.58),15:('L:symA',.5,'MON PROPRE','TRAIN','g',1.05,.5,.5),
16:('L:cabineV',.7,'JE PILOTE','LE TGV M','g',1,.5,.5),17:('L:symI1',.5,'UN PALACE','SUR RAILS','g',1.05,.5,.5),18:('L:boost2',.6,'900 KM/H','EN LÉVITATION','g',1.05,.5,.5),19:('L:jetI',.5,'MON JET','PRIVÉ','g',1.05,.5,.5),20:('L:tortue',.5,'JE PLONGE','JUSQU’À L’ÉPAVE','g',1.05,.5,.5),
21:('L:ile1',.5,'MON ÎLE','PRIVÉE','g',1.12,.5,.62),22:('L:jaguar',.5,'SAFARI','GÉANT','g',1.05,.5,.5),23:('L:lance',.72,'DÉCOLLAGE','VERS L’ESPACE','g',1.3,.56,.72),24:('L:bande',.5,'À PLUSIEURS','C’EST MIEUX','g',1.05,.5,.5),25:('L:haut',.5,'DE 100 €','À LA LÉGENDE','g',1.05,.5,.5)}
def cadre(a,z,cx,cy):
    h,w=a.shape[:2];cw,ch=w/z,h/z;x=min(w-cw,max(0,cx*w-cw/2));y=min(h-ch,max(0,cy*h-ch/2));return cv2.resize(a[int(y):int(y+ch),int(x):int(x+cw)],(1280,720),interpolation=cv2.INTER_AREA if cw>1280 else cv2.INTER_CUBIC)
def fais(n,s=None):
    q,u,a,b,c,z,cx,cy=M[n];S=source(q);im=cadre(S.get(S.dur*u),z,cx,cy)
    # un peu plus de couleur et de contraste, bas assombri pour lire le texte
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);hsv[...,1]=cv2.convertScaleAbs(hsv[...,1],alpha=1.14);im=cv2.convertScaleAbs(cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR),alpha=1.06,beta=-4)
    g=np.clip((np.arange(720)-330)/390,0,1)**1.3*.72;im=(im*(1-g)[:,None,None]).astype(np.uint8)
    p=Image.fromarray(im[...,::-1]);d=ImageDraw.Draw(p)
    def taille(t,s0,lw):
        while F(s0).getlength(t)>lw: s0-=4
        return s0
    sa=taille(a,128,1180);sb=taille(b,128,1180);y2=662;y1=y2-int(sb*1.04)
    for t,s1,y,co in ((a,sa,y1,(255,255,255)),(b,sb,y2,(255,221,64))): d.text((48,y+3),t,font=F(s1),fill=(0,0,0),anchor='ls',stroke_width=14,stroke_fill=(9,13,24));d.text((48,y),t,font=F(s1),fill=co,anchor='ls',stroke_width=9,stroke_fill=(9,13,24))
    if n: t='ÉPISODE %d'%n;w=F(44).getlength(t)+56;d.rounded_rectangle((44,36,44+w,110),22,fill=(212,35,122));d.text((44+w/2,73),t,font=F(44),fill=(255,255,255),anchor='mm')
    t='TGV M — LE MONDE';w=F(30).getlength(t);d.text((1236-w,60),t,font=F(30),fill=(255,255,255),anchor='lm',stroke_width=5,stroke_fill=(9,13,24));f=O+'Miniature-%02d.jpg'%n;p.save(f,quality=90);return f
if __name__=='__main__':
    L=[]
    for n in ([int(a) for a in sys.argv[1:]] or range(0,26)):
        try: L.append(cv2.resize(cv2.imread(fais(n)),(426,240),interpolation=cv2.INTER_AREA))
        except Exception as e: print(n,'pas prêt',str(e)[:80])
    if L:
        while len(L)%4: L.append(np.zeros_like(L[0]))
        cv2.imwrite('/tmp/mini.jpg',np.vstack([np.hstack(L[i:i+4]) for i in range(0,len(L),4)]))
