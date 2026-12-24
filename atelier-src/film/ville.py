# python3 ville.py nom : tourne les plans du fichier plans/nom.js, puis fabrique les morceaux du film
import sys,json,base64,subprocess,time,os,io
sys.path.insert(0,'/home/claude/atelier')
from lv import call
import numpy as np
from PIL import Image
L,H=1280,720;FPS=30;nom=sys.argv[1];only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
B='/home/claude/atelier/film/';K=B+'kf/'+nom+'/';os.makedirs(K,exist_ok=True)
def ev(c):
    r=call(c='ev',code=c)
    if isinstance(r,dict) and r.get('erreur'): print('ERREUR',str(r)[:500],flush=True);return None
    return r
ev(open(B+'kf.js',encoding='utf-8').read());ev(open(B+'kf3.js',encoding='utf-8').read());print(ev("JSON.stringify(KFI(%d,%d))"%(L,H)),flush=True)
S=json.loads(ev(open(B+'plans/'+nom+'.js',encoding='utf-8').read()));jobs=[]
for s in S:
    if only and s['k'] not in only: continue
    t0=time.time();print(s['k'],ev('PREP(%s)'%json.dumps(s)),flush=True)
    if s.get('js'): ev(s['js'])
    U=s.get('u',[0,.5,1]);r=ev('KF3(%s,%s,%s,%s,%s,%s)'%tuple(json.dumps(s[q]) if q!='u' else json.dumps(U) for q in('p0','t0','p1','t1','fov','u')))
    if not r: continue
    R=json.loads(r);pl='%d %s %s %s %s %s %d\n'%(round(s['s']*FPS),*[' '.join('%.4f'%v for v in s[q]) for q in('p0','t0','p1','t1')],s['fov'],len(U))
    for i,(j,d,a,b) in enumerate(R):
        im=Image.open(io.BytesIO(base64.b64decode(j))).convert('RGB');im.save(K+f"{s['k']}_{i}.jpg",quality=93);open(K+f"{s['k']}_{i}.rgb",'wb').write(im.tobytes());open(K+f"{s['k']}_{i}.d16",'wb').write(base64.b64decode(d));pl+='%.4f %s %s\n'%(U[i],K+f"{s['k']}_{i}.rgb",K+f"{s['k']}_{i}.d16")
    open(K+s['k']+'.plan','w').write(pl);print('  ',round(time.time()-t0),'s',[(x[2],x[3]) for x in R],flush=True)
    jobs.append(subprocess.Popen(f"nice -n 5 {B}vue {L} {H} {K}{s['k']}.plan | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {L}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 13 -pix_fmt yuv444p {K}{s['k']}.mp4 && test $(stat -c %s {K}{s['k']}.mp4) -gt 20000 && rm -f {K}{s['k']}_*.rgb {K}{s['k']}_*.d16",shell=True))
for j in jobs: j.wait()
print('FINI',flush=True)
