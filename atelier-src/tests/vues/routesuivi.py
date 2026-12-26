import os,sys,json;os.environ['LVPORT']='8791';sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
S=open('/tmp/surroute.js',encoding='utf-8').read()
for k in sys.argv[1].split(','):
    ev("(()=>{REG.raz();REG.taille(480,270);VILC(%s,'rue');REG.sim(4,.05);REG.pas(.04,1);const c=window.__camFn(0,3);REG.vue(c,c[6]||50);REG.pas(.04,1);return 1})()"%k)
    tot=0;P=0;R={}
    for i in range(int(sys.argv[2])):
        ev("REG.sim(1,.05);REG.pas(.04,1);1");d=json.loads(ev(S));tot+=d['passants'];P+=d['surPassage']
        for o in d['out']: R[json.dumps(o[:2]+[o[2][0]]+o[3:4])]=R.get(json.dumps(o[:2]+[o[2][0]]+o[3:4]),0)+1
    print(k,'passants',tot,'sur passage',P,'sur la route',R)
