# tourne tout ce qui manque, en relançant le navigateur tous les quelques plans.  python3 tout.py [plans…]
import sys,os,json,subprocess,time
os.environ['LVPORT']='8791';os.environ['SITEPORT']='8773'
sys.path.insert(0,'/home/claude/atelier/film/ep')
E='/home/claude/atelier/film/ep/'
def libs():
    import importlib,plans;importlib.reload(plans);P,LIB=plans.P,plans.LIB;V=[]
    for (e,i),p in sorted(P.items()):
        for s in p['seg']:
            if s.startswith('L:') and s[2:] not in V: V.append(s[2:])
    PR='savane lion ours cerf jaguar loup corail tortue raie requin'.split();V=[k for k in PR if k in V]+[k for k in V if k not in PR]
    return V,P,LIB
def fait(k,LIB):
    l=LIB[k];d=E+'plans/F_'+k
    if l.get('g'): return os.path.exists(d+'/g.mp4')
    m=d+'/meta.json'
    return os.path.exists(m) and (lambda q:q.get('ok') or q.get('n',0)>=int(l['s']*l['ips'])+2)(json.load(open(m)))
def sh(c,t): 
    try: return subprocess.run(c,shell=True,timeout=t).returncode
    except subprocess.TimeoutExpired: print('   DÉLAI dépassé',c[:120],flush=True);return 9
voulus=sys.argv[1:];ess={}
while True:
    V,P,LIB=libs();R=[k for k in (voulus or V) if k in LIB and not fait(k,LIB) and ess.get(k,0)<3]
    if os.path.exists('/tmp/pause_film'): print('en pause',flush=True);break
    if not R: break
    lot=[];n=0
    for k in R:
        l=LIB[k];lot.append(k);n+=60 if l.get('g') else int(l['s']*l['ips'])
        if n>230: break
    for k in lot: ess[k]=ess.get(k,0)+1
    print(time.strftime('%H:%M'),'reste',len(R),'| lot',lot,flush=True)
    sh('/home/claude/atelier/film/relance.sh',460);sh('cd '+E+' && python3 tourne.py film '+' '.join(lot),5400)
print(time.strftime('%H:%M'),'TOUT EST TOURNÉ',flush=True)
