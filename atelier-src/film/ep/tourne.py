# tourne les plans des épisodes.  python3 tourne.py sb 1 2 …  (vignettes de contrôle)   |   python3 tourne.py film 1 2 …
import sys,os,json,time,subprocess,base64,io
sys.path.insert(0,'/home/claude/atelier');sys.path.insert(0,'/home/claude/atelier/film/ep')
from lv import call
from PIL import Image,ImageDraw
B='/home/claude/atelier/film/';E=B+'ep/';PL=E+'plans/';os.makedirs(PL,exist_ok=True)
W,H=1600,900
def ev(c,dit=True):
    r=call(c='ev',code=c)
    if isinstance(r,dict) and r.get('erreur'):
        if dit: print('   ERREUR',str(r)[:420],flush=True)
        return None
    return r
def pret():
    ev(open(B+'regie.js',encoding='utf-8').read());ev(open(E+'aide.js',encoding='utf-8').read());ev('REG.start(1,%d,%d);REG.dispo();ME._d.closeDlgIf();1'%(W,H))
def dur(ep,i):
    D=json.load(open(E+'voix/durees.json'));k='%02d_%d'%(ep,i);return D[k][0] if k in D else 6.5
def prep(p):
    t0=time.time();ev('REG.raz()');r=ev('(()=>{HUI();window.__cfE=null;%s})()'%p.get('js','return 1'));t1=time.time()
    if p.get('av'): ev('REG.av=%s;1'%p['av'])
    if p.get('cam'): ev('window.__camFn=(%s);1'%p['cam'])
    ev('(()=>{REG.u=0;REG.s=0;if(REG.av)REG.av(0,0,0);REG.pas(.02,1);for(let k=0;k<12;k++)updateTerrain(true);for(let i=0;i<2600;i++)CHUNKS.tick(.5);XVUE.cherche(true);REG.pas(.02,1);XVUE.cherche(true);REG.pas(.02,1);XVUE.cherche(true)})();1')
    print('      préparation : décor %.0f s, voisinage %.0f s'%(t1-t0,time.time()-t1),flush=True);return r
def fond(k,p,s):
    """images vraies : k = dossier"""
    d=PL+k;ips=p.get('ips',12);n=int(s*ips)+2;m=d+'/meta.json'
    if os.path.exists(m) and json.load(open(m)).get('n',0)>=n: return
    os.makedirs(d,exist_ok=True);t=time.time();r=prep(p);ev('REG.taille(%d,%d);1'%(W,H))
    o=call(c='film',n=n,dir=d,code='i=>REG.im(i,%d,%d,%d,.92)'%(n,ips,p.get('sub',2)))
    e=ev('window.__cfE||""')
    if isinstance(o,dict) and o.get('erreur') or e: print('   ERREUR film',k,str(o)[:300],e,flush=True);return
    json.dump({'n':n,'ips':ips},open(m,'w'));print('  ',k,'%d images'%n,round(time.time()-t),'s',str(r)[:110],flush=True)
def glisse(k,p,s):
    """monde figé, caméra qui glisse : images clés et profondeur"""
    d=PL+k;m=d+'/g.mp4'
    if os.path.exists(m): return
    os.makedirs(d,exist_ok=True);t=time.time();r=prep(p);n=p.get('cles',4);L,A=p.get('dim',(W,H));ev('REG.taille(%d,%d);window.__vu=null;REG.u=0;REG.s=0;REG.pas(.001,1);window.__camAll=0;1'%(L,A));F=p.get('fov',46);C=[]
    for i in range(n):
        u=i/(n-1);o=json.loads(ev('(()=>{const c=(%s)(%f,%f);REG.pas(.0005,1);return JSON.stringify([c,JSON.parse(REG.cle(c,c[6]||%d))])})()'%(p.get('cam') or 'window.__camFn',u,u*s,F)))
        c,(j,z)=o;C.append(c);im=Image.open(io.BytesIO(base64.b64decode(j))).convert('RGB');im.save(d+'/k%d.jpg'%i,quality=92);open(d+'/k%d.rgb'%i,'wb').write(im.tobytes());open(d+'/k%d.d16'%i,'wb').write(base64.b64decode(z))
    N=int((s+.2)*30);a,b=C[0],C[-1]
    open(d+'/p.txt','w').write('%d %s %s %d %d\n'%(N,' '.join('%.4f'%v for v in a[:6]),' '.join('%.4f'%v for v in b[:6]),(a[6] if len(a)>6 and a[6] else F),n)+''.join('%.4f %s %s\n'%(i/(n-1),d+'/k%d.rgb'%i,d+'/k%d.d16'%i) for i in range(n)))
    subprocess.run(f"{B}vue {L} {A} {d}/p.txt | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {L}x{A} -r 30 -i - -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p {m}",shell=True)
    if os.path.exists(m) and os.path.getsize(m)>20000:
        for f in os.listdir(d):
            if f.endswith(('.rgb','.d16')): os.remove(d+'/'+f)
    ev('window.__vu=XVUE.vu;1');print('  ',k,'glisse',n,'clés',round(time.time()-t),'s',str(r)[:110],flush=True)
