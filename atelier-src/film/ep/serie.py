# met les épisodes finis dans la galerie (version légère 720p, affiche, sous-titres) :  python3 serie.py [n…]
import os,sys,glob,subprocess,re,json
E='/home/claude/atelier/film/ep/';G='/home/claude/jean.github.io/galerie/';sys.path.insert(0,E)
from textes import T
import srt
from episode import horaire
os.makedirs(G+'video/serie',exist_ok=True);os.makedirs(G+'mini/serie',exist_ok=True)
def vtt(n):
    L=srt.lignes(n);f=lambda t:srt.hms(t).replace(',','.');open(G+'video/serie/ep%02d.vtt'%n,'w',encoding='utf-8').write('WEBVTT\n\n'+'\n'.join('%s --> %s\n%s\n'%(f(a),f(b),t) for a,b,t in L))
def leger(n):
    s=[f for f in glob.glob(E+'out/Episode-%02d-*.mp4'%n) if os.path.getsize(f)>1e6]
    if not s: return False
    o=G+'video/serie/ep%02d.mp4'%n
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(s[0]):
        subprocess.run(['nice','-n','15','ffmpeg','-y','-loglevel','error','-i',s[0],'-vf','scale=1280:720:flags=lanczos','-c:v','libx264','-preset','slow','-crf','32','-pix_fmt','yuv420p','-g','150','-c:a','aac','-b:a','96k','-movflags','+faststart',o],check=True)
        st,d,cu,g=horaire(n);subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','%.2f'%(cu[2]+1.2),'-i',s[0],'-frames:v','1','-vf','scale=640:-2','-quality','80',G+'mini/serie/ep%02d.webp'%n],check=True);print(n,os.path.getsize(o)//1024,'Ko',flush=True)
    return True
def page():
    L=[n for n in range(1,26) if os.path.exists(G+'video/serie/ep%02d.mp4'%n)]
    if not L: return
    h='<!--SERIE--><h2 id="serie">Apprendre à jouer : la série <span class="muted">(%s d’une minute)</span></h2><p class="muted" style="margin:0">Une voix t’explique tout, pas à pas, avec les sous-titres. Voix de synthèse : Kokoro, voix « Siwis » (CC BY 4.0).</p><p style="margin:0;display:flex;gap:10px;flex-wrap:wrap"><a class="btn" style="text-decoration:none" href="grande.html">▶ Tout regarder à la suite</a><a class="btn alt" style="text-decoration:none" href="youtube.html">Kit YouTube : titres, textes, miniatures</a></p><div class="vids serie">'%('%d épisodes'%len(L) if len(L)>=25 else '%d sur 25 pour l’instant,'%len(L))
    for n in L: h+='<figure class="card" id="ep%d"><video controls preload="none" poster="mini/serie/ep%02d.webp" src="video/serie/ep%02d.mp4"></video><figcaption><b>%d. %s</b></figcaption></figure>'%(n,n,n,n,T[n][0])
    h+='</div><script>addEventListener("load",function(){var f=/^#ep\\d+$/.test(location.hash)&&document.querySelector(location.hash);if(f){f.scrollIntoView({block:"center"});f.style.outline="3px solid var(--rose)";var v=f.querySelector("video");v.preload="auto";v.play().catch(function(){})}document.querySelectorAll(".serie video").forEach(function(v,i,L){v.addEventListener("ended",function(){var w=L[i+1];if(w&&!document.fullscreenElement){w.parentNode.scrollIntoView({block:"center",behavior:"smooth"});w.play().catch(function(){})}})})})</script><!--/SERIE-->'
    p=G+'index.html';s=open(p,encoding='utf-8').read();s=re.sub(r'<!--SERIE-->.*?<!--/SERIE-->','',s,flags=re.S)
    m='<h2>Vidéos</h2>';assert s.count(m)==1;s=s.replace(m,h+m);open(p,'w',encoding='utf-8').write(s);print('page :',len(L),'épisodes')
    import grande;grande.page()
if __name__=='__main__':
    for n in ([int(a) for a in sys.argv[1:]] or range(1,26)): leger(n)
    page()
