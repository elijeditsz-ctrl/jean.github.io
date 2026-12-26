import sys,json,os,base64
sys.path.insert(0,'/home/claude/atelier')
from lv import call
import cv2,numpy as np
ev=lambda c:call(c='ev',code=c)
ev("window.__filmQ='ultime';REG.raz();REG.start(2,960,540);REG.decor({p:[CITIES[1].town.x+20,CITIES[1].town.y+9.8],h:11});for(let i=0;i<4;i++)REG.pas(.1,1);1")
print(ev("JSON.stringify([QUALITY,aoPass.enabled,XAO.st,aoPass.minDistance,aoPass.maxDistance,camera.far])"))
def im(o=None):
    s=ev("(()=>{%s;REG.pas(.0001,1);const j=REG.jpg(.95);aoPass.output=0;return j})()"%(('aoPass.output=%d'%o) if o is not None else '1'));return cv2.imdecode(np.frombuffer(base64.b64decode(s),np.uint8),1)
ev("window.__noAO=0;1")
def tps(): return ev("(()=>{const gl=renderer.getContext(),p=new Uint8Array(4),P=()=>window.__pn0.call(performance),L=[],J=[];for(let i=0;i<5;i++){const t=P();render3D();J.push(P()-t);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);L.push(P()-t)}L.sort((a,b)=>a-b);J.sort((a,b)=>a-b);return 'image '+L[2].toFixed(0)+' ms, calcul '+J[2].toFixed(1)+' ms'})()")
a=im();ta=tps();ev("XAO.coupe(true);1");b=im();tb=tps();ev("XAO.coupe(false);1");c=im();tc=tps()
d=cv2.absdiff(a,b).max(2);print('nouveau',ta,'| ancien',tb,'| nouveau',tc,'| écart max',int(d.max()),'pixels>12',int((d>12).sum()),'sur',d.size)
cv2.imwrite('/tmp/ao.jpg',np.vstack([np.hstack([a,b]),np.hstack([cv2.cvtColor(np.clip(d.astype(np.int32)*6,0,255).astype(np.uint8),cv2.COLOR_GRAY2BGR),c])]))
print(ev("JSON.stringify(XT.errs.map(e=>e.m+' '+(e.w||'')).slice(0,8))"))
