import sys,os,re,json
os.environ['LVPORT']='8791';os.environ['SITEPORT']='8773'
sys.path.insert(0,'/home/claude/atelier')
from lv import call
L=open('/home/claude/atelier/tfilm/chromebook/index.html',encoding='utf-8').read().split('\n')
def ou(k):
    n,l=k.rsplit(':',1);l=int(l);m=''
    for q in range(l-1,max(0,l-9000),-1):
        r=re.match(r'/\* ==== ([\w.\-]+) ==== \*/',L[q])
        if r: m=r.group(1);break
    return n+' ['+(m or 'three')+':'+str(l)+']'
print(call(c='ev',code="""(()=>{const P=()=>window.__pn0.call(performance),R=[],vu={};const pn=performance.now;performance.now=window.__pn0;for(const p of INTX.PLACES){if(vu[p.kind]>1)continue;vu[p.kind]=(vu[p.kind]||0)+1;const t=P();INTX.buildInterior?INTX.buildInterior(p,0):0;R.push([p.kind,(P()-t).toFixed(0)])}performance.now=pn;return JSON.stringify([!!INTX.buildInterior,R])})()"""))
o=call(c='prof',code="""(()=>{const pn=performance.now;performance.now=window.__pn0;for(const k of ['mall','epicerie','cafe','librairie','mode','restaurant','hopital','mairie','gare']){const L=INTX.PLACES.filter(p=>p.kind===k);for(const p of L.slice(2,4))INTX.buildInterior(p,0)}performance.now=pn;return 1})()""")
n=18
print('--- propre');[print('%7.2f'%(t/n),ou(k)) for t,k in o['propre'][:24]]
print('--- total');[print('%7.2f'%(t/n),ou(k)) for t,k in o['total'][:44]]
