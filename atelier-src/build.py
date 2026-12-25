# Atelier 3.3 : jeu0.js (code publié 3.2) + patches.py (remplacements exacts) + new/*.js (nouveaux modules)
# -> pages publiées (8 éditions, dépôt jean.github.io) et pages de test (tsite/, avec testhooks/)
import re,glob,subprocess,sys,os
SITE='/home/claude/jean.github.io';TS='/home/claude/atelier/tsite';EDS=['chromebook','ultime','ultra','mac','gamer-pro','mobile','gratuite','v15']
s=open('jeu0.js',encoding='utf-8').read()
# modules remplacés en entier : override/NOM.js
idx=[];seen=set()
for m in re.finditer(r'/\* ==== ([\w.\-]+\.js) ==== \*/',s):
    if m.group(1) not in seen: seen.add(m.group(1));idx.append((m.start(),m.group(1)))
for f in sorted(glob.glob('override/*.js'),reverse=True):
    nm=os.path.basename(f);i=[k for k,(p,n) in enumerate(idx) if n==nm][0];a=idx[i][0];b=idx[i+1][0]
    src='/* ==== %s ==== */\n'%nm+open(f,encoding='utf-8').read()+'\n';d=len(src)-(b-a);s=s[:a]+src+s[b:];idx=[(p+(d if p>a else 0),n) for p,n in idx]
P={};exec(open('patches.py',encoding='utf-8').read(),P)
n=0;bad=0
for p in P['PATCHES']:
    old,new=p[0],p[1];want=p[2] if len(p)>2 else 1;c=s.count(old)
    if c!=want:print('PATCH introuvable (%d au lieu de %d) :'%(c,want),old[:200]);bad=1;continue
    s=s.replace(old,new);n+=1
if bad:sys.exit(1)
def mods(ds):return ''.join('/* ==== %s ==== */\n'%os.path.basename(f)+open(f,encoding='utf-8').read()+'\n' for f in ds)
# modules « early » : new/early/NOM@apres_module.js insérés juste avant le module nommé
for f in sorted(glob.glob('new/early/*.js')):
    nm,bef=os.path.basename(f)[:-3].split('@');k='/* ==== %s.js ==== */'%bef;i=s.find(k);assert i>=0,k
    s=s[:i]+'/* ==== %s.js ==== */\n'%nm+open(f,encoding='utf-8').read()+'\n'+s[i:]
k='/* ==== 98_debug.js ==== */';assert s.count(k)==1
pub=s.replace(k,mods(sorted(glob.glob('new/*.js')))+k)
tst=s.replace(k,mods(sorted(glob.glob('new/*.js'))+sorted(glob.glob('testhooks/*.js')))+k)
open('jeu.js','w',encoding='utf-8').write(pub);open('jeu_test.js','w',encoding='utf-8').write(tst)
for f in ('jeu.js','jeu_test.js'):
    r=subprocess.run(['node','-e',"new (require('vm').Script)(require('fs').readFileSync('%s','utf8'),{filename:'%s'})"%(f,f)],capture_output=True,text=True)
    if r.returncode:print('ERREUR DE SYNTAXE',r.stderr[:1800]);sys.exit(1)
# bibliothèque 3D (three r128, dans chaque page) : crochets pour new/early/00q_compact ; posés une seule fois
LIB=[("update:function(e,r){if(e.isGLBufferAttribute)","update:function(e,r,nm){if(e.isGLBufferAttribute)"),
("void 0===s?i.set(e,function(e,i){const r=e.array,s=e.usage,a=t.createBuffer();","void 0===s?i.set(e,n&&nm&&globalThis.__QZ&&globalThis.__QZ(t,e,nm)||function(e,i){const r=e.array,s=e.usage,a=t.createBuffer();"),
("s.version<e.version&&(!function(e,i,r){const s=i.array,a=i.updateRange;","s.version<e.version&&(s.q?globalThis.__QU(t,e,s):!function(e,i,r){const s=i.array,a=i.updateRange;"),
("update:function(t){const n=t.attributes;for(const t in n)e.update(n[t],34962);","update:function(t){const n=t.attributes;for(const q in n)e.update(n[q],34962,q);"),
("const e=s.normalized,r=s.itemSize,a=n.get(s);if(void 0===a)continue;const l=a.buffer","const a=n.get(s);if(void 0===a)continue;const e=a.q?!0:s.normalized,r=a.q||s.itemSize,l=a.buffer")]
def lib(h,ed):
    if 'globalThis.__QZ&&globalThis.__QZ(t,e,nm)' in h: return h
    for o,n in LIB:
        if h.count(o)!=1: print('BIBLIOTHÈQUE',ed,h.count(o),o[:80]);sys.exit(1)
        h=h.replace(o,n)
    return h
for ed in EDS:
    f=f'{SITE}/{ed}/index.html';h=lib(open(f,encoding='utf-8').read(),ed)
    m=[m for m in re.finditer(r'<script([^>]*)>([\s\S]*?)</script>',h) if '00b_edition.js' in m.group(2)][0]
    open(f,'w',encoding='utf-8').write(h[:m.start(2)]+pub+h[m.end(2):])
    os.makedirs(f'{TS}/{ed}',exist_ok=True);open(f'{TS}/{ed}/index.html','w',encoding='utf-8').write(h[:m.start(2)]+tst+h[m.end(2):])
print('OK',n,'remplacements,',len(glob.glob('new/*.js'))+len(glob.glob('new/early/*.js')),'modules ajoutés, jeu',len(pub)//1024,'Ko')
