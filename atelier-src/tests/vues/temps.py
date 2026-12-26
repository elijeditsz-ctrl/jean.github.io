import os,sys,json,time;os.environ['LVPORT']='8791';sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
if str(ev("typeof REG")).strip('"')!='object': ev(open('/home/claude/atelier/film/regie.js',encoding='utf-8').read());ev("window.__filmQ=GFX.C.sel;REG.start(1,1600,900);1")
ev(open('/home/claude/atelier/film/ep/aide.js',encoding='utf-8').read())
for k in (8,1):
    ev("(()=>{REG.raz();REG.taille(960,540);VILC(%d,'rue');REG.sim(3,.05);REG.pas(.04,1);XVUE.cherche(true);const c=window.__c=window.__camFn(.6,3);REG.vue(c,c[6]||50);REG.pas(.04,1);REG.pas(.04,1);REG.jpg(.5);return 1})()"%k)
    T=[]
    for i in range(6):
        t=time.time();ev("(()=>{REG.vue(__c,__c[6]||50);const g=renderer.getContext(),b=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);return 1})()");T.append(time.time()-t)
    print(k,sorted(round(t,2) for t in T))
