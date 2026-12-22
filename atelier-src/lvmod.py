# recharge à chaud un module dans la page ouverte : python3 lvmod.py new/92_metro.js "prélude js"
import sys,re
from lv import call
src=open(sys.argv[1],encoding='utf-8').read();pre=sys.argv[2] if len(sys.argv)>2 else '';post=sys.argv[3] if len(sys.argv)>3 else ''
src=re.sub(r'^(const|let) (X[A-Z0-9]+)\s*=',r'window.\2=',src,flags=re.M)
o=call(c='ev',code=pre+';\n'+src+'\n;'+(post or '"module rechargé"'));print(o if isinstance(o,str) else str(o)[:3000])
