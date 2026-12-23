# essai rapide d'une édition : python3 tests/live/one.py edition
import sys,json,time
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ed=sys.argv[1];q=dict(c='load',ed=ed)
if ed=='mobile': q.update(w=844,h=390,mobile=True)
R={'ed':ed};R['load']=call(**q)
def ev(c): return call(c='ev',code=c)
call(c='ev',code=open('tests/lv_helpers.js',encoding='utf-8').read())
R['mode']=call(c='js',code="()=>{__tg.take();const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();__tg.D.closeDlgIf();HUI();__tg.PL.money=5e9;return __tg.PL.mode}")
call(c='shot',path='/home/claude/atelier/shots/all/%s-1.png'%ed)
for f in ('sy','incar'): call(c='ev',code=open('tests/live/%s.js'%f,encoding='utf-8').read())
ev("DAY.speed=0;DAY.t=15;XT.frame.push(()=>{const h=window.__hold2;if(!h||!window.SY)return;SY.s=h.s;SY.kmh=h.k;SR.emt=SR.emt||{b:0,l:0,bc:0,lc:0};SR.emt.b=h.b?600:0;SR.emt.l=h.l?600:0});window.__hold2={s:581600,k:300};1")
R['board']=ev("boardSY(SY,1)");time.sleep(1)
R['in']=ev("ME.PL.fp=false;inCar(1,-9,0,1,0,{fp:false})")
call(c='shot',path='/home/claude/atelier/shots/all/%s-2.png'%ed)
ev("TWALK.stop();ME.PL.view='ext';window.__hold2={s:581600,k:900,l:1,b:1};1");time.sleep(2)
call(c='shot',path='/home/claude/atelier/shots/all/%s-3.png'%ed)
ev("(()=>{const t0=performance.now();while(performance.now()-t0<15000){XMEM.tick();if(!XMEM.st.queue)break}})()")
R['mem']=call(c='gc');R['errs']=ev("XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-6)")
L=[l for l in call(c='logs',n=60) if ('PAGEERROR' in l or '[error]' in l) and '404' not in l]
R['logs']=[l[:200] for l in L[-4:]]
print(json.dumps(R,ensure_ascii=False))
