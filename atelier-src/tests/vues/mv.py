# plusieurs vues d'un coup.  python3 mv.py sortie.jpg colonnes largeur "[[nom, camJS, cibleJS, heure, focale, nuages], …]" [prep JS]
import sys,os,json,base64
import cv2,numpy as np
os.environ['LVPORT']='8791';sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
B='/home/claude/atelier/film/'
if str(ev("typeof REG")).strip('"')!='object':
    ev(open(B+'regie.js',encoding='utf-8').read());ev(open(B+'ep/aide.js',encoding='utf-8').read());ev("window.__filmQ=GFX.C.sel;REG.start(1,1600,900);REG.dispo();ME._d.closeDlgIf();1")
out,col,larg=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);V=json.loads(sys.argv[4]);
if len(sys.argv)>5: print(str(ev(sys.argv[5]))[:300])
h=larg*9//16;T=[]
for n,c,t,hr,f,nu in V:
    js="(()=>{const cam=%s,tg=%s;REG.raz();REG.taille(%d,%d);REG.decor({p:[cam[0]*.7+tg[0]*.3,cam[2]*.7+tg[2]*.3],h:%s,n:14,ch:200,moi:false,nu:%s});window.__camFn=()=>[...cam,...tg,%s,400];for(let k=0;k<5;k++)REG.pas(.04,1);try{updateTerrain(true)}catch(e){}XVUE.cherche(true);REG.vue(window.__camFn(),%s);for(let k=0;k<3;k++)REG.pas(.04,1);return REG.jpg(.92)})()"%(c,t,larg,h,hr,nu,f,f)
    r=ev(js)
    if str(r)[:4]!='/9j/' and ',' not in str(r)[:40]: print(n,str(r)[:300],flush=True);continue
    im=cv2.imdecode(np.frombuffer(base64.b64decode(r.split(',')[-1]),np.uint8),1);im=cv2.resize(im,(larg,h),interpolation=cv2.INTER_AREA);cv2.rectangle(im,(0,0),(10+9*len(n),20),(20,20,20),-1);cv2.putText(im,n.encode('ascii','replace').decode(),(5,15),0,.48,(0,255,255),1);T.append(im)
while len(T)%col: T.append(np.zeros((h,larg,3),np.uint8))
cv2.imwrite(out,np.vstack([np.hstack(T[k:k+col]) for k in range(0,len(T),col)]),[1,88]);print('ok',len(T),str(ev("JSON.stringify(XT.errs||[]).slice(0,400)")))
