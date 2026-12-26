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
# 3.8s : programmes de la carte graphique préparés en parallèle (crochets pour new/99y1_sans_a_coup.js ; sans effet si scene.__asy n'est pas posé)
# 3.8s : un objet répété déjà branché sur les mêmes tampons ne les rebranche pas à chaque image
LIB3=[("!0===r.isInstancedMesh&&(_=!0),","!0===r.isInstancedMesh&&(_||c.io!==r||c.im!==n.get(r.instanceMatrix)||c.ic!==(r.instanceColor?n.get(r.instanceColor):null))&&(_=!0,c.io=r,c.im=n.get(r.instanceMatrix),c.ic=r.instanceColor?n.get(r.instanceColor):null),")]
# 3.8s : objets répétés, seuls les exemplaires montrés sont envoyés (new/early/00s_envois)
LIB4=[("n.update(t.instanceMatrix,34962),null!==t.instanceColor&&n.update(t.instanceColor,34962)","globalThis.__IR&&globalThis.__IR(t,n),n.update(t.instanceMatrix,34962),null!==t.instanceColor&&n.update(t.instanceColor,34962)")]
LIB2=[("a.linkProgram(x),t.debug.checkShaderErrors){","a.linkProgram(x),t.debug.checkShaderErrors&&!t.__asy){"),
("function Pt(t,e,n){!0!==e.isScene&&(e=k);const i=Z.get(t),","function Pt(t,e,n){!0!==e.isScene&&(e=k);const i=Z.get(t),PR=e.__asy&&void 0===i.currentProgram&&globalThis.__PR,"),
("}else o.uniforms=et.getUniforms(t),t.onBuild(o,f),t.onBeforeCompile(o,f),h=et.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;","}else{if(PR&&!PR.place(e.__om?null:n))return null;o.uniforms=et.getUniforms(t),t.onBuild(o,f),t.onBeforeCompile(o,f),f.__asy=PR?1:0;try{h=et.acquireProgram(o,l)}finally{f.__asy=0}c.set(l,h),i.uniforms=o.uniforms}if(PR&&!PR.pret(h,e.__om?null:n))return null;const u=i.uniforms;"),
("let p=c.currentProgram;!0===u&&(p=Pt(n,e,i));","let p=c.currentProgram;if(!0===u&&(p=Pt(n,e,i),null===p))return c.__version=-1,null;"),
("this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=k);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=It(t,e,i,r);q.setMaterial(i,a);","this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=this.__om||k);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=It(t,e,i,r);if(null===o)return;q.setMaterial(i,a);")]
# 3.8v : une même matière peut servir à des objets répétés avec et sans couleurs propres : il faut alors deux programmes.
# Sans cela, le moteur prenait le premier venu : couleurs perdues, ou erreur en plein dessin (et écran noir en qualité basse).
LIB5=[("n.outputEncoding=e.outputEncoding,n.instancing=e.instancing,","n.outputEncoding=e.outputEncoding,n.instancing=e.instancing,n.icol=e.instancingColor,"),
("c.outputEncoding!==a||i.isInstancedMesh&&!1===c.instancing?u=!0:","c.outputEncoding!==a||i.isInstancedMesh&&(!1===c.instancing||c.icol!==(null!==i.instanceColor)&&!n.isMeshDepthMaterial&&!n.isMeshDistanceMaterial)?u=!0:")]
def lib(h,ed):
    h=h.replace('null===e&&(e=f.__om||k)','null===e&&(e=this.__om||k)') # f est redéfini plus loin dans cette fonction
    if 'c.io!==r' not in h:
        for o,n in LIB3:
            if h.count(o)!=1: print('BIBLIOTHÈQUE',ed,h.count(o),o[:80]);sys.exit(1)
            h=h.replace(o,n)
    if 'globalThis.__IR&&' not in h[:700000]:
        for o,n in LIB4:
            if h.count(o)!=1: print('BIBLIOTHÈQUE',ed,h.count(o),o[:80]);sys.exit(1)
            h=h.replace(o,n)
    if 'n.icol=e.instancingColor' not in h:
        for o,n in LIB5:
            if h.count(o)!=1: print('BIBLIOTHÈQUE',ed,h.count(o),o[:80]);sys.exit(1)
            h=h.replace(o,n)
    if 'PR.place(' not in h:
        for o,n in LIB2:
            if h.count(o)!=1: print('BIBLIOTHÈQUE',ed,h.count(o),o[:80]);sys.exit(1)
            h=h.replace(o,n)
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
