# film « La fusée et l'espace » : on avance l'horloge du vol image par image, on garde des JPEG, puis ffmpeg assemble
import sys,time,base64,os,json
MAX=float(os.environ.get('MAX','1e9'))
sys.path.insert(0,'/home/claude/atelier')
from lv import call
OUT='/home/claude/atelier/film/espace/';FPS=int(os.environ.get('FPS','15'))
def ev(c):
    r=call(c='ev',code=c)
    if isinstance(r,dict) and r.get('erreur'): print('ERREUR',str(r)[:300],flush=True)
    return r
ev("""(()=>{if(XORB.S.on)XORB.fin(0);window.__stopRender=1;XORB.entrer('cabine');document.body.classList.remove('spc');window.__film=(dt,code)=>{if(code)eval(code);XORB.tick(dt);if(renderer.domElement.width!==1280||renderer.domElement.height!==720){renderer.setPixelRatio(1);renderer.setSize(1280,720,false)}XT.render();return renderer.domElement.toDataURL('image/jpeg',.9).slice(23)};return 1})()""")
PL=[ # (durée, code au début, code à chaque image avec u de 0 à 1)
 (3.4,"XORB.phase('approche');XORB.S.t=7","XORB.S.t=7+%f*3.4"),
 (3.4,"XORB.phase('cabine');XORB.S.t=4","XORB.S.t=4+%f*3.4"),
 (3.0,"XORB.S.t=14;","XORB.S.t=14+%f*3.2"),
 (4.6,"XORB.S.t=33.5","XORB.S.t=33.5+%f*4;{const u=%f;XORB.look(-.95*(u<.15?0:Math.min(1,(u-.15)/.45)),-.20*(u<.15?0:Math.min(1,(u-.15)/.45)))}"),
 (2.0,"XORB.phase('station');XORB.P.set(-7.9,.25,-.2);XORB.W.st.userData.go.visible=true","{const u=%f;XORB.P.set(-7.9+u*.45,.3-.05*Math.sin(u*4),-.35);XORB.VE.set(0,0,0);XORB.look(.05*Math.sin(u*3),-.03)}"),
 (4.2,"XORB.P.set(-3.2,.25,-.2)","{const u=%f,e=u*u*(3-2*u);XORB.P.set(-3.2+e*7.4,.22-.08*Math.sin(u*7),-.30+.2*Math.sin(u*4));XORB.VE.set(0,0,0);XORB.look(.14*Math.sin(u*4.2),-.05)}"),
 (3.0,"XORB.P.set(0,-3.0,0);XORB.VE.set(0,0,0)","{const u=%f;XORB.P.set(0,-3.0,0);XORB.VE.set(0,0,0);XORB.look(-.8+u*.6,-.95-.15*u)}"),
 (4.6,"XORB.sortir()","{const u=%f;XORB.EP.set(-3+u*7,5.4+Math.sin(u*3)*1.0,-13.5+u*1.0);XORB.EV.set(0,0,0);XORB.look(-1.05-.4*u,-.24-.06*Math.sin(u*4))}"),
 (2.4,"XORB.phase('retour');XORB.S.t=5.4","XORB.S.t=5.4+%f*2.6"),
 (2.2,"XORB.S.t=19.6","XORB.S.t=19.6+%f*2.4"),
 (1.8,"XORB.S.t=28","XORB.S.t=28+%f*2.2")]
n=0;t0=time.time()
for d,c0,ci in PL:
    N=round(d*FPS)
    for i in range(N):
        u=i/max(1,N-1);code=(c0+';' if i==0 else '')+ci.replace('%f',repr(round(u,5)))
        f=OUT+'f%05d.jpg'%n;n+=1
        if time.time()-t0>MAX: print('ARRET',n,flush=True);sys.exit()
        if os.path.exists(f) and '--suite' in sys.argv and i: continue
        r=ev('window.__film(%f,%s)'%(1/FPS,json.dumps(code)))
        if isinstance(r,str) and len(r)>5000: open(f,'wb').write(base64.b64decode(r))
        if n%60==0: print(n,round(time.time()-t0),'s',flush=True)
print('FINI',n,round(time.time()-t0),'s')
ev("XORB.fin(0);1")
