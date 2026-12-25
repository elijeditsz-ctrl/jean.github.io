# la grande vidéo de 25 minutes : introduction, 25 épisodes, fin ; chapitres et sous-titres.  python3 longue.py [intro|fin|tout]
import sys,os,json,subprocess,glob,wave
import numpy as np,cv2
E='/home/claude/atelier/film/ep/';B='/home/claude/atelier/film/';sys.path.insert(0,E);cv2.setNumThreads(2)
from episode import Suite,Video,source,plein,cal,pose,F,ez,W,H,FPS
from textes import T
from PIL import Image,ImageDraw
import srt
D0,D1=12.5,12.5
def texte(L,y=0):
    im=Image.new('RGBA',(W,620),(0,0,0,0));d=ImageDraw.Draw(im)
    for t,yy,s,c in L: d.text((W/2,yy),t,font=F(s),fill=c+(255,),anchor='mm',stroke_width=max(3,s//18),stroke_fill=(9,13,24,235))
    return cal(im,0,H/2-310+y)
def film(PL,cartes,tot,style,out):
    S=[source(q) for q,_ in PL];st=[];t=0
    for _,d in PL: st.append(t);t+=d-.4
    def plan(i,u): s=S[i];d=PL[i][1];return plein(s.get(min(s.dur,u*min(1.,s.dur/d))))
    wv=E+'out/tmp.wav';subprocess.run([sys.executable,B+'son2.py','%.2f'%tot,style,wv],check=True,cwd=B,stdout=subprocess.DEVNULL)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s','%dx%d'%(W,H),'-r',str(FPS),'-i','-','-i',wv,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-g','60','-bf','2','-c:a','aac','-b:a','160k','-ar','48000','-ac','2','-movflags','+faststart','-t','%.3f'%tot,out],stdin=subprocess.PIPE)
    for k in range(int(tot*FPS)):
        t=k/FPS;i=max(0,sum(a<=t for a in st)-1);u=t-st[i];fr=plan(i,min(u,PL[i][1]))
        fr=cv2.addWeighted(plan(i-1,t-st[i-1]),1-ez(u/.4),fr,ez(u/.4),0) if i and u<.4 else fr.copy()
        for c,a,b in cartes:
            o=min(ez((t-a)/.5),ez((b-t)/.5))
            if o>0: fr=cv2.convertScaleAbs(fr,alpha=1-.38*o);pose(fr,c,o,0,(1-ez((t-a)/.6))*40)
        o=min(1,t/.6,(tot-t)/.8);fr=cv2.convertScaleAbs(fr,alpha=max(0,o)) if o<1 else fr
        ff.stdin.write(np.ascontiguousarray(fr).tobytes())
    ff.stdin.close();ff.wait();os.remove(wv);print(out,os.path.getsize(out)//1024,'Ko',flush=True)
BL,CY,RO=(255,255,255),(79,227,255),(255,120,180)
def intro():
    film([('L:boost2',3.2),('L:savane',2.8),('L:tourC',2.8),('L:raie',2.8),('L:boost3',3.0)],
         [(texte([('TGV M — LE MONDE',250,132,BL),('Le guide complet, en 25 épisodes',380,64,CY)]),.6,6.2),(texte([('Tout pour bien jouer',270,96,BL),('du premier pas en ville jusqu’à l’espace',380,56,CY)]),6.7,12.0)],D0,'ville',E+'out/intro.mp4')
def fin():
    film([('L:soir',4.2),('L:villa',4.4),('L:haut',5.0)],
         [(texte([('Merci d’avoir regardé !',240,120,BL),('Abonne-toi pour la suite',360,64,CY)]),.6,6.4),(texte([('Joue sur TGVM Studio',230,100,BL),('Voix de synthèse : Kokoro, voix « Siwis » (CC BY 4.0)',370,40,CY),('Musique et images : TGV M — Le Monde',430,40,CY)]),6.9,12.1)],D1,'nature',E+'out/fin.mp4')
def tout():
    V=[E+'out/intro.mp4']+[glob.glob(E+'out/Episode-%02d-*.mp4'%n)[0] for n in range(1,26)]+[E+'out/fin.mp4']
    def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    d=[dur(v) for v in V];t=0;C=[];L=[]
    for k,v in enumerate(V):
        C.append((t,'Introduction' if k==0 else 'Fin' if k==26 else '%d. %s'%(k,T[k][0])))
        if 1<=k<=25: L+=srt.lignes(k,t)
        t+=d[k]
    srt.ecrit(E+'out/TGVM-25-minutes.srt',L);open(E+'out/l.txt','w').write(''.join("file '%s'\n"%v for v in V))
    m=';FFMETADATA1\ntitle=TGV M — Le Monde : le guide complet en 25 épisodes\n'
    for k,(a,n) in enumerate(C): m+='[CHAPTER]\nTIMEBASE=1/1000\nSTART=%d\nEND=%d\ntitle=%s\n'%(a*1000,(C[k+1][0] if k<26 else t)*1000,n)
    open(E+'out/meta.txt','w',encoding='utf-8').write(m)
    json.dump([['%d:%02d'%(int(a)//60,int(a)%60),n] for a,n in C],open(E+'out/chapitres.json','w'),ensure_ascii=False)
    o=E+'out/TGVM-Le-guide-complet-25-minutes.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',E+'out/l.txt','-i',E+'out/meta.txt','-map','0:v','-map','0:a','-map_metadata','1','-map_chapters','1','-c','copy','-movflags','+faststart',o],check=True);print(o,round(t,1),'s',os.path.getsize(o)//1048576,'Mo')
if __name__=='__main__': {'intro':intro,'fin':fin,'tout':tout}[sys.argv[1]]()
