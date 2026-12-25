# page d'accueil de l'application Android : seulement les éditions qui sont dedans
import sys,re
R,D=sys.argv[1:3]
s=open(R+'/index.html',encoding='utf-8').read()
s=re.sub(r'\s*<a class="card forge".*?</a>','',s,flags=re.S)
s=re.sub(r'<section class="trois">.*?</section>','',s,flags=re.S)
s=re.sub(r'<button id="inst">.*?</button>','<button id="inst" hidden></button>',s)
i=s.index('<div class="eds">');j=s.index('</div></section>',i)
s=s[:i]+'<div class="eds"><a class="ed" href="mobile/"><b>Mobile</b><span>Pour téléphone et tablette, commandes tactiles.</span></a><a class="ed" href="chromebook/"><b>Chromebook</b><span>Avec un clavier et une souris.</span></a>'+s[j:]
s=s.replace('href="chromebook/"><div class="i">🚄</div>','href="mobile/"><div class="i">🚄</div>')
s=s.replace('Toutes les éditions de TGV M — Le Monde et Forge, dans une seule application.','Le jeu est rangé dans l’application : il marche sans Internet.')
s=re.sub(r'<footer>.*?</footer>','<footer>Internet sert seulement au jeu en ligne. Pour revenir ici depuis un jeu : bouton ⌂ Accueil.</footer>',s,flags=re.S)
s=re.sub(r'if\("serviceWorker" in navigator\)[^\n]*\n','',s)
open(D+'/index.html','w',encoding='utf-8').write(s)
