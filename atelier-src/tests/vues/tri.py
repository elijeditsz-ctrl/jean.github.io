import sys,json,os,base64
sys.path.insert(0,'/home/claude/atelier')
from lv import call
import cv2,numpy as np
ev=lambda c:call(c='ev',code=c)
for f in('/home/claude/atelier/film/regie.js','/home/claude/atelier/film/ep/aide.js'): ev(open(f,encoding='utf-8').read())
print(ev("window.__filmQ='moy';REG.start(1,960,540);1"))
def im():
    s=ev("(()=>{render3D();return REG.jpg(.95)})()");return cv2.imdecode(np.frombuffer(base64.b64decode(s),np.uint8),1)
T=[('rue1',"REG.decor({p:[CITIES[1].town.x+20,CITIES[1].town.y+9.8],h:12})"),('rue0',"REG.decor({p:[CITIES[0].town.x+20,CITIES[0].town.y+9.8],h:16.5})"),('campagne',"REG.decor({p:[CITIES[1].town.x-9000,CITIES[1].town.y+3000],h:9})"),('neige',"REG.decor({p:[CITIES[10].town.x+20,CITIES[10].town.y+9.8],h:12})"),('nuit',"REG.decor({p:[CITIES[6].town.x+20,CITIES[6].town.y+9.8],h:22})")]
for n,c in T:
    ev(c)
    for i in range(3): ev("REG.pas(.1,1);REG.pas(.4,1);1")
    ev("REG.sim(200,.0166);1")   # ~3,3 s : bulles mesurées
    ev("REG.pas(.02,1);1")
    a=im();st=ev("JSON.stringify([XTRI.tous,XTRI.gardes,XTRI.mob,XTRI.libres,XTRI.tour])")
    ev("XTRI.on=false;1");b=im();ev("XTRI.on=true;1");c2=im()
    d=cv2.absdiff(a,b).max(2);d2=cv2.absdiff(b,c2).max(2)
    print(n,st,'écart avec/sans tri : max',int(d.max()),'pixels>24 :',int((d>24).sum()),'| second essai',int((d2>24).sum()),flush=True)
    cv2.imwrite('/tmp/tri_%s.jpg'%n,np.hstack([a,b]))
    if (d>24).sum()>40: cv2.imwrite('/tmp/tri_%s_d.png'%n,(d>24).astype(np.uint8)*255)
print(ev("JSON.stringify(XT.errs.map(e=>e.m+' '+(e.w||'')).slice(0,8))"))
