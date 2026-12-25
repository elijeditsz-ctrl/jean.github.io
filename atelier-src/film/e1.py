import sys;sys.path.insert(0,'/home/claude/atelier')
from lv import call
def ev(c): return call(c='ev',code=c)
print(ev(open(sys.argv[1]).read()) if len(sys.argv)>1 else ev(sys.stdin.read()))
