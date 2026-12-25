# dit toutes les phrases des épisodes : voix/NN_i.wav (24 kHz) ; python3 voixep.py [n…]
import sys,os,json;sys.path.insert(0,'/home/claude/voix');sys.path.insert(0,'.')
import numpy as np
from textes import T
import voix
os.makedirs('voix',exist_ok=True);D={}
if os.path.exists('voix/durees.json'): D=json.load(open('voix/durees.json'))
R=[('TGV M','té gé vé ème')]
for n in ([int(a) for a in sys.argv[1:]] or T):
    for i,l in enumerate(T[n][2]):
        k='%02d_%d'%(n,i);h=l
        if D.get(k,[0,0,''])[2]==h and os.path.exists('voix/%s.wav'%k): continue
        s,sr=voix.dire(l,.95);voix.ecrire('voix/%s.wav'%k,s,sr);D[k]=[round(len(s)/sr,2),len(l),h]
        json.dump(D,open('voix/durees.json','w'),ensure_ascii=False)
    print(n,T[n][0],round(sum(D['%02d_%d'%(n,i)][0] for i in range(len(T[n][2]))),1),flush=True)
print('FINI',flush=True)
