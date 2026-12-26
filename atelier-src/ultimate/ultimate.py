# assemble le dossier ULTIMATE : site complet hors ligne, extensions, dossier PDF (les vidéos restent en ligne : trop lourdes) ; vérifie qu'aucun secret n'y est
import os,shutil,subprocess,sys,re,hashlib
R='/home/claude/jean.github.io/';U='/home/claude/atelier/ultimate/';N='TGV M Le Monde ULTIMATE 3.8';D=U+N+'/'
shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
S=D+'1 - TGVM STUDIO/'
shutil.copytree(R,S,ignore=lambda d,F:[f for f in F if f in('.git','atelier-src','.nojekyll','README.md','video') and (f!='video' or d.rstrip('/').endswith('galerie'))])
W='https://elijeditsz-ctrl.github.io/tgvm-videos/';n=0
for g in os.listdir(S+'galerie'):
    if g.endswith('.html'):
        p=S+'galerie/'+g;s=open(p,encoding='utf-8').read().replace('../../tgvm-videos/video/','video/');n+=len(re.findall(r'(["\'(])video/',s));s=re.sub(r'(["\'(])video/',r'\1'+W+'video/',s);open(p,'w',encoding='utf-8').write(s)
shutil.copytree(U+'ext',D+'2 - EXTENSIONS CHROME')
os.makedirs(D+'3 - DOSSIER RESTE A FAIRE');shutil.copy('/home/claude/atelier/dossier/DOSSIER-RESTE-A-FAIRE-3.4.pdf',D+'3 - DOSSIER RESTE A FAIRE/')
shutil.copy(U+'LISEZ-MOI.txt',D+'LISEZ-MOI.txt')
code=open('/home/claude/atelier/secret/crea.txt').read().strip().encode();bad=[]
for d,_,F in os.walk(D):
    for f in F:
        b=open(os.path.join(d,f),'rb').read()
        if code in b or b'PRIVATE KEY' in b or re.search(rb'"d"\s*:\s*"[A-Za-z0-9_-]{40,}"',b) or f in('code-createur.txt','cle-privee.jwk.json') or f.endswith('.pem'):bad.append(os.path.join(d,f))
print('liens vidéo en ligne',n,'| secrets trouvés :',bad)
if bad:sys.exit(1)
Z=U+'TGV-M-Le-Monde-ULTIMATE-3.8.zip'
if os.path.exists(Z):os.remove(Z)
subprocess.run(['zip','-r','-q','-6',Z,N],cwd=U,check=True);print(os.path.getsize(Z)/1e6,'Mo')
