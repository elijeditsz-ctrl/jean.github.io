# python3 monter.py nom style "Titre" "Sous-titre" sortie.mp4 : enchaîne les plans d'une ville, avec bandeaux et musique
import json,subprocess,sys,re,os
from PIL import Image,ImageDraw,ImageFont
import glob
nom,style,T1,T2,OUT=sys.argv[1:6];B='/home/claude/atelier/film/';K=B+'kf/'+nom+'/'
C=json.load(open(B+'plans/'+nom+'.txt',encoding='utf-8')) # {plan: bandeau}, dans l'ordre du film
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
P=[(k,t,dur(K+k+'.mp4')) for k,t in C.items() if os.path.exists(K+k+'.mp4')];X=.45
F=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'DejaVuSans-Bold.ttf' in p or 'LiberationSans-Bold.ttf' in p][0]
def bande(f,t,s=None):
    im=Image.new('RGBA',(1280,720),(0,0,0,0));d=ImageDraw.Draw(im)
    if s:
        a=ImageFont.truetype(F,66);w=d.textlength(t,font=a);d.text((640-w/2,276),t,font=a,fill=(255,255,255,255),stroke_width=3,stroke_fill=(10,16,30,220));b=ImageFont.truetype(F,34);w=d.textlength(s,font=b);d.text((640-w/2,370),s,font=b,fill=(79,227,255,255),stroke_width=2,stroke_fill=(10,16,30,220))
    else:
        a=ImageFont.truetype(F,34);w=d.textlength(t,font=a);d.rounded_rectangle((48,628,48+w+44,684),14,fill=(10,16,30,190));d.rectangle((48,640,54,672),fill=(212,35,122,255));d.text((70,636),t,font=a,fill=(255,255,255,255))
    im.save(f)
tot=sum(p[2] for p in P)-X*(len(P)-1);c=['ffmpeg','-y','-loglevel','error'];f='';st=[];t=0
for i,(k,x,d) in enumerate(P):
    c+=['-i',K+k+'.mp4'];st.append(t);t+=d-X
subprocess.run([sys.executable,B+'son2.py','%.2f'%tot,style,K+'son.wav'],check=True,cwd=B);c+=['-i',K+'son.wav']
n=len(P);L=[]
bande(K+'c_t.png',T1,T2);L.append((K+'c_t.png',.4,P[0][2]-.5))
for i,(k,x,d) in enumerate(P):
    if x and i:bande(K+'c_%d.png'%i,x);L.append((K+'c_%d.png'%i,st[i]+.7,st[i]+d-.6))
for g,a,b in L:c+=['-loop','1','-t','%.2f'%tot,'-i',g]
for i in range(n):f+='[%d:v]format=yuv444p,settb=AVTB,fps=30,setpts=PTS-STARTPTS[p%d];'%(i,i)
v='p0'
for i in range(1,n):f+='[%s][p%d]xfade=transition=fade:duration=%.2f:offset=%.3f[x%d];'%(v,i,X,st[i],i);v='x%d'%i
for i,(g,a,b) in enumerate(L):f+="[%d:v]format=rgba,fade=in:st=%.2f:d=0.35:alpha=1,fade=out:st=%.2f:d=0.35:alpha=1[c%d];[%s][c%d]overlay=0:0:enable='between(t,%.2f,%.2f)'[y%d];"%(n+1+i,a,max(a,b-.35),i,v,i,a,b,i);v='y%d'%i
f+='[%s]fade=in:st=0:d=0.6,fade=out:st=%.2f:d=0.9,scale=1920:1080:flags=lanczos,format=yuv420p[v]'%(v,tot-.9)
c+=['-filter_complex',f,'-map','[v]','-map','%d:a'%n,'-t','%.2f'%tot,'-r','30','-c:v','libx264','-preset','faster','-crf','25','-c:a','aac','-b:a','160k','-movflags','+faststart',OUT]
subprocess.run(c,check=True);print(nom,round(tot,1),'s',os.path.getsize(OUT)//1024,'Ko')
