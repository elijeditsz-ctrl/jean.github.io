import sys,json,os,base64,time
os.environ['LVPORT']='8791';os.environ['SITEPORT']='8773'
sys.path.insert(0,'/home/claude/atelier/film/ep');sys.path.insert(0,'/home/claude/atelier')
import tourne,plans
from lv import call
import cv2,numpy as np
ev=tourne.ev
L=plans.LIB;K=sys.argv[1].split(',');A=[]
if len(sys.argv)<3: tourne.pret()
ev("REG.taille(800,450);1")
C=r"""(()=>{const g=q=>{render3D();return REG.jpg(q)};const o=XTRI.on;XTRI.on=true;const a=g(.93),n=[XTRI.gardes,XTRI.tous,XTRI.mob,XLUM.n,XLUM.vues];XTRI.on=false;const b=g(.93);XTRI.on=true;const c=g(.93);XTRI.on=o;return JSON.stringify([n,a,b,c,ME.PL.mode,XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-3)])})()"""
def im(s): return cv2.imdecode(np.frombuffer(base64.b64decode(s),np.uint8),1)
def PL(A):
    A=list(A)
    while len(A)%5: A.append(np.zeros((225,400,3),np.uint8))
    cv2.imwrite(sys.argv[2] if len(sys.argv)>2 else '/tmp/special.jpg',np.vstack([np.hstack(A[i:i+5]) for i in range(0,len(A),5)]))
for k in K:
    if k not in L: print('??',k);continue
    t=time.time()
    try:
        r=tourne.prep(L[k]);ev("REG.taille(800,450);for(let i=0;i<4;i++)REG.sim(60,.0015);REG.pas(.002,1);1")
        q=json.loads(ev(C))
    except Exception as e: print(k,'ERREUR',str(e)[:200],flush=True);continue
    a,b,c=im(q[1]),im(q[2]),im(q[3]);d=cv2.absdiff(a,b).max(2);d0=cv2.absdiff(b,c).max(2)
    print('%-9s'%k,q[4],q[0],'écart max',int(d.max()),'pixels>20 :',int((d>20).sum()),'(retour',int((d0>20).sum()),')',q[5],'%.0f s'%(time.time()-t),flush=True)
    v=cv2.resize(a,(400,225),interpolation=cv2.INTER_AREA);cv2.putText(v,k,(6,22),0,.7,(0,255,255),2);A.append(v)
    PL(A)
    if (d>20).sum()>60: cv2.imwrite('/tmp/sp_%s.jpg'%k,np.hstack([a,b,cv2.cvtColor(np.clip(d*4,0,255).astype(np.uint8),cv2.COLOR_GRAY2BGR)]))
