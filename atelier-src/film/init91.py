import sys;sys.path.insert(0,'/home/claude/atelier')
from lv import call
def ev(c): return call(c='ev',code=c)
ev(open('/home/claude/atelier/film/regie.js',encoding='utf-8').read());ev(open('/home/claude/atelier/film/ep/aide.js',encoding='utf-8').read());print(ev('REG.start(1,960,540);REG.dispo();ME._d.closeDlgIf();1'))
