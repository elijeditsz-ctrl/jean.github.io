# python3 tests/live/caps.py sortie.jpg "voiture,x,z,niveau,cap[,p]" ... : planche de vues intérieures
import sys,subprocess
sys.path.insert(0,'/home/claude/atelier')
from lv import call
out=sys.argv[1];ps=[]
for i,a in enumerate(sys.argv[2:]):
    pre=''
    if '|' in a: pre,a=a.split('|',1)
    v=a.split(',');
    if pre: print(call(c='ev',code=pre))
    r=call(c='ev',code='inCar(%s,%s,%s,%s,%s,{p:%s})'%(v[0],v[1],v[2],v[3],v[4],v[5] if len(v)>5 else '0'));print(r)
    p='/home/claude/atelier/shots/tmp%d.png'%i;call(c='shot',path=p);ps.append(p)
subprocess.run(['python3','mont.py',out]+ps)
