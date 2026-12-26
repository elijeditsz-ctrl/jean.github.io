# Les quatre sites : TGVM Studio (complet, dépôt jean.github.io) et trois sites séparés fabriqués à partir de lui.
#   tgvm-videos   = la galerie (toutes les vidéos sont rangées là ; le Studio les lit à cette adresse)
#   tgvm-fichiers = documents, applications Android et « Mes fichiers »
#   tgvm-jeu      = les 8 éditions du jeu, rien d'autre
# python3 sites.py [version]   -> refait les trois dossiers et les liens du Studio. S'arrête si un texte attendu manque.
# Les quatre sites partagent la même adresse de base : même sauvegarde partout, mais chacun doit avoir
#   - son propre « id » dans le manifeste (sinon Chrome prend une appli pour une autre),
#   - son propre nom de cache (chaque sw.js n'efface que les siens).
import os,re,sys,json,shutil,filecmp
R='/home/claude/jean.github.io/';S='/home/claude/sites/';V=S+'tgvm-videos/';F=S+'tgvm-fichiers/';J=S+'tgvm-jeu/'
STUDIO='../jean.github.io/'
lis=lambda p:open(p,encoding='utf-8').read()
def ecris(p,t):
    os.makedirs(os.path.dirname(p),exist_ok=True)
    if not os.path.exists(p) or lis(p)!=t: open(p,'w',encoding='utf-8').write(t)
def rep(t,a,b,n=1,ou=''):
    k=t.count(a)
    if k!=n: sys.exit(f'ARRÊT : « {a[:80]} » trouvé {k} fois au lieu de {n} {ou}')
    return t.replace(a,b)
def copie(a,b):
    os.makedirs(os.path.dirname(b),exist_ok=True)
    if not os.path.exists(b) or not filecmp.cmp(a,b,False): shutil.copyfile(a,b)
def miroir(a,b,sauf=()):   # copie un dossier et enlève ce qui n'existe plus
    vus=set()
    for r,d,f in os.walk(a):
        d[:]=[x for x in d if x not in sauf]
        for n in f:
            p=os.path.relpath(os.path.join(r,n),a);vus.add(p);copie(a+p,b+p)
    for r,d,f in os.walk(b):
        d[:]=[x for x in d if x not in sauf]
        for n in f:
            p=os.path.relpath(os.path.join(r,n),b)
            if p not in vus: os.remove(b+p)
A=[x for x in sys.argv[1:] if not x.startswith('--')];ver=A[0] if A else re.search(r'tgvm-site-([0-9.a-z]+)',lis(R+'sw.js'))[1]

# ---------- morceaux communs ----------
CSS=re.search(r'<style>(:root\{.*?)</style>',lis(R+'infos/index.html'),re.S)[1]
MOI='''<script>try{if(localStorage.getItem("tgvm_studio")==="1"||localStorage.getItem("tgvm_crea"))document.documentElement.className="moi"}catch(e){}</script><style>html:not(.moi) [data-moi],html.moi [data-pub]{display:none!important}</style>'''
SWREG='<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("../sw.js",{scope:"../"}).catch(function(){})</script>'
def tete(titre): return f'<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{titre}</title><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#2a2622"><link rel="icon" type="image/png" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">\n<style>{CSS}</style>{MOI}'
def base(D,nom,court,desc,cache,titre):
    m=json.loads(lis(R+'manifest.json'));m.update(name=nom,short_name=court,description=desc,id='/'+os.path.basename(D.rstrip('/'))+'/')
    ecris(D+'manifest.json',json.dumps(m,ensure_ascii=False,indent=1)+'\n')
    for i in ('icon-192.png','icon-512.png'): copie(R+i,D+i)
    ecris(D+'.nojekyll','');ecris(D+'README.md','# '+titre+'\n\n'+desc+'\n')
    if cache: ecris(D+'sw.js',lis(R+'sw.js').replace('tgvm-site-',cache))
def taille(p):
    n=os.path.getsize(p);return f'{n/1e6:.1f} Mo'.replace('.',',') if n>=1e6 else f'{max(1,round(n/1e3))} Ko'