def ecran(k,p,s):
    """couches d'interface : p['ui'] = liste d'étapes {js|clic, t, …}"""
    d=PL+k+'_ui';m=d+'/meta.json'
    if os.path.exists(m) and json.load(open(m)).get('ui')==json.dumps(p['ui']): return
    os.makedirs(d,exist_ok=True);t=time.time();ev('REG.raz()');ev('REG.taille(%d,%d);HUI(false);REG.dispo();ME._d.toast=()=>{};1'%(W,H) if p.get('vif') else 'HUI(false);REG.dispo();ME._d.toast=()=>{};1');ev('(()=>{%s;return 1})()'%p.get('uijs','1'));O=[];q=0
    ev(CACHE if not p.get('hud') else "(()=>{const s=document.getElementById('__cach');if(s)s.textContent='#toast,#lay2,#cineB,#cineT,#bub,#voxSub,#fadeV,#quart{visibility:hidden!important}';return 1})()")
    def photo(tt,**z):
        nonlocal q
        r=call(c='couche',path=d+'/c%d.png'%q)
        if isinstance(r,dict): print('   ERREUR couche',str(r)[:200],flush=True)
        if p.get('vif'):
            ev('HUI(false);window.__camFn=AI.per({a0:.55,a1:.55,d0:8.6,h0:3.5,lh:2.5,co:-1.7,f:38});REG.pas(.03,2);1');open(d+'/b%d.jpg'%q,'wb').write(base64.b64decode(ev('REG.jpg(.93)')))
        O.append(dict(t=tt,f='c%d.png'%q,**z));q+=1
    for e in p['ui']:
        if e.get('js'): ev('(()=>{const r=%s;return 1})()'%e['js'] if not e['js'].startswith('(') and ';' not in e['js'] else e['js']+';1');time.sleep(e.get('w',.25));photo(e['t'],z=e.get('z'))
        else:
            r=ev('REG.ou(%s)'%json.dumps(e['clic']))
            if not r: print('   bouton absent :',e['clic'],flush=True);continue
            x,y,w,h=json.loads(r);
            if e.get('avant'): photo(e['avant'])  # la page a pu défiler
            if not e.get('sec'): ev('REG.clic();1')
            if e.get('puis'): ev(e['puis'])
            time.sleep(e.get('w',.25));photo(e['t'],x=x,y=y,w=w_(w),h=h,z=e.get('z'))
    json.dump({'ui':json.dumps(p['ui']),'e':O},open(m,'w'));ev('HUI();REG.raz()');print('  ',k,'interface',len(O),'états',round(time.time()-t),'s',flush=True)
def w_(w): return w
CACHE="(()=>{let s=document.getElementById('__cach');if(!s){s=document.createElement('style');s.id='__cach';document.head.appendChild(s)}s.textContent='body>*{visibility:hidden!important}#phone,#phone *,#phSide,#phSide *,#dlg,#dlg *,#chatB,#chatB *{visibility:visible!important}';return 1})()"
def vign(ep,i,p,s):
    """trois vignettes pour vérifier le cadrage"""
    ev('REG.taille(480,270);1');r=prep(p);L=[]
    if p.get('g'):
        o=call(c='film',n=3,dir='/tmp/sb',nom='v',code='i=>{const u=i/2;if(!i){REG.u=0;REG.s=0;REG.pas(.001,1)}const c=(%s)(u,u*%f);REG.vue(c,c[6]||%d);return REG.jpg(.85)}'%(p.get('cam') or 'window.__camFn',s,p.get('fov',46)))
    else:
        o=call(c='film',n=3,dir='/tmp/sb',nom='v',code='i=>{const S=%f,k=Math.round(S/2/.045);if(!i){REG.u=0;REG.s=0;if(REG.av)REG.av(0,0,0);REG.pas(.001,1)}else{for(let j=0;j<k-1;j++){REG.u=((i-1)*k+j+1)/(2*k);REG.s=REG.u*S;if(REG.av)REG.av(REG.u,REG.s,j);REG.sim(1,.045)}REG.u=i/2;REG.s=i/2*S;if(REG.av)REG.av(REG.u,REG.s,i);REG.pas(.045,1)}return REG.jpg(.85)}'%s)
    e=ev('window.__cfE||""')
    if isinstance(o,dict) and o.get('erreur') or e: print('   ERREUR vignettes',ep,i,str(o)[:300],e,flush=True)
    return [Image.open('/tmp/sb/v%05d.jpg'%j).convert('RGB') if os.path.exists('/tmp/sb/v%05d.jpg'%j) else Image.new('RGB',(480,270)) for j in range(3)],r
