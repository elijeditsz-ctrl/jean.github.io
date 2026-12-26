import sys,json
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
for f in('/home/claude/atelier/film/regie.js','/home/claude/atelier/film/ep/aide.js','/tmp/hitch.js'): print(str(ev(open(f,encoding='utf-8').read()))[:80])
print(ev("window.__filmQ='moy';REG.start(1,640,360);1"))
S={
'marche':"(()=>{REG.decor({p:[CITIES[0].town.x,CITIES[0].town.y],hd:0});const P=ME.PL;const L=CITIES[0].town;return HIT('course à pied, Métropole',i=>{P.x+=.30;if(i%200===0){}} ,700)})()",
'voiture':"(()=>{REG.decor({p:[CITIES[1].town.x-900,CITIES[1].town.y],hd:0});const P=ME.PL;return HIT('traversée de Port-Azur à 90 km/h',i=>{P.x+=1.8},900)})()",
'campagne':"(()=>{REG.decor({p:[CITIES[1].town.x-6000,CITIES[1].town.y+3000],hd:0});const P=ME.PL;return HIT('campagne à 250 km/h',i=>{P.x+=5},700)})()",
'avion':"(()=>{REG.decor({p:[CITIES[3].town.x-5000,CITIES[3].town.y],hd:0});const P=ME.PL;return HIT('à 900 km/h au sol',i=>{P.x+=18},600)})()",
}
for k in (sys.argv[1].split(',') if len(sys.argv)>1 else S):
    r=ev(S[k])
    try:
        d=json.loads(r);print('==',d['nom'],'médiane',d['med'],'p95',d['p95'],'p99',d['p99'],'max',d['max'],'| images > 16 ms :',d['plus16'])
        if '-s' in sys.argv: [print('   moy',x[:150]) for x in d['som']]
        for h in d['pires']: print('   ',h[0],'ms image',h[1]);[print('        ',x[:170]) for x in h[2]]
    except Exception as e: print(k,str(r)[:500])
