# versions verticales (Shorts) à télécharger depuis la page « Kit YouTube » : 1080x1920.  python3 shorts_site.py [n…]
import os,sys,glob,json,subprocess
E='/home/claude/atelier/film/ep/';G='/home/claude/jean.github.io/galerie/';os.makedirs(G+'video/shorts',exist_ok=True)
for n in ([int(a) for a in sys.argv[1:]] or range(1,26)):
    s=glob.glob(E+'out/vertical/Short-%02d-*.mp4'%n)
    if not s: print(n,'absent');continue
    o=G+'video/shorts/short-%02d.mp4'%n
    if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(s[0]):
        subprocess.run(['nice','-n','19','ffmpeg','-y','-loglevel','error','-i',s[0],'-c:v','libx264','-preset','medium','-crf','30','-maxrate','2600k','-bufsize','5200k','-pix_fmt','yuv420p','-g','150','-c:a','aac','-b:a','128k','-movflags','+faststart',o+'.tmp.mp4'],check=True);os.replace(o+'.tmp.mp4',o);print(n,os.path.getsize(o)//1024,'Ko',flush=True)
p=E+'yt/telechargements.json';R=json.load(open(p))
for n in range(1,26):
    if os.path.exists(G+'video/shorts/short-%02d.mp4'%n): R['ep%02d'%n]['v']='video/shorts/short-%02d.mp4'%n
json.dump(R,open(p,'w'),indent=0);sys.path[:0]=[E,E+'yt/'];import kit;kit.page()
