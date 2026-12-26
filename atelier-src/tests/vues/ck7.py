import sys,os,subprocess,json,base64
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
for ed in sys.argv[1:]:
    print('==',ed,subprocess.run(['python3','charge.py',ed],capture_output=True,text=True,cwd='/home/claude/atelier').stdout.strip().split('\n')[-1][:160],flush=True)
    for f in('/home/claude/atelier/film/regie.js','/home/claude/atelier/film/ep/aide.js','/tmp/ap.js','/tmp/gv.js','/tmp/qv.js'): ev(open(f,encoding='utf-8').read())
    ev("window.__filmQ=GFX.C.sel;REG.start(1,800,450);1")
    for k,js in (('gare',"GV('Bellerive Centrale',10.4,[-60,30,120],[4,24,0],56)"),('aero',"APV(0,[-230,60,-1010],[60,20,-740],15.4,54)"),('mag',"QV('Maglev Bellerive',-62,-3,5,20,2,6.2,21.4,60,.1)"),('quai',"QV('Bellerive Centrale',-70,-16,5,-10,4,7,10.4)")):
        r=ev("(()=>{REG.raz();REG.taille(800,450);const r=%s;REG.sim(10,.05);REG.pas(.04,1);XVUE.cherche(true);REG.pas(.04,1);const c=window.__camFn(.4,1);REG.vue(c,c[6]||50);REG.pas(.04,1);return JSON.stringify([r,XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-4),REG.jpg(.88)])})()"%js)
        try: d=json.loads(r);print(k,str(d[0])[:80],d[1],flush=True);open('/tmp/ck6_%s_%s.jpg'%(ed,k),'wb').write(base64.b64decode(d[2].split(',')[-1]))
        except Exception as e: print(k,str(r)[:300])
    L=call(c='logs',n=60);print([x[:300] for x in L if 'shader error' in x or 'ERROR' in x][:3]);ev('REG.stop()')
