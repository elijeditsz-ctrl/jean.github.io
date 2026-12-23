# essai rapide d'une édition : python3 tests/live/one.py edition
import sys,json,time
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ed=sys.argv[1];q=dict(c='load',ed=ed,w=960,h=540)
if ed=='mobile': q.update(w=844,h=390,mobile=True)
R={'ed':ed};R['load']=call(**q)
def ev(c): return call(c='ev',code=c)
call(c='ev',code=open('tests/lv_helpers.js',encoding='utf-8').read())
R['mode']=call(c='js',code="()=>{__tg.take();const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();__tg.D.closeDlgIf();HUI();__tg.PL.money=5e9;return __tg.PL.mode}")
call(c='shot',path='/home/claude/atelier/shots/all/%s-1.png'%ed)
for f in ('camall','pose','cav'): call(c='ev',code=open('tests/live/%s.js'%f,encoding='utf-8').read())
R['relief']=ev("PO(-62657,17739,{h:14,back:40,la:300,yaw:.4})");time.sleep(3);call(c='shot',path='/home/claude/atelier/shots/all/%s-2.png'%ed)
R['chute']=ev("SITEV('Sanglier',300,120,60,-20,0,60)");time.sleep(3);call(c='shot',path='/home/claude/atelier/shots/all/%s-3.png'%ed)
R['grotte']=ev("CV('Cristaux',34,{l:4})");time.sleep(3);call(c='shot',path='/home/claude/atelier/shots/all/%s-4.png'%ed)
ev("(()=>{const t0=performance.now();while(performance.now()-t0<15000){XMEM.tick();if(!XMEM.st.queue)break}})()")
R['mem']=call(c='gc');R['errs']=ev("XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-6)")
L=[l for l in call(c='logs',n=60) if ('PAGEERROR' in l or '[error]' in l) and '404' not in l]
R['logs']=[l[:200] for l in L[-4:]]
print(json.dumps(R,ensure_ascii=False))
