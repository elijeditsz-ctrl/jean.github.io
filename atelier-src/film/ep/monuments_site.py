# met « 20 monuments géants » dans la galerie et le kit YouTube (après monuments_film.py)
import os,sys,json,subprocess
E='/home/claude/atelier/film/ep/';G='/home/claude/jean.github.io/galerie/';O=E+'out/monuments/';sys.path[:0]=[E,E+'yt/']
def enc(a,b,vf,crf,mx): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',a,'-vf',vf,'-c:v','libx264','-preset','slow','-crf',str(crf),'-maxrate',mx,'-bufsize','6000k','-pix_fmt','yuv420p','-g','150','-c:a','aac','-b:a','128k','-movflags','+faststart',b],check=True);print(b,os.path.getsize(b)//1024,'Ko')
enc(O+'Vingt-monuments-geants-TGVM-3.8.mp4',G+'video/Vingt-monuments-geants.mp4','scale=1280:720:flags=lanczos',28,'2600k')
enc(O+'Short-Vingt-monuments-geants-TGVM-3.8.mp4',G+'video/shorts/Vingt-monuments-geants.mp4','null',29,'3000k')
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','1.3','-i',O+'Vingt-monuments-geants-TGVM-3.8.mp4','-frames:v','1','-vf','scale=640:-2','-quality','82',G+'mini/Vingt-monuments-geants.webp'],check=True)
p=E+'yt/autres.json';A=[a for a in json.load(open(p,encoding='utf-8')) if a['id']!='Vingt-monuments']
A.insert(0,{'id':'Vingt-monuments','t':'20 monuments GÉANTS dans mon jeu 3D ! Lequel préfères-tu ? | TGV M — Le Monde','d':'Un phare en spirale, un donjon, une fleur haute comme un immeuble, un baobab géant, une queue de baleine, une tour d’aurores… Vingt villes, vingt monuments. Dis-moi ton préféré en commentaire ! Images de mon jeu TGV M — Le Monde (version 3.8).','k':'monuments, villes, architecture, monde ouvert','img':'mini/Vingt-monuments-geants.webp','nom':'20 monuments géants','n':'video/Vingt-monuments-geants.mp4','v':'video/shorts/Vingt-monuments-geants.mp4'})
json.dump(A,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=0);import villes_site;villes_site.page()
