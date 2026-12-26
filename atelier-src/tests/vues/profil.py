import sys,json,os
sys.path.insert(0,'/home/claude/atelier')
from lv import call
L=open('/home/claude/atelier/tfilm/chromebook/index.html',encoding='utf-8').read().split('\n')
def ou(k):
    n,l=k.rsplit(':',1);l=int(l)
    s=L[l-1] if 0<l<=len(L) else ''
    import re
    m='';
    for q in range(l-1,max(0,l-9000),-1):
        r=re.match(r'/\* ==== ([\w.\-]+) ==== \*/',L[q])
        if r: m=r.group(1);break
    return n+' ['+(m or 'three')+':'+str(l)+']'
ev=lambda c:call(c='ev',code=c)
ev(sys.argv[2] if len(sys.argv)>2 else "REG.decor({p:[CITIES[1].town.x+20,CITIES[1].town.y+9.8],h:12});1")
for i in range(4): ev("REG.pas(.1,1);REG.pas(.4,1);1")
code={'dessin':"(()=>{const gl=renderer.getContext(),p=new Uint8Array(4);for(let i=0;i<14;i++){render3D();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p)}return 14})()",'jeu':"REG.sim(240,.033)"}[sys.argv[1]]
o=call(c='prof',code=code)
if 'propre' not in o: print(o);sys.exit()
n=14 if sys.argv[1]=='dessin' else 240
print('durée',o['s'],'s ·',n,'images')
print('--- temps propre (ms par image)');[print('%7.2f'%(t/n),ou(k)) for t,k in o['propre'][:34]]
print('--- temps total (ms par image)');[print('%7.2f'%(t/n),ou(k)) for t,k in o['total'][:46]]
