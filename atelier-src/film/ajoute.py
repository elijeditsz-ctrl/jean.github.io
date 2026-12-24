# ajoute une vidéo en tête de la galerie : python3 ajoute.py fichier.mp4 "Titre" "détail" [seconde de l'affiche]
import sys,shutil,subprocess,os,re
f,t,d=sys.argv[1:4];s=sys.argv[4] if len(sys.argv)>4 else '3';G='/home/claude/jean.github.io/galerie/';n=os.path.basename(f)
shutil.copy(f,G+'video/'+n);a='mini/'+n[:-4]+'.webp'
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',s,'-i',f,'-frames:v','1','-vf','scale=960:-2','-quality','82',G+a],check=True)
p=G+'index.html';h=open(p,encoding='utf-8').read()
c='<figure class="card"><video controls preload="none" poster="%s" src="video/%s"></video><figcaption><b>%s</b> · %s</figcaption></figure>'%(a,n,t,d)
h=re.sub(r'<figure class="card"><video[^>]*src="video/%s"></video><figcaption>.*?</figcaption></figure>\n?'%re.escape(n),'',h)
m='<figure class="card"><video controls preload="metadata" src="video/Tutoriel-video-TGVM-3.2';assert h.count(m)==1
h=h.replace(m,c+'\n'+m);open(p,'w',encoding='utf-8').write(h);print(n,os.path.getsize(G+'video/'+n)//1024,'Ko')