def liste(ep):
    from plans import P,LIB
    return [(i,P[(ep,i)]) for i in range(12) if (ep,i) in P]
if __name__=='__main__':
    from plans import P,LIB
    m=sys.argv[1];eps=sys.argv[2:];pret()
    if m=='ui':
        import episode as EP,numpy as np,cv2
        L=[]
        for a in eps:
            z=a.split('.');ep=int(z[0])
            for i,p in liste(ep):
                if p.get('ui') and (len(z)<2 or i==int(z[1])):
                    k='%02d_%d'%(ep,i);f=PL+k+'_ui/meta.json'
                    if os.path.exists(f): os.remove(f)
                    try: ecran(k,p,8)
                    except Exception as x: print('   EXCEPTION',k,repr(x)[:200],flush=True);continue
                    L.append((k,p))
        im=np.full((len(L)*(216+16)+1,5*384,3),90,np.uint8)
        for r,(k,p) in enumerate(L):
            E1=EP.Ecran(k,p,8.);q=E1.e;pick=q if len(q)<=5 else [q[int(j*(len(q)-1)/4)] for j in range(5)]
            for j,e in enumerate(pick):
                i=q.index(e);fr=np.full((1080,1920,3),(120,100,80),np.uint8)
                if p.get('vif'): fr=cv2.resize(cv2.imread(PL+k+'_ui/b%d.jpg'%i),(1920,1080))
                EP.pose(fr,E1.couche(e['f'],e['z']),1)
                if e.get('x') is not None: M=E1.M(e['z'],1920);cv2.circle(fr,(int(M[0,0]*e['x']*1.5+M[0,2]),int(M[1,1]*e['y']*1.5+M[1,2])),34,(0,255,255),8)
                y=r*232+16;im[y:y+216,j*384:j*384+384]=cv2.resize(fr,(384,216),interpolation=cv2.INTER_AREA)
            cv2.putText(im,k,(4,r*232+12),0,.42,(0,255,255),1)
        cv2.imwrite(os.environ.get('SB','/tmp/ui.jpg'),im,[1,85]);print(im.shape)
    elif m=='sb':
        L=[]
        for a in eps:
            if a in LIB: L.append((a,0,LIB[a],LIB[a].get('s',8)));continue
            q=a.split('.');ep=int(q[0]);L+=[(ep,i,p,dur(ep,i)+.8) for i,p in liste(ep) if len(q)<2 or i==int(q[1])]
        L=[x for x in L if x[2].get('cam') or x[2].get('js')];im=Image.new('RGB',(3*480,(270+14)*max(1,len(L))));d=ImageDraw.Draw(im)
        for r,(ep,i,p,s) in enumerate(L):
            t=time.time();V,o=vign(ep,i,p,s);print(ep,i,round(time.time()-t,1),'s',str(o)[:140],flush=True)
            for j,v in enumerate(V): im.paste(v,(j*480,r*284+14))
            d.text((4,r*284+1),'%s.%s %s'%(ep,i,'glisse' if p.get('g') else ''),fill=(255,255,0))
        im.save(os.environ.get('SB','/tmp/sb.jpg'),quality=84);ev('REG.taille(%d,%d);1'%(W,H));print(im.size)
    else:
        for a in eps:
            if a in LIB:
                try: (glisse if LIB[a].get('g') else fond)('F_'+a,LIB[a],LIB[a].get('s',8))
                except Exception as x: print('   EXCEPTION',a,repr(x)[:300],flush=True)
                continue
            ep=int(a);t=time.time();print('ÉPISODE',ep,flush=True)
            for i,p in liste(ep):
                s=dur(ep,i)+1.3+(2.4 if i==0 else 0)+(3.2 if i==6 else 0)+p.get('plus',0);k='%02d_%d'%(ep,i)
                try:
                    if p.get('ui'): ecran(k,p,s)
                    if p.get('fond') and p['fond'] in LIB: fond('F_'+p['fond'],LIB[p['fond']],LIB[p['fond']].get('s',8))
                    if p.get('g'): glisse(k,p,s)
                    elif p.get('js') and not p.get('fond'): fond(k,p,s if not p.get('s') else p['s'])
                except SystemExit: raise
                except Exception as x: print('   EXCEPTION',k,repr(x)[:300],flush=True)
            print('ÉPISODE',ep,'tourné en',round(time.time()-t),'s',flush=True)
        print('FINI',flush=True)