# ---------- 1. les vidéos : rangées dans tgvm-videos, lues de là par le Studio ----------
v=R+'galerie/video'   # dans le Studio, ce n'est qu'un raccourci local vers sites/tgvm-videos/video (jamais publié : .gitignore)
if not os.path.islink(v): sys.exit('ARRÊT : galerie/video doit être un raccourci vers sites/tgvm-videos/video')
EXT='../../tgvm-videos/video/'
def interne(t): return t.replace(EXT,'video/')
def externe(t): return re.sub(r'(["\'(])video/',r'\1'+EXT,interne(t))
for g in ('index.html','grande.html','youtube.html'):
    t=interne(lis(R+'galerie/'+g))
    if SWREG in t: t=rep(t,SWREG,'',1,g)          # pas de cache pour ce site : des images et des vidéos seulement
    t=rep(t,'href="../icon-192.png"','href="icon-192.png"',1,g)
    if g=='index.html':
        t=rep(t,'<title>Galerie et vidéos</title>','<title>TGV M — Le Monde : vidéos et images</title>',1,g)
        t=rep(t,'<h1>Galerie et vidéos</h1>','<h1>TGV M — Le Monde : vidéos et images</h1>',1,g)
        t=rep(t,'<a class="back" href="../">← Accueil</a>',f'<a class="back" data-moi href="{STUDIO}">← TGVM Studio</a>',1,g)
        t=rep(t,'<a class="btn alt" style="text-decoration:none" href="youtube.html">','<a class="btn alt" data-moi style="text-decoration:none" href="youtube.html">',1,g)
        t=rep(t,'href="../manifest.json"','href="manifest.json"',1,g)
        t=rep(t,'</head>',MOI+'</head>',1,g)
    if g=='youtube.html': t=t.replace('href="../manifest.json"','href="manifest.json"')
    if g=='grande.html': t=rep(t,'querySelectorAll(".top a")','querySelectorAll(".top a:not(.back)")',1,g)
    if '../' in re.sub(re.escape(STUDIO),'',t): sys.exit('ARRÊT : lien vers le dossier du dessus dans '+g)
    ecris(V+g,t)
for d in ('img','mini'): miroir(R+'galerie/'+d+'/',V+d+'/')
base(V,'TGV M — Vidéos et images','Vidéos TGV M','Les vidéos et les images de TGV M — Le Monde.','','TGV M — Le Monde : vidéos et images')

# ---------- 2. les fichiers ----------
DOCS=re.findall(r'<li><a href="(docs/[^"]+)"[^>]*>([^<]+)</a></li>',re.search(r'<h2>Documents</h2>.*?</section>',lis(R+'infos/index.html'),re.S)[0])
if len(DOCS)<4: sys.exit('ARRÊT : liste des documents introuvable')
miroir(R+'infos/docs/',F+'docs/');miroir(R+'android/',F+'android/');copie(R+'coffre.js',F+'coffre.js')
t=lis(R+'fichiers/index.html');t=rep(t,'<a class="back" href="../">← Accueil</a>','<a class="back" href="../">← Fichiers</a>',1,'mes-fichiers');ecris(F+'mes-fichiers/index.html',t)
t=lis(F+'android/index.html');t=rep(t,'<a class="back" href="../">← Accueil</a>','<a class="back" href="../">← Fichiers</a>',1,'android');t=rep(t,'ouvre <a href="../">TGVM Studio</a>','ouvre <a href="../'+STUDIO+'">TGVM Studio</a>',1,'android');ecris(F+'android/index.html',t)
def ligne(ic,nom,p,ouvrir=True):
    e=p.rsplit('.',1)[1].upper();b=f'<a class="btn sm alt" href="{p}" target="_blank" rel="noopener">Ouvrir</a>' if ouvrir else ''
    return f'<div class="it"><span class="ic">{ic}</span><div class="nm"><b>{nom}</b><small>{e} · {taille(F+p)}</small></div><div class="acts">{b}<a class="btn sm" href="{p}" download>Télécharger</a></div></div>'
h=tete('TGV M — Le Monde : fichiers')+'''<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){})</script><style>.it{display:flex;gap:12px;align-items:center;border-top:1px solid var(--line);padding:12px 0 0;margin-top:12px;flex-wrap:wrap}.ic{font-size:26px}.nm{flex:1;min-width:170px;display:flex;flex-direction:column}.nm b{overflow-wrap:anywhere}.nm small{color:var(--muted)}.acts{display:flex;gap:8px;flex-wrap:wrap}a.btn{text-decoration:none;display:inline-flex;align-items:center}p{line-height:1.5;margin:8px 0 0}h2{margin-top:0}</style></head><body><main>'''
h+=f'<div class="top"><a class="back" data-moi href="{STUDIO}">← TGVM Studio</a><h1>TGV M — Le Monde : fichiers</h1></div>\n'
h+='<section class="card"><h2>🗂 Mes fichiers</h2><p class="muted">Tes fichiers, tes notes et tes sauvegardes. Ils restent sur cet appareil : personne d’autre ne peut les voir.</p><p><a class="btn" href="mes-fichiers/">Ouvrir Mes fichiers</a></p></section>\n'
h+='<section class="card"><h2>📘 Documents</h2>'+''.join(ligne('📄',n,p) for p,n in DOCS)+'</section>\n'
h+='<section class="card"><h2>📱 Applications Android</h2>'+ligne('🚄','TGV M — Le Monde, le jeu complet','android/TGVM-Le-Monde.apk',False)+ligne('🧰','TGVM Studio, avec tout dedans','android/TGVM-Studio.apk',False)+'<p><a href="android/">Comment les installer</a></p></section>\n'
h+='</main></body></html>\n';ecris(F+'index.html',h)
base(F,'TGV M — Fichiers','Fichiers TGV M','Les documents et les applications de TGV M — Le Monde.','tgvm-fichiers-','TGV M — Le Monde : fichiers')

