# vraies captures avec l'interface :  python3 ui.py édition préfixe [largeur hauteur]
import os,sys,json,time,subprocess
os.environ['LVPORT']='8791';os.environ['SITEPORT']='8773';sys.path.insert(0,'/home/claude/atelier')
from lv import call
ed,pr=sys.argv[1],sys.argv[2];w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1366,768)
print(call(c='load',ed=ed,w=w,h=h,mobile=ed=='mobile'))
ev=lambda c:call(c='ev',code=c)
time.sleep(9);call(c='shot',path='/tmp/%s_1.jpg'%pr)
print(ev("(()=>{const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();return JSON.stringify([ME._d.dlgOn(),document.querySelector('#dlg h3')&&document.querySelector('#dlg h3').textContent,XT.ver,ME.PL.mode])})()"))
ev("ME._d.closeDlgIf();LIFE.toggle(true);1");time.sleep(2.5);call(c='shot',path='/tmp/%s_2.jpg'%pr)
ev("LIFE.toggle(false);XT.phoneApps.carnet();1");time.sleep(1.5);call(c='shot',path='/tmp/%s_3.jpg'%pr)
print(ev("(()=>{ME._d.closeDlgIf();XLIEU.ouvrir('',[...Array(12).keys()].find(i=>1)&&7);const b=[...document.querySelectorAll('#dlg [data-ty]')].find(b=>/Monuments/.test(b.textContent));if(b)b.click();return b?b.textContent:'pas de filtre'})()"));time.sleep(1.5);call(c='shot',path='/tmp/%s_4.jpg'%pr)
print(ev("JSON.stringify([XT.errs.map(e=>e.m+' '+(e.w||'')).slice(0,6),XMONU.conseil()])"))
