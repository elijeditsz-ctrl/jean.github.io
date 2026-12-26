# charge une édition et tous les outils de vue d'un coup : python3 charge.py chromebook
import sys,time,os
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ed=sys.argv[1] if len(sys.argv)>1 else 'chromebook';t=time.time()
a=sys.argv[2:];q=dict(c='load',extra=({'1':'globalThis.__GRAND=true;','0':'globalThis.__GRAND=false;'}.get(os.environ.get('GRAND'),''))+({'1':'globalThis.__VG=true;','0':'globalThis.__VG=false;'}.get(os.environ.get('VG'),''))+('if(!localStorage.getItem("tgvm_save_v1"))localStorage.setItem("tgvm_save_v1",'+__import__('json').dumps(open(os.environ['PARTIE']).read())+');' if os.environ.get('PARTIE') else '')+os.environ.get('EXTRA',''),ed=ed,w=int(a[0]) if a else 960,h=int(a[1]) if len(a)>1 else 540,d=float(a[2]) if len(a)>2 else 1)
if ed=='mobile': q.update(w=844,h=390,mobile=True)
print(call(**q))
J=open('tests/lv_helpers.js',encoding='utf-8').read()+'\n;'
for f in 'camall pose feats quart dbg uni shad struct inn vill gens rang por bet flo aut cel avi road boi bon vol mer tri noir fond bain vin'.split(): J+=open('tests/live/%s.js'%f,encoding='utf-8').read()+'\n;'
J+="""(()=>{__tg.take();const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();__tg.D.closeDlgIf();HUI();__tg.PL.money=5e9;WEATHER.clouds=WEATHER.tc=.25;WEATHER.next=99;return __tg.PL.mode+' '+JSON.stringify(XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-5))})()"""
print(call(c='ev',code=J),round(time.time()-t),'s')