# ---------- 3. le jeu seulement ----------
s=lis(R+'index.html');EDS=re.findall(r'<a class="ed" href="([a-z0-9-]+)/">.*?</a>',s);BL=re.search(r'<div class="eds">.*?</div>',s,re.S)[0]
if len(EDS)!=8: sys.exit('ARRÊT : 8 éditions attendues, '+str(len(EDS))+' trouvées')
for e in EDS:
    t=lis(R+e+'/index.html')
    t=rep(t,"new URL('../galerie/',location.href)","new URL('../../tgvm-videos/',location.href)",1,e)
    t=rep(t,"import('../forge/lib/web-llm.js')","import('../lib/web-llm.js')",1,e)
    t=rep(t,'Revenir à TGVM Studio (Forge, autres éditions)','Revenir à l’accueil du jeu (autres éditions)',1,e)
    ecris(J+e+'/index.html',t)
m=json.loads(lis(R+'gratuite/manifest.json'));m['id']='/tgvm-jeu/gratuite/';ecris(J+'gratuite/manifest.json',json.dumps(m,ensure_ascii=False,indent=1)+'\n')
copie(R+'forge/lib/web-llm.js',J+'lib/web-llm.js')
c=re.search(r'<style>\n(:root.*?)</style>',s,re.S)[1]
h=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TGV M — Le Monde</title>
<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#2a2622">
<link rel="icon" type="image/png" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">
<script>try{{if(localStorage.getItem("tgvm_studio")==="1"||localStorage.getItem("tgvm_crea")||localStorage.getItem("tgvm_lic"))document.documentElement.className="moi"}}catch(e){{}}</script>
<style>
{c}html:not(.moi) [data-moi],html.moi [data-pub]{{display:none!important}}
</style></head><body><main>
<header><h1>TGV M — <span>Le Monde</span></h1><p class="sub">Un monde en 3D : villes, trains, métiers et animaux.</p></header>
<button id="inst">Installer le jeu</button>
<section class="big">
 <a class="card" data-moi href="chromebook/"><div class="i">🚄</div><b>TGV M — Le Monde</b><span>L’édition normale, réglée pour ton Chromebook.</span><div class="go">Jouer</div></a>
 <a class="card" data-pub href="gratuite/"><div class="i">🚄</div><b>Version gratuite</b><span>Elle s’ouvre dans le navigateur, sans rien installer.</span><div class="go">Jouer</div></a>
</section>
<section data-moi><h2>Toutes les éditions du jeu</h2>{BL}</section>
<footer>Le jeu marche hors ligne après la première ouverture.</footer>
</main>
<script>
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){{}});
var ev=null,b=document.getElementById("inst");
addEventListener("beforeinstallprompt",function(e){{e.preventDefault();ev=e;b.style.display="block"}});
b.onclick=function(){{if(ev){{ev.prompt();ev=null;b.style.display="none"}}}};
</script></body></html>
''';ecris(J+'index.html',h)
base(J,'TGV M — Le Monde','TGV M','Un monde en 3D : villes, trains, métiers et animaux.','tgvm-jeu-','TGV M — Le Monde')

# ---------- 4. le Studio lit ses vidéos sur le site des vidéos ----------
for g in ('index.html','grande.html','youtube.html'): ecris(R+'galerie/'+g,externe(lis(R+'galerie/'+g)))

# ---------- contrôles ----------
P='CREA-'+'BYUK'
for D in (V,F,J):
    n=k=0
    for r,d,f in os.walk(D):
        if '.git' in d: d.remove('.git')
        for x in f:
            p=os.path.join(r,x);z=os.path.getsize(p);n+=z;k+=1
            if z>100*1024*1024: sys.exit('ARRÊT : fichier de plus de 100 Mo : '+p)
            if x.endswith(('.html','.js','.json','.txt','.md','.srt')) and P in lis(p): sys.exit('ARRÊT : SECRET TROUVÉ dans '+p)
    print(f'{os.path.basename(D.rstrip("/")):14s} {n/1e6:7.1f} Mo  {k} fichiers')
print('OK',ver)
