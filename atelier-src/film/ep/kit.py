# page « Kit YouTube » : pour chaque vidéo, titre, description et mots-clés à copier, et la vidéo à télécharger.  python3 kit.py
import os,sys,json,html,re
E='/home/claude/atelier/film/ep/';G='/home/claude/jean.github.io/galerie/';sys.path[:0]=[E,E+'yt/']
import fiches as F
h=html.escape
REL=json.load(open(E+'yt/telechargements.json')) if os.path.exists(E+'yt/telechargements.json') else {}   # {"ep01":{"n":url,"v":url,"m":url},…}
VOIX='Voix de synthèse : Kokoro, voix « Siwis » (CC BY 4.0).'
def desc(n):
    t,d,k=F.F[n];s=('\n\nÉpisode suivant : %s'%F.F[n+1][0]) if n<25 else ''
    return d+s+'\n\n▶ Pour essayer la version gratuite : '+F.LIEN+'\n\n'+VOIX+'\n#TGVM #jeuvideo #3D'
def tags(n): return F.BASE+', '+F.F[n][2]
def bloc(i,titre,D,K,img,liens):
    o='<section class="card v" id="%s">'%i
    if img: o+='<img loading="lazy" src="%s" alt="">'%h(img)
    o+='<div class="c">'
    for nom,val,cl in (('Titre',titre,'t'),('Description',D,'d'),('Mots-clés',K,'k')): o+='<div class="ch"><b>%s</b><button class="btn sm alt" data-c>Copier</button><pre class="%s">%s</pre></div>'%(nom,cl,h(val))
    if liens: o+='<p class="dl">'+' '.join('<a class="btn sm%s" href="%s" download>%s</a>'%('' if j==0 else ' alt',h(u),h(n)) for j,(n,u) in enumerate(liens))+'</p>'
    return o+'</div></section>'
def page():
    src=open(G+'index.html',encoding='utf-8').read();tete=src[:src.index('<style>\n.grid')].replace('<title>Galerie et vidéos</title>','<title>Kit YouTube</title>')
    css='<style>main{max-width:900px}.v{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}.v img{width:240px;max-width:100%;border-radius:10px;display:block}.c{flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:10px}.ch{display:grid;grid-template-columns:1fr auto;align-items:center;gap:4px 10px}.ch pre{grid-column:1/-1;margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:15px;line-height:1.45;background:#0b1220;border:1px solid var(--line);border-radius:10px;padding:10px 12px;user-select:all}.ch pre.t{font-weight:700}.dl{margin:0;display:flex;gap:8px;flex-wrap:wrap}.dl a{color:#fff;text-decoration:none;display:inline-flex;align-items:center}.dl a.alt{color:var(--txt)}ol{margin:8px 0 0;padding-left:22px;line-height:1.6}</style>'
    js='<script>addEventListener("click",function(e){var b=e.target.closest("[data-c]");if(!b)return;var p=b.parentNode.querySelector("pre"),t=p.textContent;function ok(){b.textContent="Copié ✓";setTimeout(function(){b.textContent="Copier"},1600)}function sel(){var r=document.createRange();r.selectNodeContents(p);var s=getSelection();s.removeAllRanges();s.addRange(r);try{if(document.execCommand("copy"))ok()}catch(x){}}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,sel);else sel()})</script>'
    b='<body><main><div class="top"><a class="back" href="./">← Galerie</a><h1>Kit YouTube</h1></div><div class="card"><b>Pour mettre une vidéo sur ta chaîne :</b><ol><li>Télécharge la vidéo avec le bouton rose.</li><li>Sur YouTube, touche « Créer », puis « Mettre en ligne une vidéo ».</li><li>Copie ici le titre, la description et les mots-clés, et colle-les.</li><li>Les vidéos verticales se mettent en ligne pareil : YouTube en fait des Shorts tout seul.</li></ol><p class="muted" style="margin:10px 0 0">Un bon rythme : un épisode par jour, à la même heure.</p></div>'
    if os.path.exists(E+'out/chapitres.json'):
        C=json.load(open(E+'out/chapitres.json'));D='Tout le jeu expliqué en une seule vidéo : du premier pas en ville jusqu’à l’espace.\n\n'+'\n'.join('%s %s'%(a,n) for a,n in C)+'\n\n▶ Pour essayer la version gratuite : '+F.LIEN+'\n\n'+VOIX+'\n#TGVM #jeuvideo #3D';r=REL.get('grande',{})
        b+='<h2>La grande vidéo de 25 minutes</h2>'+bloc('grande','Le guide complet de mon jeu 3D : TGV M — Le Monde (25 épisodes)',D,F.BASE+', guide complet, tutoriel, monde ouvert','mini/serie/grande.webp' if os.path.exists(G+'mini/serie/grande.webp') else '',[(n+(' (%d Mo)'%round(os.path.getsize(G+r[k])/1048576) if k=='n' and os.path.exists(G+r[k]) else ''),r[k]) for n,k in (('Télécharger la vidéo','n'),('Sous-titres (.srt)','s'),('Miniature','m')) if r.get(k)])
    b+='<h2>Les 25 épisodes</h2>'
    for n in range(1,26):
        if not os.path.exists(G+'video/serie/ep%02d.mp4'%n): continue
        r=REL.get('ep%02d'%n,{});b+=bloc('ep%d'%n,F.titre(n),desc(n),tags(n),('mini/yt/miniature-%02d.jpg'%n if os.path.exists(G+'mini/yt/miniature-%02d.jpg'%n) else 'mini/serie/ep%02d.webp'%n),[(x,r[k]) for x,k in (('Vidéo verticale (Short)','v'),('Vidéo normale','n'),('Miniature','m')) if r.get(k)] or [('Vidéo','video/serie/ep%02d.mp4'%n)])
    A=json.load(open(E+'yt/autres.json',encoding='utf-8')) if os.path.exists(E+'yt/autres.json') else []
    if A: b+='<h2>Les villes et la nature</h2>'+''.join(bloc(a['id'],a['t'],a['d']+'\n\n▶ Pour essayer la version gratuite : '+F.LIEN+'\n#TGVM #jeuvideo #3D',F.BASE+', '+a['k'],a.get('img',''),[(x,(REL.get(a['id'],{}) or a).get(k)) for x,k in (('Vidéo verticale (Short)','v'),('Télécharger la vidéo','n')) if (REL.get(a['id'],{}) or a).get(k)]) for a in A)
    open(G+'youtube.html','w',encoding='utf-8').write(tete+css+js+'</head>'+b+'</main></body></html>');print('kit',len(b)//1024,'Ko')
if __name__=='__main__': page()
