import sys,json,os,base64
sys.path.insert(0,'/home/claude/atelier')
from lv import call
import cv2,numpy as np
ev=lambda c:call(c='ev',code=c)
def im():
    s=ev("(()=>{render3D();return REG.jpg(.95)})()");return cv2.imdecode(np.frombuffer(base64.b64decode(s),np.uint8),1)
T=[('rue1',"REG.decor({p:[CITIES[1].town.x+20,CITIES[1].town.y+9.8],h:12})"),('gare',"(()=>{const s=STATIONS.find(s=>/Centrale/.test(s.name));return REG.decor({p:[s.x+14,s.y+6],h:9})})()"),('foule',"REG.decor({p:[CITIES[0].town.x+20,CITIES[0].town.y+9.8],h:17})"),('village',"REG.decor({p:[CITIES[12].town.x+20,CITIES[12].town.y+9.8],h:10})"),('aeroport',"(()=>{const a=(typeof AIRPORTS!=='undefined'?AIRPORTS:[])[1];return a?REG.decor({p:[a.x+40,a.y-60],h:11}):'pas'})()")]
for n,c in T:
    r=ev(c)
    for i in range(3): ev("REG.pas(.1,1);REG.pas(.4,1);1")
    # on bouge dans tous les sens pour faire varier les nombres
    for k in range(4): ev("yawOff=%f;REG.pas(.05,1);1"%(k*1.5))
    ev("yawOff=0;REG.pas(.05,1);1")
    a=im()
    ev("window.__irs=globalThis.__IR;globalThis.__IR=null;scene.traverse(o=>{if(o.isInstancedMesh){if(o.instanceMatrix.array){o.instanceMatrix.updateRange.count=-1;o.instanceMatrix.needsUpdate=true}if(o.instanceColor&&o.instanceColor.array){o.instanceColor.updateRange.count=-1;o.instanceColor.needsUpdate=true}}});1")
    b=im();ev("globalThis.__IR=window.__irs;1")
    d=cv2.absdiff(a,b).max(2);print(n,str(r)[:60],'écart max',int(d.max()),'pixels>16 :',int((d>16).sum()),flush=True);cv2.imwrite('/tmp/ir_%s.jpg'%n,a)
