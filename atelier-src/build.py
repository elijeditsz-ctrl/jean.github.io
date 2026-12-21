# Atelier 3.3 : jeu0.js (code publié 3.2) + patches.py (remplacements exacts) + new/*.js (nouveaux modules)
# -> écrit le code du jeu dans les 8 éditions de l'appli (dépôt jean.github.io)
import re,glob,subprocess,sys,os,hashlib
SITE='/home/claude/jean.github.io';EDS=['chromebook','ultime','ultra','mac','gamer-pro','mobile','gratuite','v15']
s=open('jeu0.js',encoding='utf-8').read()
P={};exec(open('patches.py',encoding='utf-8').read(),P)
n=0
for p in P['PATCHES']:
    old,new=p[0],p[1];want=p[2] if len(p)>2 else 1;c=s.count(old)
    if c!=want:print('PATCH introuvable (%d au lieu de %d) :'%(c,want),old[:200]);sys.exit(1)
    s=s.replace(old,new);n+=1
mods=''.join('/* ==== %s ==== */\n'%os.path.basename(f)+open(f,encoding='utf-8').read()+'\n' for f in sorted(glob.glob('new/*.js')))
k='/* ==== 98_debug.js ==== */';assert s.count(k)==1;s=s.replace(k,mods+k)
open('jeu.js','w',encoding='utf-8').write(s)
r=subprocess.run(['node','-e',"new (require('vm').Script)(require('fs').readFileSync('jeu.js','utf8'))"],capture_output=True,text=True)
if r.returncode:print('ERREUR DE SYNTAXE',r.stderr[:1500]);sys.exit(1)
for ed in EDS:
    f=f'{SITE}/{ed}/index.html';h=open(f,encoding='utf-8').read()
    m=[m for m in re.finditer(r'<script([^>]*)>([\s\S]*?)</script>',h) if '00b_edition.js' in m.group(2)][0]
    h=h[:m.start(2)]+s+h[m.end(2):];open(f,'w',encoding='utf-8').write(h)
print('OK',n,'remplacements,',len(glob.glob('new/*.js')),'modules ajoutés, jeu',len(s)//1024,'Ko')
