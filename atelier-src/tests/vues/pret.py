import sys,os
os.environ['LVPORT']='8791';os.environ['SITEPORT']='8773'
sys.path.insert(0,'/home/claude/atelier/film/ep');sys.path.insert(0,'/home/claude/atelier')
import tourne;tourne.pret();print('prêt',tourne.ev("typeof REG"))
