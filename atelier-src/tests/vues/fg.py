# aperçu des plans « monument » du film :  python3 fm.py sortie.jpg colonnes 3,5,6 [q=monu]
import sys,os,json,base64
import cv2,numpy as np
os.environ['LVPORT']='8791';sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
if str(ev("typeof REG")).strip('"')!='object': ev(open('/home/claude/atelier/film/regie.js',encoding='utf-8').read());ev("window.__filmQ=GFX.C.sel;REG.start(1,1600,900);1")
ev(open('/home/claude/atelier/film/ep/aide.js',encoding='utf-8').read())
Q=sys.argv[4] if len(sys.argv)>4 else 'monu';T=[]
for k in sys.argv[3].split(','):
    r=ev("(()=>{REG.raz();REG.taille(1600,900);const r=VILC(%s,'%s');REG.sim(6,.05);REG.pas(.04,1);XVUE.cherche(true);REG.pas(.04,1);const c=window.__camFn(%s,3);REG.vue(c,c[6]||50);for(let i=0;i<3;i++)REG.pas(.04,1);return REG.jpg(.9)})()"%(k,Q,sys.argv[5] if len(sys.argv)>5 else '.6'))
    if len(str(r))<200: print(k,r);continue
    im=cv2.imdecode(np.frombuffer(base64.b64decode(r.split(',')[-1]),np.uint8),1);cv2.putText(im,k,(8,22),0,.7,(0,255,255),2);T.append(im)
c=int(sys.argv[2])
while len(T)%c: T.append(np.zeros_like(T[0]))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(T[i:i+c]) for i in range(0,len(T),c)]),[1,86]);print('ok',ev("JSON.stringify(XT.errs.map(e=>e.m+' '+(e.w||'')).slice(0,4))"))
