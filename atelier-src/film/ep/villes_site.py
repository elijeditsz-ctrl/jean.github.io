# monte chaque ville dès que ses plans sont tournés, puis la met dans la galerie et le kit YouTube.  python3 villes_site.py [une]
import os,sys,json,re,time,subprocess,shutil
E='/home/claude/atelier/film/ep/';G='/home/claude/jean.github.io/galerie/';sys.path[:0]=[E,E+'yt/']
import villes_film as V
from plans import LIB
O4=(['monu','rue','gare','x','nuit'],[6.8,6.4,6.0,5.8,7.2]);O5=(['monu','rue','mairie','gare','x','nuit'],[6.4,5.8,5.6,5.4,5.4,6.8]);O0=(['jour']+O5[0][1:],O5[1])  # 3.9 : on ouvre sur le monument de la ville
C=[2,3,4,6,7,9,10,11,12,13,14,15,16,17,18,19,20,0,1,5,8];CHOIX={c:(O0 if c==0 else O5 if c in(1,5,8) else O4) for c in C}
def fait(k):
    d=E+'plans/F_'+k;l=LIB[k]
    if l.get('g'): return os.path.exists(d+'/g.mp4') and time.time()-os.path.getmtime(d+'/g.mp4')>20
    m=d+'/meta.json';return os.path.exists(m) and (lambda q:q.get('ok') or q.get('n',0)>=int(l['s']*l['ips'])+2)(json.load(open(m)))
def cle(c,q): return V.EXTRA[c][0] if q=='x' else 'v%d_%s'%(c,q)
def date(k):
    d=E+'plans/F_'+k;f=d+('/g.mp4' if LIB[k].get('g') else '/meta.json');return os.path.getmtime(f) if os.path.exists(f) else 0
def refaire(c):   # pas encore monté, ou un plan a été retourné depuis
    o=sortie(c);return not os.path.exists(o) or 'monu' in CHOIX[c][0] and max(date(cle(c,q)) for q in CHOIX[c][0] if q in('monu','x','jour'))>os.path.getmtime(o) or 'monu' in CHOIX[c][0] and not date(cle(c,'monu'))
def sortie(c): return E+'out/villes/%s-TGVM-3.8.mp4'%V.slug(V.NOMS[c])
def leger(c):
    os.makedirs(G+'video/villes',exist_ok=True);os.makedirs(G+'mini/villes',exist_ok=True);s=V.slug(V.NOMS[c]);o=G+'video/villes/%s.mp4'%s
    if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(sortie(c)): return
    subprocess.run(['nice','-n','15','ffmpeg','-y','-loglevel','error','-i',sortie(c),'-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-preset','slow','-crf','30','-pix_fmt','yuv420p','-g','150','-c:a','aac','-b:a','96k','-movflags','+faststart',o],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1.9','-i',sortie(c),'-frames:v','1','-vf','scale=640:-2','-quality','80',G+'mini/villes/%s.webp'%s],check=True);print('   site',s,os.path.getsize(o)//1024,'Ko',flush=True)
def page():
    A=json.load(open(E+'yt/autres.json',encoding='utf-8'));D={a['id']:a for a in A};L=[c for c in [0,1,2,3,4,5,6,7,8]+list(range(9,21)) if os.path.exists(G+'video/villes/%s.mp4'%V.slug(V.NOMS[c]))]
    if not L: return
    h='<!--VILLES--><h2 id="villes">Les grandes villes <span class="muted">(%d film%s de 30 secondes)</span></h2><div class="vids">'%(len(L),'s' if len(L)>1 else '')
    if os.path.exists(G+'video/Vingt-monuments-geants.mp4'): h+='<figure class="card"><video controls preload="none" poster="mini/Vingt-monuments-geants.webp" src="video/Vingt-monuments-geants.mp4"></video><figcaption><b>20 monuments géants</b> · Un par grande ville, en 52 secondes. Lequel préfères-tu ?</figcaption></figure>'
    for c in L:
        s=V.slug(V.NOMS[c]);a=D.get(s);d=(a['d'].split(' Images de mon jeu')[0] if a else V.SUB.get(V.NOMS[c],[''])[0])
        mo='Son monument : %s.'%V.MONU[c] if c in V.MONU else ''
        if mo and mo not in d: d=d.rstrip()+' '+mo
        if a and mo and mo not in a['d']: a['d']=a['d'].replace(' Images de mon jeu',' '+mo+' Images de mon jeu',1) if ' Images de mon jeu' in a['d'] else a['d'].rstrip()+' '+mo
        h+='<figure class="card"><video controls preload="none" poster="mini/villes/%s.webp" src="video/villes/%s.mp4"></video><figcaption><b>%s</b> · %s</figcaption></figure>'%(s,s,V.NOMS[c],d)
        if a: a['img']='mini/villes/%s.webp'%s;a['n']='video/villes/%s.mp4'%s;a['d']=a['d'].replace('(version 3.7)','(version 3.8)')
    h+='</div><!--/VILLES-->';p=G+'index.html';t=open(p,encoding='utf-8').read();t=re.sub(r'<!--VILLES-->.*?<!--/VILLES-->','',t,flags=re.S);m='<h2>Vidéos</h2>';assert t.count(m)==1;t=t.replace(m,h+m.replace('Vidéos','Vidéos plus anciennes et nature') if False else h+m)
    for n in('Metropole','Valneige','Port-Azur','Tropica'):
        if os.path.exists(G+'video/villes/%s.mp4'%n):
            t=re.sub(r'<figure class="card"><video[^>]*src="video/%s-TGVM-3\.4\.mp4"></video><figcaption>.*?</figcaption></figure>\n?'%n,'',t)
            for f in(G+'video/%s-TGVM-3.4.mp4'%n,G+'mini/%s-TGVM-3.4.webp'%n):
                if os.path.exists(f): os.remove(f)
    open(p,'w',encoding='utf-8').write(t);json.dump(A,open(E+'yt/autres.json','w',encoding='utf-8'),ensure_ascii=False,indent=0);import kit;kit.page();print('galerie :',len(L),'villes',flush=True)
if __name__=='__main__':
    while True:
        R=[c for c in C if refaire(c)]
        if os.path.exists('/tmp/stop_villes') or not R: break
        L=[c for c in R if all(fait(cle(c,q)) for q in CHOIX[c][0])]
        if not L:
            if len(sys.argv)>1: break
            time.sleep(30);continue
        c=L[0];t=time.time();tmp=sortie(c)+'.tmp.mp4';V.film(c,*CHOIX[c],sortie=tmp);os.replace(tmp,sortie(c));leger(c);page();print(time.strftime('%H:%M'),V.NOMS[c],round(time.time()-t),'s',flush=True)
    print(time.strftime('%H:%M'),'FIN',R,flush=True)
