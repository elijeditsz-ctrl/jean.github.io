# assemble chaque épisode dès que tous ses plans sont tournés (à basse priorité).  python3 assemble.py
import os,sys,json,time,subprocess,glob
E='/home/claude/atelier/film/ep/';sys.path.insert(0,E)
import plans
P,LIB=plans.P,plans.LIB
def fait(k):
    l=LIB[k];d=E+'plans/F_'+k
    if l.get('g'): return os.path.exists(d+'/g.mp4') and time.time()-os.path.getmtime(d+'/g.mp4')>20
    m=d+'/meta.json';return os.path.exists(m) and (lambda q:q.get('ok') or q.get('n',0)>=int(l['s']*l['ips'])+2)(json.load(open(m)))
def pret(n):
    for (e,i),p in P.items():
        if e!=n: continue
        for s in p['seg']:
            if s.startswith('L:') and not fait(s[2:]): return False
    return True
while True:
    R=[n for n in range(1,26) if not glob.glob(E+'out/Episode-%02d-*.mp4'%n)]
    if not R or os.path.exists('/tmp/stop_assemble'): print(time.strftime('%H:%M'),'FIN',R,flush=True);break
    L=[n for n in R if pret(n)]
    if not L: time.sleep(30);continue
    n=L[0];t=time.time();r=subprocess.run(['nice','-n','19',sys.executable,E+'episode.py',str(n)],capture_output=True,text=True)
    f=glob.glob(E+'out/Episode-%02d-*.mp4'%n);print(time.strftime('%H:%M'),'épisode',n,round(time.time()-t),'s',os.path.getsize(f[0])//1048576 if f else 'ÉCHEC','Mo',(r.stderr or '')[-300:] if r.returncode else '',flush=True)
    if not f: time.sleep(5);open(E+'out/Episode-%02d-ECHEC.mp4'%n,'w').write('')
