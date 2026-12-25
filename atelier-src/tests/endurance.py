# essai de longue durée : python3 tests/endurance.py chromebook mobile … ; le jeu tourne plusieurs minutes (temps du jeu) à plusieurs endroits
import sys,time,subprocess;sys.path.insert(0,'/home/claude/atelier')
from lv import call
def ev(c):
    r=call(c='ev',code=c);return r
for ed in sys.argv[1:] or ['chromebook']:
    print('==',ed,subprocess.run(['python3','charge.py',ed],capture_output=True,text=True,cwd='/home/claude/atelier').stdout.strip().split('\n')[-1][:200],flush=True)
    ev(open('/home/claude/atelier/film/regie.js',encoding='utf-8').read())
    print(' boucle réelle',ev("(async()=>{const a=renderer.info.render.frame;await new Promise(r=>setTimeout(r,15000));return JSON.stringify([renderer.info.render.frame-a,XT.errs.slice(-4).map(e=>e.m)])})()"),flush=True)
    ev("REG.start(0,480,270)")
    J="""(()=>{const C=CITIES,o=[];const L=[['Métropole',12,-40],['gare',STATIONS[0].x+30,STATIONS[0].y+30],['villa',...EWP(-20,-40)],['mer',38170,9890],['ville 5',C[5].cx+20,C[5].cy+20],['ville 8',C[8].cx+20,C[8].cy+20],...(CITIES.length>17?[['Fort-Ponant',CITIES[17].cx+20,CITIES[17].cy+20],['Port-Levant',CITIES[20].cx+20,CITIES[20].cy+20],['mer du Nord',-60000,GY0+9000]]:[]),['aéroport',AIRPORTS[0].x,AIRPORTS[0].y-300]];const t0=window.__pn0();
for(const[n,x,y] of L){let e='';try{REG.raz();REG.decor({p:[x,y],h:12,n:4,ch:40});for(let i=0;i<260;i++)REG.sim(1,.05);REG.pas(.03,1)}catch(x){e=String(x.message).slice(0,120)}o.push([n,e,popups.length])}
return JSON.stringify([o,XT.errs.slice(-6).map(e=>e.m+' '+(e.w||'')),((window.__pn0()-t0)/1000)|0])})()"""
    print(' endroits',ev(J),flush=True);ev('REG.stop()')
